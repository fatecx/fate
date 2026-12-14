/**
 * Economy + Monte Carlo acceptance gates. Bands are loose until P2 content
 * lands; the infrastructure assertions (no crashes, sane ranges, ending
 * coverage) are hard.
 */
import { describe, expect, it } from 'vitest'
import { CONTENT } from '../src/content/world'
import { applyEffects } from '../src/engine/effects'
import { newGame } from '../src/engine/reduce'
import { netBurn, runwayWeeks, type GameState } from '../src/engine/types'
import { eliteBot, greedyBot, randomBot, type Policy } from './sim/bots'
import { playBiography, type RunResult } from './sim/run'

function sweep(policy: typeof randomBot | typeof greedyBot | typeof eliteBot, seeds: number[]): RunResult[] {
  return seeds.map((s) => playBiography(CONTENT, s, policy))
}

/**
 * Witness pilot: plays by ordered label preferences, falling back to the
 * least-stress legal choice. Rare endings must be reachable BY DESIGN, not by
 * random bots stumbling in — each witness documents one authored road.
 */
function witness(prefs: RegExp[]): Policy {
  return ({ content, st, legal }) => {
    const scene = content.chapters[st.company.id].scenes.find((s) => s.id === st.company.queue[0])!
    for (const re of prefs) {
      const i = legal.find((ix) => re.test(scene.choices[ix].label))
      if (i !== undefined) return i
    }
    let best = legal[0]
    let bestD = Infinity
    for (const ix of legal) {
      const d = scene.choices[ix].effects.reduce((s, fx) => s + (fx.e === 'stress' ? fx.d : 0), 0)
      if (d < bestD) {
        bestD = d
        best = ix
      }
    }
    return best
  }
}

// The road to the bell: seed money, allies, corridor, drops, cred, capital, refusal, composure.
const IPO_ROAD: RegExp[] = [
  /Take \$10k for 1%/,
  /Find an experienced advisor/,
  /Give Priya 2% equity/,
  /Give Tomás 1% equity/,
  /Hear June’s investment offer/,
  /Take \$150k for 8%/,
  /Take June’s \$90,000 down round/,
  /Take a \$40,000 bridge loan/,
  /File the corridor pilot/,
  /Ask Tomás to call in a favor/,
  /Accept the flight corridor/,
  /Open the waitlist/,
  /Take three weeks off/,
  /Hire Sofia full-time for \$9,500/,
  /Stay polite and answer his questions/,
  /Give Nadia full access/,
  /Move into year two/,
  /Keep your prices and promote your on-time record/,
  /Hire them as full W-2 employees/,
  /Comply fully and pause/,
  /Add a second parts supplier in Reno/,
  /Give her 2% more equity as a co-founder/,
  /Do the national TV interviews/,
  /Accept \$2M for 20% equity/,
  /Split control evenly/,
  /Ground the fleet/,
  /Give her everything on the record/,
  /Promise full honesty and public safety fixes/,
  /Testify yourself/,
  /Refuse the \$200 million buyout/,
  /File to take Hyperchute public/,
  /Wait one more quarter/,
  /Run free routes for local schools/,
  /Accept the fair price and take Hyperchute public/,
]

const BECOME_THEM_ROAD: RegExp[] = [...IPO_ROAD.slice(0, -5), /Join MERIDIAN yourself as an executive/]
const WALKAWAY_ROAD: RegExp[] = [...IPO_ROAD.slice(0, -4), /Open-source all of Hyperchute’s technology/]

// ---- TELEPORT witness roads -----------------------------------------------------
// Chapter two's rare endings, proven by design. Each road rides the hyperchute
// IPO prefix (score and cred carry into the biography) then walks its own door.

