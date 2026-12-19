/**
 * The deterministic reducer. (content, state, action) -> state'.
 *
 * Purity: the input state is never mutated (deep-cloned at entry); the RNG
 * cursor is threaded through the clone and written back once. Content is
 * immutable data resolved by id.
 */
import type { ChoiceDef, Content, SceneDef } from '../content/schema'
import { Rng } from './rng'
import { evalPred } from './predicates'
import { applyEffects, DeferredEnd } from './effects'
import {
  Action,
  clamp,
  COMPANY_ORDER as ORDER,
  CompanyState,
  GameState,
  netBurn,
  Rel,
} from './types'

const MAX_QUEUE = 4
const DEALS_PER_EPOCH = 2
const HISTORY_CAP = 200
const EPOCH_CAP = 800

export function getScene(content: Content, companyId: string, sceneId: string): SceneDef {
  const def = content.chapters[companyId as keyof typeof content.chapters]
  const scene = def?.scenes.find((s) => s.id === sceneId)
  if (!scene) throw new Error(`unknown scene ${sceneId} in chapter ${companyId}`)
  return scene
}

/** Arrears law: a company below zero cannot spend — the account can't cover it. */
export function spendBlocked(st: GameState, choice: ChoiceDef): boolean {
  if (st.company.treasury >= 0) return false
  const net = choice.effects.reduce((s, fx) => s + (fx.e === 'treasury' ? fx.d : 0), 0)
  return net < 0
}

/** Full legality: authored requires plus the arrears law. */
export function choiceLegal(st: GameState, choice: ChoiceDef): boolean {
  if (choice.requires && !evalPred(choice.requires, st)) return false
  return !spendBlocked(st, choice)
}

/** Older saves kept the bar without the answers. Preserve its value and never replay paid effects. */
export function negotiationStep(st: GameState, scene: SceneDef): number {
  if (!scene.confrontation?.length) return 0
  if (st.company.negotiation) return st.company.negotiation.prompts.length
  return typeof st.company.flags[`neg_${scene.id}`] === 'number' ? scene.confrontation.length : 0
}

/** Shared by the stage and reducer. Only the first exchange gets the opening modifiers. */
export function negotiationBeforeAnswer(st: GameState, scene: SceneDef): number {
  const step = negotiationStep(st, scene)
  const last = st.company.flags[`neg_${scene.id}`]
  let score = scene.axis?.start ?? 0
  if (step > 0 && typeof last === 'number') score = last
  else {
    for (const m of scene.axis?.startMods ?? []) {
      if (evalPred(m.when, st)) score += m.delta
    }
  }
  const beat = scene.confrontation?.[step]
  return clamp(clamp(score, -2, 2) + (beat ? beat.pull ?? -1 : 0), -2, 2)
}

/** Legal responses in the next exchange. The final choices follow the last reply. */
export function visiblePrompts(content: Content, st: GameState): number[] {
  if (st.phase !== 'playing' || !st.company.queue.length) return []
  const scene = getScene(content, st.company.id, st.company.queue[0])
  const beat = scene.confrontation?.[negotiationStep(st, scene)]
  if (!beat) return []
  return beat.prompts.flatMap((p, i) => (!p.requires || evalPred(p.requires, st) ? [i] : []))
}

/** Choices the player may legally take right now. */
export function visibleChoices(content: Content, st: GameState): number[] {
  if (st.phase !== 'playing' || st.company.queue.length === 0) return []
  const scene = getScene(content, st.company.id, st.company.queue[0])
  if (scene.confrontation?.[negotiationStep(st, scene)]) return []
  const out: number[] = []
  scene.choices.forEach((c, i) => {
    if (choiceLegal(st, c)) out.push(i)
  })
  return out
}

function enterChapter(content: Content, st: GameState, chapterIndex: number): void {
  const id = ORDER[chapterIndex]
  const def = content.chapters[id]
  // History shapes how each chapter begins: capital scales with reputation + founder score.
  const bonus = clamp(st.world.reputation, -10, 10) * 0.03 + Math.min(st.ledger.founderScore, 60) * 0.008
  const capital = Math.round((def.opening.treasury * (1 + bonus)) / 5000) * 5000

  const company: CompanyState = {
    id,
    foundedEpoch: st.epoch,
    status: 'active',
    treasury: capital,
    weeklyBurn: def.opening.burn,
    weeklyRevenue: def.opening.revenue,
    stress: 15,
    capTable: [{ who: 'founder', pct: 100 }],
    flags: {},
    fuses: [],
    queue: [def.entry],
    seen: [],
  }
  st.chapter = chapterIndex
  st.company = company
  st.phase = 'playing'
}

