import type { AchievementDef, ChapterDef, EndingDef, PrologueBeat, SignatureDef } from '../schema'
import { ACT_ONE } from './act-one'
import { ACT_TWO } from './act-two'
import { ACT_THREE } from './act-three'
import { SURVIVAL } from './survival'
import { LATE_STUBS } from './late-stubs'

const ENDINGS: readonly EndingDef[] = [
  {
    id: 'triumph_ipo',
    title: 'THE PEOPLE’S NETWORK',
    kind: 'triumph',
    art: 'world_bell',
    score: 'peoples_network',
    scoreBonus: 12,
    skipYears: 2,
    screens: [
      {
        art: 'world_roadshow',
        bg: 'roadshow',
        prose:
          'The night before the IPO, the pricing call runs ninety minutes past midnight. The lead banker keeps circling the higher share price that will grab headlines. You stick to the lower share price so regular families will not get wiped out if the stock drops.\n\nWhen you say your final number, the call goes quiet. Across the table, the lawyer who drafted the offer closes his eyes in relief.',
      },
      {
        art: 'world_bell',
        bg: 'exchange',
        prose:
          'At 9:28 a.m., the stock exchange floor is loud and crowded. Someone hands you a wooden sign with your ticker symbol on it, and your hands feel steady for the first time in three years.\n\nMrs. Delgado stands at the podium rail in a borrowed coat and her house slippers. At eighty-one, she decided she was going to stay comfortable. She rests her hand on the bell button and smiles at the cameras.\n\nAt 9:31, she presses it, and the opening bell rings across the whole room.',
      },
      {
        art: 'world_dawn_flights',
        bg: 'wind',
        prose:
          'By the time the market closes, shares in your aerial delivery network belong to teachers’ pension funds, index funds, and a retired dispatcher in Ohio who bought eleven shares at lunch. The front cover of the offering document keeps the line your lawyers tried to cut: THE NEIGHBORHOODS IT SERVES.\n\nOver the Flats that evening, your shuttles hover on schedule and lower packages gently onto porches that used to sit inside a gray no-service zone. The old map was wrong, and your company proved it.',
      },
      {
        art: 'world_legend_clip',
        bg: 'corp',
        prose:
          'Back in a MERIDIAN planning office, a printer pushes out an updated city delivery map. The old LOW-DENSITY YIELD label over your neighborhood is gone, and the new label reads COMPETITOR.',
      },
    ],
    prose:
      'HYPERCHUTE goes public at 9:31 a.m. Mrs. Delgado presses the opening bell on the exchange floor in her house slippers and a borrowed coat. Your delivery network now belongs to the people it serves, and you built it without selling out to MERIDIAN.',
    interlude: {
      kicker: 'INTERLUDE · TWO YEARS',
      title: 'AFTER THE IPO',
      art: 'inter_h_ipo',
      prose:
        'Two years of board decks and quarterly investor calls pass quickly. You now have real wealth, and your shuttles fly across the Flats every day. Running a steady public company leaves you restless for a bigger problem. June picks up on the first ring when you call. “I knew you would call,” she says. “What are we building next?”',
    },
  },
  {
    id: 'acquired',
    art: 'end_acquired',
    title: 'SOLD TO MERIDIAN',
    kind: 'sale',
    scoreBonus: 6,
    skipYears: 4,
    prose:
      'MERIDIAN paints your delivery tubes blue and brings them to wealthy neighborhoods with higher profit margins. You keep the old Flats sticker on your desk as a reminder of what you gave up.',
    interlude: {
      kicker: 'INTERLUDE · FOUR YEARS',
      title: 'THE NON-COMPETE',
      art: 'inter_h_acquired',
      prose:
        'You spend four years vesting inside the company that bought you out. You have a nice office with your name on the door and no window. You watch MERIDIAN shelve your plans for the neighborhood and call it cost control. In the fourth winter, you walk past your old prototype locked in a lobby display case. Your non-compete expired in June. You call June Park that night, and she answers on the first ring. “There you are,” she says. “What took you so long?”',
    },
  },
  {
    id: 'bankrupt',
    art: 'end_bankrupt',
    title: 'BANKRUPT BUT BELOVED',
    kind: 'noble',
    scoreBonus: 4,
    skipYears: 1,
    prose:
      'You take down the HYPERCHUTE sign and clear out the garage. Word spreads through the Flats before the last box reaches the curb. Neighbors stop at the stairs to ask what you will build next.',
    interlude: {
      kicker: 'INTERLUDE · ONE YEAR',
      title: 'THE YEAR OF ODD JOBS',
      art: 'inter_h_bankrupt',
      prose:
        'You spend a year living in your parents’ basement and consulting for founders who need your hard-earned advice. Your old model rockets still sit on the shelf in your bedroom, and dinner with your parents is quiet and supportive. You even drive a delivery van for a rival company for three months to learn their routes from the inside. You keep the old garage sign under your bed. When the phone finally rings about a new company, your failure has prepared you for it.',
    },
  },
  {
    id: 'become_them',
    art: 'end_become_them',
    title: 'YOU BECAME WHAT YOU FOUGHT',
    kind: 'disgrace',
    scoreBonus: 3,
    skipYears: 5,
    prose:
      'Your MERIDIAN security badge feels heavy at first, and then you get used to it. Your old prototype hangs in the corporate lobby under glass with a plaque calling it a HERITAGE ARTIFACT. Some mornings your company car drives past the old laundromat, and you keep your eyes straight ahead.',
    interlude: {
      kicker: 'INTERLUDE · FIVE YEARS',
      title: 'THE VIEW FROM INSIDE',
      art: 'inter_h_become',
      prose:
        'Five years pass with three promotions and your own division. You are very good at running a huge corporation, which bothers you more than you admit. In April, the company quietly shuts down the old Flats routes, and you sign the press release because it is your job. Late at night, you still open a private folder of projects you want to build on your own. Your non-compete ends on a Tuesday, and you show up at June’s door on Wednesday.',
    },
  },
  {
    id: 'walkaway_opensource',
    art: 'end_opensource',
    title: 'THE DESIGNS BELONG TO EVERYONE',
    kind: 'transformation',
    scoreBonus: 5,
    skipYears: 2,
    prose:
      'You publish all of your designs for free, including the flight software, the tube blueprints, and the safety reports. Within a year, four hundred small delivery lines are running in four hundred different neighborhoods under local names. That is exactly what you wanted to see.',
    interlude: {
      kicker: 'INTERLUDE · TWO YEARS',
      title: 'THE FOUNDATION',
      art: 'inter_h_open',
      prose:
        'You spend two years running a small nonprofit foundation to keep the open technical standard clean and honest. Four hundred local delivery networks are running across the country. Then a postcard arrives from Cape Canaveral showing relay satellites, launch schedules, and a handwritten note: THE NEXT DELIVERY LINE GOES PAST THE ATMOSPHERE. You recognize the ambition immediately.',
    },
  },
]

