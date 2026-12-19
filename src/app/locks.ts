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
import { fmtMoney } from './simhud'

/** Fiction phrasing for boolean gate-flags required positively ("needs …"). */
export const FLAG_PHRASES: Record<string, string> = {
  lawyer_ally: 'Tomás hired for equity',
  transparent: 'the fleet grounded and fault report published',
  // ---- teleport ---------------------------------------------------------------
  delay_named: 'the 2.6-second delay named at the expo',
  indep_yours: 'control of the fifth board seat kept in the term sheet',
  cass_chief: 'Cass Rivera hired as chief teleoperator',
  t_transparent: 'the full eleven-second log published',
  log_sealed: 'the session log kept sealed',
  ostra_filed: 'a live OSTRA complaint against HALCYON',
  june_seat: 'June Park on the board as cofounder',
  june_angel: 'June Park on the cap table as an angel',
  indep_priya: 'Priya Raghavan in the fifth board seat',
  aleph_raw: 'raw operations data shared with ALEPH',
  farrokh_heard: 'Omid heard out in the hangar',
  honest_delay: 'the honest delay kept as the product',
  // ---- skyline ------------------------------------------------------------------
  asked_rashid: 'Rashid asked directly what Aurelia wants',
  territory_struck: 'the territory clause cut from Aurelia’s deal',
  s_transparent: 'the cable tear published openly',
  access_compact: 'the smaller nations given a veto over fares',
  margin_kept: 'Anders’s safety margin kept',
  humans_rated: 'the cable rated for human passengers',
  refused_garrison: 'the Admiral’s garrison offer turned down',
  marcus_alliance: 'Marcus Vale signed as an alliance partner',
  chen_respected: 'honest terms shared with Ambassador Chen',
  treaty_won: 'the seizure vote defeated',
}

/** Short gold badge labels shown when an earned choice is UNLOCKED. */
const EARNED_FLAG_TAGS: Record<string, string> = {
  lawyer_ally: 'TOMÁS',
  transparent: 'GROUNDED FLEET',
  delay_named: 'NAMED DELAY',
  indep_yours: 'YOUR 5TH SEAT',
  cass_chief: 'CASS',
  t_transparent: 'PUBLISHED LOG',
  log_sealed: 'SEALED LOG',
  ostra_filed: 'OSTRA FILING',
  june_seat: 'JUNE ON BOARD',
  june_angel: 'JUNE',
  indep_priya: 'PRIYA',
  aleph_raw: 'RAW DATA',
  farrokh_heard: 'HEARD OMID',
  honest_delay: 'HONEST DELAY',
  asked_rashid: 'ASKED RASHID',
  territory_struck: 'NO TERRITORY CLAUSE',
  s_transparent: 'PUBLISHED TEAR',
  access_compact: 'FARE VETO',
  margin_kept: 'SAFETY MARGIN',
  humans_rated: 'HUMAN-RATED',
  refused_garrison: 'NO GARRISON',
  marcus_alliance: 'MARCUS ALLIANCE',
  chen_respected: 'CHEN',
  treaty_won: 'TREATY WON',
}

/** Fiction phrasing for states that CLOSE a door when present ("closed — …"). */
export const FLAG_CLOSED: Record<string, string> = {
  lawyer_ally: 'Tomás is already on your cap table',
  bridge_used: 'you already used your bridge loan',
  down_used: 'June already funded a down round',
  indep_yours: 'you already hold the appointment right',
  neg_t_indep_seat: 'Hale agreed to nominate Priya with you',
}

const CLOSED_FALLBACK = 'an earlier choice closed this option'

/** True when a predicate depends on a live negotiation bar outcome (`neg_*`). */
export function hasNegGate(p: Pred | undefined): boolean {
  if (!p) return false
  if (p.k === 'flag' && p.key.startsWith('neg_')) return true
  if (p.k === 'not') return hasNegGate(p.p)
  if (p.k === 'all' || p.k === 'any') return p.of.some(hasNegGate)
  return false
}

/** If a legal choice was unlocked by an earlier ally, flag, or relationship, return a short badge label. */
export function earnedBadge(p: Pred | undefined, st: GameState, name: (id: string) => string): string | null {
  if (!p || !evalPred(p, st)) return null
  const pick = (node: Pred): string | null => {
    switch (node.k) {
      case 'flag':
        if (node.key.startsWith('neg_')) {
          return typeof node.v === 'number' && node.v >= 1 ? 'NEGOTIATION WON' : null
        }
        return EARNED_FLAG_TAGS[node.key] ?? null
      case 'met':
        return name(node.who).split(' ')[0].toUpperCase()
      case 'rel':
        return `${name(node.who).split(' ')[0].toUpperCase()} TRUST`
      case 'all':
      case 'any': {
        for (const child of node.of) {
          if (node.k === 'any' && !evalPred(child, st)) continue
          const hit = pick(child)
          if (hit) return hit
        }
        return null
      }
      default:
        return null
    }
  }
  return pick(p)
}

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
      if (inner.k === 'flag' && inner.key.startsWith('neg_')) {
        if (inner.cmp === 'lte' && inner.v === 0) return { register: 'closed', text: 'you needed to win the negotiation' }
        return { register: 'closed', text: 'lost leverage during the negotiation' }
      }
      if (inner.k === 'flag' && inner.key === 'control' && inner.v === 'shared') {
        return { register: 'closed', text: 'your independent director vetoed a separate job deal' }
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
      if (leaf.key.startsWith('neg_')) {
        if (leaf.cmp === 'eq' && leaf.v === 0) return { register: 'needs', text: 'an even result in the negotiation' }
        if (leaf.cmp === 'gte' && leaf.v === 0) return { register: 'needs', text: 'at least an even result in the negotiation' }
        return {
          register: 'needs',
          text: typeof leaf.v === 'number' && leaf.v >= 1 ? 'strong leverage in the negotiation' : 'a lost negotiation',
        }
      }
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
      return { register: 'needs', text: `${fmtMoney(leaf.v)} in the bank` }
    case 'runway':
      return { register: 'needs', text: `${leaf.v} weeks of runway` }
    case 'age':
      return { register: 'needs', text: `a company ${leaf.v} weeks old` }
    case 'stake': {
      const who = leaf.who === 'founder' ? 'you' : name(leaf.who)
      return { register: 'needs', text: `${who} holding ${leaf.v}%` }
    }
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
  if (requires.k === 'all') {
    const unmet = requires.of.filter((p) => !evalPred(p, st)).map((p) => lockCopy(p, st, name))
    return { closed: unmet.flatMap((c) => c.closed), needs: unmet.flatMap((c) => c.needs) }
  }
  if (requires.k === 'any' && !evalPred(requires, st)) {
    const options = requires.of.map((p) => lockCopy(p, st, name))
    const available = options.filter((c) => !c.closed.length).map((c) => c.needs.join(' and '))
    if (available.length) return { closed: [], needs: [available.join(' or ')] }
  }
  const closed: string[] = []
  const needs: string[] = []
  for (const leaf of failingLeaves(requires, st)) {
    const c = phraseLeaf(leaf, name)
    if (c.register === 'closed') closed.push(c.text)
    else needs.push(c.text)
  }
  return { closed, needs }
}
