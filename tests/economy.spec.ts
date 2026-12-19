import { describe, expect, it } from 'vitest'
import { CONTENT } from '../src/content/world'
import { applyEffects } from '../src/engine/effects'
import { newGame } from '../src/engine/reduce'
import { netBurn, runwayWeeks } from '../src/engine/types'
import { eliteBot, greedyBot, randomBot } from './sim/bots'
import { IPO_ROAD, WITNESS_ROADS, witness } from './sim/roads'
import { playBiography, type RunResult } from './sim/run'

function sweep(policy: typeof randomBot | typeof greedyBot | typeof eliteBot, seeds: number[]): RunResult[] {
  return seeds.map((s) => playBiography(CONTENT, s, policy))
}

describe('derived-number math', () => {
  it('runway = treasury / net burn', () => {
    const st = newGame(CONTENT, 1)
    st.company.treasury = 120000
    st.company.weeklyBurn = 3800
    st.company.weeklyRevenue = 0
    expect(netBurn(st.company)).toBe(3800)
    expect(runwayWeeks(st.company)).toBeCloseTo(31.58, 1)
    // profitable company: runway is infinite
    st.company.weeklyRevenue = 5000
    expect(runwayWeeks(st.company)).toBe(Infinity)
  })

  it('stake grants dilute post-money: everyone scales by (100-x)/100', () => {
    const st = newGame(CONTENT, 1)
    applyEffects(st, [
      { e: 'stake', who: 'priya', d: 2 },
      { e: 'stake', who: 'tomas', d: 1 },
      { e: 'stake', who: 'june', d: 8 },
    ])
    // Sequential post-money grants compound: each grant scales everyone by (100-x)/100.
    const pct = (who: string) => st.company.capTable.find((s) => s.who === who)?.pct ?? -1
    expect(pct('june')).toBeCloseTo(8, 5)
    expect(pct('tomas')).toBeCloseTo(1 * 0.92, 5)
    expect(pct('priya')).toBeCloseTo(2 * 0.99 * 0.92, 5)
    expect(pct('founder')).toBeCloseTo(100 * 0.98 * 0.99 * 0.92, 5)
    const total = st.company.capTable.reduce((s, x) => s + x.pct, 0)
    expect(total).toBeCloseTo(100, 5)
  })
})

describe('monte carlo biography sweep', () => {
  const random = sweep(randomBot, Array.from({ length: 600 }, (_, i) => i + 1))
  const greedy = sweep(greedyBot, Array.from({ length: 200 }, (_, i) => i + 1))
  const elite = sweep(eliteBot, Array.from({ length: 200 }, (_, i) => i + 1))
  const all = [...random, ...greedy, ...elite]

  it('every biography completes without abort or violation', () => {
    for (const r of all) {
      expect(r.aborted, `seed ${r.seed} aborted`).toBe(false)
      expect(r.violations, `seed ${r.seed}: ${r.violations.join('; ')}`).toEqual([])
      expect(r.chapters.length).toBe(3)
    }
  })

  it('biographies run a sane number of epochs', () => {
    const epochs = all.map((r) => r.epochs).sort((a, b) => a - b)
    const median = epochs[Math.floor(epochs.length / 2)]
    expect(median).toBeGreaterThan(12)
    expect(median).toBeLessThan(900)
  })

  it('names a witness route for every ending in each chapter', () => {
    for (const chapter of Object.values(CONTENT.chapters)) {
      const named = WITNESS_ROADS.filter((r) => r.company === chapter.id).map((r) => r.ending)
      expect(new Set(named)).toEqual(new Set(chapter.endings.map((e) => e.id)))
    }
  })

  it.each(WITNESS_ROADS)('$company reaches $ending via $via', ({ company, ending, via, prefs }) => {
    const policy = witness(prefs)
    const hits = [3, 11, 29].some((seed) => {
      let tookRoute = false
      const life = playBiography(CONTENT, seed, (ctx, rng) => {
        const index = policy(ctx, rng)
        if (!ctx.prompts && `${ctx.st.company.queue[0]}/${index}` === via) tookRoute = true
        return index
      })
      expect(life.violations).toEqual([])
      expect(life.chapters).toHaveLength(3)
      return tookRoute && life.chapters.some((c) => c.id === company && c.endingId === ending)
    })
    expect(hits).toBe(true)
  })

  it('the bell has one golden door: no grounding, no IPO — even on an otherwise perfect road', () => {
    // Same elite road, but the accident is settled quietly instead of grounding
    // the fleet. The transparent gate at the pricing call must hold shut.
    const NO_GROUND = IPO_ROAD.map((re) =>
      re.source.includes('Ground the fleet') ? /Pay a \$90,000 private settlement/ : re,
    )
    for (const seed of [3, 11, 29]) {
      const r = playBiography(CONTENT, seed, witness(NO_GROUND))
      const h = r.chapters.find((c) => c.id === 'hyperchute')
      expect(h?.endingId, `seed ${seed} rang the bell without grounding the fleet`).not.toBe('triumph_ipo')
    }
  })

  it('the panic counter works and panic happens somewhere', () => {
    expect(all.every((r) => Number.isInteger(r.panics) && r.panics >= 0)).toBe(true)
    expect(all.reduce((s, r) => s + r.panics, 0)).toBeGreaterThan(0)
  })
})

it('matches every route preference to a current choice label', () => {
  const labels = Object.values(CONTENT.chapters).flatMap(ch => ch.scenes.flatMap(s => s.choices.map(c => c.label)))
  for (const road of WITNESS_ROADS) for (const pref of road.prefs) {
    expect(labels.some(label => pref.test(label)), String(pref)).toBe(true)
  }
})

it('grants the percentage quoted on every equity choice', () => {
  for (const ch of Object.values(CONTENT.chapters)) for (const scene of ch.scenes) {
    for (const choice of scene.choices) {
      const pct = choice.label.match(/(\d+(?:\.\d+)?)%/)
      if (!pct) continue
      expect(choice.effects.some(e => e.e === 'stake' && e.d === Number(pct[1])), scene.id + ' ' + choice.label).toBe(true)
    }
  }
})