function endChapter(st: GameState, content: Content, endingId: string): void {
  const def = content.chapters[st.company.id]
  const ending = def.endings.find((e) => e.id === endingId)
  if (!ending) throw new Error(`unknown ending ${endingId} for ${st.company.id}`)
  st.company.status = 'ended'
  const interrupted = st.company.negotiation && { scene: st.company.queue[0], prompts: st.company.negotiation.prompts }
  delete st.company.negotiation
  st.company.endingId = endingId
  const yearsSurvived = Math.floor((st.epoch - st.company.foundedEpoch) / 52)
  st.ledger.founderScore += ending.scoreBonus + yearsSurvived * 2
  st.ledger.completed.push({ company: st.company.id, endingId, epoch: st.epoch, ...(interrupted && { interrupted }) })
  st.world.corpses.push({ company: st.company.id, endingId, endedEpoch: st.epoch })
  st.phase = 'epilogue'
}

function dealScenes(content: Content, st: GameState, rng: Rng): void {
  const def = content.chapters[st.company.id]
  const queued = new Set(st.company.queue)
  // Only scenes carrying an explicit `when` are dealable. Scenes without one
  // are exclusively goto/enqueue/engine-reachable (insolvency, goto chains).
  const eligible = (s: SceneDef): boolean =>
    s.id !== def.entry &&
    s.when !== undefined &&
    !st.company.seen.includes(s.id) &&
    !queued.has(s.id) &&
    evalPred(s.when, st)

  // Story beats first, in authored order.
  for (const s of def.scenes) {
    if (s.priority && eligible(s)) {
      st.company.queue.push(s.id)
      queued.add(s.id)
      if (s.fuseEpochs && !st.company.fuses.some((f) => f.sceneId === s.id)) {
        st.company.fuses.push({ sceneId: s.id, expiresEpoch: st.epoch + s.fuseEpochs })
      }
    }
  }

  // Then fill from the weighted random pool, bounded by queue capacity.
  const budget = MAX_QUEUE - st.company.queue.length
  const pool = def.scenes.filter((s) => !s.priority && eligible(s))
  const picked = rng.weightedPick(pool, (s) => s.weight ?? 1, Math.min(DEALS_PER_EPOCH, budget))
  for (const s of picked) {
    st.company.queue.push(s.id)
    if (s.fuseEpochs && !st.company.fuses.some((f) => f.sceneId === s.id)) {
      st.company.fuses.push({ sceneId: s.id, expiresEpoch: st.epoch + s.fuseEpochs })
    }
  }
}

function tickFuses(st: GameState): void {
  const expired = st.company.fuses.filter((f) => f.expiresEpoch <= st.epoch)
  if (expired.length === 0) return
  st.company.fuses = st.company.fuses.filter((f) => f.expiresEpoch > st.epoch)
  for (const f of expired) {
    // A legacy save can still carry a timer for a scene that was answered.
    if (st.company.seen.includes(f.sceneId)) continue
    st.company.flags[`late:${f.sceneId}`] = true
    st.company.stress = clamp(st.company.stress + 8, 0, 100)
    if (!st.company.queue.includes(f.sceneId)) {
      st.company.queue.unshift(f.sceneId)
    }
  }
}

// Burnout: the body keeps score. First time stress pegs at 100 the authored
// burnout scene deals (rest, push through, or walk away). If it pegs again
// after that scene has been answered, the body quits the company for you.
function checkBurnout(content: Content, st: GameState): void {
  const c = st.company
  const def = content.chapters[c.id]
  if (c.status !== 'active' || st.phase !== 'playing' || c.stress < 100) return
  if (!c.flags['burnout_open']) {
    c.flags['burnout_open'] = true
    if (!c.queue.includes(def.burnout) && !c.seen.includes(def.burnout)) {
      c.queue.unshift(def.burnout)
    }
  } else if (c.seen.includes(def.burnout)) {
    c.closureReason = 'burnout'
    endChapter(st, content, 'bankrupt')
  }
}

