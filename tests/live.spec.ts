import { describe, expect, it } from 'vitest'
import { CONTENT } from '../src/content/world'
import { resolveScene } from '../src/engine/live'
import { getScene, newGame } from '../src/engine/reduce'
import type { GameState } from '../src/engine/types'

/** A Teleport-era state with the given company flags — nothing else matters to vary. */
function teleportState(flags: Record<string, boolean>): GameState {
  const st = newGame(CONTENT, 1)
  st.company.id = 'teleport'
  st.company.flags = { ...flags }
  return st
}

describe('resolveScene — films remember the route through prose only', () => {
  const y3 = getScene(CONTENT, 'teleport', 't_bridge_y3')

  it('base panels stand alone when no flag is set', () => {
    const r = resolveScene(y3, teleportState({}))
    expect(r.screens![0].prose).toBe(y3.screens![0].prose)
    expect(r.screens![1].prose).toBe(y3.screens![1].prose)
    expect(r.screens![0].prose).not.toMatch(/storefront chair/)
    expect(r.screens![1].prose).not.toMatch(/counting out loud/)
  })

  it('each panel resolves its own axis independently', () => {
    const r = resolveScene(y3, teleportState({ t_transparent: true, delay_named: true }))
    expect(r.screens![0].prose).toMatch(/stay closed under the grounding order/)
    expect(r.screens![1].prose).toMatch(/the crowd counting out loud/)
    const only2 = resolveScene(y3, teleportState({ delay_masked: true }))
    expect(only2.screens![0].prose).toBe(y3.screens![0].prose)
    expect(only2.screens![1].prose).toMatch(/Omid hiding the lag/)
  })

  it('first match wins and the record prose is untouched', () => {
    const r = resolveScene(y3, teleportState({ log_sealed: true, blamed_cass: true }))
    expect(r.screens![0].prose).toMatch(/confidentiality agreement held/)
    expect(r.prose).toBe(y3.prose)
    expect(r.screens![0].art).toBe(y3.screens![0].art)
  })

  it('scene-level vary still overlays prose on a screenless cutscene', () => {
    const sc = getScene(CONTENT, 'hyperchute', 'h_bridge_pre_act3')
    const st = newGame(CONTENT, 1)
    st.company.id = 'hyperchute'
    st.company.flags = { couriers_enemy: true }
    expect(resolveScene(sc, st).prose).toMatch(/boycott list/)
    st.company.flags = { couriers_enemy: true, couriers_ally: true }
    expect(resolveScene(sc, st).prose).toMatch(/health insurance/)
    st.company.flags = {}
    expect(resolveScene(sc, st).prose).toBe(sc.prose)
  })

  it('every vary predicate in the game evaluates without throwing', () => {
    const st = newGame(CONTENT, 1)
    for (const ch of Object.values(CONTENT.chapters)) {
      st.company.id = ch.id
      for (const s of ch.scenes) expect(() => resolveScene(s, st)).not.toThrow()
    }
  })

  it('reconciles Hyperchute Year 2 cutscene prose with strapped vs funded bank balances', () => {
    const y2 = getScene(CONTENT, 'hyperchute', 'h_bridge_y2')
    const close = getScene(CONTENT, 'hyperchute', 'h_act1_close')
    const strapped = newGame(CONTENT, 1)
    strapped.company.treasury = 11_000
    strapped.company.weeklyBurn = 14_000
    strapped.company.weeklyRevenue = 2_000
    expect(resolveScene(y2, strapped).screens![0].prose).toMatch(/six used desks/)
    expect(resolveScene(close, strapped).prose).toMatch(/dangerously low/)

    const funded = newGame(CONTENT, 1)
    funded.company.treasury = 150_000
    funded.company.weeklyBurn = 4_000
    funded.company.weeklyRevenue = 4_000
    expect(resolveScene(y2, funded).screens![0].prose).toMatch(/kept your bank account steady/)
    expect(resolveScene(close, funded).prose).toMatch(/steady revenue/)
  })

  it('reconciles Hyperchute Priya bridges, Delgado leadIn, and suspension counsel with live state', () => {
    const pitch = getScene(CONTENT, 'hyperchute', 'h_priya_pitch')
    const noSeed = newGame(CONTENT, 1)
    expect(resolveScene(pitch, noSeed).leadIn).toMatch(/prototype testing above Mrs\. Delgado/)
    noSeed.company.flags = { delgado_seed: true }
    expect(resolveScene(pitch, noSeed).leadIn).toMatch(/receipt Mrs\. Delgado taped/)

    for (const id of ['h_b_priya_signed', 'h_b_priya_waitlist', 'h_b_priya_alone'] as const) {
      const sc = getScene(CONTENT, 'hyperchute', id)
      const fresh = newGame(CONTENT, 1)
      expect(resolveScene(sc, fresh).prose).toMatch(/attorney|lawyer/i)

      const withTomas = newGame(CONTENT, 1)
      withTomas.world.rels.tomas = { met: true, affinity: 1, respect: 1, standing: 'neutral' }
      expect(resolveScene(sc, withTomas).prose).toMatch(/Tomás/)
      expect(resolveScene(sc, withTomas).prose).not.toMatch(/GET A LAWYER/)

      const diySeen = newGame(CONTENT, 1)
      diySeen.company.seen.push('h_b_container')
      expect(resolveScene(sc, diySeen).prose).toMatch(/templates/)
    }

    const susp = getScene(CONTENT, 'hyperchute', 'h_suspension')
    const noTomas = newGame(CONTENT, 1)
    expect(resolveScene(susp, noTomas).prose).not.toMatch(/Tomás/)
    noTomas.world.rels.tomas = { met: true, affinity: 1, respect: 1, standing: 'neutral' }
    expect(resolveScene(susp, noTomas).prose).toMatch(/send Tomás/)
  })

  it('reconciles Skyline treaty vote, first ride, and endgame prose with prior choices', () => {
    const treaty = getScene(CONTENT, 'skyline', 's_treaty_vote')
    const st = newGame(CONTENT, 1)
    st.company.id = 'skyline'
    st.company.flags = { snap_buried: true }
    expect(resolveScene(treaty, st).leadIn).toMatch(/hidden repair of the kilometer 921 tear/)
    st.company.flags = { snap_quiet: true }
    expect(resolveScene(treaty, st).leadIn).toMatch(/quiet filing of the kilometer 921 tear/)
    st.company.flags = { s_transparent: true }
    expect(resolveScene(treaty, st).leadIn).toMatch(/published report on the kilometer 921 tear/)

    const ride = getScene(CONTENT, 'skyline', 's_first_ride')
    st.company.flags = { cargo_first: true }
    expect(resolveScene(ride, st).leadIn).toMatch(/test cabin is cleared/)
    expect(resolveScene(ride, st).prose).toMatch(/two ceremonial options/)

    const end = getScene(CONTENT, 'skyline', 's_endgame')
    st.company.flags = { record_answer: true }
    expect(resolveScene(end, st).prose).toMatch(/safety record as its permanent law/)
  })
})