/** Door one to the second bell: three founders, honest delay, board of allies. */
const T_LISTING_KEEP: RegExp[] = [
  ...IPO_ROAD,
  /Shake his hand and build it together/,
  /Split the company fifty-fifty/,
  /Make June your third founder/,
  /Start with the Moon, promise Mars/,
  /Pay \$120,000 cash up front/,
  /Invite a Shackleton Verge commander/,
  /Pay \$180,000 to flight-rate/,
  /Spend \$45,000 on a full island booth/,
  /Call out the 2\.6-second delay/,
  /Sign Salazar’s pilot letter/,
  /Ask June to pay on her personal card/,
  /Take \$2\.5M, but keep the fifth board seat/,
  /Guarantee base maintenance hours/,
  /Hire Cass full-time as chief teleoperator/,
  /Keep the real 2\.6-second delay everywhere/,
  /Use your Series A clause to seat Priya/,
  /Send every raw log and incident report/,
  /Present the honest, lower revenue forecast/,
  /Give Sofia firmware control/,
  /Publish the full log and halt tourist rides/,
  /File an access complaint with OSTRA/,
  /Fly him to the Cape/,
  /Fight and call the board vote yourself/,
  /Spend the evening with June/,
  /Move on to the regular board agenda/,
  /Testify with the log you already published/,
  /Refuse the buyout and stay independent/,
  /Go public at the honest share price/,
]

/** Door two: the clean-money road — no ALEPH, no Hale, no coup, bootstrapped bell. */
const T_LISTING_CLEAN: RegExp[] = T_LISTING_KEEP.map((re) =>
  re.source.includes('keep the fifth board seat') ? /Refuse ALEPH’s \$2\.5M/ : re,
)

/** The commons: honest road that walks past its own bell to give the cascade away. */
const T_COMMONS_ROAD: RegExp[] = T_LISTING_KEEP.map((re) =>
  re.source.includes('Go public at the honest share price') ? /Stay private for one more year/ : re,
).concat([/Donate the cascade as an open standard/])

/** The seamless story: blend everywhere, sealed logs, chairman deal, dark bell. */
const T_PUPPET_ROAD: RegExp[] = [
  ...IPO_ROAD.slice(0, -2),
  /File to take Hyperchute public/,
  /Accept the fair price and take Hyperchute public/,
  /Question his math/,
  /Offer seventy-thirty/,
  /Take her money and keep her an angel/,
  /Commit to the Moon and drop Mars/,
  /Build the robot bodies yourself/,
  /Throw a hangar dinner/,
  /Ask Ray to build the kit on credit/,
  /Spend \$18,000 on a small corner booth/,
  /Hide the lag with timed demo scripts/,
  /Close Salazar, Vance, and Hale all tonight/,
  /Convince the hotel manager to invoice you later/,
  /Accept the \$2\.5M term sheet as written/,
  /Promise full hours to bases and tourists/,
  /Pass on Cass/,
  /Turn on the blend across all robots/,
  /Accept ALEPH’s candidate/,
  /Send the polished board deck/,
  /Present the aggressive growth forecast/,
  /Give a vague statement about latency software/,
  /Give him space to cool off/,
  /Option three: keep his title/,
  /Pay \$350,000 to settle and seal/,
  /Take the partnership meeting/,
  /Promise to visit after the quarter closes/,
  /Step back to chairman and hire a CEO/,
  /Let your lawyers handle the hearing/,
  /Refuse the buyout and stay independent/,
  /Go public and sell the polished story/,
]

/** The count goes against you: broken cofounder, hostile board, removed for cause. */
const T_OUSTED_ROAD: RegExp[] = T_PUPPET_ROAD.map((re) =>
  re.source.includes('Step back to chairman') ? /Fight and call the board vote yourself/ : re,
).concat([/Make no calls and go home to sleep/, /Pack your desk and thank the hangar crew/])

/** The number, taken: HALCYON swallows the road. */
const T_SWALLOWED_ROAD: RegExp[] = T_LISTING_KEEP.map((re) =>
  re.source.includes('Refuse the buyout and stay independent') ? /Accept the \$340M buyout from HALCYON/ : re,
)


// ---- SKYLINE witness roads --------------------------------------------------------
// Chapter three's endings, proven by design. Roads ride the teleport listing
// prefix (score, cred, and ALEPH's world-scoped respect carry forward).

