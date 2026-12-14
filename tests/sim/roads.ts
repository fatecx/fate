import type { Policy } from './bots'

/** Follow the preferred decisions, use the strongest available reply in each
 * negotiation, and minimize stress where the route leaves a choice open. */
export function witness(prefs: RegExp[]): Policy {
  return ({ content, st, legal, prompts }) => {
    if (prompts) {
      return legal.reduce((best, i) => (prompts[i].swing ?? 1) > (prompts[best].swing ?? 1) ? i : best)
    }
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
export const IPO_ROAD: RegExp[] = [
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
  /Pay \$6,000 for three weeks of cover/,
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
  /Let an independent break ties/,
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

// A shared board vetoes a personal deal with the buyer.
export const BECOME_THEM_ROAD: RegExp[] = [/Keep the deciding vote with June/, ...IPO_ROAD.slice(0, -5), /Join MERIDIAN yourself as an executive/]
export const WALKAWAY_ROAD: RegExp[] = [...IPO_ROAD.slice(0, -4), /Open-source all of Hyperchute’s technology/]

// ---- TELEPORT witness roads -----------------------------------------------------
// Chapter two's rare endings, proven by design. Each road rides the hyperchute
// IPO prefix (score and cred carry into the biography) then walks its own door.

/** Door one to the second bell: three founders, honest delay, board of allies. */
export const T_LISTING_KEEP: RegExp[] = [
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
export const T_LISTING_CLEAN: RegExp[] = T_LISTING_KEEP.map((re) =>
  re.source.includes('keep the fifth board seat') ? /Refuse ALEPH’s \$2\.5M/ : re,
)

/** The commons: honest road that walks past its own bell to give the cascade away. */
export const T_COMMONS_ROAD: RegExp[] = T_LISTING_KEEP.map((re) =>
  re.source.includes('Go public at the honest share price') ? /Stay private for one more year/ : re,
).concat([/Donate the cascade as an open standard/])

/** The seamless story: blend everywhere, sealed logs, chairman deal, dark bell. */
export const T_PUPPET_ROAD: RegExp[] = [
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
export const T_OUSTED_ROAD: RegExp[] = T_PUPPET_ROAD.map((re) =>
  re.source.includes('Step back to chairman') ? /Fight and call the board vote yourself/ : re,
).concat([/Make no calls and go home to sleep/, /Pack your desk and thank the hangar crew/])

/** The number, taken: HALCYON swallows the road. */
export const T_SWALLOWED_ROAD: RegExp[] = T_LISTING_KEEP.map((re) =>
  re.source.includes('Refuse the buyout and stay independent') ? /Accept the \$340M buyout from HALCYON/ : re,
)


// ---- SKYLINE witness roads --------------------------------------------------------
// Chapter three's endings, proven by design. Roads ride the teleport listing
// prefix (score, cred, and ALEPH's world-scoped respect carry forward).

/** The road open to all: allies built, tear published, treaty won, teacher rides. */
export const S_ASCENT_ROAD: RegExp[] = [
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
  /Take \$2\.1B for 14% and share raw operations data/,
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
export const S_PORT_ROAD: RegExp[] = S_ASCENT_ROAD.map((re) =>
  re.source.includes('first seat to the schoolteacher') ? /Send Anders and the crew up first/ : re,
).concat([/Move the elevator into a public trust/])

/** The builder stays: honest road, first ride to the crew, never lets go. */
export const S_LONG_ROAD: RegExp[] = S_ASCENT_ROAD.map((re) =>
  re.source.includes('first seat to the schoolteacher') ? /Send Anders and the crew up first/ : re,
).concat([/Keep building and running the elevator/, /Sell the company to the commission/])

/** The garrison: honest build, but the wolves win by invitation. */
export const S_GARRISON_ROAD: RegExp[] = S_ASCENT_ROAD.map((re) =>
  re.source.includes('Decline military protection') ? /Accept the naval garrison/ : re,
)

/** The venture-state: the ministry accepted, the flag becomes yours. */
export const S_VENTURE_ROAD: RegExp[] = [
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
export const S_DOMAIN_ROAD: RegExp[] = [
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
  /Take \$2\.1B for 12% and certify the books monthly/,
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
export const S_STUMP_ROAD: RegExp[] = S_DOMAIN_ROAD.map((re) =>
  re.source.includes('Take the buyout and sign it over') ? /Refuse the payout and wind down operations/ : re,
)

/** The fall: margin traded for schedule, tear buried, storm collects. */
export const S_FALL_ROAD: RegExp[] = [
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
  /Take \$2\.1B for 12% and certify the books monthly/,
  /Offer US safety oversight/,
  /Keep your motives private/,
  /Keep running and trust the repair clamps/,
]

/** A destination and one decision that distinguishes the intended route. */
export const WITNESS_ROADS = [
  { company: 'hyperchute', ending: 'triumph_ipo', via: 'h_ipo_road/0', prefs: IPO_ROAD },
  { company: 'hyperchute', ending: 'become_them', via: 'h_offer/1', prefs: BECOME_THEM_ROAD },
  { company: 'hyperchute', ending: 'walkaway_opensource', via: 'h_war_room/1', prefs: WALKAWAY_ROAD },
  { company: 'hyperchute', ending: 'acquired', via: 'h_offer/0', prefs: [/Sell Hyperchute to MERIDIAN/, ...IPO_ROAD] },
  { company: 'hyperchute', ending: 'bankrupt', via: 'h_last_stand/2', prefs: [/Keep fighting on every route/, ...IPO_ROAD] },
  { company: 'teleport', ending: 'listing', via: 't_hale_terms/0', prefs: T_LISTING_KEEP },
  { company: 'teleport', ending: 'listing', via: 't_hale_terms/2', prefs: T_LISTING_CLEAN },
  { company: 'teleport', ending: 'commons', via: 't_commons/0', prefs: T_COMMONS_ROAD },
  { company: 'teleport', ending: 'commons', via: 't_endgame/2',
    prefs: [/Keep the patents/, /Give the cascade to the public standard/, ...T_COMMONS_ROAD] },
  { company: 'teleport', ending: 'bankrupt', via: 't_endgame/1',
    prefs: [/Keep the patents/, /Close the company cleanly/, ...T_COMMONS_ROAD] },
  { company: 'teleport', ending: 'puppet', via: 't_dark_listing/0', prefs: T_PUPPET_ROAD },
  { company: 'teleport', ending: 'ousted', via: 't_coup_loss/0', prefs: T_OUSTED_ROAD },
  { company: 'teleport', ending: 'swallowed', via: 't_halcyon_offer/0', prefs: T_SWALLOWED_ROAD },
  { company: 'skyline', ending: 'ascent', via: 's_vote_count/0', prefs: S_ASCENT_ROAD },
  { company: 'skyline', ending: 'port_authority', via: 's_endgame/0', prefs: S_PORT_ROAD },
  { company: 'skyline', ending: 'long_road', via: 's_endgame/2', prefs: S_LONG_ROAD },
  { company: 'skyline', ending: 'garrison', via: 's_reyes_offer/0', prefs: S_GARRISON_ROAD },
  { company: 'skyline', ending: 'venture_state', via: 's_citizenship/0', prefs: S_VENTURE_ROAD },
  { company: 'skyline', ending: 'eminent_domain', via: 's_vote_count/1', prefs: S_DOMAIN_ROAD },
  { company: 'skyline', ending: 'bankrupt', via: 's_seizure_terms/2', prefs: S_STUMP_ROAD },
  { company: 'skyline', ending: 'cable_fall', via: 's_second_storm/1', prefs: S_FALL_ROAD },
]
