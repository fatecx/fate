/** The studio reads the same definitions and replays the same reducer as Fate. */
import { CONTENT } from '../../src/content/world'
import type { ChapterDef, SceneDef, EndingDef } from '../../src/content/schema'
import { COMPANY_ORDER, type GameState, type CompanyId } from '../../src/engine/types'
import { newGame, reduce, visibleChoices, visiblePrompts, negotiationStep } from '../../src/engine/reduce'
import { makeFmt } from './format'
import type { Pred } from '../../src/engine/predicates'
import type { Effect } from '../../src/engine/effects'
import { ACT_ONE as H1 } from '../../src/content/hyperchute/act-one'
import { ACT_TWO as H2 } from '../../src/content/hyperchute/act-two'
import { ACT_THREE as H3 } from '../../src/content/hyperchute/act-three'
import { ACT_ONE as T1 } from '../../src/content/teleport/act-one'
import { ACT_TWO as T2 } from '../../src/content/teleport/act-two'
import { ACT_THREE as T3 } from '../../src/content/teleport/act-three'
import { ACT_ONE as S1 } from '../../src/content/skyline/act-one'
import { ACT_TWO as S2 } from '../../src/content/skyline/act-two'
import { ACT_THREE as S3 } from '../../src/content/skyline/act-three'

export const cast = Object.values(CONTENT.characters)
export const chapters = COMPANY_ORDER.map(id => CONTENT.chapters[id])
export const fmt = makeFmt(CONTENT.characters)
export const covers: Record<CompanyId, string> = {
  hyperchute: 'cut_chute_launch', teleport: 'cut_first_walk', skyline: 'prologue_s_dream',
}
export const acts = ['Act I', 'Act II', 'Act III', 'Survival']
const sections = [[H1, T1, S1], [H2, T2, S2], [H3, T3, S3]]
export function act(scene: SceneDef) {
  const index = sections.findIndex(groups => groups.some(group => group.includes(scene)))
  return acts[index < 0 ? 3 : index]
}

export interface Entry {
  id: string
  chapter: ChapterDef
  scene?: SceneDef
  ending?: EndingDef
  title: string
  art?: string
  group: string
  people: string[]
  index: number
  search: string
}

export const normalize = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[’‘“”'"]/g, '').replace(/\s+/g, ' ').trim()

// Find indirect uses as well as scenes with a speaking portrait. A requirement,
// a conditional line and a change in ownership can all connect two chapters.
function walk(p: Pred | undefined, visit: (p: Pred) => void) {
  if (!p) return
  if (p.k === 'not') walk(p.p, visit)
  else if (p.k === 'all' || p.k === 'any') p.of.forEach(item => walk(item, visit))
  else visit(p)
}
function conditions(s: SceneDef) {
  return [
    s.when, ...(s.vary ?? []).map(v => v.when),
    ...(s.screens ?? []).flatMap(p => p.vary?.map(v => v.when) ?? []),
    ...(s.axis?.startMods ?? []).map(m => m.when),
    ...(s.confrontation ?? []).flatMap(b => b.prompts.map(p => p.requires)),
    ...s.choices.map(c => c.requires),
  ]
}
function peopleIn(s: SceneDef) {
  const prompts = (s.confrontation ?? []).flatMap(b => b.prompts)
  const voices = [s.speaker, ...(s.confrontation ?? []).map(b => b.speaker), ...prompts.map(p => p.replySpeaker)]
  const effects = [...s.choices.flatMap(c => c.effects), ...prompts.flatMap(p => p.effects ?? [])]
  for (const effect of effects) if ('who' in effect) voices.push(effect.who)
  for (const pred of conditions(s)) walk(pred, p => { if ('who' in p) voices.push(p.who) })
  return [...new Set(voices)].filter((who): who is string => !!who && !!CONTENT.characters[who])
}

export const entries: Entry[] = chapters.flatMap(chapter => [
  ...chapter.scenes.map((s, index) => {
    const people = peopleIn(s)
    return {
      chapter, scene: s, index, title: s.title, group: act(s), people, id: chapter.id + ':' + s.id,
      art: s.art ?? s.screens?.[0]?.art ?? s.speaker,
      search: normalize([chapter.title, s.title, s.id, people.map(fmt.name).join(' '), s.place, s.kind,
        s.id === chapter.entry ? JSON.stringify(chapter.prologue) : '',
        s.confrontation && 'negotiation', JSON.stringify(s)].join(' ')),
    }
  }),
  ...chapter.endings.map((e, index) => ({
    chapter, ending: e, index, title: e.title, group: 'Ending', people: [], id: chapter.id + ':end:' + e.id,
    art: e.art ?? e.screens?.[0]?.art, search: normalize([chapter.title, e.title, e.id, 'ending', JSON.stringify(e)].join(' ')),
  })),
])
export const byId = new Map(entries.map(n => [n.id, n]))
export const byStep = new Map(entries.map(n => [n.scene?.id ?? n.chapter.id + '/' + n.ending!.id, n]))
export const company = (id?: string) => chapters.find(c => c.id === id) ?? chapters[0]
export const person = (id?: string) => cast.find(p => p.id === id)
export function entryAt(st: GameState) {
  const c = st.company
  return byId.get(c.id + ':' + (st.phase === 'playing' ? c.queue[0] : 'end:' + c.endingId))!
}

// A predicate reference is a possible dependency, never a guaranteed next scene.
export function checksFor(source: Entry, effects: readonly Effect[]) {
  const flags = effects.filter(f => f.e === 'flag' || f.e === 'clearFlag')
  if (!source.scene || !flags.length) return []
  return entries.filter(n => {
    if (!n.scene || n === source || chapters.indexOf(n.chapter) < chapters.indexOf(source.chapter)) return false
    let reads = false
    for (const pred of conditions(n.scene)) walk(pred, p => {
      if (p.k === 'flag' && flags.some(f => f.key === p.key && f.scope === p.scope &&
        (p.scope === 'world' || n.chapter === source.chapter))) reads = true
    })
    return reads
  })
}

export interface Step { state: GameState; item: Entry; key: string; label: string; index: number }
export function advance(st: GameState, index: number): GameState {
  if (st.phase === 'epilogue') return reduce(CONTENT, st, { t: 'foundNext' })
  const scene = entryAt(st).scene!
  const step = negotiationStep(st, scene)
  return reduce(CONTENT, st, scene.confrontation?.[step]
    ? { t: 'confront', step, prompt: index } : { t: 'choose', index })
}

/** Reconstruct legal positions from the compact action log. New saves are
 * never created on disk. Only the requested life needs to be held in memory. */
export function replay(seed: number, route: readonly string[]): Step[] {
  let st = newGame(CONTENT, seed)
  const steps = route.map(key => {
    const state = st
    const item = entryAt(state)
    const [, i, j] = key.split('/')
    const index = item.ending ? -1 : Number(j ?? i)
    let label = ''
    if (item.scene) {
      const scene = item.scene
      const step = negotiationStep(state, scene)
      const beat = scene.confrontation?.[step]
      const actual = (beat ? [scene.id, step, index] : [scene.id, index]).join('/')
      const legal = beat ? visiblePrompts(CONTENT, state) : visibleChoices(CONTENT, state)
      if (key !== actual || !legal.includes(index)) throw new Error('Route out of date at ' + key)
      label = (beat ? beat.prompts : scene.choices)[index].label
    } else if (key !== item.chapter.id + '/' + item.ending?.id) throw new Error('Ending changed at ' + key)
    st = advance(state, index)
    return { state, item, key, label, index }
  })
  if (st.phase !== 'complete') throw new Error('Incomplete route')
  return steps
}
