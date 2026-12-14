/**
 * Determinism law: same seed + same actions => byte-identical trace.
 * Purity law: reduce never mutates its input state.
 */
import { describe, expect, it } from 'vitest'
import { CONTENT } from '../src/content/world'
import { newGame, reduce, visibleChoices, visiblePrompts } from '../src/engine/reduce'
import { Rng } from '../src/engine/rng'
import type { Action, GameState } from '../src/engine/types'

function nextAction(st: GameState, rng: Rng): Action {
  if (st.phase === 'epilogue') return { t: 'foundNext' }
  const prompts = visiblePrompts(CONTENT, st)
  return prompts.length
    ? { t: 'confront', step: st.company.negotiation?.prompts.length ?? 0, prompt: rng.pick(prompts) }
    : { t: 'choose', index: rng.pick(visibleChoices(CONTENT, st)) }
}

function play(seed: number): string {
  let st = newGame(CONTENT, seed)
  const rng = new Rng((seed ^ 0x51ed270b) >>> 0)
  while (st.phase !== 'complete') {
    st = reduce(CONTENT, st, nextAction(st, rng))
  }
  return JSON.stringify(st)
}

describe('determinism', () => {
  it.each([1, 7, 987654321])('seed %i replays byte-identically', (seed) => {
    expect(play(seed)).toBe(play(seed))
  })

  it('the requested game seed changes the deal even with identical player actions', () => {
    const deals = new Set<string>()
    for (let seed = 1; seed <= 20; seed++) {
      let st = newGame(CONTENT, seed)
      expect(st.seed).toBe(seed)
      for (let i = 0; i < 5; i++) st = reduce(CONTENT, st, { t: 'choose', index: 0 })
      deals.add(st.company.queue.join(','))
    }
    expect(deals.size).toBeGreaterThan(1)
  })

  it('reduce is pure — input state untouched by every transition', () => {
    let input: GameState = newGame(CONTENT, 42)
    const rng = new Rng(1)
    for (let i = 0; input.phase !== 'complete'; i++) {
      const before = JSON.stringify(input)
      const next = reduce(CONTENT, input, nextAction(input, rng))
      expect(next.revision).toBe(i + 1)
      expect(JSON.stringify(input), `transition ${i} mutated its input`).toBe(before)
      input = next
    }
  })
})
