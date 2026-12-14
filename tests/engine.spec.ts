import { describe, expect, it } from 'vitest'
import { CONTENT } from '../src/content/world'
import { applyEffects } from '../src/engine/effects'
import {
  getScene, negotiationBeforeAnswer, negotiationStep, newGame, reduce, visibleChoices, visiblePrompts,
} from '../src/engine/reduce'
import { normalizeSave } from '../src/engine/save'
import type { CompanyId, GameState } from '../src/engine/types'

function at(id: string, company: CompanyId = 'hyperchute'): GameState {
  const st = newGame(CONTENT, 7)
  st.company.id = company
  st.company.queue = [id]
  return st
}

const choose = (st: GameState, index = 0) => reduce(CONTENT, st, { t: 'choose', index })
const reply = (st: GameState, step: number, prompt = 0) => reduce(CONTENT, st, { t: 'confront', step, prompt })

describe('negotiation progress', () => {
  it('a save resumes after the paid answer, with the next pull applied exactly once', () => {
    const st = at('h_june_term')
    const scene = getScene(CONTENT, 'hyperchute', 'h_june_term')
    expect(visiblePrompts(CONTENT, st)).toEqual([0, 1, 2])
    expect(() => reply(st, 0, 3)).toThrow(/locked/)
    expect(() => reply(st, 1)).toThrow(/order/)
    expect(() => choose(st)).toThrow(/unfinished/)
    st.company.flags.lawyer_ally = true
    expect(negotiationBeforeAnswer(st, scene)).toBe(0)
    const loaded: GameState = JSON.parse(JSON.stringify(reply(st, 0, 3)))
    expect(loaded.company.negotiation?.prompts).toEqual([3])
    expect(negotiationStep(loaded, scene)).toBe(1)
    expect(negotiationBeforeAnswer(loaded, scene)).toBe(1)
    expect(loaded.revision).toBe(1)
    expect(() => reply(loaded, 0, 3)).toThrow(/order/)
    expect(() => choose(loaded)).toThrow(/unfinished/)
    const done = reply(loaded, 1)
    expect(done.company.negotiation?.prompts).toEqual([3, 0])
    expect(negotiationBeforeAnswer(done, scene)).toBe(2)
    expect(visiblePrompts(CONTENT, done)).toEqual([])
    const signed = choose(done)
    expect(signed.company.negotiation).toBeUndefined()
    expect(signed.history[0].prompts).toEqual([3, 0])
    expect(signed.company.flags.neg_h_june_term).toBe(2)
    expect(signed.revision).toBe(3)
  })

  it('honors a legacy bar without inventing past replies or granting their rewards again', () => {
    const st = choose(newGame(CONTENT, 11))
    delete st.revision
    st.company.queue = ['h_june_term']
    st.company.flags.neg_h_june_term = -2
    expect(visiblePrompts(CONTENT, st)).toEqual([])
    expect(visibleChoices(CONTENT, st)).toEqual([2, 3])
    expect(() => reply(st, 0)).toThrow(/order/)
    expect(choose(st, 3).revision).toBe(st.history.length + 1)
  })

  it('restores the two pre-bar funding offers from their original room outcomes', () => {
    for (const [id, prefix] of [['h_june_term', 'seed'], ['h_series_a', 'a']]) {
      const st = at(id)
      delete st.revision
      expect(visiblePrompts(CONTENT, normalizeSave(st, CONTENT)).length).toBeGreaterThan(0)
      st.company.flags[prefix + '_room_shaken'] = true
      const shaken = normalizeSave(st, CONTENT)
      expect(visibleChoices(CONTENT, shaken)).toEqual([0, 2])
      st.company.flags[prefix + '_room_lost'] = true
      const lost = normalizeSave(st, CONTENT)
      expect(visibleChoices(CONTENT, lost)).toEqual([2, 3])
      expect(normalizeSave(lost, CONTENT)).toEqual(lost)
      st.company.flags['neg_' + id] = 1
      expect(visibleChoices(CONTENT, normalizeSave(st, CONTENT))).toEqual([0, 1, 2])
    }
  })

  it('allows a compromise after dilution even when Sofia left and Tomás never joined', () => {
    const st = at('h_board')
    st.company.capTable = [{ who: 'founder', pct: 53.24 }, { who: 'june', pct: 46.76 }]
    st.company.flags.sofia_gone = true
    expect(visiblePrompts(CONTENT, st)).toEqual([0, 1, 2])
    const draw = reply(reply(st, 0, 0), 1, 1)
    expect(draw.company.flags.neg_h_board).toBe(0)
    expect(visibleChoices(CONTENT, draw)).toEqual([1, 3])
    expect(visibleChoices(CONTENT, reply(reply(st, 0, 2), 1, 2))).toEqual([1])
  })

  it('every reply pair leaves a legal decision and each negotiation changes the terms', () => {
    for (const ch of Object.values(CONTENT.chapters)) {
      for (const scene of ch.scenes) {
        if (!scene.confrontation) continue
        const st = at(scene.id, ch.id)
        applyEffects(st, [{ e: 'meet', who: 'priya' }])
        st.company.flags = {
          lawyer_ally: true, sofia_resolved: true, verge_loi: true, farrokh_stays: true, marcus_alliance: true,
        }
        let paths = [st]
        for (const [step, beat] of scene.confrontation.entries()) {
          paths = paths.flatMap((state) => {
            expect(visibleChoices(CONTENT, state), scene.id).toEqual([])
            const responses = visiblePrompts(CONTENT, state)
            expect(responses, scene.id).toHaveLength(beat.prompts.length)
            return responses.map((prompt) => reply(state, step, prompt))
          })
        }
        const offers = new Set<string>()
        for (const path of paths) {
          const legal = visibleChoices(CONTENT, path)
          expect(legal.length, scene.id).toBeGreaterThan(0)
          offers.add(legal.join(','))
          expect([-2, -1, 0, 1, 2]).toContain(path.company.flags[`neg_${scene.id}`])
        }
        expect(offers.size, scene.id).toBeGreaterThan(1)
      }
    }
  })
})

