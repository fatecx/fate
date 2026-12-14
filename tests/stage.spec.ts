import { describe, expect, it } from 'vitest'
import { CONTENT } from '../src/content/world'
import { resolveScene } from '../src/engine/live'
import { choiceLegal, newGame, reduce } from '../src/engine/reduce'
import {
  buildMemoryToasts,
  buildSceneBeats,
  characterScar,
  contractualPreview,
  hasSpokenQuote,
  resolveTimeoutChoiceIndex,
  splitQuoteAwareSentences,
  traitUnlocked,
} from '../src/app/stage'
import { applyEffects } from '../src/engine/effects'
import { calendarFor, fmtMoney, simHudHtml } from '../src/app/simhud'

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

  it('shows the investor’s actual stake after a repeat grant and dilution', () => {
    const st = newGame(CONTENT, 42)
    const grant = [{ e: 'stake', who: 'june', d: 20 }] as const
    applyEffects(st, grant)
    applyEffects(st, grant)
    const toasts = buildMemoryToasts(grant, CONTENT.characters, 'HYPERCHUTE', st)
    expect(toasts[0].headline).toContain('36%')
    expect(simHudHtml(st, CONTENT.characters, String)).toContain('36%')
  })

  it('keeps the incorporation date and week boundaries stable across years', () => {
    expect(calendarFor(0).fullDate).toBe('MAR 3, 2031')
    expect(calendarFor(43).fullDate).toBe('DEC 29, 2031')
    expect(calendarFor(44).fullDate).toBe('JAN 5, 2032')
    expect(calendarFor(52).fullDate).toBe('MAR 1, 2032')
  })

  it('distinguishes small overdrafts from zero and abbreviates billion-dollar balances', () => {
    expect(fmtMoney(-125)).toBe('−$125')
    expect(fmtMoney(0)).toBe('$0')
    expect(fmtMoney(1_200_000)).toBe('$1.2M')
    expect(fmtMoney(2_100_000_000)).toBe('$2.1B')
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

  it('focuses live Tug-of-War Negotiations on exactly 9 scenes (3 per startup)', () => {
    const expectedNegotiations = {
      hyperchute: ['h_june_term', 'h_series_a', 'h_board'],
      teleport: ['t_hale_terms', 't_indep_seat', 't_coup_move'],
      skyline: ['s_aurelia_b', 's_aleph_anchor', 's_treaty_vote'],
    }
    for (const chId of ['hyperchute', 'teleport', 'skyline'] as const) {
      const scenes = CONTENT.chapters[chId].scenes
      const reckonings = scenes.filter((s) => s.stakes === 'reckoning')
      const negotiations = scenes.filter((s) => (s.confrontation?.length ?? 0) > 0)
      expect(reckonings.length, `${chId} reckonings`).toBeGreaterThanOrEqual(5)
      expect(negotiations.map((s) => s.id), `${chId} negotiations`).toEqual(expectedNegotiations[chId])
    }
  })

  it('drives h_june_term & h_series_a offers directly from the engine Negotiation Bar with zero contradictions', () => {
    const june = CONTENT.chapters.hyperchute.scenes.find((s) => s.id === 'h_june_term')!

    // Win (+2): 0 -> -1+2=+1 -> -1+2=+2 => $150k/8% and Counter at 6% open, $100k/12% locked
    let win = newGame(CONTENT, 42)
    win.company.queue = ['h_june_term']
    win = reduce(CONTENT, win, { t: 'confront', step: 0, prompt: 0 })
    win = reduce(CONTENT, win, { t: 'confront', step: 1, prompt: 0 })
    expect(win.company.flags['neg_h_june_term']).toBe(2)
    expect(choiceLegal(win, june.choices[0])).toBe(true)
    expect(choiceLegal(win, june.choices[1])).toBe(true)
    expect(choiceLegal(win, june.choices[3])).toBe(false)

    // Even (0): 0 -> -1+0=-1 -> -1+2=0 => $150k/8% firm, 6% closed, $100k/12% still hidden, prose matches
    let even = newGame(CONTENT, 42)
    even.company.queue = ['h_june_term']
    even = reduce(CONTENT, even, { t: 'confront', step: 0, prompt: 1 })
    even = reduce(CONTENT, even, { t: 'confront', step: 1, prompt: 0 })
    expect(even.company.flags['neg_h_june_term']).toBe(0)
    expect(choiceLegal(even, june.choices[0])).toBe(true)
    expect(choiceLegal(even, june.choices[1])).toBe(false)
    expect(choiceLegal(even, june.choices[3])).toBe(false)
    expect(resolveScene(june, even).prose).toContain('eight percent, firm')

    // Loss (-2): 0 -> -1-1=-2 -> -1-2=-2 => $150k/8% & 6% closed, $100k/12% open, prose matches
    let lost = newGame(CONTENT, 42)
    lost.company.queue = ['h_june_term']
    lost = reduce(CONTENT, lost, { t: 'confront', step: 0, prompt: 2 })
    lost = reduce(CONTENT, lost, { t: 'confront', step: 1, prompt: 2 })
    expect(lost.company.flags['neg_h_june_term']).toBe(-2)
    expect(choiceLegal(lost, june.choices[0])).toBe(false)
    expect(choiceLegal(lost, june.choices[1])).toBe(false)
    expect(choiceLegal(lost, june.choices[2])).toBe(true)
    expect(choiceLegal(lost, june.choices[3])).toBe(true)
    expect(resolveScene(june, lost).prose).toContain('one hundred thousand dollars for twelve percent')
    expect(resolveScene(june, lost).prose).not.toContain('one hundred fifty thousand')

    // Series A loss (-2) -> $1.2M rescue for 26% opens, $2M options close, prose matches
    const sa = CONTENT.chapters.hyperchute.scenes.find((s) => s.id === 'h_series_a')!
    let saLost = newGame(CONTENT, 42)
    saLost.company.queue = ['h_series_a']
    saLost = reduce(CONTENT, saLost, { t: 'confront', step: 0, prompt: 2 })
    saLost = reduce(CONTENT, saLost, { t: 'confront', step: 1, prompt: 2 })
    expect(saLost.company.flags['neg_h_series_a']).toBe(-2)
    expect(choiceLegal(saLost, sa.choices[0])).toBe(false)
    expect(choiceLegal(saLost, sa.choices[1])).toBe(false)
    expect(choiceLegal(saLost, sa.choices[2])).toBe(true)
    expect(choiceLegal(saLost, sa.choices[3])).toBe(true)
    expect(resolveScene(sa, saLost).prose).toContain('$1.2 million rescue for twenty-six percent')
  })

  it('lets strong Negotiations unlock key clauses on t_hale_terms and s_aurelia_b (and losses close them)', () => {
    const hale = CONTENT.chapters.teleport.scenes.find((s) => s.id === 't_hale_terms')!
    let th = newGame(CONTENT, 42)
    th.company.id = 'teleport'
    th.company.queue = ['t_hale_terms']
    expect(choiceLegal(th, hale.choices[0])).toBe(false) // no delay_named yet
    th = reduce(CONTENT, th, { t: 'confront', step: 0, prompt: 0 })
    th = reduce(CONTENT, th, { t: 'confront', step: 1, prompt: 0 })
    expect(th.company.flags['neg_t_hale_terms']).toBe(2)
    expect(choiceLegal(th, hale.choices[0])).toBe(true) // +2 Negotiation wins the 5th seat!

    const aur = CONTENT.chapters.skyline.scenes.find((s) => s.id === 's_aurelia_b')!
    let sa = newGame(CONTENT, 42)
    sa.company.id = 'skyline'
    sa.company.queue = ['s_aurelia_b']
    sa.company.flags['asked_rashid'] = true
    sa = reduce(CONTENT, sa, { t: 'confront', step: 0, prompt: 2 })
    sa = reduce(CONTENT, sa, { t: 'confront', step: 1, prompt: 2 })
    expect(sa.company.flags['neg_s_aurelia_b']).toBe(-2)
    expect(choiceLegal(sa, aur.choices[0])).toBe(false) // Bombing the room locks cutting the territory clause!
  })

  it('saves every negotiation closing for the decision, including variants set before the meeting', () => {
    for (const ch of Object.values(CONTENT.chapters)) for (const scene of ch.scenes) {
      if (!scene.confrontation) continue
      for (const variant of [{}, ...(scene.vary ?? [])]) {
        const s = { ...scene, ...variant }
        const actor = s.speaker ? CONTENT.characters[s.speaker] : null
        const text = buildSceneBeats(s, actor, null).map(b => b.text).join(' ')
        expect(text, s.id).toBe(s.leadIn)
        expect(text, s.id).not.toContain(s.prose)
        if (hasSpokenQuote(s.prose)) {
          const closing = buildSceneBeats({ ...s, leadIn: undefined, confrontation: undefined }, actor, null)
          expect(closing.some(b => b.kind === 'dialogue' && b.speakerId), s.id).toBe(true)
        }
        if (s.id === 'h_series_a') expect(text).not.toMatch(/million|percent|[$%]/i)
      }
    }
  })

  it('spreads the strongest ordinary reply evenly across the three positions', () => {
    const best = [0, 0, 0]
    for (const ch of Object.values(CONTENT.chapters)) for (const s of ch.scenes) {
      for (const b of s.confrontation ?? []) {
        const scores = b.displayOrder.map(i => b.prompts[i]).filter(p => !p.requires).map(p => p.swing ?? 1)
        best[scores.indexOf(Math.max(...scores))]++
      }
    }
    expect(best).toEqual([6, 6, 6])
  })

  it('distinguishes narration, an unnamed speaker and speech by the cast', () => {
    const get = (id: string) => Object.values(CONTENT.chapters).flatMap(ch => ch.scenes).find(s => s.id === id)!
    const dialogue = (id: string) => {
      const s = get(id)
      return buildSceneBeats(s, CONTENT.characters[s.speaker!], null).filter(b => b.kind === 'dialogue')
    }
    expect(dialogue('h_nadia_call')).toEqual([])
    expect(dialogue('t_aleph_asks').map(b => b.speakerId)).toEqual(['hale'])
    expect(dialogue('s_voss_sisters').some(b => b.text.includes('Anders hears'))).toBe(false)
    const shared = newGame(CONTENT, 42)
    shared.company.flags.control = 'shared'
    const sale = resolveScene(get('h_offer'), shared)
    expect(sale.leadIn).toContain('independent director')
    expect(hasSpokenQuote(sale.leadIn!)).toBe(false)
    const partner = get('h_series_a').confrontation![0]
    expect(partner.speakerLabel).toBe('Sandhill partner')
    expect(partner.speaker).toBeUndefined()
    expect(partner.prompts[3].replySpeaker).toBe('june')
  })

  it('enforces 5-notch Negotiation Bar, concise copy, and real effects on all 9 Negotiations', () => {
    for (const chId of ['hyperchute', 'teleport', 'skyline'] as const) {
      for (const sc of CONTENT.chapters[chId].scenes) {
        if (!sc.confrontation?.length) continue
        expect(sc.confrontation.length, `${chId}/${sc.id} rounds`).toBe(2)
        expect(sc.axis, `${chId}/${sc.id} missing axis`).toBeDefined()
        expect(sc.axis!.left.trim().length, `${chId}/${sc.id} axis.left`).toBeGreaterThan(0)
        expect(sc.axis!.right.trim().length, `${chId}/${sc.id} axis.right`).toBeGreaterThan(0)
        for (const [bi, b] of sc.confrontation.entries()) {
          expect(hasSpokenQuote(b.prose), sc.id).toBe(true)
          for (const p of b.prompts) expect(hasSpokenQuote(p.reply), sc.id).toBe(true)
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
  })
})
