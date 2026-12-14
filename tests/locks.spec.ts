/**
 * Lock-copy coverage — the class of bug where a locked choice shows raw
 * predicate syntax or a self-contradictory "needs <state you already have>".
 * Every locked choice stays visible; every leaf of every `requires` in ALL
 * content must phrase cleanly in one of two registers (needs / closed).
 * Content cannot ship a gate the UI cannot say.
 */
import { describe, expect, it } from 'vitest'
import { CONTENT } from '../src/content/world'
import { COMPANY_ORDER } from '../src/engine/types'
import type { Pred } from '../src/engine/predicates'
import { getScene, newGame } from '../src/engine/reduce'
import { FLAG_PHRASES, earnedBadge, lockCopy, phraseLeaf } from '../src/app/locks'

function leaves(p: Pred, negate = false): Pred[] {
  switch (p.k) {
    case 'all':
    case 'any':
      return p.of.flatMap((q) => leaves(q, negate))
    case 'not':
      return leaves(p.p, !negate)
    default:
      return [negate ? { k: 'not', p } : p]
  }
}

const name = (id: string): string => CONTENT.characters[id]?.name ?? id

describe('lock copy coverage', () => {
  it('distinguishes an even result and a joint nomination from losing leverage', () => {
    const st = newGame(CONTENT, 3)
    const review = getScene(CONTENT, 'hyperchute', 'h_board').choices[3].requires!
    const appeal = getScene(CONTENT, 'teleport', 't_indep_seat').choices[1].requires!
    st.company.flags.neg_h_board = -1
    st.company.flags.neg_t_indep_seat = 1
    expect(lockCopy(review, st, name).needs).toEqual(['an even result in the negotiation'])
    expect(lockCopy(appeal, st, name).closed).toEqual(['Hale agreed to nominate Priya with you'])
  })

  it('explains the veto even if Marcus would hire the founder', () => {
    const st = newGame(CONTENT, 3)
    st.company.flags.control = 'shared'
    st.world.rels.marcus = { met: true, affinity: 1, respect: 0, standing: 'neutral' }
    const gate = getScene(CONTENT, 'hyperchute', 'h_offer').choices[1].requires!
    expect(lockCopy(gate, st, name)).toEqual({
      closed: ['your independent director vetoed a separate job deal'],
      needs: [],
    })
  })

  it('credits the route that unlocked an option, even when a different route comes first', () => {
    const st = newGame(CONTENT, 1)
    const terms = getScene(CONTENT, 'teleport', 't_hale_terms').choices[0].requires
    st.company.flags.neg_t_hale_terms = 2
    expect(earnedBadge(terms, st, name)).toBe('NEGOTIATION WON')
    st.company.flags.neg_t_hale_terms = 0
    expect(earnedBadge(terms, st, name)).toBeNull()
    st.company.flags.delay_named = true
    expect(earnedBadge(terms, st, name)).toBe('NAMED DELAY')
  })

  it('shows alternative qualifying investments as either route', () => {
    const st = newGame(CONTENT, 1)
    const choices = getScene(CONTENT, 'teleport', 't_hotel_card').choices
    const gate = choices.find((c) => c.requires?.k === 'any')!.requires!
    expect(lockCopy(gate, st, name).needs).toEqual([`${FLAG_PHRASES.june_seat} or ${FLAG_PHRASES.june_angel}`])
  })

  it('every requires-leaf in all content phrases cleanly in fiction', () => {
    for (const chId of COMPANY_ORDER) {
      for (const scene of CONTENT.chapters[chId].scenes) {
        for (const [i, c] of scene.choices.entries()) {
          if (!c.requires) continue
          for (const leaf of leaves(c.requires)) {
            const where = `${chId}/${scene.id}#${i}`
            const copy = phraseLeaf(leaf, name)
            expect(copy.text.length, where).toBeGreaterThan(0)
            expect(['needs', 'closed']).toContain(copy.register)
            expect(
              /flag |company:|world:| = | ≥ | ≤ |!==/.test(copy.text),
              `${where}: raw syntax leaks: "${copy.text}"`,
            ).toBe(false)
          }
        }
      }
    }
  })

  it('positive boolean gate-flags used in requires are covered by FLAG_PHRASES', () => {
    for (const chId of COMPANY_ORDER) {
      for (const scene of CONTENT.chapters[chId].scenes) {
        for (const c of scene.choices) {
          if (!c.requires) continue
          for (const leaf of leaves(c.requires)) {
            if (leaf.k === 'flag' && typeof leaf.v === 'boolean' && leaf.cmp === 'eq' && leaf.v) {
              expect(
                FLAG_PHRASES[leaf.key],
                `${chId}/${scene.id}: gate flag "${leaf.key}" has no fiction phrase — add it to FLAG_PHRASES`,
              ).toBeDefined()
            }
          }
        }
      }
    }
  })
})
