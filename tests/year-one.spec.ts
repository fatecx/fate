import { expect, it } from 'vitest'
import { YEAR_ONE_CHAPTER } from '../src/content/year-one'
import { CONTENT } from '../src/content/world'
import { getScene, newGame, negotiationStep, reduce, visibleChoices, visiblePrompts } from '../src/engine/reduce'
import { Rng } from '../src/engine/rng'

const edition = { ...CONTENT, chapters: { ...CONTENT.chapters, hyperchute: YEAR_ONE_CHAPTER } }

it('keeps every standalone link in Year One and leaves the full game intact', () => {
  const ids = new Set(YEAR_ONE_CHAPTER.scenes.map(s => s.id))
  expect(ids.has('h_bridge_y2')).toBe(false)
  expect(getScene(CONTENT, 'hyperchute', 'h_act1_close').choices[0].goto).toBe('h_bridge_y2')
  for (const scene of YEAR_ONE_CHAPTER.scenes) {
    for (const choice of scene.choices) {
      if (choice.goto) expect(ids.has(choice.goto), choice.goto).toBe(true)
      for (const effect of choice.effects) {
        if (effect.e === 'end') expect(YEAR_ONE_CHAPTER.endings.some(e => e.id === effect.ending)).toBe(true)
      }
    }
  }
})

it('offers exactly one earned route and the shop in week 52, including after reload', () => {
  const offers = new Set<string>()
  for (let seed = 1; seed <= 500; seed++) {
    const rng = new Rng(seed * 731)
    let st = newGame(edition, seed)
    while (st.phase === 'playing') {
      if (st.history.length > 70) throw new Error('Loop in seed ' + seed)
      const scene = getScene(edition, 'hyperchute', st.company.queue[0])
      const prompts = visiblePrompts(edition, st)
      if (prompts.length) {
        st = reduce(edition, st, { t: 'confront', step: negotiationStep(st, scene), prompt: rng.pick(prompts) })
        continue
      }
      const choices = visibleChoices(edition, st)
      if (scene.id === 'h_last_day') {
        const flags = st.company.flags
        expect(st.epoch).toBe(51)
        if (flags.ghost_signed) expect(flags.ghost_dead, 'Unresolved Vance deal, seed ' + seed).toBe(true)
        const expected = flags.foodbank ? 'food' : flags.grey_market ? 'hearing' : 'medicine'
        const endings = choices.map(index => {
          const result = reduce(edition, JSON.parse(JSON.stringify(st)), { t: 'choose', index })
          expect(result.phase).toBe('epilogue')
          return result.company.endingId
        })
        expect(endings).toEqual(['shop', expected])
        offers.add(expected)
      }
      st = reduce(edition, st, { t: 'choose', index: rng.pick(choices) })
    }
    expect(st.ledger.completed).toHaveLength(1)
    expect(st.chapter).toBe(0)
    expect(st.epoch).toBeLessThanOrEqual(51)
  }
  expect([...offers].sort()).toEqual(['food', 'hearing', 'medicine'])
})