function closeEpoch(content: Content, st: GameState, rng: Rng): void {
  const c = st.company
  const def = content.chapters[c.id]

  st.epoch += 1
  c.treasury -= netBurn(c)
  c.stress = clamp(c.stress + 1, 0, 100) // life accrues interest
  if (c.treasury < 0) c.stress = clamp(c.stress + 2, 0, 100) // arrears: creditors call daily

  tickFuses(st)

  // Insolvency: first time, hand the problem to authored content (rescue or die).
  // If it recurs after rescues are spent, the chapter ends with its `bankrupt` ending.
  if (c.treasury <= 0 && c.status === 'active') {
    if (!c.flags['insolvency_open']) {
      c.flags['insolvency_open'] = true
      c.queue.unshift(def.insolvency)
    } else {
      c.closureReason = 'insolvency'
      endChapter(st, content, 'bankrupt')
      return
    }
  }

  checkBurnout(content, st)
  if (st.phase !== 'playing') return

  dealScenes(content, st, rng)
}

/** Finish the current week if nothing remains, including after a stale save is repaired. */
export function advanceToDecision(content: Content, st: GameState, rng: Rng): void {
  let guard = 0
  while (st.phase === 'playing' && !st.company.queue.length && guard++ < EPOCH_CAP) {
    closeEpoch(content, st, rng)
  }
  if (st.phase === 'playing' && !st.company.queue.length) endChapter(st, content, 'bankrupt')
}

function cloneState(s: GameState): GameState {
  if (!s?.company || !s?.world || !s?.ledger) return structuredClone(s)
  const rels: Record<string, Rel> = {}
  for (const k in s.world.rels) rels[k] = { ...s.world.rels[k] }
  const c = s.company
  const company: CompanyState = {
    ...c,
    capTable: c.capTable.map((x) => ({ ...x })),
    flags: { ...c.flags },
    fuses: c.fuses.map((x) => ({ ...x })),
    queue: c.queue.slice(),
    seen: c.seen.slice(),
  }
  if (c.negotiation) company.negotiation = { prompts: c.negotiation.prompts.slice() }
  return {
    ...s,
    company,
    world: {
      ...s.world,
      rels,
      corpses: s.world.corpses.map((x) => ({ ...x })),
      flags: { ...s.world.flags },
    },
    ledger: {
      founderScore: s.ledger.founderScore,
      completed: s.ledger.completed.map((x) =>
        x.interrupted ? { ...x, interrupted: { scene: x.interrupted.scene, prompts: x.interrupted.prompts.slice() } } : { ...x },
      ),
    },
    history: s.history.map((x) => (x.prompts ? { ...x, prompts: x.prompts.slice() } : { ...x })),
  }
}