/** The road open to all: allies built, tear published, treaty won, teacher rides. */
const S_ASCENT_ROAD: RegExp[] = [
  ...T_LISTING_KEEP,
  /Hire him as chief engineer with 4% equity/,
  /Hire Mateo as chief of staff/,
  /Partner with MERIDIAN and take \$60M/,
  /Publish the test footage to the world/,
  /Take \$140M from the venture syndicate/,
  /Anchor in international waters/,
  /Keep the five-year safety margin/,
  /Refuse Aurelia and raise \$350M/,
  /Move onto FIRST RUNG full time/,
  /Rate the elevator for human passengers/,
  /Hire private security for the convoys/,
  /Publish the full tear report publicly/,
  /Refuse the ministry and stay independent/,
  /Bring global press to the blockade line/,
  /Take \$2\.1B and share raw operations data/,
  /Cite your public safety record/,
  /Tell him straight: ordinary people deserve space/,
  /Invite Anders and Anneke to dinner/,
  /Say nobody should own it forever/,
  /Thank him and rely on your record/,
  /Decline military protection and face the vote/,
  /Lock fair ticket prices into the charter/,
  /Read the tally: the seizure fails/,
  /Give the first seat to the schoolteacher/,
]

/** The port authority: same honest road, but the builder lets go on purpose. */
const S_PORT_ROAD: RegExp[] = S_ASCENT_ROAD.map((re) =>
  re.source.includes('first seat to the schoolteacher') ? /Send Anders and the crew up first/ : re,
).concat([/Move the elevator into a public trust/])

/** The builder stays: honest road, first ride to the crew, never lets go. */
const S_LONG_ROAD: RegExp[] = S_ASCENT_ROAD.map((re) =>
  re.source.includes('first seat to the schoolteacher') ? /Send Anders and the crew up first/ : re,
).concat([/Keep building and running the elevator/, /Sell the company to the commission/])

/** The garrison: honest build, but the wolves win by invitation. */
const S_GARRISON_ROAD: RegExp[] = S_ASCENT_ROAD.map((re) =>
  re.source.includes('Decline military protection') ? /Accept the naval garrison/ : re,
)

/** The venture-state: the ministry accepted, the flag becomes yours. */
const S_VENTURE_ROAD: RegExp[] = [
  ...T_LISTING_KEEP,
  /Hire him on salary/,
  /Take the \$60M without a freight partnership/,
  /Show the proof privately/,
  /Take \$140M from the venture syndicate/,
  /Anchor in Kiribela/,
  /Rush the lower cable/,
  /Sign the \$600M deal as written/,
  /Stay on shore/,
  /Launch cargo first/,
  /Accept Admiral Reyes-Cain’s naval escorts/,
  /Report the tear to regulators only/,
  /Accept the ministry and join Aurelia/,
]

/** Eminent domain: alliances never built, the count carries, the road is bought. */
const S_DOMAIN_ROAD: RegExp[] = [
  ...T_LISTING_KEEP,
  /Hire him on salary/,
  /Take the \$60M without a freight partnership/,
  /Show the proof privately/,
  /Take \$140M from the venture syndicate/,
  /Anchor in US waters/,
  /Rush the lower cable/,
  /Refuse Aurelia and raise \$350M/,
  /Stay on shore/,
  /Launch cargo first/,
  /Accept Admiral Reyes-Cain’s naval escorts/,
  /Report the tear to regulators only/,
  /Refuse the ministry and stay independent/,
  /Meet Volkov and pay the transit fee/,
  /Take \$2\.1B and share standard reports only/,
  /Offer US safety oversight/,
  /Keep your motives private/,
  /Keep it cold and treat her as an enemy/,
  /Defend your record as an honest owner/,
  /Ask what the delegates fear most/,
  /Decline military protection and face the vote/,
  /Stand on your safety and build record/,
  /Read the tally: the seizure passes/,
  /Take the buyout and sign it over/,
]

