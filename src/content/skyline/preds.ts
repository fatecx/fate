import type { Pred } from '../../engine/predicates'

/**
 * SKYLINE — shared predicate vocabulary. The treaty vote resolves through
 * alliances built all chapter. The engine decides, the prose narrates.
 */

const flag = (key: string, v: boolean | number | string = true): Pred => ({
  k: 'flag',
  scope: 'company',
  key,
  cmp: 'eq',
  v,
})

const not = (p: Pred): Pred => ({ k: 'not', p })
const all = (...of: Pred[]): Pred => ({ k: 'all', of })
const any = (...of: Pred[]): Pred => ({ k: 'any', of })

/** Marcus Vale's MERIDIAN bloc stands with you at the table. */
export const MARCUS_BLOC: Pred = flag('marcus_alliance')

/** ALEPH backs you — honesty compounds across chapters (world-scoped rel). */
export const ALEPH_BACKING: Pred = { k: 'rel', who: 'aleph', field: 'respect', cmp: 'gte', v: 4 }

/** Chen's bloc abstains — earned by matching his plain honesty at dinner. */
export const CHEN_NEUTRAL: Pred = flag('chen_respected')

/** Publishing the tear and signing a treaty are separate commitments. */
export const S_TRANSPARENT: Pred = flag('s_transparent')
export const ACCESS_COMPACT: Pred = flag('access_compact')
const SMALL_NATIONS = any(S_TRANSPARENT, ACCESS_COMPACT)

export const AUDITED_TERMS: Pred = { k: 'flag', scope: 'company', key: 'neg_s_aleph_anchor', cmp: 'gte', v: 1 }
export const LIVE_FEED_ONLY: Pred = { k: 'flag', scope: 'company', key: 'neg_s_aleph_anchor', cmp: 'lte', v: -1 }
export const HALL_SUPPORT: Pred = { k: 'flag', scope: 'company', key: 'neg_s_treaty_vote', cmp: 'gte', v: 1 }
export const HALL_OPPOSED: Pred = { k: 'flag', scope: 'company', key: 'neg_s_treaty_vote', cmp: 'lte', v: -1 }

/** Okonkwo, the judge, is convinced. Never bought — convinced. */
export const OKONKWO_CONVINCED: Pred = { k: 'rel', who: 'okonkwo', field: 'respect', cmp: 'gte', v: 2 }

/**
 * The treaty vote. Winning takes the judge PLUS any two of the four
 * alliances. Deterministic — you either built the room or you didn't.
 */
export const WIN_TREATY: Pred = all(
  OKONKWO_CONVINCED,
  any(
    all(MARCUS_BLOC, ALEPH_BACKING),
    all(MARCUS_BLOC, CHEN_NEUTRAL),
    all(MARCUS_BLOC, SMALL_NATIONS),
    all(ALEPH_BACKING, CHEN_NEUTRAL),
    all(ALEPH_BACKING, SMALL_NATIONS),
    all(CHEN_NEUTRAL, SMALL_NATIONS),
  ),
)

export const LOSE_TREATY: Pred = not(WIN_TREATY)

/** The cable carries people, not just cargo — the dream stayed whole. */
export const HUMANS_RATED: Pred = flag('humans_rated')

/** You moved to the platform. The build got you. Earth got less of you. */
export const UPROOTED: Pred = flag('uprooted')

/** Where the road touches the Earth — the anchor site, three dots on the ocean map. */
export const SITE_KIRIBELA: Pred = flag('site_kiribela')
export const SITE_US: Pred = flag('site_us')
export const SITE_OPEN_SEA: Pred = flag('site_open_sea')

/** The Series B: the page-nine clause slept, was struck in ink, or was never signed. */
export const TERRITORY_CLAUSE: Pred = flag('territory_clause')
export const TERRITORY_STRUCK: Pred = flag('territory_struck')
export const NO_AURELIA: Pred = flag('no_aurelia')

/** At tea, you asked Rashid what Aurelia wanted to become — and he told you. */
export const ASKED_RASHID: Pred = flag('asked_rashid')

export const RASHID_REFUSES: Pred = { k: 'flag', scope: 'company', key: 'neg_s_aurelia_b', cmp: 'lte', v: -1 }
export const CAN_STRIKE_CLAUSE: Pred = any(
  all(ASKED_RASHID, not(RASHID_REFUSES)),
  { k: 'flag', scope: 'company', key: 'neg_s_aurelia_b', cmp: 'gte', v: 2 },
)

/** How the tear at kilometer 921 was told: through channels only, or not at all. */
export const SNAP_QUIET: Pred = flag('snap_quiet')
export const SNAP_BURIED: Pred = flag('snap_buried')

/** The terrace treaty: Aurelia hosts, never owns. */
export const AURELIA_TREATY: Pred = flag('aurelia_treaty')