export function reduce(content: Content, state: GameState, action: Action): GameState {
  const st: GameState = cloneState(state)
  const rng = new Rng(action.t === 'newGame' ? action.seed : st.seed)
  st.revision = action.t === 'newGame' ? 0 : (state.revision ?? state.history.length) + 1
  try {
    switch (action.t) {
      case 'newGame': {
        st.initialSeed = action.seed
        st.epoch = 0
        st.chapter = 0
        st.world = { reputation: 0, rels: {}, corpses: [], flags: {} }
        st.ledger = { founderScore: 0, completed: [] }
        st.history = []
        enterChapter(content, st, 0)
        break
      }
      case 'confront': {
        if (st.phase !== 'playing') throw new Error('not playing')
        const q = st.company.queue
        if (q.length === 0) throw new Error('no scene pending')
        const scene = getScene(content, st.company.id, q[0])
        if (action.step !== negotiationStep(st, scene)) {
          throw new Error(`out-of-order negotiation ${scene.id}#${action.step}`)
        }
        const beat = scene.confrontation?.[action.step]
        const prompt = beat?.prompts[action.prompt]
        if (!beat || !prompt) {
          throw new Error(`bad confront ${action.step}:${action.prompt} for ${scene.id}`)
        }
        if (prompt.requires && !evalPred(prompt.requires, st)) {
          throw new Error(`confront prompt locked: ${scene.id}#${action.step}:${action.prompt}`)
        }
        const pressed = negotiationBeforeAnswer(st, scene)
        st.company.flags[`neg_${scene.id}`] = clamp(pressed + (prompt.swing ?? 1), -2, 2)
        st.company.negotiation ??= { prompts: [] }
        st.company.negotiation.prompts.push(action.prompt)
        if (prompt.effects?.length) {
          applyEffects(st, prompt.effects)
        }
        break
      }
      case 'choose': {
        if (st.phase !== 'playing') throw new Error('not playing')
        const q = st.company.queue
        if (q.length === 0) throw new Error('no scene pending')
        const scene = getScene(content, st.company.id, q[0])
        if (scene.confrontation?.[negotiationStep(st, scene)]) {
          throw new Error(`unfinished negotiation: ${scene.id}`)
        }
        const choice = scene.choices[action.index]
        if (!choice) throw new Error(`bad choice index ${action.index} for ${scene.id}`)
        if (!choiceLegal(st, choice)) {
          throw new Error(`choice locked: ${scene.id}#${action.index}`)
        }

        // Consume the current beat FIRST, then let its consequences land —
        // otherwise an `enqueue` effect lands ahead of the scene being resolved
        // and the following shift() consumes the wrong node (self-reresolution loop).
        if (!st.company.seen.includes(scene.id)) st.company.seen.push(scene.id)
        q.shift()
        const negotiation = st.company.negotiation
        delete st.company.negotiation
        st.company.fuses = st.company.fuses.filter((f) => f.sceneId !== scene.id)

        const ends: DeferredEnd[] = applyEffects(st, choice.effects)
        st.history.push({ epoch: st.epoch, scene: scene.id, choice: action.index, label: choice.label, ...negotiation })
        if (st.history.length > HISTORY_CAP) st.history.splice(0, st.history.length - HISTORY_CAP)

        // A cash rescue can invalidate another random scene drawn in the same week.
        // Dequeue only newly invalid draws. A forced follow-on may have bypassed 'when'.
        for (let i = q.length - 1; i >= 0; i--) {
          const waiting = getScene(content, st.company.id, q[i])
          if (waiting.priority || !waiting.when || evalPred(waiting.when, st)) continue
          if (!evalPred(waiting.when, state)) continue
          q.splice(i, 1)
          st.company.fuses = st.company.fuses.filter((f) => f.sceneId !== waiting.id)
        }
        if (choice.goto && !st.company.seen.includes(choice.goto)) {
          const queued = q.indexOf(choice.goto)
          if (queued >= 0) q.splice(queued, 1)
          q.unshift(choice.goto)
        }

        // Authored time skips: the era cutscene IS the jump. The clock moves,
        // fuses re-anchor, meters hold (the summarized months pay for themselves).
        if (scene.skipToWeek) {
          const target = st.company.foundedEpoch + scene.skipToWeek
          if (st.epoch < target) {
            const jump = target - st.epoch
            st.epoch = target
            for (const f of st.company.fuses) f.expiresEpoch += jump
          }
        }

        if (ends.length > 0) {
          endChapter(st, content, ends[0].ending)
        } else {
          // Choice-driven stress spikes trigger burnout immediately, not next week.
          checkBurnout(content, st)
        }
        advanceToDecision(content, st, rng)
        break
      }
      case 'surrender': {
        if (st.phase !== 'playing') throw new Error('not playing')
        endChapter(st, content, 'bankrupt')
        break
      }
      case 'devSkip': {
        if (st.phase !== 'playing') throw new Error('not playing')
        endChapter(st, content, action.ending)
        break
      }
      case 'foundNext': {
        if (st.phase !== 'epilogue') throw new Error('no epilogue to leave')
        // Time skips between chapters: years pass as the ending dictates.
        const last = st.ledger.completed[st.ledger.completed.length - 1]
        const prevEnding = last
          ? content.chapters[last.company].endings.find((e) => e.id === last.endingId)
          : undefined
        st.epoch += (prevEnding?.skipYears ?? 1) * 52
        const next = st.chapter + 1
        if (next >= ORDER.length) {
          st.phase = 'complete'
        } else {
          enterChapter(content, st, next)
        }
        break
      }
    }
  } finally {
    st.seed = rng.s
  }
  return st
}

/** Convenience: start a fresh biography. */
export function newGame(content: Content, seed: number): GameState {
  return reduce(content, { seed: 0 } as unknown as GameState, { t: 'newGame', seed })
}
