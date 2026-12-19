/**
 * Landing integrity — the front door references only prints that exist and a
 * scene that is real. The page renders sigils when art is missing by design,
 * but the authored landing list itself may never point at nothing.
 */
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { buildSceneBeats } from '../src/app/stage'
import { beatCardHtml, beatPipsHtml, fxChips } from '../src/app/drama'
import { CONTENT } from '../src/content/world'
import { getScene, newGame, reduce, visibleChoices, visiblePrompts } from '../src/engine/reduce'
import { GATE_SCENE } from '../src/shared/config'
import {
  CHAPTERS,
  CLIFFHANGER,
  COVENANT,
  EN_LANDING,
  HERO_ART,
  LANDING_ART,
} from '../src/content/landing'

describe('landing', () => {
  it.each([0, 1, 2])('keeps entry route %i free through the last Year One choice', (route) => {
    let st = newGame(CONTENT, 42)
    for (let i = 0; i < 80 && st.phase === 'playing' && st.company.queue[0] !== GATE_SCENE; i++) {
      const [prompt] = visiblePrompts(CONTENT, st)
      const index = st.company.queue[0] === 'h_entry' ? route : visibleChoices(CONTENT, st)[0]
      st = reduce(CONTENT, st, prompt === undefined
        ? { t: 'choose', index }
        : { t: 'confront', step: st.company.negotiation?.prompts.length ?? 0, prompt })
    }
    expect(st.history.find(h => h.scene === 'h_entry')?.choice).toBe(route)
    expect(st.history.at(-1)?.scene).toBe('h_act1_close')
    expect(st.company.queue[0]).toBe(GATE_SCENE)
    expect(getScene(CONTENT, 'hyperchute', GATE_SCENE)).toMatchObject({ marker: 'YEAR TWO', skipToWeek: 52 })
    expect(st.epoch).toBeLessThan(52)
    expect(reduce(CONTENT, st, { t: 'choose', index: 0 }).epoch).toBe(52)
  })

  it('every print the landing names is committed to public/art', () => {
    for (const id of LANDING_ART) {
      const file = resolve(__dirname, `../public/art/${id}.webp`)
      expect(existsSync(file), `landing art missing: ${id}`).toBe(true)
    }
  })

  it('has a mobile print for every landing image', () => {
    for (const id of new Set(LANDING_ART)) {
      const file = resolve(__dirname, `../public/artsm/${id}.webp`)
      expect(existsSync(file), `missing phone image for ${id} — run scripts/art/landing-sm.ts`).toBe(true)
    }
  })

  it('the hero montage has enough frames to breathe', () => {
    expect(HERO_ART.length).toBeGreaterThanOrEqual(4)
  })

  it('the cliffhanger is a real scene with real choices and a real face', () => {
    const scene = getScene(CONTENT, 'hyperchute', CLIFFHANGER.sceneId)
    expect(scene.choices.length).toBeGreaterThanOrEqual(2)
    expect(scene.speaker, 'the first scene should carry a portrait').toBeDefined()
    const portrait = resolve(__dirname, `../public/art/${scene.speaker}.webp`)
    expect(existsSync(portrait), `cliffhanger portrait missing: ${scene.speaker}`).toBe(true)
    const beats = buildSceneBeats(scene, CONTENT.characters[scene.speaker!], null)
    expect(beats[0].kind).toBe('leadin')
    expect(beats.at(-1)).toMatchObject({ kind: 'dialogue', speakerName: 'Mrs. Delgado' })
    expect(beatCardHtml(beats.at(-1)!, '')).toContain('cs-quote')
    expect(beatPipsHtml(beats, 0).match(/data-beat=/g)).toHaveLength(beats.length)
    expect(fxChips(scene.choices[0].effects)).toContain('equity')
    expect(fxChips(scene.choices[1].effects)).not.toContain('stress')
  })

  it('one title card per company, in chapter order', () => {
    expect(CHAPTERS.map((c) => c.kicker)).toEqual(['CHAPTER ONE', 'CHAPTER TWO', 'CHAPTER THREE'])
  })

  it('the covenant carries its three lines', () => {
    expect(COVENANT.length).toBe(3)
  })

  it('credits Studio Buxor in the landing footer', () => {
    expect(EN_LANDING.ui.footer).toBe('STUDIO BUXOR')
  })
})
