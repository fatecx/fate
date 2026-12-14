import type { Entry, Step } from './model'
import type { EndingDef } from '../../src/content/schema'
import { covers, person, replay } from './model'

type Coverage = { reached: number; total: number; missed: string[] }
type Witness = Record<string, number>
export interface StudioData {
  audit: {
    first: number; last: number; transitions: number
    witnesses: Record<string, Witness>
    summary: Record<string, Coverage>
  }
  archive: { lives: number; endings: Record<string, number>; allThreeTriumphs: number; twoTriumphs: number }
  sim?: { sceneStats: Record<string, { visits: number }> }
  routes: Record<number, string[]>
  art: { id: string }[]
}
declare const DATA: StudioData
export const data = DATA
export const seeds = Object.keys(data.routes).map(Number)
let currentSeed: number | undefined
let steps: Step[] = []
export function life(seed: number) {
  if (currentSeed !== seed) {
    steps = replay(seed, data.routes[seed])
    currentSeed = seed
  }
  return steps
}
export function witness(entry: Entry) {
  const seen = data.audit.witnesses
  return entry.scene ? seen.scenes[entry.scene.id] : seen.endings[entry.chapter.id + '/' + entry.ending!.id]
}

const icons = {
  search: '<circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6"/>',
  map: '<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 7v4M5 16v-5h14v5"/>',
  play: '<path d="M6 4v16l14-8z"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  back: '<path d="M20 12H4m6-6-6 6 6 6"/>',
  diagonal: '<path d="M5 19 19 5H6m13 0v13"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  next: '<path d="m9 5 7 7-7 7"/>',
  book: '<path d="M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1Zm0 0v14"/>',
  mark: '<path d="M5.5 4A1.5 1.5 0 0 1 7 2.5h10A1.5 1.5 0 0 1 18.5 4v17l-6.5-4.5L5.5 21Z"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  turn: '<path d="M3 4v6h6M3 10a9 9 0 1 1 2 9"/>',
  script: '<path d="M5 3h9l5 5v13H5Zm9 0v6h5M9 13h6m-6 4h6"/>',
  art: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5L7 20"/>',
  music: '<path d="M9 17V5l12-3v13M9 9l12-3"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="18" cy="16" rx="3" ry="2.5"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  fork: '<path d="M5 4v9a4 4 0 0 0 4 4h10M5 11a4 4 0 0 1 4-4h10m-3-3 3 3-3 3m0 4 3 3-3 3"/>',
  menu: '<path d="M3 8h18M3 16h18"/>',
  filter: '<path d="M3 7h4m5 0h9M3 17h9m5 0h4"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="14.5" cy="17" r="2.5"/>',
  check: '<path d="m4 13 5 5L20 6"/>',
  route: '<circle cx="6" cy="5" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M9 5h8a3.5 3.5 0 0 1 0 7H7a3.5 3.5 0 0 0 0 7h8"/>',
}
export type Icon = keyof typeof icons
export const icon = (key: Icon, size = 18) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`
export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
export const pad = (n: number) => String(n).padStart(2, '0')
export const count = (n: number, what: string) => `${n.toLocaleString('en-US')} ${what}${n === 1 ? '' : 's'}`
export const pct = (n: number, total: number) => n && n / total < .001 ? '<0.1%' : (n / total * 100).toFixed(1).replace(/\.0$/, '') + '%'
export function title(text: string) {
  return esc(text.toLowerCase().replace(/[\p{L}\p{N}.]+/gu, (word, start) => {
    if (/^(ipo|aleph|meridian|halcyon|ostra|p\.m\.|a\.m\.)$/.test(word)) return word.toUpperCase()
    if (text[start - 1] === '’' || start && /^(a|the|at|an|and|to|in|of|on|or|with|for|but|from)$/.test(word)) return word
    return word[0].toUpperCase() + word.slice(1)
  }).replace('Series a ', 'Series A '))
}
export const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
const artBase = location.protocol === 'file:' ? 'public/art/' : '/art/'
const artwork = new Set(data.art.map(a => a.id))
export function art(key?: string, eager = false) {
  return key && artwork.has(key)
    ? `<img alt="" src="${artBase}${esc(key)}.webp" draggable="false" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`
    : '<i class="fallback" aria-hidden="true"></i>'
}
export function illustration(item: Entry) {
  return art(item.art ?? covers[item.chapter.id])
}
export const button = (path: string, label: string, symbol?: Icon, style = 'line') =>
  `<button data-go="${esc(path)}" class="btn ${style}">${symbol ? icon(symbol, 17) : ''}${esc(label)}</button>`
export function face(id: string) {
  const p = person(id)
  return p ? `<button class="face" data-go="cast/${id}">${art(id)}${esc(p.name)}</button>` : ''
}
export const links = (items: Entry[]) => items.map(n => `<button class="chain" data-go="scene/${n.id}"><small>${title(n.chapter.title)}</small>${title(n.title)}${icon('arrow', 16)}</button>`).join('')
export const overline = (text: string) => `<div class="overline">${esc(text)}</div>`
export function outcome(e: EndingDef) {
  if (e.id === 'ascent') return 'First ascent'
  if (e.id === 'eminent_domain') return 'Public ownership'
  if (e.kind === 'triumph') return 'IPO'
  if (e.kind === 'sale') return 'Acquisition'
  if (e.kind === 'noble') return 'Bankruptcy'
  return title(e.kind)
}
export const local = {
  get(key: string) {
    try { return localStorage.getItem('fate-studio-' + key) } catch { return null }
  },
  set(key: string, value: string) {
    try { localStorage.setItem('fate-studio-' + key, value) } catch { /* bookmarks stay in memory */ }
  },
}
