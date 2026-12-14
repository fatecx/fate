import { describe, expect, it } from 'vitest'
import { playAudit } from '../scripts/sim/playAudit'
import { advance, byId, byStep, cast, chapters, entries, replay } from '../scripts/map/model'
import audit from '../sim/audit.json'

describe('Fate Studio', () => {
  it('indexes each scene and ending once with a usable cast and chapter order', () => {
    expect(entries.length).toBe(audit.summary.scenes.total + audit.summary.endings.total)
    expect(byId.size).toBe(entries.length)
    expect(byStep.size).toBe(entries.length)
    expect(new Set(entries.flatMap(n => n.people))).toEqual(new Set(cast.map(c => c.id)))
    for (const n of entries) {
      expect(n.title).toBeTruthy()
      if (!n.scene) continue
      expect(n.chapter.scenes[n.index]).toBe(n.scene)
      for (const option of n.scene.choices) {
        if (option.goto) expect(byId.has(n.chapter.id + ':' + option.goto)).toBe(true)
        for (const f of option.effects) {
          if (f.e === 'end') expect(byId.has(n.chapter.id + ':end:' + f.ending)).toBe(true)
        }
      }
    }
  })

  it('reconstructs each recorded life and the exact position of every preview', () => {
    const all = new Set(Object.values(audit.witnesses).flatMap(Object.values))
    const seen = new Set<string>()
    for (const seed of all) {
      const route: string[] = []
      const expected = playAudit(seed, (group,key) => {
        if (group === 'choices' || group === 'prompts' || group === 'endings') route.push(key)
      })
      const steps = replay(seed, route)
      for (const { item, key } of steps) {
        seen.add(seed + ':' + key)
        if (item.scene) seen.add(seed + ':' + item.scene.id)
      }
      const last = steps.at(-1)!
      expect(last.item.chapter).toBe(chapters.at(-1))
      expect(advance(last.state,last.index)).toEqual(expected)
    }
    for (const group of ['choices','prompts','scenes','endings'] as const) {
      for (const [key,seed] of Object.entries(audit.witnesses[group])) {
        expect(seen.has(seed + ':' + key), key).toBe(true)
      }
    }
  }, 30_000)

  it('rejects stale or truncated paths instead of opening a different scene', () => {
    expect(() => replay(1, ['h_entry/0'])).toThrow('Route out of date')
    expect(() => replay(1, ['h_seedling/0'])).toThrow('Incomplete route')
  })
})
