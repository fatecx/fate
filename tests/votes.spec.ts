import { expect, it } from 'vitest'
import { CONTENT } from '../src/content/world'
import { applyEffects } from '../src/engine/effects'
import { evalPred } from '../src/engine/predicates'
import { getScene, newGame } from '../src/engine/reduce'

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

it('the treaty needs the judge and two distinct blocs, with exactly one legal tally', () => {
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