/** The stump: seized, and refused out of spite — the nations inherit a ruin. */
const S_STUMP_ROAD: RegExp[] = S_DOMAIN_ROAD.map((re) =>
  re.source.includes('Take the buyout and sign it over') ? /Refuse the payout and wind down operations/ : re,
)

/** The fall: margin traded for schedule, tear buried, storm collects. */
const S_FALL_ROAD: RegExp[] = [
  ...T_LISTING_KEEP,
  /Hire him on salary/,
  /Take the \$60M without a freight partnership/,
  /Show the proof privately/,
  /Take \$140M from the venture syndicate/,
  /Anchor in Kiribela/,
  /Take the fast three-year plan/,
  /Sign the \$600M deal as written/,
  /Stay on shore/,
  /Launch cargo first/,
  /Accept Admiral Reyes-Cain’s naval escorts/,
  /Log the repair internally/,
  /Refuse the ministry and stay independent/,
  /Meet Volkov and pay the transit fee/,
  /Take \$2\.1B and share standard reports only/,
  /Offer US safety oversight/,
  /Keep your motives private/,
  /Keep running and trust the repair clamps/,
]

describe('derived-number math', () => {
  it('runway = treasury / net burn', () => {
    const st = newGame(CONTENT, 1)
    st.company.treasury = 120000
    st.company.weeklyBurn = 3800
    st.company.weeklyRevenue = 0
    expect(netBurn(st.company)).toBe(3800)
    expect(runwayWeeks(st.company)).toBeCloseTo(31.58, 1)
    // profitable company: runway is infinite
    st.company.weeklyRevenue = 5000
    expect(runwayWeeks(st.company)).toBe(Infinity)
  })

  it('stake grants dilute post-money: everyone scales by (100-x)/100', () => {
    const st = newGame(CONTENT, 1)
    applyEffects(st, [
      { e: 'stake', who: 'priya', d: 2 },
      { e: 'stake', who: 'tomas', d: 1 },
      { e: 'stake', who: 'june', d: 8 },
    ])
    // Sequential post-money grants compound: each grant scales everyone by (100-x)/100.
    const pct = (who: string) => st.company.capTable.find((s) => s.who === who)?.pct ?? -1
    expect(pct('june')).toBeCloseTo(8, 5)
    expect(pct('tomas')).toBeCloseTo(1 * 0.92, 5)
    expect(pct('priya')).toBeCloseTo(2 * 0.99 * 0.92, 5)
    expect(pct('founder')).toBeCloseTo(100 * 0.98 * 0.99 * 0.92, 5)
    const total = st.company.capTable.reduce((s, x) => s + x.pct, 0)
    expect(total).toBeLessThanOrEqual(100.001)
  })
})