const PROLOGUE: readonly PrologueBeat[] = [
  {
    kicker: 'PROLOGUE · 2031',
    title: 'THE CITY FROM BELOW',
    art: 'prologue_below',
    prose:
      'You grew up in the Flats, the poorest part of the city.\n\nWhen you were nineteen, the delivery drones arrived. A hundred thousand quiet blue drones flew over your roof every day on their way to the wealthy hills. Every kid on your block knew the pattern of their blinking lights by heart.\n\nThe drones never landed on your street. They only flew over it.',
  },
  {
    kicker: 'PROLOGUE · 2031',
    title: 'THE OLD WAY',
    art: 'prologue_street',
    prose:
      'In the Flats, deliveries still worked the old way. Couriers rode beat-up electric bikes, racing delivery-app timers just to make rent. Your neighbor Mrs. Okafor took a forty-minute bus ride each way to pick up her insulin because the corner pharmacy closed.\n\nYou watched this happen every day. Eventually, you got tired of just watching and decided to build a better option.',
  },
  {
    kicker: 'PROLOGUE · THE MACHINE',
    title: 'EIGHT YEARS INSIDE IT',
    art: 'prologue_dispatch',
    prose:
      'You know how those delivery drones work because you spent eight years routing them.\n\nYou sat on a dispatch floor with a headset, working for a MERIDIAN subcontractor. MERIDIAN LOGISTICS NETWORKS is a ninety-one-billion-dollar giant whose software makes eleven million routing decisions a minute while executives take credit for the results.\n\nOn launch days, the managers wore T-shirts that said LOGISTICS IS A SOLVED PROBLEM. That was true for the wealthy hills.',
  },
  {
    kicker: 'PROLOGUE · THE MACHINE',
    title: 'THE MAP',
    art: 'prologue_map',
    prose:
      'MERIDIAN’s city delivery map hung right over your desk. Your entire neighborhood, including your old school, your mother’s block, and the corner laundromat, sat inside a gray area stamped LOW-DENSITY YIELD.\n\nIn corporate language, that meant your neighborhood was too poor to serve.\n\nYou stared at that gray zone on the map for eight years, watching the company write off every street you grew up on.',
  },
  {
    kicker: 'PROLOGUE · THE TUESDAY',
    title: 'EVERYTHING YOU HAD',
    art: 'prologue_garage',
    prose:
      'You quit on a Tuesday without making a speech. You set your headset on the desk and walked out.\n\nThen you cashed out everything you owned. Your savings, your car, and half an apartment deposit added up to $120,000, and you put all of it into a new business bank account.\n\nYou kept one clear idea you could not stop working on.\n\nThat money paid for a garage above the Sudz & Spin laundromat, four months of late nights, and a pile of hardware parts. Warm air from the dryers rose through the floorboards while you soldered circuits. Slowly, hanging from a rope under the ceiling, your first prototype came together.',
  },
  {
    kicker: 'PROLOGUE · THE RAILWAY',
    title: 'THE SKY DELIVERY LINE',
    art: 'prologue_corridor',
    prose:
      'The idea is simple: a delivery line in the sky.\n\nSmall self-flying shuttles hover two hundred feet above the street along a fixed route and lower each package down a soft tube to a porch catch-sleeve. Deliveries take four minutes from warehouse to doorstep, land gently, and cost about as much as a bus ticket.\n\nWhile MERIDIAN flies swarms of drones over rich neighborhoods, you will run one quiet line over the streets they ignore.\n\nYour plan is straightforward. Win one city air corridor over one neglected neighborhood, sign up sixty paying porches, and expand street by street until the whole gray zone is your territory.\n\nLast night you filed the papers for HYPERCHUTE, INC. You own one hundred percent of it, and right now it is worth zero.',
  },
]

