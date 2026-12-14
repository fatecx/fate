import { applyEffects } from './effects'
import type { GameState } from './types'

/** Repair only facts recoverable from the saved decisions. Loading is never a new action. */
export function normalizeSave(st: GameState): GameState {
  const c = st.company
  const staleTimer = c.fuses.some((f) => c.seen.includes(f.sceneId))
  // Before the buyout effect, this decision subtracted a fixed 20 points from Omid.
  const partialBuyout = c.id === 'teleport'
    && c.capTable.some((s) => s.who === 'farrokh')
    && st.history.some((h) => h.scene === 't_farrokh_break' && h.choice === 1)
  if (!staleTimer && !partialBuyout) return st

  const repaired = structuredClone(st)
  repaired.company.fuses = repaired.company.fuses.filter((f) => !c.seen.includes(f.sceneId))
  if (partialBuyout) {
    applyEffects(repaired, [{ e: 'buyout', who: 'farrokh' }])
    repaired.world.flags.farrokh_gone = true
  }
  return repaired
}
