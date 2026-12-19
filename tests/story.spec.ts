import { describe, expect, it } from 'vitest'
import { CONTENT } from '../src/content/world'
import { applyEffects } from '../src/engine/effects'
import { resolveScene } from '../src/engine/live'
import { evalPred } from '../src/engine/predicates'
import { choiceLegal, getScene, newGame, reduce } from '../src/engine/reduce'
import type { CompanyId, GameState } from '../src/engine/types'

function start(company: CompanyId) {
  let st = newGame(CONTENT, 42)
  while (st.company.id !== company) {
    st = reduce(CONTENT, st, { t: 'surrender' })
    st = reduce(CONTENT, st, { t: 'foundNext' })
  }
  return st
}

// Inspect the authored choice effects independently of the weekly scene draw.
function answer(st: GameState, scene: string, index: number) {
  const choice = getScene(CONTENT, st.company.id, scene).choices[index]
  applyEffects(st, choice.effects)
}

function earned(st: GameState, badge: string) {
  const def = CONTENT.chapters[st.company.id].achievements!.find(a => a.id === badge)!
  return evalPred(def.when, st)
}

describe('Hyperchute', () => {
  it('quotes the real weekly cost of every Sofia contract', () => {
    const scene = getScene(CONTENT, 'hyperchute', 'h_sofia_hire')
    for (const choice of scene.choices) {
      const st = start('hyperchute')
      const before = st.company.weeklyBurn
      applyEffects(st, choice.effects)
      expect(choice.label).toContain('$' + (st.company.weeklyBurn - before).toLocaleString('en-US'))
      expect(choice.label).toMatch(/week/)
    }
  })

  it('offers the last fifteen dollars before the bank account hits zero', () => {
    const st = start('hyperchute')
    const when = getScene(CONTENT, 'hyperchute', 'h_last_fifteen').when!
    Object.assign(st.company, { treasury: 999, weeklyBurn: 1200, weeklyRevenue: 200 })
    expect(evalPred(when, st)).toBe(true)
    st.company.treasury++
    expect(evalPred(when, st)).toBe(false)
  })

  it('prices control at the table and lets the independent veto a personal job deal', () => {
    const board = getScene(CONTENT, 'hyperchute', 'h_board')
    const offer = getScene(CONTENT, 'hyperchute', 'h_offer')
    for (const pct of [54.9, 55, 71.1]) for (const score of [-2, -1, 0, 1, 2]) {
      const st = start('hyperchute')
      st.company.capTable = [{ who: 'founder', pct }, { who: 'june', pct: 100 - pct }]
      st.company.flags.neg_h_board = score
      applyEffects(st, [{ e: 'rel', who: 'marcus', aff: 1 }])
      const legal = board.choices.map(c => choiceLegal(st, c))
      expect(legal).toEqual([score > 0, true, pct >= 55 && score < 0, score === 0])
      for (const [i, allowed] of legal.entries()) {
        if (!allowed) continue
        const signed = structuredClone(st)
        answer(signed, 'h_board', i)
        expect(signed.company.flags.control).toBe(i === 1 ? 'shared' : 'founder')
        expect(offer.choices.map(c => choiceLegal(signed, c))).toEqual([true, i !== 1, true])
        if (i === 2) {
          expect(signed.world.reputation).toBeLessThan(st.world.reputation)
          expect(signed.company.stress).toBeGreaterThan(st.company.stress)
          expect(signed.world.rels.june.affinity).toBeLessThan(0)
        }
      }
    }
  })

  it('distinguishes surrender, a fractional majority and the Series A rescue', () => {
    const st = start('hyperchute')
    const closed = reduce(CONTENT, st, { t: 'surrender' })
    expect(earned(closed, 'majority_founder')).toBe(false)
    expect(earned(closed, 'never_saved')).toBe(false)
    answer(st, 'h_offer', 2)
    st.company.capTable[0].pct = 64.9
    expect(earned(st, 'majority_founder')).toBe(false)
    st.company.capTable[0].pct = 65
    expect(earned(st, 'majority_founder')).toBe(true)
    expect(earned(st, 'never_saved')).toBe(true)

    const rescued = start('hyperchute')
    answer(rescued, 'h_series_a', 3)
    for (const id of ['h_b_after_a', 'h_board']) {
      const scene = resolveScene(getScene(CONTENT, 'hyperchute', id), rescued)
      expect(JSON.stringify(scene)).not.toMatch(/Sandhill|\$2M|two million/i)
    }
    answer(rescued, 'h_offer', 0)
    expect(earned(rescued, 'never_saved')).toBe(false)
  })
})

