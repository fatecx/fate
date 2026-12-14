import { describe, expect, it } from 'vitest'
import { CONTENT } from '../src/content/world'
import { resolveScene } from '../src/engine/live'
import { choiceLegal, newGame, reduce } from '../src/engine/reduce'
import {
  buildMemoryToasts,
  buildSceneBeats,
  characterScar,
  contractualPreview,
  resolveTimeoutChoiceIndex,
  splitQuoteAwareSentences,
  traitUnlocked,
} from '../src/app/stage'
import { simHudHtml } from '../src/app/simhud'

describe('dramatic full-bleed stage', () => {
  it('splits sentences without tearing spoken quotes apart', () => {
    const s =
      'She pauses. “Every day you are up here. Machines humming. Don’t you have a job?” You answer calmly.'
    const out = splitQuoteAwareSentences(s)
    expect(out).toEqual([
      'She pauses.',
      '“Every day you are up here. Machines humming. Don’t you have a job?”',
      'You answer calmly.',
    ])
  })

  it('produces non-empty, dialogue-aware beats for every scene across all chapters', () => {
    for (const ch of Object.values(CONTENT.chapters)) {
      for (const sc of ch.scenes) {
        if (sc.kind === 'cutscene') continue
        const speaker = sc.speaker ? CONTENT.characters[sc.speaker] ?? null : null
        const beats = buildSceneBeats(sc, speaker, sc.place ?? null)
        expect(beats.length, `${ch.id}/${sc.id}`).toBeGreaterThan(0)
        for (const b of beats) {
          expect(b.text.trim().length, `${ch.id}/${sc.id}`).toBeGreaterThan(0)
        }
      }
    }
  })

  it('spotlights spoken dialogue in h_seedling and preserves outgoing frame on outcome', () => {
    const sc = CONTENT.chapters.hyperchute.scenes.find((s) => s.id === 'h_seedling')!
    const beats = buildSceneBeats(sc, CONTENT.characters.marisol, 'THE GARAGE', {
      outcome: 'A previous choice landed.',
      prevArtId: 'world_garage',
      prevIsPortrait: false,
    })
    expect(beats[0].kind).toBe('outcome')
    expect(beats[0].artId).toBe('world_garage')
    expect(beats.some((b) => b.kind === 'dialogue' && b.speakerId === 'marisol')).toBe(true)
    expect(beats[beats.length - 1].artId).toBe('marisol')
  })

  it('emits Telltale memory toasts for relationship and equity effects', () => {
    const sc = CONTENT.chapters.hyperchute.scenes.find((s) => s.id === 'h_seedling')!
    const toasts = buildMemoryToasts(sc.choices[0].effects, CONTENT.characters, 'HYPERCHUTE')
    expect(toasts.some((t) => t.headline.includes('1%') && t.headline.includes('HYPERCHUTE'))).toBe(true)
    expect(toasts.some((t) => t.headline.includes('Mrs. Delgado') && t.headline.includes('remember'))).toBe(true)
  })

  it('preserves authored hiddenTrait dossiers across the cast', () => {
    const withTraits = Object.values(CONTENT.characters).filter((c) => !!c.hiddenTrait)
    expect(withTraits.length).toBeGreaterThan(10)
    expect(CONTENT.characters.marisol.hiddenTrait).toContain('bankrolled')
  })

  it('renders live Founder Sim HUD with cap table ownership and stakeholder legend', () => {
    const st = newGame(CONTENT, 42)
    const html = simHudHtml(st, CONTENT.characters, (s) => s)
    expect(html).toContain('BANK')
    expect(html).toContain('CASH FLOW')
    expect(html).toContain('OWNERSHIP')
    expect(html).toContain('100%')
    expect(html).toContain('100% founder-owned')
  })

  it('keeps pre-choice contractual previews free of stress/cred spoilers', () => {
    const sc = CONTENT.chapters.hyperchute.scenes.find((s) => s.id === 'h_accident')!
    const preview = contractualPreview(sc.choices[0].effects)
    expect(preview.money).toBe(-40000)
    expect(preview.rev).toBe(-1500)
    expect('stress' in preview).toBe(false)
    expect('rep' in preview).toBe(false)
  })

  it('resolves crisis timeout choice safely even when preferred index is locked', () => {
    const sc = CONTENT.chapters.hyperchute.scenes.find((s) => s.id === 'h_accident')!
    expect(resolveTimeoutChoiceIndex(sc, [0, 1, 2])).toBe(2)
    expect(resolveTimeoutChoiceIndex(sc, [0, 1])).toBe(1)
    expect(resolveTimeoutChoiceIndex(sc, [])).toBeNull()
  })

  it('veils hiddenTrait until earned and stamps permanent biographical scars on Cast', () => {
    const st = newGame(CONTENT, 42)
    st.world.rels.sofia = { met: true, affinity: 1, respect: 1, standing: 'neutral' }
    expect(traitUnlocked('sofia', st)).toBe(false)
    expect(characterScar('sofia', st)).toBeNull()

    st.world.rels.sofia = { met: true, affinity: 3, respect: 3, standing: 'neutral' }
    expect(traitUnlocked('sofia', st)).toBe(true)

    st.company.flags['sofia_gone'] = true
    expect(characterScar('sofia', st)?.label).toBe('WALKED OUT')
    st.world.rels.nadia = { met: true, affinity: -2, respect: -2, standing: 'hostile' }
    expect(traitUnlocked('nadia', st)).toBe(true)
    expect(characterScar('nadia', st)?.label).toBe('BURNED BRIDGE')
  })

  it('marks flagship high-stakes crisis and reckoning scenes across all three chapters', () => {
    for (const chId of ['hyperchute', 'teleport', 'skyline'] as const) {
      const scenes = CONTENT.chapters[chId].scenes
      const crises = scenes.filter((s) => s.stakes === 'crisis')
      const reckonings = scenes.filter((s) => s.stakes === 'reckoning')
      const confrontations = scenes.filter((s) => (s.confrontation?.length ?? 0) > 0)
      expect(crises.length, `${chId} crises`).toBeGreaterThanOrEqual(3)
      expect(reckonings.length, `${chId} reckonings`).toBeGreaterThanOrEqual(3)
      expect(confrontations.length, `${chId} confrontations`).toBeGreaterThanOrEqual(3)
    }
    const hcInflections = CONTENT.chapters.hyperchute.scenes.filter((s) => !!s.stakes)
    expect(hcInflections.length).toBeGreaterThanOrEqual(14)
  })

  it('applies deterministic confront effects in h_series_a so a blown pitch closes the $2M lead check', () => {
    let st = newGame(CONTENT, 42)
    st.company.queue = ['h_series_a']
    const sc = CONTENT.chapters.hyperchute.scenes.find((s) => s.id === 'h_series_a')!

    // Before confrontation: full $2M and 15% counter are open; repriced rescue is hidden/locked
    expect(choiceLegal(st, sc.choices[0])).toBe(true)
    expect(choiceLegal(st, sc.choices[1])).toBe(true)
    expect(choiceLegal(st, sc.choices[3])).toBe(false)

    // Hedging Beat 1 shakes the room -> 15% counter closes, repriced rescue opens, $2M/20% still holds
    st = reduce(CONTENT, st, { t: 'confront', step: 0, prompt: 1 })
    expect(st.company.flags['a_room_shaken']).toBe(true)
    expect(choiceLegal(st, sc.choices[0])).toBe(true)
    expect(choiceLegal(st, sc.choices[1])).toBe(false)
    expect(choiceLegal(st, sc.choices[3])).toBe(true)

    // Bluffing Beat 2 loses the room -> BOTH $2M doors slam shut; only independence or $1.2M/26% remain
    st = reduce(CONTENT, st, { t: 'confront', step: 1, prompt: 1 })
    expect(st.company.flags['a_room_lost']).toBe(true)
    expect(choiceLegal(st, sc.choices[0])).toBe(false)
    expect(choiceLegal(st, sc.choices[1])).toBe(false)
    expect(choiceLegal(st, sc.choices[2])).toBe(true)
    expect(choiceLegal(st, sc.choices[3])).toBe(true)

    // Re-resolving h_series_a against live state MUST swap in the repriced rescue offer (never stale $2M prose!)
    const resolvedLost = resolveScene(sc, st)
    expect(resolvedLost.prose).toContain('$1.2 million rescue at twenty-six percent')
    expect(resolvedLost.prose).not.toContain('Two million. Twenty points.')
  })

  it('re-resolves h_june_term prose after a blown Inflection so repriced terms never contradict choices', () => {
    const sc = CONTENT.chapters.hyperchute.scenes.find((s) => s.id === 'h_june_term')!

    // Branch A: Shaken on beat 1 -> firm $150k/8% remains, 6% counter locks, vary prose matches
    let shaken = newGame(CONTENT, 7)
    shaken.company.queue = ['h_june_term']
    shaken = reduce(CONTENT, shaken, { t: 'confront', step: 0, prompt: 1 })
    expect(shaken.company.flags['seed_room_shaken']).toBe(true)
    const shakenResolved = resolveScene(sc, shaken)
    expect(shakenResolved.prose).toContain('one hundred fifty thousand for eight percent, firm')
    expect(sc.choices.filter((c) => choiceLegal(shaken, c)).length).toBeGreaterThanOrEqual(2)

    // Branch B: Blown on beat 2 -> $150k/8% gone, only $100k/12% or turn down remain, vary prose matches
    let lost = reduce(CONTENT, shaken, { t: 'confront', step: 1, prompt: 1 })
    expect(lost.company.flags['seed_room_lost']).toBe(true)
    const lostResolved = resolveScene(sc, lost)
    expect(lostResolved.prose).toContain('one hundred thousand for twelve percent')
    expect(lostResolved.prose).not.toContain('One hundred fifty thousand for eight percent')
    expect(choiceLegal(lost, sc.choices[0])).toBe(false)
    expect(choiceLegal(lost, sc.choices[1])).toBe(false)
    expect(choiceLegal(lost, sc.choices[2])).toBe(true)
    expect(choiceLegal(lost, sc.choices[3])).toBe(true)

    // Earned-leverage prompt (index 3: TOMÁS) is gated by lawyer_ally
    const noAlly = newGame(CONTENT, 7)
    noAlly.company.queue = ['h_june_term']
    expect(() => reduce(CONTENT, noAlly, { t: 'confront', step: 0, prompt: 3 })).toThrow(/locked/)
    noAlly.company.flags['lawyer_ally'] = true
    const withAlly = reduce(CONTENT, noAlly, { t: 'confront', step: 0, prompt: 3 })
    expect(withAlly.world.rels.june?.respect).toBeGreaterThanOrEqual(2)
  })

  it('enforces 5-notch Tug-of-War axis, concise copy, and real effects on every Inflection across all 9 acts', () => {
    const counts = { hyperchute: 0, teleport: 0, skyline: 0 }
    for (const chId of ['hyperchute', 'teleport', 'skyline'] as const) {
      for (const sc of CONTENT.chapters[chId].scenes) {
        if (!sc.confrontation?.length) continue
        counts[chId]++
        expect(sc.axis, `${chId}/${sc.id} missing axis`).toBeDefined()
        expect(sc.axis!.left.trim().length, `${chId}/${sc.id} axis.left`).toBeGreaterThan(0)
        expect(sc.axis!.right.trim().length, `${chId}/${sc.id} axis.right`).toBeGreaterThan(0)
        for (const [bi, b] of sc.confrontation.entries()) {
          const proseWords = b.prose.trim().split(/\s+/).length
          expect(proseWords, `${chId}/${sc.id}.confront[${bi}] prose too long (${proseWords}w)`).toBeLessThanOrEqual(38)
          expect(b.pull ?? -1, `${chId}/${sc.id}.confront[${bi}] pull`).toBeLessThanOrEqual(0)
          for (const [pi, p] of b.prompts.entries()) {
            const labelWords = p.label.trim().split(/\s+/).length
            expect(labelWords, `${chId}/${sc.id}.confront[${bi}].p[${pi}] label too long (${labelWords}w)`).toBeLessThanOrEqual(13)
            expect(p.effects?.length ?? 0, `${chId}/${sc.id}.confront[${bi}].p[${pi}] missing deterministic effects`).toBeGreaterThan(0)
            expect(Math.abs(p.swing ?? 1), `${chId}/${sc.id}.confront[${bi}].p[${pi}] swing range`).toBeLessThanOrEqual(2)
          }
        }
      }
    }
    expect(counts.hyperchute).toBeGreaterThanOrEqual(11)
    expect(counts.teleport).toBeGreaterThanOrEqual(6)
    expect(counts.skyline).toBeGreaterThanOrEqual(5)
  })
})