describe('monte carlo biography sweep', () => {
  const random = sweep(randomBot, Array.from({ length: 600 }, (_, i) => i + 1))
  const greedy = sweep(greedyBot, Array.from({ length: 200 }, (_, i) => i + 1))
  const elite = sweep(eliteBot, Array.from({ length: 200 }, (_, i) => i + 1))
  const all = [...random, ...greedy, ...elite]

  it('every biography completes without abort or violation', () => {
    for (const r of all) {
      expect(r.aborted, `seed ${r.seed} aborted`).toBe(false)
      expect(r.violations, `seed ${r.seed}: ${r.violations.join('; ')}`).toEqual([])
      expect(r.chapters.length).toBe(3)
    }
  })

  it('biographies run a sane number of epochs', () => {
    const epochs = all.map((r) => r.epochs).sort((a, b) => a - b)
    const median = epochs[Math.floor(epochs.length / 2)]
    expect(median).toBeGreaterThan(12)
    expect(median).toBeLessThan(900)
  })

  it('every ending of every chapter is reachable — sweep plus authored witness roads', () => {
    const witnesses = [
      IPO_ROAD,
      BECOME_THEM_ROAD,
      WALKAWAY_ROAD,
      T_LISTING_KEEP,
      T_LISTING_CLEAN,
      T_COMMONS_ROAD,
      T_PUPPET_ROAD,
      T_OUSTED_ROAD,
      T_SWALLOWED_ROAD,
      S_ASCENT_ROAD,
      S_PORT_ROAD,
      S_LONG_ROAD,
      S_GARRISON_ROAD,
      S_VENTURE_ROAD,
      S_DOMAIN_ROAD,
      S_STUMP_ROAD,
      S_FALL_ROAD,
    ].flatMap((prefs) => [3, 11, 29].map((seed) => playBiography(CONTENT, seed, witness(prefs))))
    const seen = new Set(
      [...all, ...witnesses].flatMap((r) => r.chapters.map((c) => `${c.id}:${c.endingId}`)),
    )
    for (const id of ['hyperchute', 'teleport', 'skyline'] as const) {
      for (const e of CONTENT.chapters[id].endings) {
        expect(seen.has(`${id}:${e.id}`), `unreached: ${id}:${e.id}`).toBe(true)
      }
    }
  })

  it('the authored IPO road actually rings the bell', () => {
    const runs = [3, 11, 29].map((s) => playBiography(CONTENT, s, witness(IPO_ROAD)))
    const hits = runs.filter((r) => r.chapters.some((c) => c.id === 'hyperchute' && c.endingId === 'triumph_ipo'))
    expect(hits.length, 'no witness seed completes the hardest path').toBeGreaterThan(0)
  })

  it('the second bell has two doors — allies-board road and clean-money road both list', () => {
    for (const [name, prefs] of [
      ['keep', T_LISTING_KEEP],
      ['clean', T_LISTING_CLEAN],
    ] as const) {
      const runs = [3, 11, 29].map((s) => playBiography(CONTENT, s, witness(prefs)))
      const hits = runs.filter((r) => r.chapters.some((c) => c.id === 'teleport' && c.endingId === 'listing'))
      expect(hits.length, `teleport listing unreachable via ${name} door`).toBeGreaterThan(0)
    }
  })

  it('the treaty is alliance math: the built room wins, the empty room loses', () => {
    const wins = [3, 11, 29].map((s) => playBiography(CONTENT, s, witness(S_ASCENT_ROAD)))
    expect(
      wins.filter((r) => r.chapters.some((c) => c.id === 'skyline' && c.endingId === 'ascent')).length,
      'the ascent road never rode the cable',
    ).toBeGreaterThan(0)
    const losses = [3, 11, 29].map((s) => playBiography(CONTENT, s, witness(S_DOMAIN_ROAD)))
    expect(
      losses.filter((r) => r.chapters.some((c) => c.id === 'skyline' && c.endingId === 'eminent_domain')).length,
      'the empty-room road never lost the treaty',
    ).toBeGreaterThan(0)
  })

  it('the coup is seat math: the hostile-board road ends removed for cause', () => {
    const runs = [3, 11, 29].map((s) => playBiography(CONTENT, s, witness(T_OUSTED_ROAD)))
    const hits = runs.filter((r) => r.chapters.some((c) => c.id === 'teleport' && c.endingId === 'ousted'))
    expect(hits.length, 'ousted road never lost the vote').toBeGreaterThan(0)
  })

  it('the bell has one golden door: no grounding, no IPO — even on an otherwise perfect road', () => {
    // Same elite road, but the accident is settled quietly instead of grounding
    // the fleet. The transparent gate at the pricing call must hold shut.
    const NO_GROUND = IPO_ROAD.map((re) =>
      re.source.includes('Ground the fleet') ? /Pay a \$90,000 private settlement/ : re,
    )
    for (const seed of [3, 11, 29]) {
      const r = playBiography(CONTENT, seed, witness(NO_GROUND))
      const h = r.chapters.find((c) => c.id === 'hyperchute')
      expect(h?.endingId, `seed ${seed} rang the bell without grounding the fleet`).not.toBe('triumph_ipo')
    }
  })

  it('the panic counter works and panic happens somewhere', () => {
    expect(all.every((r) => Number.isInteger(r.panics) && r.panics >= 0)).toBe(true)
    expect(all.reduce((s, r) => s + r.panics, 0)).toBeGreaterThan(0)
  })
})