describe('Closing terms', () => {
  it('makes Hale and Rashid offer exactly the concessions the founder earned', () => {
    for (const [chapter, id, flag, line] of [
      ['teleport', 't_hale_terms', 'delay_named', 'I can get you the fifth seat'],
      ['skyline', 's_aurelia_b', 'asked_rashid', 'I’ll cross it out'],
    ] as const) {
      const scene = getScene(CONTENT, chapter, id)
      for (const prepared of [false, true]) for (const score of [-2, -1, 0, 1, 2]) {
        const st = start(chapter)
        st.company.flags[flag] = prepared
        st.company.flags['neg_' + id] = score
        const earned = score === 2 || (prepared && score >= 0)
        expect(choiceLegal(st, scene.choices[0])).toBe(earned)
        expect(resolveScene(scene, st).prose.includes(line)).toBe(earned)
      }
    }
  })
})

describe('Teleport', () => {
  it('uses the board clause first and needs a prior introduction only to fight Hale', () => {
    const seat = getScene(CONTENT, 'teleport', 't_indep_seat')
    for (const met of [false, true]) for (const clause of [false, true]) {
      const st = start('teleport')
      if (met) applyEffects(st, [{ e: 'meet', who: 'priya' }])
      st.company.flags.indep_yours = clause
      for (const score of [-2, -1, 0, 1, 2]) {
        st.company.flags.neg_t_indep_seat = score
        expect(seat.choices.map(c => choiceLegal(st, c))).toEqual([clause, met && !clause && score <= 0, true, score > 0])
      }
    }
  })

  it('trades half the bonus for Priya and gives a strong appeal a chance to flip the vote', () => {
    const st = start('teleport')
    const cash = st.company.treasury
    st.company.flags.neg_t_indep_seat = 1
    answer(st, 't_indep_seat', 3)
    expect(st.company.treasury).toBe(cash + 125_000)
    expect(st.company.flags.indep_priya).toBe(true)
    const handover = getScene(CONTENT, 'teleport', 't_coup_move').choices[1]
    const appeal = getScene(CONTENT, 'teleport', 't_coup_vote').choices[2]
    for (const score of [-2, -1, 0, 1, 2]) {
      st.company.flags.neg_t_coup_move = score
      expect(choiceLegal(st, handover)).toBe(score >= 0)
      expect(choiceLegal(st, appeal)).toBe(score > 0)
      st.company.flags.aleph_raw = true
      expect(choiceLegal(st, appeal)).toBe(true)
      delete st.company.flags.aleph_raw
    }
    applyEffects(st, [{ e: 'rel', who: 'aleph', resp: 2 }])
    answer(st, 't_coup_move', 0)
    const count = getScene(CONTENT, 'teleport', 't_coup_win').when!
    expect(evalPred(count, st)).toBe(false)
    answer(st, 't_coup_vote', 2)
    expect(evalPred(count, st)).toBe(true)
  })

  it('allows exactly one shoebox scene for each answer to the call', () => {
    for (const index of [0, 1, 2]) {
      const st = start('teleport')
      st.epoch += 110
      st.company.seen.push('t_father_call')
      answer(st, 't_father_call', index)
      const ids = ['t_father_death', 't_father_death_seen']
      const eligible = ids.filter(id => evalPred(getScene(CONTENT, 'teleport', id).when!, st))
      expect(eligible).toEqual([ids[index === 2 ? 0 : 1]])
      answer(st, eligible[0], 0)
      expect(st.world.rels.father.met).toBe(true)
      expect(st.world.flags.father_gone).toBe(true)
    }
  })
})

describe('Skyline', () => {
  it('prices the same $2.1B wire against access, reporting and actual dilution', () => {
    const room = getScene(CONTENT, 'skyline', 's_aleph_anchor')
    for (const score of [-2, -1, 0, 1, 2]) {
      const st = start('skyline')
      st.company.flags.neg_s_aleph_anchor = score
      const legal = room.choices.map(c => choiceLegal(st, c))
      expect(legal).toEqual([true, score === 0, true, score > 0])
      for (const [i, allowed] of legal.entries()) {
        if (!allowed) continue
        const signed = structuredClone(st)
        answer(signed, room.id, i)
        expect(signed.company.treasury - st.company.treasury).toBe(i === 2 ? 0 : 2_100_000_000)
        const shares = signed.company.capTable.find(h => h.who === 'aleph')
        expect(shares?.pct ?? 0).toBe(i === 2 ? 0 : i === 3 ? 12 : 14)
      }
    }
  })

  it('offers a fare veto only with support and a regulatory concession on a loss', () => {
    const room = getScene(CONTENT, 'skyline', 's_treaty_vote')
    for (const score of [-2, -1, 0, 1, 2]) {
      const st = start('skyline')
      Object.assign(st.company.flags, { neg_s_treaty_vote: score, marcus_alliance: true })
      st.company.queue = [room.id]
      expect(room.choices.map(c => choiceLegal(st, c))).toEqual([score >= 0, true, score > 0, score < 0])
      if (score > 0) {
        for (const index of [1, 2]) {
          const vote = reduce(CONTENT, st, { t: 'choose', index })
          expect(vote.company.queue[0]).toBe('s_vote_count')
          expect(vote.company.flags.s_transparent).toBeUndefined()
          const tally = getScene(CONTENT, 'skyline', 's_vote_count')
          expect(tally.choices.map(c => choiceLegal(vote, c))).toEqual([index === 2, index === 1])
        }
      }
    }
  })
})

