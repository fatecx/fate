/**
 * Lock presentation — the one place that decides how an unavailable choice
 * reads. Every locked choice STAYS VISIBLE (a closed door you can stare at is
 * part of the biography). Copy comes in two registers:
 *  - "needs …"  — a threshold you haven't reached yet. Aspirational.
 *  - "closed —" — a door your earlier choices shut forever. Permanent.
 * Raw predicate syntax must never leak; tests/locks.spec.ts enforces coverage.
 */
import type { Pred } from '../engine/predicates'
import { evalPred } from '../engine/predicates'
import type { GameState } from '../engine/types'

/** Fiction phrasing for boolean gate-flags required positively ("needs …"). */
export const FLAG_PHRASES: Record<string, string> = {
  lawyer_ally: 'Tomás retained for points, not cash',
  transparent: 'the fleet grounded and the fault report published',
  seed_room_shaken: 'June wavering on the garage terms',
  seed_room_lost: 'June closing her notebook on the first offer',
  a_room_shaken: 'the Sandhill partner cooling in the room',
  a_room_lost: 'the Sandhill partner pulling the lead check',
  // ---- teleport ---------------------------------------------------------------
  delay_named: 'the delay named out loud at the expo',
  indep_yours: 'the independent seat kept in founder hands at the term sheet',
  cass_chief: 'Cass Rivera hired as chief teleoperator',
  t_transparent: 'the eleven seconds published, the fault marked in your own hand',
  log_sealed: 'the session log under seal',
  ostra_filed: 'a live OSTRA docket against the monopoly',
  june_seat: 'June Park on the board as cofounder-CFO',
  june_angel: 'June Park on the cap table as an angel',
  indep_priya: 'Priya Raghavan in the independent seat',
  aleph_raw: 'ALEPH fed the raw feeds, aborts and all',
  farrokh_heard: 'the 3 a.m. hearing-out at the dark bench',
  honest_delay: 'the honest delay as the product',
  // ---- skyline ------------------------------------------------------------------
  asked_rashid: 'the real question asked over tea — what Aurelia wants to become',
  territory_struck: 'the territory clause struck from Aurelia’s money',
  s_transparent: 'the tear at kilometer 921 published, marked in your own hand',
  margin_kept: 'Anders’s safety margin kept over the board’s schedule',
  humans_rated: 'the cable rated for people, escape pods and all',
  refused_garrison: 'the Admiral’s umbrella declined before the vote',
  marcus_alliance: 'Marcus Vale’s alliance signed across a diner table',
  chen_respected: 'a paragraph of truth given to the honest rival',
  treaty_won: 'the seizure defeated on the commission floor',
}

/** Fiction phrasing for states that CLOSE a door when present ("closed — …"). */
export const FLAG_CLOSED: Record<string, string> = {
  lawyer_ally: 'Tomás is already on your cap table; allies don’t bill twice',
  bridge_used: 'the bridge loan is spent; nobody lends against everything twice',
  down_used: 'June already doubled down once this life',
  seed_room_shaken: 'June caught the hedge — she won’t budge on equity now',
  seed_room_lost: 'you lost June in the garage — the original check is off the table',
  a_room_shaken: 'the Sandhill partner cooled in the room — pushing for 15% kills the deal',
  a_room_lost: 'the Sandhill partner closed his laptop — the $2M round fell through',
}

const CLOSED_FALLBACK = 'a road you took earlier sealed this one'

/** Leaves of the predicate that are failing right now. */
export function failingLeaves(p: Pred, st: GameState, negate = false): Pred[] {
  const holds = evalPred(p, st) !== negate
  if (holds) return []
  switch (p.k) {
    case 'all':
    case 'any':
      return negate ? [p] : p.of.flatMap((q) => failingLeaves(q, st))
    case 'not':
      return failingLeaves(p.p, st, !negate)
    default:
      return [negate ? { k: 'not', p } : p]
  }
}

export interface LeafCopy {
  register: 'needs' | 'closed'
  text: string
}

/** How a single failing leaf reads — always in fiction, never raw syntax. */
export function phraseLeaf(leaf: Pred, name: (id: string) => string): LeafCopy {
  switch (leaf.k) {
    case 'not': {
      const inner = leaf.p
      if (inner.k === 'flag' && FLAG_CLOSED[inner.key]) {
        return { register: 'closed', text: FLAG_CLOSED[inner.key] }
      }
      if (inner.k === 'met') {
        return { register: 'closed', text: `${name(inner.who)} already knows you — that ship sailed` }
      }
      return { register: 'closed', text: CLOSED_FALLBACK }
    }
    case 'met':
      return { register: 'needs', text: `${name(leaf.who)} in your corner` }
    case 'rel':
      return {
        register: 'needs',
        text: leaf.field === 'respect' ? `${name(leaf.who)}’s respect` : `${name(leaf.who)}’s trust`,
      }
    case 'flag':
      return { register: 'needs', text: FLAG_PHRASES[leaf.key] ?? CLOSED_FALLBACK }
    case 'stress':
      return {
        register: 'needs',
        text: leaf.cmp === 'lt' || leaf.cmp === 'lte' ? 'a founder who has slept' : 'more pressure than this',
      }
    case 'score':
      return { register: 'needs', text: `a founder score of ${leaf.v}` }
    case 'rep':
      return { register: 'needs', text: `cred of ${leaf.v >= 0 ? '+' : ''}${leaf.v}` }
    case 'treasury':
      return { register: 'needs', text: `$${Math.round(leaf.v / 1000)}k in the bank` }
    case 'runway':
      return { register: 'needs', text: `${leaf.v} weeks of runway` }
    case 'age':
      return { register: 'needs', text: `a company ${leaf.v} weeks old` }
    case 'stake':
      return { register: 'needs', text: `${name(leaf.who)} holding ${leaf.v}%` }
    case 'seen':
      return { register: 'needs', text: 'a scene this life hasn’t reached' }
    case 'corpse':
      return { register: 'needs', text: 'a company already in the ground' }
    default:
      return { register: 'needs', text: CLOSED_FALLBACK }
  }
}

export interface LockCopy {
  /** Doors your past sealed (permanent). Takes display priority. */
  closed: string[]
  /** Thresholds not yet met (aspirational). */
  needs: string[]
}

/** Full lock copy for a failing `requires`. */
export function lockCopy(requires: Pred, st: GameState, name: (id: string) => string): LockCopy {
  const closed: string[] = []
  const needs: string[] = []
  for (const leaf of failingLeaves(requires, st)) {
    const c = phraseLeaf(leaf, name)
    if (c.register === 'closed') closed.push(c.text)
    else needs.push(c.text)
  }
  return { closed, needs }
}
