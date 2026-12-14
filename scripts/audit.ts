/** Play the shipped reducer from a fresh signature. No debug jumps or injected funds.
 * npm run audit -- 10000 sim/audit.json   |   npm run audit -- --seed=42
 */
import { deepStrictEqual, strictEqual, throws } from 'node:assert'
import { readFileSync, writeFileSync } from 'node:fs'
import { CONTENT } from '../src/content/world'
import { groups, playAudit, type Group } from './sim/playAudit'
import { getScene, negotiationStep, reduce, visibleChoices, visiblePrompts } from '../src/engine/reduce'
import { Rng } from '../src/engine/rng'
import { normalizeSave } from '../src/engine/save'
import type { Action, GameState } from '../src/engine/types'
import { scanInvariants } from '../tests/sim/run'

const [arg = '500', output] = process.argv.slice(2)
const replay = arg.startsWith('--seed=')
const forks = arg === '--forks'
const archived = arg === '--verify' || forks ? JSON.parse(readFileSync('sim/audit.json', 'utf8')) : null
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

// At each recorded position, restore the save and try every other answer.
// Continue each legal alternative with its own deterministic sequence of decisions.
const extra = { positions: 0, locked: 0, alternatives: 0, negotiations: 0, replyPairs: 0 }

// Keep everything the founder brought to the table fixed. A negotiation must
// change the actual offers available from this position, even after reloading.
function checkOffers(start: GameState, seed: number) {
  const scene = start.company.queue[0]
  const menus = new Set<string>()
  for (const first of visiblePrompts(CONTENT, start)) {
    const mid = reduce(CONTENT, start, { t: 'confront', step: 0, prompt: first })
    for (const second of visiblePrompts(CONTENT, mid)) {
      const done = reduce(CONTENT, mid, { t: 'confront', step: 1, prompt: second })
      const legal = visibleChoices(CONTENT, done)
      if (!legal.length) throw new Error(`seed ${seed} ${scene} replies ${first},${second}: no offer`)
      menus.add(legal.join(','))
      extra.replyPairs++
    }
  }
  if (menus.size < 2) throw new Error(`seed ${seed} ${scene}: all replies leave the same offers`)
  extra.negotiations++
}

function forkCheck(seed: number) {
  const rng = new Rng(seed ^ 7156138)
  return (original: GameState, chosen: number) => {
    const st = normalizeSave(JSON.parse(JSON.stringify(original)), CONTENT)
    deepStrictEqual(st, original)
    const scene = getScene(CONTENT, st.company.id, st.company.queue[0])
    const step = negotiationStep(st, scene)
    const beat = scene.confrontation?.[step]
    if (beat && step === 0) checkOffers(st, seed)
    const legal = beat ? visiblePrompts(CONTENT, st) : visibleChoices(CONTENT, st)
    const quit = reduce(CONTENT, st, { t: 'surrender' })
    strictEqual(quit.company.endingId, 'bankrupt')
    strictEqual(reduce(CONTENT, quit, { t: 'foundNext' }).phase, st.chapter === 2 ? 'complete' : 'playing')
    extra.positions++
    for (const i of (beat?.prompts ?? scene.choices).keys()) {
      const move: Action = beat ? { t: 'confront', step, prompt: i } : { t: 'choose', index: i }
      if (!legal.includes(i)) {
        throws(() => reduce(CONTENT, st, move), /locked/)
        extra.locked++
        continue
      }
      if (i === chosen) continue
      let branch = reduce(CONTENT, st, move)
      const errors: string[] = []
      for (let count = 0; ; count++) {
        scanInvariants(branch, errors)
        if (count > 500 || errors.length) throw new Error(`seed ${seed} at ${scene.id}/${i}: ${errors.join(', ') || 'stuck'}`)
        if (branch.phase === 'complete') break
        const replies = visiblePrompts(CONTENT, branch)
        const action: Action = branch.phase === 'epilogue' ? { t: 'foundNext' }
          : replies.length ? { t: 'confront', step: branch.company.negotiation?.prompts.length ?? 0, prompt: rng.pick(replies) }
          : { t: 'choose', index: rng.pick(visibleChoices(CONTENT, branch)) }
        branch = reduce(CONTENT, branch, action)
      }
      strictEqual(branch.ledger.completed.length, 3)
      extra.alternatives++
    }
  }
}

let transitions = 0
const expected = archived?.witnesses as typeof witnesses | undefined
const seeds = expected
  ? [...new Set(Object.values(expected).flatMap(row => Object.values(row)))].sort((a, b) => a-b)
  : Array.from({ length: last-first+1 }, (_, i) => first+i)
for (const seed of seeds) {
  const st = playAudit(seed, record, replay, forks ? forkCheck(seed) : undefined)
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
  if (forks) console.log(extra)
}
if (!replay && !expected) console.log(JSON.stringify({ first, last, transitions, summary }, null, 2))
if (output && !replay && !expected) writeFileSync(output, JSON.stringify({ first, last, transitions, summary, witnesses }, null, 2) + '\n')