describe('chapter continuity', () => {
  it('keeps emergency credit only when the Series A decision leaves under eight weeks of cash', () => {
    const st = at('h_series_a')
    st.epoch = 66
    Object.assign(st.company, { treasury: 70_000, weeklyBurn: 10_000, weeklyRevenue: 0 })
    st.company.queue.push('h_plastic')
    const strong = reply(reply(st, 0), 1)
    const weak = reply(reply(st, 0, 2), 1, 2)
    for (const funded of [choose(strong, 0), choose(strong, 1), choose(weak, 3)]) {
      expect(funded.company.queue).toEqual(['h_b_after_a'])
      expect(funded.company.seen).not.toContain('h_plastic')
    }
    for (const offer of [strong, weak]) {
      expect(choose(offer, 2).company.queue).toEqual(['h_b_after_indep', 'h_plastic'])
    }

    const wired = choose(strong, 1)
    const waiting = structuredClone(wired)
    waiting.company.queue.push('h_plastic')
    expect(normalizeSave(waiting, CONTENT)).toEqual(wired)
    // The old app could already be on the cards, the only remaining draw that week.
    const stale = choose(waiting)
    expect(stale.company.queue).toEqual(['h_plastic'])
    const restored = normalizeSave(stale, CONTENT)
    expect(restored).toEqual(choose(wired))
    expect(normalizeSave(restored, CONTENT)).toEqual(restored)
    expect(stale.company.queue).toEqual(['h_plastic'])
    expect(restored.history).toEqual(stale.history)
    expect(restored.revision).toBe(stale.revision)

    // Raising earlier never buys permanent immunity. The boundary is strict.
    stale.company.treasury = 80_000
    expect(normalizeSave(stale, CONTENT).company.queue).not.toContain('h_plastic')
    stale.company.treasury--
    expect(normalizeSave(stale, CONTENT)).toBe(stale)
    expect(choose(stale, 0).company.flags.maxed_cards).toBe(true)
  })

  it('drops only funded emergencies and their timers across all three companies', () => {
    for (const ch of Object.values(CONTENT.chapters)) for (const scene of ch.scenes) {
      const { when } = scene
      if (scene.priority || !when) continue
      const test = (when.k === 'all' ? when.of : [when]).find(p => p.k === 'runway' && p.cmp === 'lt')
      if (test?.k !== 'runway') continue
      const st = at(scene.id, ch.id)
      const c = st.company
      Object.assign(c, { treasury: test.v * 10_000, weeklyBurn: 10_000, weeklyRevenue: 0 })
      c.queue.push(ch.entry)
      c.fuses = c.queue.map(sceneId => ({ sceneId, expiresEpoch: 7 }))
      const clean = normalizeSave(st, CONTENT)
      expect(clean.company.queue, scene.id).toEqual([ch.entry])
      expect(clean.company.fuses).toEqual([c.fuses[1]])
      expect(clean.seed).toBe(st.seed)
      expect(clean.epoch).toBe(st.epoch)
      c.treasury--
      expect(normalizeSave(st, CONTENT)).toBe(st)
    }
  })

  it('clears an answered fuse while still enforcing an unanswered deadline', () => {
    const st = at('h_b_papered')
    st.company.fuses = ['h_b_papered', 'h_viral'].map((sceneId) => ({ sceneId, expiresEpoch: 1 }))
    const next = choose(st)
    expect(next.company.flags['late:h_b_papered']).toBeUndefined()
    expect(next.company.flags['late:h_viral']).toBe(true)
    expect(next.company.queue[0]).toBe('h_viral')
    expect(next.company.stress).toBe(st.company.stress + 1 + 8)
  })

  it('drops stale emergencies after a bridge and preserves an explicit early follow-on', () => {
    const st = at('h_insolvency')
    st.company.treasury = -1_000
    st.company.queue.push('h_last_fifteen', 'h_plastic', 'h_b_after_pricewar')
    st.company.fuses.push({ sceneId: 'h_plastic', expiresEpoch: 2 })
    const rescued = choose(st)
    expect(rescued.company.queue).toEqual(['h_b_after_pricewar'])
    expect(rescued.company.fuses).toEqual([])
    expect(choose(rescued).company.queue[0]).toBe('h_couriers')
  })

  it('retains a forced early scene across a burnout interruption', () => {
    const st = at('h_burnout')
    st.company.queue.push('h_couriers')
    st.company.flags.burnout_open = true
    st.company.stress = 100
    expect(choose(st).company.queue[0]).toBe('h_couriers')
  })

  it('records the reason for a forced closure without mislabeling a voluntary exit', () => {
    const st = at('h_insolvency')
    st.company.flags.insolvency_open = true
    st.company.treasury = -42_000
    expect(choose(st).company.closureReason).toBe('insolvency')
    expect(choose(st, 3).company.closureReason).toBeUndefined()
    st.company.treasury = -1_000
    st.company.stress = 88
    st.company.seen.push('h_burnout')
    st.company.flags.burnout_open = true
    const closed = choose(st)
    expect(closed.phase).toBe('epilogue')
    expect(closed.company.closureReason).toBe('burnout')
    expect(reduce(CONTENT, closed, {t:'foundNext'}).company.closureReason).toBeUndefined()
  })

  it('a founder who never met Marcus can enter the Skyline story after two immediate closures', () => {
    let st = newGame(CONTENT, 7)
    for (let i = 0; i < 2; i++) {
      st = reduce(CONTENT, st, { t: 'surrender' })
      st = reduce(CONTENT, st, { t: 'foundNext' })
    }
    expect(st.world.rels.marcus).toBeUndefined()
    for (let i = 0; i < 6; i++) st = choose(st)
    expect(st.company.seen).toContain('s_proof')
    expect(st.world.rels.marcus.met).toBe(true)
  })
})

