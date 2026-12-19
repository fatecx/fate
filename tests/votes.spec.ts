import { expect, it } from 'vitest'
import { playAudit } from '../scripts/sim/playAudit'
import { CONTENT } from '../src/content/world'
import { applyEffects } from '../src/engine/effects'
import { evalPred } from '../src/engine/predicates'
import { getScene, newGame, reduce, visibleChoices } from '../src/engine/reduce'
import type { GameState } from '../src/engine/types'

// Check the authored outcomes independently of the way the DSL groups its clauses.
it('two allies defeat the coup in exactly one of the two result scenes', () => {
  const scenes = ['t_coup_win','t_coup_loss'].map(id => getScene(CONTENT, 'teleport', id))
  for (let mask = 0; mask < 16; mask++) {
    for (const loyal of ['farrokh_stays','farrokh_mended']) {
      const st = newGame(CONTENT, 3)
      const seats = [1,2,4,8].map(bit => Boolean(mask & bit))
      st.company.flags = { vote_called:true, june_seat:seats[0], [loyal]:seats[1], indep_priya:seats[2] }
      applyEffects(st, [{ e:'rel', who:'aleph', resp:seats[3] ? 3 : 2 }])
      const win = seats.filter(Boolean).length >= 2
      expect(scenes.map(s => evalPred(s.when!,st))).toEqual([win,!win])
    }
  }
})

it('the treaty needs the ambassador and two distinct blocs, with exactly one legal tally', () => {
  const scene = getScene(CONTENT,'skyline','s_vote_count')
  for (let mask = 0; mask < 64; mask++) {
    const st = newGame(CONTENT, 3)
    const votes = [1,2,4,8].map(bit => Boolean(mask & bit))
    const judge = Boolean(mask & 16)
    const compact = Boolean(mask & 32)
    st.company.flags = { marcus_alliance:votes[0], chen_respected:votes[1], s_transparent:votes[2], access_compact:compact }
    applyEffects(st, [
      { e:'rel', who:'aleph', resp:votes[3] ? 4 : 3 },
      { e:'rel', who:'okonkwo', resp:judge ? 2 : 1 },
    ])
    const win = judge && [votes[0], votes[1], votes[2] || compact, votes[3]].filter(Boolean).length >= 2
    expect(scene.choices.map(c => evalPred(c.requires!,st))).toEqual([win,!win])
    expect(scene.choices[win ? 0 : 1].goto).toBe(win ? 's_first_ride' : 's_seizure_terms')
  }
})

// Fork one real decision. Leave every earlier reply, relationship and contract intact.
function decision(seed: number, scene: string) {
  let state: GameState | undefined
  playAudit(seed, () => {}, false, st => {
    if (st.company.queue[0] === scene && visibleChoices(CONTENT, st).length) state = st
  })
  if (!state) throw new Error(`Seed ${seed} missed ${scene}`)
  return state
}

it('the last report can save the founder after Hale reopens a closed file', () => {
  const st = decision(8612, 't_coup_vote')
  expect(st.company.flags.aleph_raw).not.toBe(true)
  expect(st.company.flags.neg_t_coup_move).toBe(1)
  const vote = (index: number) => reduce(CONTENT, st, { t: 'choose', index }).company.queue[0]
  expect(vote(3)).toBe('t_coup_loss')
  expect(vote(2)).toBe('t_coup_win')
})

it.each([[1567, 3], [1086, 2]])('a concession changes the actual treaty result in seed %i', (seed, concession) => {
  const st = decision(seed, 's_treaty_vote')
  const vote = (index: number) => {
    const result = reduce(CONTENT, st, { t: 'choose', index })
    expect(result.company.queue[0]).toBe('s_vote_count')
    expect(result.company.flags.s_transparent).not.toBe(true)
    return visibleChoices(CONTENT, result)
  }
  expect(vote(1)).toEqual([1])
  expect(vote(concession)).toEqual([0])
})
