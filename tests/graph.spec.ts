/**
 * Graph completeness is CI — AGENTS.md law 3. Broken branches fail here,
 * before anything merges.
 */
import { describe, expect, it } from 'vitest'
import { CONTENT } from '../src/content/world'
import { FILLERS } from '../src/content/fillers'
import { LEDGER_CHAPTERS } from '../src/app/ledger-meta'
import { evalPred, type Pred } from '../src/engine/predicates'
import { newGame, reduce } from '../src/engine/reduce'
import type { ChapterDef, SceneDef } from '../src/content/schema'
import { COMPANY_ORDER } from '../src/engine/types'

const ALL_SCENES: { chapter: string; scene: SceneDef }[] = COMPANY_ORDER.flatMap((id) =>
  CONTENT.chapters[id].scenes.map((s) => ({ chapter: id, scene: s })),
)

function effectSceneTargets(effs: readonly { e: string; scene?: string }[]): string[] {
  return effs.filter((e) => 'scene' in e && typeof e.scene === 'string').map((e) => e.scene as string)
}

describe('content integrity', () => {
  it('scene ids are globally unique', () => {
    const ids = ALL_SCENES.map((x) => x.scene.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('every chapter has an entry, an insolvency scene, a burnout scene, and endings including `bankrupt`', () => {
    for (const id of COMPANY_ORDER) {
      const ch = CONTENT.chapters[id]
      const sceneIds = new Set(ch.scenes.map((s) => s.id))
      expect(sceneIds.has(ch.entry), `${id}: entry missing`).toBe(true)
      expect(sceneIds.has(ch.insolvency), `${id}: insolvency missing`).toBe(true)
      expect(sceneIds.has(ch.burnout), `${id}: burnout missing`).toBe(true)
      expect(ch.endings.length).toBeGreaterThan(0)
      expect(new Set(ch.endings.map((e) => e.id)).size).toBe(ch.endings.length)
      expect(ch.endings.some((e) => e.id === 'bankrupt'), `${id}: no bankrupt ending`).toBe(true)
    }
  })

  it('insolvency and burnout scenes always keep one unconditional way out', () => {
    for (const id of COMPANY_ORDER) {
      const ch = CONTENT.chapters[id]
      for (const sceneId of [ch.insolvency, ch.burnout]) {
        const scene = ch.scenes.find((s) => s.id === sceneId)
        expect(scene, `${id}/${sceneId}: undefined`).toBeDefined()
        const open = scene!.choices.some((c) => !c.requires)
        expect(open, `${id}/${sceneId}: can deadlock — needs one choice without requires`).toBe(true)
      }
    }
  })

  it('every scene has between 1 and 4 choices with nonempty labels', () => {
    for (const { chapter, scene } of ALL_SCENES) {
      expect(scene.choices.length, `${chapter}/${scene.id}`).toBeGreaterThanOrEqual(1)
      expect(scene.choices.length, `${chapter}/${scene.id}`).toBeLessThanOrEqual(4)
      for (const c of scene.choices) expect(c.label.trim().length).toBeGreaterThan(0)
    }
  })

  it('always offers an unconditional non-spending choice outside the two funded invoices and the treaty tally', () => {
    const exceptions = ALL_SCENES.filter(({ scene }) => !scene.choices.some(c =>
      !c.requires && !c.effects.some(fx => fx.e === 'treasury' && fx.d < 0)))
    expect(exceptions.map(({ scene }) => scene.id).sort()).toEqual(['s_b_sovereign','s_site','s_vote_count'])
    // The two invoices can only arrive from the matching funding round.
    // Every branch must wire cash before the invoice, including the tea diversion.
    const chapter = CONTENT.chapters.skyline
    function checkFunding(id: string, round: string, minimum: number): void {
      const target = chapter.scenes.find(s => s.id === id)!
      expect(target.when, id).toBeUndefined()
      const incoming = chapter.scenes.flatMap(s => s.choices
        .filter(c => c.goto === id || effectSceneTargets(c.effects).includes(id))
        .map(c => ({ from: s.id, choice: c })))
      expect(incoming.length, id).toBeGreaterThan(0)
      for (const { from, choice } of incoming) {
        const deposit = choice.effects.reduce((sum, fx) => sum + (fx.e === 'treasury' ? fx.d : 0), 0)
        if (from === round) expect(deposit, from).toBeGreaterThanOrEqual(minimum)
        else {
          expect(deposit, from).toBeGreaterThanOrEqual(0)
          checkFunding(from, round, minimum)
        }
      }
    }
    checkFunding('s_site', 's_series_a', 140_000_000)
    checkFunding('s_b_sovereign', 's_aurelia_b', 350_000_000)
  })

  it('no dangling references: gotos, enqueues, fuses, speakers, characters, endings', () => {
    for (const id of COMPANY_ORDER) {
      const ch: ChapterDef = CONTENT.chapters[id]
      const sceneIds = new Set(ch.scenes.map((s) => s.id))
      const endingIds = new Set(ch.endings.map((e) => e.id))

      for (const s of ch.scenes) {
        if (s.speaker) expect(CONTENT.characters[s.speaker], `${id}/${s.id} speaker`).toBeDefined()
        for (const [ci, cb] of (s.confrontation ?? []).entries()) {
          const round = `${id}/${s.id}.confront[${ci}]`
          expect([cb.speaker, cb.speakerLabel].filter(Boolean), round).toHaveLength(1)
          expect([...cb.displayOrder].sort(), round).toEqual(cb.prompts.map((_, i) => i))
          if (cb.speaker) expect(CONTENT.characters[cb.speaker], `${id}/${s.id}.confront[${ci}] speaker`).toBeDefined()
          expect(cb.prompts.length, `${id}/${s.id}.confront[${ci}] prompts`).toBeGreaterThanOrEqual(2)
          expect(cb.prompts.length, `${id}/${s.id}.confront[${ci}] prompts`).toBeLessThanOrEqual(4)
          const unconditional = cb.prompts.filter((p) => !p.requires).length
          expect(unconditional, `${id}/${s.id}.confront[${ci}] unconditional prompts`).toBeGreaterThanOrEqual(2)
          for (const [pi, p] of cb.prompts.entries()) {
            if (p.replySpeaker) {
              expect(CONTENT.characters[p.replySpeaker], `${id}/${s.id}.confront[${ci}].p[${pi}] replySpeaker`).toBeDefined()
            }
            expect(p.label.trim().length, `${id}/${s.id}.confront[${ci}].p[${pi}] label`).toBeGreaterThan(0)
            expect(p.reply.trim().length, `${id}/${s.id}.confront[${ci}].p[${pi}] reply`).toBeGreaterThan(0)
            for (const fx of p.effects ?? []) {
              // Negotiations stay in the room. Only a final choice can change the queue or end the chapter.
              expect(['end','enqueue','fuse'], s.id).not.toContain(fx.e)
              if (fx.e === 'rel' || fx.e === 'meet') {
                expect(CONTENT.characters[fx.who], `${id}/${s.id}.confront[${ci}].p[${pi}] character ${fx.who}`).toBeDefined()
              }
            }
          }
        }
        for (const c of s.choices) {
          const endings = c.effects.filter(f => f.e === 'end')
          expect(endings.length, s.id).toBeLessThanOrEqual(1)
          if (endings.length) expect(c.goto, s.id).toBeUndefined()
          if (c.goto) expect(sceneIds.has(c.goto), `${id}/${s.id} -> ${c.goto}`).toBe(true)
          for (const target of effectSceneTargets(c.effects)) {
            expect(sceneIds.has(target), `${id}/${s.id} enqueue/fuse ${target}`).toBe(true)
          }
          for (const fx of c.effects) {
            if ('ending' in fx) {
              expect(endingIds.has(fx.ending), `${id}/${s.id} ending ${fx.ending}`).toBe(true)
            }
            if (fx.e === 'rel' || fx.e === 'meet') {
              expect(CONTENT.characters[fx.who], `${id}/${s.id} character ${fx.who}`).toBeDefined()
            }
          }
        }
      }
    }
  })

  it('every scene has a structural entry point (dynamic routes are replayed by npm run audit -- --verify)', () => {
    for (const id of COMPANY_ORDER) {
      const ch = CONTENT.chapters[id]
      const reachable = new Set<string>([ch.entry, ch.insolvency, ch.burnout])
      // Scenes with a `when` can arrive via the dealer.
      for (const s of ch.scenes) if (s.when) reachable.add(s.id)

      let grew = true
      while (grew) {
        grew = false
        for (const s of ch.scenes) {
          if (!reachable.has(s.id)) continue
          for (const c of s.choices) {
            const targets = [...effectSceneTargets(c.effects)]
            if (c.goto) targets.push(c.goto)
            for (const t of targets) {
              if (!reachable.has(t)) {
                reachable.add(t)
                grew = true
              }
            }
          }
        }
      }

      const orphans = ch.scenes.filter((s) => !reachable.has(s.id)).map((s) => s.id)
      expect(orphans, `${id}: unreachable scenes`).toEqual([])
    }
  })

  it('every predicate reads a defined character, scene or flag in the right chapter', () => {
    const flags = new Set<string>()
    for (const { chapter, scene } of ALL_SCENES) {
      const prompts = scene.confrontation?.flatMap(b => b.prompts) ?? []
      if (prompts.length) flags.add(chapter + ':neg_' + scene.id)
      for (const c of [...prompts, ...scene.choices]) {
        for (const fx of c.effects ?? []) {
          if (fx.e === 'flag') flags.add((fx.scope === 'world' ? 'world' : chapter) + ':' + fx.key)
        }
      }
    }
    for (const id of COMPANY_ORDER) {
      const ch = CONTENT.chapters[id]
      const scenes = new Set(ch.scenes.map(s => s.id))
      const check = (p?: Pred): void => {
        if (!p) return
        if (p.k === 'all' || p.k === 'any') return p.of.forEach(check)
        if (p.k === 'not') return check(p.p)
        if (p.k === 'seen') expect(scenes.has(p.scene), id + '/' + p.scene).toBe(true)
        if ('who' in p && p.who !== 'founder') expect(CONTENT.characters[p.who], p.who).toBeDefined()
        if (p.k === 'flag') {
          if (p.scope === 'company' && ['burnout_open','insolvency_open'].includes(p.key)) return
          const key = (p.scope === 'world' ? 'world' : id) + ':' + p.key
          expect(flags.has(key), key).toBe(true)
        }
      }
      ch.achievements?.forEach(a => check(a.when))
      for (const s of ch.scenes) {
        check(s.when)
        s.choices.forEach(c => check(c.requires))
        s.vary?.forEach(v => check(v.when))
        s.screens?.forEach(b => b.vary?.forEach(v => check(v.when)))
        s.confrontation?.forEach(b => b.prompts.forEach(p => check(p.requires)))
        s.axis?.startMods?.forEach(m => check(m.when))
      }
    }
  })

  it('bridges and film sequences have a single unconditional exit', () => {
    for (const { chapter, scene } of ALL_SCENES) {
      if (scene.kind !== 'bridge' && scene.kind !== 'cutscene') continue
      expect(scene.choices.length, `${chapter}/${scene.id}: bridges carry exactly one choice`).toBe(1)
      expect(scene.choices[0].requires, `${chapter}/${scene.id}: bridge exit must be unconditional`).toBeUndefined()
      if (scene.kind === 'bridge') expect(scene.prose.trim().length, scene.id).toBeGreaterThan(120)
    }
  })

  it('every dealt scene arrives with a leadIn — no cold teleports (authored chapters)', () => {
    for (const chId of ['hyperchute', 'teleport', 'skyline'] as const) {
      const ch = CONTENT.chapters[chId]
      for (const s of ch.scenes) {
        const dealt = (s.when !== undefined || s.priority === true) || s.id === ch.insolvency || s.id === ch.burnout
        const isPlainScene = (s.kind ?? 'scene') === 'scene'
        if (!dealt || !isPlainScene || s.id === ch.entry) continue
        expect(
          (s.leadIn ?? '').trim().length,
          `${chId}/${s.id}: dealt scene is missing its leadIn`,
        ).toBeGreaterThan(40)
      }
    }
  })

  it('signatures point at real scenes and real choices', () => {
    for (const id of COMPANY_ORDER) {
      const ch = CONTENT.chapters[id]
      for (const sig of ch.signatures ?? []) {
        const scene = ch.scenes.find((s) => s.id === sig.scene)
        expect(scene, `${id}: signature scene ${sig.scene} missing`).toBeDefined()
        expect(scene!.choices.length, `${id}/${sig.scene}: signature choice #${sig.choice} out of range`).toBeGreaterThan(sig.choice)
        expect(sig.text.trim().length, `${id}/${sig.scene}: signature text empty`).toBeGreaterThan(10)
      }
    }
  })

  it('achievements carry unique ids and real copy', () => {
    for (const id of COMPANY_ORDER) {
      const achs = CONTENT.chapters[id].achievements ?? []
      expect(new Set(achs.map((a) => a.id)).size).toBe(achs.length)
      for (const a of achs) {
        expect(a.title.trim().length, `${id}/${a.id}: empty title`).toBeGreaterThan(2)
        expect(a.desc.trim().length, `${id}/${a.id}: empty desc`).toBeGreaterThan(10)
      }
    }
  })

  it('keeps lightweight ledger metadata in exact sync with CONTENT', () => {
    expect(Object.keys(LEDGER_CHAPTERS)).toEqual([...COMPANY_ORDER])
    for (const id of COMPANY_ORDER) {
      const ch = CONTENT.chapters[id]
      const meta = LEDGER_CHAPTERS[id]
      expect(meta.title).toBe(ch.title)
      expect(Object.keys(meta.endings).sort()).toEqual(ch.endings.map((e) => e.id).sort())
      for (const e of ch.endings) {
        expect(meta.endings[e.id], `${id}/${e.id}`).toEqual({ title: e.title, kind: e.kind })
      }
    }
  })

  it('isolates chapter and departure-sensitive fillers', () => {
    const canFire = (id: string, st: ReturnType<typeof newGame>) => {
      const f = FILLERS.find((x) => x.id === id)
      return !!f && (!f.when || evalPred(f.when, st))
    }
    const base = newGame(CONTENT, 1)
    base.world.rels.marisol = { met: true, affinity: 2, respect: 2, standing: 'neutral' }
    base.world.rels.priya = { met: true, affinity: 1, respect: 1, standing: 'neutral' }
    base.world.rels.sofia = { met: true, affinity: 1, respect: 1, standing: 'neutral' }
    let cursor = structuredClone(base)
    for (const later of ['teleport', 'skyline'] as const) {
      cursor = reduce(CONTENT, reduce(CONTENT, cursor, { t: 'surrender' }), { t: 'foundNext' })
      expect(cursor.company.id).toBe(later)
      for (const f of FILLERS) {
        if (f.id !== 'f_flats_postcard' && /laundromat|delgado|flats|garage|shuttle/i.test(f.text)) {
          expect(canFire(f.id, cursor), `${f.id} leaked into ${later}`).toBe(false)
        }
      }
      expect(canFire('f_priya_check', cursor), `f_priya_check leaked into ${later}`).toBe(false)
    }
    const gone = structuredClone(base)
    gone.company.flags.sofia_gone = true
    gone.company.flags.blamed_cass = true
    gone.company.flags.priya_waitlist = true
    expect(canFire('f_sofia_rig', gone)).toBe(false)
    expect(canFire('f_sofia_commits', gone)).toBe(false)
    expect(canFire('f_operator_hands', gone)).toBe(false)
    expect(canFire('f_priya_check', gone)).toBe(false)
  })
})
