/** Play the shipped reducer from a fresh signature. No debug jumps or injected funds.
 * npm run audit -- 10000 sim/audit.json   |   npm run audit -- --seed=42
 */
import { deepStrictEqual } from 'node:assert'
import { readFileSync, writeFileSync } from 'node:fs'
import { CONTENT } from '../src/content/world'
import { evalPred } from '../src/engine/predicates'
import { getScene, negotiationStep, newGame, reduce, visibleChoices, visiblePrompts } from '../src/engine/reduce'
import { Rng } from '../src/engine/rng'
import { eliteBot, greedyBot, randomBot } from '../tests/sim/bots'
import { S_ASCENT_ROAD, witness } from '../tests/sim/roads'

const [arg = '500', output] = process.argv.slice(2)
const replay = arg.startsWith('--seed=')
const archived = arg === '--verify' ? JSON.parse(readFileSync('sim/audit.json', 'utf8')) : null
const first = replay ? Number(arg.slice(7)) : 1
const last = replay ? first : archived?.last ?? Number(arg)
if (!Number.isSafeInteger(last) || last < 1) throw new Error('Use a positive number of lives or --seed=N')

const groups = ['scenes', 'choices', 'prompts', 'endings', 'variants', 'modifiers', 'achievements'] as const
type Group = (typeof groups)[number]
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

const pilots = [randomBot, randomBot, randomBot, greedyBot, eliteBot]
// Every tenth life puts pressure on the late rescue branches by declining
// fresh funding and choosing expensive contracts where those choices exist.
const pressure: Record<string, number> = {
  t_june_condition: 1, t_moon_v_mars: 2, t_ray_bodies: 0, t_quote: 0, t_allin_expo: 0,
  t_expo_demo: 0, t_hale_terms: 2, t_salazar_contract: 2, t_cass_hire: 0, t_blend_debate: 0,
  t_telemetry: 1, t_halcyon_squeeze: 0, t_s_farrokh_loan: 1, t_s_halcyon_consult: 1,
  s_marcus: 2, s_series_a: 0, s_site: 1, s_anders_margin: 0, s_aurelia_b: 2, s_fork: 0,
}
let transitions = 0
const expected = archived?.witnesses as typeof witnesses | undefined
const seeds = expected
  ? [...new Set(Object.values(expected).flatMap(row => Object.values(row)))].sort((a, b) => a-b)
  : Array.from({ length: last-first+1 }, (_, i) => first+i)
for (const seed of seeds) {
  const rng = new Rng(seed ^ 0x51ed270b)
  // One authored path verifies that all three triumphs can occur in one biography.
  const bot = seed === 3 ? witness(S_ASCENT_ROAD) : pilots[seed % pilots.length]
  let st = newGame(CONTENT, seed)
  const fail = (why: string): never => { throw new Error('seed ' + seed + ' ' + st.company.queue[0] + ' ' + why) }
  for (let step = 0; st.phase !== 'complete'; step++) {
    const c = st.company
    if (step > 500 || st.epoch > 1500) fail('progress limit')
    const metrics = [c.treasury, c.stress, c.weeklyBurn, c.weeklyRevenue, st.world.reputation, st.ledger.founderScore]
    if (!metrics.every(Number.isFinite) || c.stress < 0 || c.stress > 100) fail('invalid meters')
    const ownership = c.capTable.reduce((sum, x) => sum + x.pct, 0)
    if (c.capTable.some(x => !Number.isFinite(x.pct) || x.pct < 0) || Math.abs(ownership - 100) > 0.001) fail('equity')
    if (c.fuses.some(f => c.seen.includes(f.sceneId))) fail('answered fuse')
    if (new Set(c.queue).size !== c.queue.length) fail('duplicate in queue')
    transitions++
    if (st.phase === 'epilogue') {
      const ch = CONTENT.chapters[c.id]
      record('endings', c.id + '/' + c.endingId, seed)
      ch.achievements?.forEach(a => { if (evalPred(a.when, st)) record('achievements', c.id + '/' + a.id, seed) })
      if (replay) console.log(c.id, c.endingId, st.epoch)
      st = reduce(CONTENT, st, { t: 'foundNext' })
      continue
    }
    const s = getScene(CONTENT, c.id, c.queue[0])
    if (c.seen.includes(s.id)) fail('repeated scene')
    record('scenes', s.id, seed)
    const round = negotiationStep(st, s)
    if (round === 0) s.axis?.startMods?.forEach((m, i) => {
      if (evalPred(m.when, st)) record('modifiers', s.id + '/' + i, seed)
    })
    const prompts = visiblePrompts(CONTENT, st)
    if (prompts.length) {
      const prompt = seed === 3
        ? bot({ content: CONTENT, st, legal: prompts, prompts: s.confrontation![round].prompts }, rng)
        : rng.pick(prompts)
      record('prompts', [s.id, round, prompt].join('/'), seed)
      if (replay) console.log(st.epoch, s.id, 'reply', round, prompt, s.confrontation![round].prompts[prompt].label)
      st = reduce(CONTENT, st, { t: 'confront', step: round, prompt })
      continue
    }
    const variant = s.vary?.findIndex(v => evalPred(v.when, st)) ?? -1
    if (variant >= 0) record('variants', s.id + '/' + variant, seed)
    s.screens?.forEach((p, j) => {
      const i = p.vary?.findIndex(v => evalPred(v.when, st)) ?? -1
      if (i >= 0) record('variants', [s.id, j, i].join('/'), seed)
    })
    const legal = visibleChoices(CONTENT, st)
    if (!legal.length) fail('no legal decision')
    const prefer = seed % 10 === 0 ? pressure[s.id] : undefined
    const index = prefer !== undefined && legal.includes(prefer) ? prefer : bot({ content: CONTENT, st, legal }, rng)
    record('choices', s.id + '/' + index, seed)
    if (replay) console.log(st.epoch, s.id, index, s.choices[index].label)
    st = reduce(CONTENT, st, { t: 'choose', index })
  }
  if (st.ledger.completed.length !== 3) fail('incomplete life')
}
if (expected) {
  if (seeds.includes(0)) throw new Error('Unverified branch in sim/audit.json')
  deepStrictEqual(witnesses, expected, 'Recorded branch coverage changed. Re-run the full audit and review the differences.')
  console.log('Verified every recorded route using', seeds.length, 'complete biographies')
}
const summary = Object.fromEntries(groups.map(k => {
  const ids = Object.keys(witnesses[k])
  const missed = ids.filter(id => !witnesses[k][id])
  return [k, { reached: ids.length - missed.length, total: ids.length, missed }]
}))
if (!replay && !expected) console.log(JSON.stringify({ first, last, transitions, summary }, null, 2))
if (output && !replay && !expected) writeFileSync(output, JSON.stringify({ first, last, transitions, summary, witnesses }, null, 2) + '\n')