/** The decisions the whole player base gets measured on — the record screen
 *  renders "N% of founders …" from live tallies. Text completes that stem. */
const SIGNATURES: readonly SignatureDef[] = [
  { scene: 'h_seedling', choice: 0, text: 'took Mrs. Delgado’s cruise fund for one percent equity' },
  { scene: 'h_couriers', choice: 0, text: 'hired the couriers as full-time employees' },
  { scene: 'h_accident', choice: 0, text: 'grounded the fleet before the city ordered it' },
  { scene: 'h_press_storm', choice: 0, text: 'gave Nadia the full fault report on the record' },
  { scene: 'h_sofia_verdict', choice: 0, text: 'promised public safety fixes and kept Sofia on the team' },
  { scene: 'h_offer', choice: 2, text: 'turned down Marcus Vale’s two hundred million buyout' },
  { scene: 'h_ipo_road', choice: 0, text: 'priced the IPO fairly and rang the opening bell' },
]

/** End-of-chapter badges, judged against final true state. Pure reads. */
const ACHIEVEMENTS: readonly AchievementDef[] = [
  {
    id: 'laundry_receipt',
    title: 'THE LAUNDRY RECEIPT',
    desc: 'You gave Mrs. Delgado equity in exchange for her cruise fund.',
    when: { k: 'flag', scope: 'company', key: 'delgado_seed', cmp: 'eq', v: true },
  },
  {
    id: 'grounded_first',
    title: 'GROUNDED FIRST',
    desc: 'You grounded the fleet before any regulator forced you to.',
    when: { k: 'flag', scope: 'company', key: 'transparent', cmp: 'eq', v: true },
  },
  {
    id: 'version_ten',
    title: 'VERSION TEN',
    desc: 'Sofia stayed on the team and shipped the software fix herself.',
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'sofia_verdict', cmp: 'eq', v: true },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'sofia_gone', cmp: 'eq', v: true } },
      ],
    },
  },
  {
    id: 'asked_properly',
    title: 'HIRED FULL-TIME',
    desc: 'You hired every courier as a W-2 employee and won their support.',
    when: { k: 'flag', scope: 'company', key: 'couriers_ally', cmp: 'eq', v: true },
  },
  {
    id: 'never_saved',
    title: 'NEVER NEEDED A RESCUE',
    desc: 'You reached Marcus’s offer without a rescue round, a bridge loan or a missed payroll.',
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'offer_done', cmp: 'eq', v: true },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'series_a_rescue', cmp: 'eq', v: true } },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'bridge_used', cmp: 'eq', v: true } },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'down_used', cmp: 'eq', v: true } },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'insolvency_open', cmp: 'eq', v: true } },
      ],
    },
  },
  {
    id: 'street_saint',
    title: 'TRUSTED ON THE STREET',
    desc: 'You finished the chapter with a credibility score of +8 or higher.',
    when: { k: 'rep', cmp: 'gte', v: 8 },
  },
  {
    id: 'majority_founder',
    title: 'MAJORITY OWNER',
    desc: 'You faced Marcus’s offer and finished chapter one still owning more than half the company.',
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'offer_done', cmp: 'eq', v: true },
        { k: 'stake', who: 'founder', cmp: 'gt', v: 50 },
      ],
    },
  },
  {
    id: 'bell_ringer',
    title: 'OPENING BELL',
    desc: 'You priced the stock fairly and took HYPERCHUTE public.',
    when: { k: 'flag', scope: 'company', key: 'rang_bell', cmp: 'eq', v: true },
  },
]

export const HYPERCHUTE: ChapterDef = {
  id: 'hyperchute',
  title: 'HYPERCHUTE',
  tagline: 'An aerial delivery line built from a garage.',
  blurb:
    'Self-flying shuttles that hover two hundred feet over the street and lower packages onto porches that big delivery drones skip.',
  entry: 'h_seedling',
  insolvency: 'h_insolvency',
  burnout: 'h_burnout',
  opening: { treasury: 120000, burn: 3800, revenue: 0 },
  prologue: PROLOGUE,
  dateline: '2031\nTHE FLATS',
  score: 'night_run',
  scenes: [...ACT_ONE, ...ACT_TWO, ...ACT_THREE, ...SURVIVAL, ...LATE_STUBS],
  endings: ENDINGS,
  eras: [
    { when: { k: 'flag', scope: 'company', key: 'endgame', cmp: 'eq', v: true }, mood: 'endgame' },
    { when: { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true }, mood: 'aftermath' },
    { when: { k: 'flag', scope: 'company', key: 'act1_done', cmp: 'eq', v: true }, mood: 'war' },
  ],
  signatures: SIGNATURES,
  achievements: ACHIEVEMENTS,
}