describe('Decisions and achievements', () => {
  it('carries the first half of both two-chapter achievements into the next company', () => {
    for (const [company, before, after, badge] of [
      ['hyperchute', 'h_ipo_road', 't_listing', 'second_bell'],
      ['teleport', 't_coup_win', 's_vote_count', 'room_held'],
    ] as const) {
      for (const first of [false, true]) {
        let st = start(company)
        if (first) {
          st.company.queue = [before]
          st.company.flags = { transparent: true, vote_called: true, june_seat: true, farrokh_stays: true }
          st.world.reputation = 5
          st.ledger.founderScore = 14
          st.company.treasury = 1_000_000
          st = reduce(CONTENT, st, { t: 'choose', index: 0 })
        }
        if (st.phase === 'playing') st = reduce(CONTENT, st, { t: 'surrender' })
        st = reduce(CONTENT, st, { t: 'foundNext' })
        expect(earned(st, badge)).toBe(false)
        answer(st, after, 0)
        expect(earned(st, badge)).toBe(first)
      }
    }
  })

  it('records acceptance only when the founder takes the deal', () => {
    for (const [company, scene, key] of [
      ['hyperchute', 'h_plastic', 'maxed_cards'],
      ['teleport', 't_s_farrokh_loan', 'farrokh_lent'],
      ['teleport', 't_s_pawn_body', 'body_pawned'],
      ['teleport', 't_s_halcyon_consult', 'consulted_enemy'],
      ['skyline', 's_s_guarantee', 'guaranteed_steel'],
      ['skyline', 's_s_sell_shares', 'sold_bridge_rights'],
      ['skyline', 's_s_aurelia_advance', 'aurelia_advance'],
      ['skyline', 's_s_paycut', 'platform_paycut'],
    ] as const) {
      for (const index of [0, 1]) {
        const st = start(company)
        answer(st, scene, index)
        expect(st.company.flags[key] === true, scene).toBe(index === 0)
        if (key === 'platform_paycut') expect(earned(st, 'crew_owners')).toBe(index === 0)
      }
    }
  })

  it('keeps the cable independent on either refusal of Aurelia’s ministry', () => {
    for (const index of [1, 2]) {
      const st = start('skyline')
      st.company.flags.territory_struck = true
      answer(st, 's_citizenship', index)
      expect(earned(st, 'flagless')).toBe(false)
      answer(st, 's_reyes_offer', 1)
      expect(earned(st, 'flagless')).toBe(true)
    }
  })
})

describe('choices carried into later scenes', () => {
  const scene = (st: GameState, id: string) => resolveScene(getScene(CONTENT, st.company.id, id), st)

  it('changes Rosa’s role after automation and again after the union deal', () => {
    const st = start('hyperchute')
    answer(st, 'h_couriers', 2)
    expect(scene(st, 'h_viral').prose).toContain('replaced')
    answer(st, 'h_strike', 0)
    expect(scene(st, 'h_viral').prose).toContain('one of your couriers')
  })

  it('remembers borrowed badges and the earlier meeting with Vance', () => {
    const st = start('teleport')
    answer(st, 't_allin_expo', 2)
    expect(scene(st, 't_expo_demo').leadIn).toContain('borrowed badges')
    expect(scene(st, 't_expo_checks').leadIn).not.toContain('coffee shop')
    applyEffects(st, [{ e: 'meet', who: 'vance' }])
    expect(scene(st, 't_expo_checks').leadIn).toContain('coffee shop')
  })

  it('only mentions Sofia’s emergency stop and the option to blame Cass on the relevant paths', () => {
    const st = start('teleport')
    expect(scene(st, 't_jonah').screens![0].prose).not.toContain('Sofia')
    answer(st, 't_sofia_return', 0)
    expect(scene(st, 't_jonah').screens![0].prose).toContain('Sofia')
    for (const i of [0, 1, 2]) {
      const path = structuredClone(st)
      answer(path, 't_cass_hire', i)
      const log = scene(path, 't_telemetry')
      expect(choiceLegal(path, log.choices[2])).toBe(i === 0)
      expect(log.prose.includes('blame operator error')).toBe(i === 0)
    }
  })

  it('explains how private footage becomes public and why the escort cannot cross the border', () => {
    const st = start('skyline')
    answer(st, 's_proof', 1)
    expect(scene(st, 's_b_famous').prose).toContain('reporter')
    expect(scene(st, 's_b_famous').prose).not.toContain('announcement')
    const escort = scene(st, 's_pirates').choices.findIndex(c => c.effects.some(e => e.e === 'flag' && e.key === 'navy_escort'))
    answer(st, 's_pirates', escort)
    expect(scene(st, 's_blockade').leadIn).toContain('escort ship')
  })
})