describe('cap table continuity', () => {
  it.each([30, 40, 50])('retires all of Omid’s diluted %i%% stake at the agreed price', (pct) => {
    const st = at('t_farrokh_break', 'teleport')
    st.company.treasury = 900_000
    applyEffects(st, [{ e: 'stake', who: 'farrokh', d: pct }, { e: 'stake', who: 'june', d: 12 }])
    const next = choose(st, 1)
    expect(next.company.treasury).toBe(500_000)
    const [founder, june] = next.company.capTable
    expect(next.company.capTable.map((s) => s.who)).toEqual(['founder', 'june'])
    expect(founder.pct + june.pct).toBeCloseTo(100)
    expect(founder.pct / june.pct).toBeCloseTo((100 - pct) * 0.88 / 12)
  })

  it('repairs old timers and incomplete buyouts once, without changing the original save', () => {
    const st = at('t_b_farrokh_leaves', 'teleport')
    st.company.capTable = [{ who: 'founder', pct: 50 }, { who: 'farrokh', pct: 30 }]
    st.company.seen.push('t_farrokh_break')
    st.company.fuses = ['t_farrokh_break', 't_jonah'].map((sceneId) => ({ sceneId, expiresEpoch: 3 }))
    st.history.push({ scene: 't_farrokh_break', choice: 1, label: 'Buy out', epoch: 0 })
    const repaired = normalizeSave(st)
    expect(repaired.company.capTable).toEqual([{ who: 'founder', pct: 100 }])
    expect(repaired.company.fuses).toEqual([st.company.fuses[1]])
    expect(repaired.revision).toBe(st.revision)
    expect(st.company.capTable).toHaveLength(2)
    expect(st.company.fuses).toHaveLength(2)
    expect(normalizeSave(repaired)).toBe(repaired)
  })
})

it('restores older cast and badge history in order without replaying economic or relationship effects', () => {
  const st = at('s_entry', 'skyline')
  delete st.revision
  st.history = [
    { scene: 'h_poach_sofia', choice: 2, label: '', epoch: 64 },
    { scene: 'h_ipo_road', choice: 0, label: '', epoch: 146 },
    { scene: 't_sofia_return', choice: 0, label: '', epoch: 322 },
    { scene: 't_jonah', choice: 0, label: '', epoch: 350 },
    { scene: 't_coup_win', choice: 1, label: '', epoch: 375 },
  ]
  const fixed = normalizeSave(st, CONTENT)
  expect(fixed.world.flags).toEqual({ rang_bell: true, jonah_dead: true, coup_survived: true })
  expect(fixed.company).toEqual(st.company)
  expect(fixed.world.rels).toEqual(st.world.rels)
  expect(fixed.ledger).toEqual(st.ledger)
  expect(normalizeSave(fixed, CONTENT)).toEqual(fixed)
})
