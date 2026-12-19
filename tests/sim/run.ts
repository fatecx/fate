import type { Content } from '../../src/content/schema'
import { newGame, reduce, visibleChoices } from '../../src/engine/reduce'
import { Rng } from '../../src/engine/rng'
import { runwayWeeks, type GameState } from '../../src/engine/types'
import { playNegotiation, type Policy } from './bots'

const EPOCH_CAP = 1500

export interface ChapterResult {
  id: string
  endingId: string
  startEpoch: number
  endEpoch: number
}

export interface RunResult {
  seed: number
  epochs: number
  chapters: ChapterResult[]
  /** Times runway crossed from >=10wk to <10wk while playing. */
  panics: number
  violations: string[]
  aborted: boolean
  finalScore: number
}

export function scanInvariants(st: GameState, violations: string[]): void {
  const c = st.company
  if (st.phase === 'playing') {
    // Check the scene actually dealt, including direct jumps that bypass draw conditions.
    const id = c.queue[0]
    const f = c.flags
    const check = (ok: unknown) => { if (!ok) violations.push(`inconsistent route to ${id} @${st.epoch}`) }
    switch (id) {
      case 'h_sofia_verdict': check(f.sofia_resolved && !f.sofia_gone); break
      case 'h_strike': check(f.couriers_enemy); break
      case 'h_ghost_dies_clean':
      case 'h_ghost_dies_spent':
        check(f.ghost_signed && !f.ghost_dead && Boolean(f.ghost_spent) === (id === 'h_ghost_dies_spent'))
        break
      case 't_aleph_asks':
      case 't_aleph_forecast':
      case 't_indep_seat': check(f.aleph_round && !f.no_aleph); break
      case 't_coup_move':
      case 't_coup_vote':
      case 't_coup_win':
      case 't_coup_loss': check(f.hale_seat && !f.no_aleph && f.father_gone); break
      case 't_father_death': check(f.stayed_working && !f.father_gone); break
      case 't_father_death_seen': check((f.went_home || f.father_cape) && !f.father_gone); break
      case 's_second_storm': check(f.margin_cut && f.snap_buried); break
      case 's_first_ride': check(f.treaty_won && !f.treaty_lost); break
      case 's_seizure_terms': check(f.treaty_lost && !f.treaty_won); break
    }
  }
  const nums = [c.treasury, c.weeklyBurn, c.weeklyRevenue]
  if (!nums.every(Number.isFinite)) violations.push(`non-finite company numbers @${st.epoch}`)
  if (!(c.stress >= 0 && c.stress <= 100)) violations.push(`stress out of range @${st.epoch}`)
  if (!(st.world.reputation >= -10 && st.world.reputation <= 10)) {
    violations.push(`rep out of range @${st.epoch}`)
  }
  if (!(st.ledger.founderScore >= 0 && Number.isFinite(st.ledger.founderScore))) {
    violations.push(`score invalid @${st.epoch}`)
  }
  let total = 0
  for (const s of c.capTable) {
    if (!(s.pct >= 0 && s.pct <= 100)) violations.push(`stake ${s.who} out of range @${st.epoch}`)
    total += s.pct
  }
  if (Math.abs(total - 100) > 0.001) violations.push(`cap table sums to ${total} @${st.epoch}`)
  if (c.fuses.some((f) => c.seen.includes(f.sceneId))) violations.push(`answered fuse active @${st.epoch}`)
  if (c.queue.some((id) => c.seen.includes(id))) violations.push(`repeated scene @${st.epoch}`)
  if (new Set(c.queue).size !== c.queue.length) violations.push(`duplicate scene @${st.epoch}`)
  if (st.epoch > 1500) violations.push(`epoch overrun @${st.epoch}`)
}

/**
 * Plays one full biography headlessly — every chapter, deaths and all.
 * Determinism of the GAME is independent of the bot's own RNG stream.
 */
export function playBiography(
  content: Content,
  seed: number,
  policy: Policy,
): RunResult {
  let st = newGame(content, seed)
  const rng = new Rng((seed ^ 0x9e3779b9) >>> 0)
  const chapters: ChapterResult[] = []
  const violations: string[] = []
  let panics = 0
  let prevRunway = runwayWeeks(st.company)
  let prevCompany = st.company.id

  scanInvariants(st, violations)

  while (st.phase !== 'complete') {
    if (st.epoch > EPOCH_CAP || (st.revision ?? 0) > 500) {
      violations.push(`progress limit @${st.epoch}`)
      break
    }

    if (st.phase === 'playing') {
      if (st.company.id !== prevCompany) {
        prevCompany = st.company.id
        prevRunway = runwayWeeks(st.company)
      }
      const rw = runwayWeeks(st.company)
      if (prevRunway >= 10 && rw < 10) panics += 1
      prevRunway = rw

      st = playNegotiation(content, st, policy, rng)
      const legal = visibleChoices(content, st)
      if (legal.length === 0) {
        violations.push(`no legal choices on ${st.company.queue[0]} @${st.epoch}`)
        break
      }
      const index = policy({ content, st, legal }, rng)
      st = reduce(content, st, { t: 'choose', index })
    } else if (st.phase === 'epilogue') {
      const ended = st.company
      const completed = st.ledger.completed[st.ledger.completed.length - 1]
      chapters.push({
        id: ended.id,
        endingId: completed?.endingId ?? ended.endingId ?? 'unknown',
        startEpoch: ended.foundedEpoch,
        endEpoch: st.epoch,
      })
      st = reduce(content, st, { t: 'foundNext' })
    } else {
      break
    }

    scanInvariants(st, violations)
  }

  return {
    seed,
    epochs: st.epoch,
    chapters,
    panics,
    violations,
    aborted: st.phase !== 'complete',
    finalScore: st.ledger.founderScore,
  }
}
