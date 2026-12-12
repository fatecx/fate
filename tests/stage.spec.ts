import { describe, expect, it } from 'vitest'
import { CONTENT } from '../src/content/world'
import { newGame } from '../src/engine/reduce'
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
  })
})
