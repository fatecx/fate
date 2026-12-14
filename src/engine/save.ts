import type { Content } from '../content/schema'
import { applyEffects } from './effects'
import { evalPred } from './predicates'
import { advanceToDecision, getScene } from './reduce'
import { Rng } from './rng'
import type { GameState } from './types'

/** Repair only facts recoverable from the saved decisions. Loading is never a new action. */
export function normalizeSave(st: GameState, content?: Content): GameState {
  const c = st.company
  const staleTimer = c.fuses.some((f) => c.seen.includes(f.sceneId))
  // Before the buyout effect, this decision subtracted a fixed 20 points from Omid.
  const partialBuyout = c.id === 'teleport'
    && c.capTable.some((s) => s.who === 'farrokh')
    && st.history.some((h) => h.scene === 't_farrokh_break' && h.choice === 1)
  const legacy = st.revision === undefined && content
  // Old players could save after a wire with a cash emergency still on screen.
  // Check the actual runway test only. Other story conditions can be bypassed by a direct link.
  const funded = content && st.phase === 'playing' ? c.queue.filter(id => {
    const { priority, when } = getScene(content, c.id, id)
    if (priority || !when) return false
    const conditions = when.k === 'all' ? when.of : [when]
    return conditions.some(p => p.k === 'runway' && p.cmp === 'lt' && !evalPred(p, st))
  }) : []
  if (!staleTimer && !partialBuyout && !legacy && !funded.length) return st

  const repaired = structuredClone(st)
  repaired.company.fuses = repaired.company.fuses.filter(f => !c.seen.includes(f.sceneId) && !funded.includes(f.sceneId))
  if (partialBuyout) {
    applyEffects(repaired, [{ e: 'buyout', who: 'farrokh' }])
    repaired.world.flags.farrokh_gone = true
  }
  // Early builds forgot cast and achievement flags on chapter changes. Follow
  // the recorded decisions in order so, for example, rehiring Sofia clears her exit.
  if (legacy) {
    // The earliest funding scenes recorded a weakened or lost offer before
    // numeric pressure existed. Keep the best price that was still available.
    const scene = c.queue[0]
    const room = scene === 'h_june_term' ? 'seed' : scene === 'h_series_a' ? 'a' : undefined
    const bar = 'neg_' + scene
    if (room && st.phase === 'playing' && c.flags[bar] === undefined) {
      if (c.flags[room + '_room_lost'] === true) repaired.company.flags[bar] = -1
      else if (c.flags[room + '_room_shaken'] === true) repaired.company.flags[bar] = 0
    }
    const scenes = new Map(Object.values(content.chapters).flatMap((ch) => ch.scenes.map((s) => [s.id, s] as const)))
    for (const h of st.history) {
      const choice = scenes.get(h.scene)?.choices[h.choice]
      if (!choice) continue
      const flags = choice.effects.filter((f) => (f.e === 'flag' || f.e === 'clearFlag') && f.scope === 'world')
      if (flags.length) applyEffects(repaired, flags)
    }
  }
  if (content && funded.length) {
    repaired.company.queue = c.queue.filter(id => !funded.includes(id))
    const rng = new Rng(repaired.seed)
    advanceToDecision(content, repaired, rng)
    repaired.seed = rng.s
  }
  return repaired
}
