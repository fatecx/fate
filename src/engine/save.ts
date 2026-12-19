/**
 * Clean save normalization — drops stale random cash emergencies if a company
 * is already funded above the emergency's runway threshold.
 * (Pre-December legacy save migrations were removed after archiving test rows.)
 */
import type { Content } from '../content/schema'
import { evalPred } from './predicates'
import { advanceToDecision, getScene } from './reduce'
import { Rng } from './rng'
import type { GameState } from './types'

export function normalizeSave(st: GameState, content?: Content): GameState {
  if (!content || st.phase !== 'playing') return st
  const c = st.company
  const funded = c.queue.filter((id) => {
    const { priority, when } = getScene(content, c.id, id)
    if (priority || !when) return false
    const conditions = when.k === 'all' ? when.of : [when]
    return conditions.some((p) => p.k === 'runway' && p.cmp === 'lt' && !evalPred(p, st))
  })
  if (!funded.length) return st

  const repaired = structuredClone(st)
  repaired.company.fuses = repaired.company.fuses.filter((f) => !funded.includes(f.sceneId))
  repaired.company.queue = c.queue.filter((id) => !funded.includes(id))
  const rng = new Rng(repaired.seed)
  advanceToDecision(content, repaired, rng)
  repaired.seed = rng.s
  return repaired
}
