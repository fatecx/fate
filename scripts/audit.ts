/** Play the shipped reducer from a fresh signature. No debug jumps or injected funds.
 * npm run audit -- 10000 sim/audit.json   |   npm run audit -- --seed=42
 */
import { deepStrictEqual } from 'node:assert'
import { readFileSync, writeFileSync } from 'node:fs'
import { CONTENT } from '../src/content/world'
import { groups, playAudit, type Group } from './sim/playAudit'

const [arg = '500', output] = process.argv.slice(2)
const replay = arg.startsWith('--seed=')
const archived = arg === '--verify' ? JSON.parse(readFileSync('sim/audit.json', 'utf8')) : null
const first = replay ? Number(arg.slice(7)) : 1
const last = replay ? first : archived?.last ?? Number(arg)
if (!Number.isSafeInteger(last) || last < 1) throw new Error('Use a positive number of lives or --seed=N')

const witnesses = Object.fromEntries(groups.map(k => [k, {}])) as Record<Group, Record<string, number>>
const record = (k: Group, id: string, seed = 0) => {
  if (!witnesses[k][id]) witnesses[k][id] = seed
}
for (const ch of Object.values(CONTENT.chapters)) {
  for (const s of ch.scenes) {
    record('scenes', s.id)
    s.choices.forEach((_, i) => record('choices', s.id + '/' + i))
    s.confrontation?.forEach((b, j) => b.prompts.forEach((_, i) => record('prompts', [s.id, j, i].join('/'))))
    s.vary?.forEach((_, i) => record('variants', s.id + '/' + i))
    s.screens?.forEach((p, j) => p.vary?.forEach((_, i) => record('variants', [s.id, j, i].join('/'))))
    s.axis?.startMods?.forEach((_, i) => record('modifiers', s.id + '/' + i))
  }
  ch.endings.forEach(e => record('endings', ch.id + '/' + e.id))
  ch.achievements?.forEach(a => record('achievements', ch.id + '/' + a.id))
}

let transitions = 0
const expected = archived?.witnesses as typeof witnesses | undefined
const seeds = expected
  ? [...new Set(Object.values(expected).flatMap(row => Object.values(row)))].sort((a, b) => a-b)
  : Array.from({ length: last-first+1 }, (_, i) => first+i)
for (const seed of seeds) {
  const st = playAudit(seed, record, replay)
  transitions += st.revision!
}
const summary = Object.fromEntries(groups.map(k => {
  const ids = Object.keys(witnesses[k])
  const missed = ids.filter(id => !witnesses[k][id])
  return [k, { reached: ids.length - missed.length, total: ids.length, missed }]
}))
if (expected) {
  if (!seeds.length || seeds.includes(0)) throw new Error('Unverified branch in sim/audit.json')
  deepStrictEqual(witnesses, expected, 'Recorded branch coverage changed. Re-run the full audit and review the differences.')
  deepStrictEqual(summary, archived.summary, 'Coverage counts are stale.')
  console.log('Verified every recorded route using', seeds.length, 'complete biographies')
}
if (!replay && !expected) console.log(JSON.stringify({ first, last, transitions, summary }, null, 2))
if (output && !replay && !expected) writeFileSync(output, JSON.stringify({ first, last, transitions, summary, witnesses }, null, 2) + '\n')
