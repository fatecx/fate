import type { AchievementDef, ChapterDef, EndingDef, PrologueBeat, SignatureDef } from '../schema'
import { ACT_ONE } from './act-one'
import { ACT_TWO } from './act-two'
import { ACT_THREE } from './act-three'
import { SURVIVAL } from './survival'
import { LATE_STUBS } from './late-stubs'

const ENDINGS: readonly EndingDef[] = [
  {
    id: 'listing',
    title: 'THE HONEST DELAY',
    kind: 'triumph',
    art: 'end_t_listing',
    score: 'honest_delay',
    scoreBonus: 12,
    skipYears: 2,
    screens: [
      {
        art: 'world_listing',
        prose:
          'On the IPO pricing call, you insist on a lower price so regular buyers have a fair chance to earn a return. The lead banker already planned for that number. She closes her binder after twenty minutes and says, “I love a simple pricing call. They are rare.”',
      },
      {
        art: 'end_t_bell',
        prose:
          'At 9:31 a.m. the opening bell rings, and the crowd below the podium starts cheering.\n\nAbove the podium hangs a banner displaying 2.61, the real signal delay that Dr. Farrokh refused to hide. Under your ticker symbol on the main screen, you paid to run one plain sentence:\n\nEVERY SESSION HAS A REAL 2.6-SECOND SIGNAL DELAY.',
      },
      {
        art: 'end_t_verge',
        prose:
          'At Shackleton Verge, crews are in the middle of a work shift, and nobody stops working for a stock exchange bell back on Earth.\n\nCommander Salazar keeps the broadcast up on an office monitor with the sound muted. At 9:31 Earth time, he glances at the screen for four seconds and tells the operations room, “Back to work.” Coming from him, that is high praise.',
      },
      {
        art: 'end_t_chair',
        prose:
          'Inside a strip-mall storefront in Ohio, a retired schoolteacher who bought eleven shares at lunch sits down to replay the recording of her first visit to the Moon.\n\nShe knows the exact moment to raise her hand. On the screen, a robot hand lifts against the small blue Earth and waves back.',
      },
    ],
    prose:
      'TELEPORT goes public at 9:31 a.m. at a fair share price, with the 2.6-second delay printed right on the front cover of the offering papers. The company now belongs to teachers’ pensions, index funds, and ordinary people like a retired teacher in Ohio who owns eleven shares.',
    interlude: {
      kicker: 'INTERLUDE · TWO YEARS',
      title: 'WHAT COMES NEXT',
      art: 'inter_t_listing',
      prose:
        'Two years of quarterly earnings calls and busy offices fly by. You are wealthy enough that strangers bring up your net worth at conferences. Your satellite network keeps growing, new control chairs open every month, and lunar maintenance crews run around the clock. Everywhere you go in the space industry, people whisper about one project: a real space elevator. A physical cable running from Earth’s surface straight to orbit, with cargo cars climbing up and down like trains. People are calling it a skyline, and investors keep asking who can turn a risky engineering project into a public company.',
    },
  },
  {
    id: 'swallowed',
    title: 'SOLD TO HALCYON',
    kind: 'sale',
    art: 'end_t_swallowed',
    scoreBonus: 6,
    skipYears: 3,
    prose:
      'HALCYON puts its name on every design and takes the TELEPORT sign down from the hangar. The team gets new badges, and your payout matches the figure in their first forecast. The company you started now belongs to the rival that wanted your place on the Moon.',
    interlude: {
      kicker: 'INTERLUDE · THREE YEARS',
      title: 'INSIDE HALCYON',
      art: 'inter_t_swallowed',
      prose:
        'You spend three years sitting on merger committees with a big title and very little real power. HALCYON turns your relay designs into a service for lunar crews. The new product plan leaves out the delay counter. In the third spring, your non-compete expires on a Tuesday. That same week, three people working on a space elevator come to your house. They want to build a cable from Earth to orbit, and they know exactly what you gave up by selling. “Help us build a road to space,” they say, “that no rocket company can ever block.”',
    },
  },
  {
    id: 'bankrupt',
    title: 'THE LAST LIGHT IN THE HANGAR',
    kind: 'noble',
    art: 'end_t_stars',
    scoreBonus: 4,
    skipYears: 1,
    prose:
      'You clear out the hangar at Cape Canaveral. The last light you switch off is the one over your desk. Outside, someone is counting down to a launch on a radio. You stay until the rocket rises, then turn in the keys.',
    interlude: {
      kicker: 'INTERLUDE · ONE YEAR',
      title: 'THE YEAR OF LETTERS',
      art: 'inter_t_stars',
      prose:
        'You spend a year finishing shutdown paperwork and consulting for space companies. The work keeps you on the coast. One morning a thick envelope arrives from an engineering group studying a space elevator. Inside is a drawing of a cable stretching from the ocean to orbit, with a handwritten question at the bottom. WHAT WOULD IT TAKE?',
    },
  },
  {
    id: 'puppet',
    title: 'THE FAKE SIGNAL',
    kind: 'disgrace',
    art: 'end_t_puppet',
    scoreBonus: 3,
    skipYears: 4,
    prose:
      'The hidden-delay pitch sells at a huge valuation and makes you very rich. The software predicts user movements, and the marketing team cuts every mention of those guesses from the launch video. The original delay display ends up in a private collector’s lobby with the wrong date on the plaque.',
    interlude: {
      kicker: 'INTERLUDE · FOUR YEARS',
      title: 'BEHIND CLOSED DOORS',
      art: 'inter_t_puppet',
      prose:
        'Four years of earnings calls pass where nobody ever says the word “delay.” The stock price climbs, and questions about the accident slide to the back of the annual report. Nadia Osei writes a whole chapter about you in her book on remote robotics, and you stop reading after the first page. Late at night, you sometimes sit alone in an unused control chair switched to honest mode and watch a lunar robot copy your hand 2.6 real seconds later. In the fourth year, a group planning a space elevator calls you because they need major funding and a famous name.',
    },
  },
  {
    id: 'ousted',
    title: 'OUT OF THE CHAIR',
    kind: 'ousted',
    art: 'end_t_ousted',
    scoreBonus: 4,
    skipYears: 2,
    prose:
      'The company you started in a Florida hangar keeps running without you, led by executives chosen by ALEPH’s model. Your security badge is deactivated, and the nameplate on your office door goes into storage. Resignations begin that same afternoon, with short letters that trade magazines quote for years. Your satellite network keeps orbiting the Moon under someone else’s leadership.',
    interlude: {
      kicker: 'INTERLUDE · TWO YEARS',
      title: 'OUTSIDE THE BOARDROOM',
      art: 'inter_t_ousted',
      prose:
        'You spend two years hearing your name used as a warning at other founders’ board dinners. You lost your job, but your shares are still yours. In the second year, you sell part of your stake back to the company for millions in cash. From the outside, you watch the new CEO execute your exact launch plan and storefront rollout while calling it a turnaround. On the anniversary, a message arrives in your inbox. THE NUMBER IS STILL THE PRODUCT. In the second spring, a team planning a space elevator flies out to recruit you. “We read the leadership memo twice,” their chair tells you. “To us, it read like a recommendation.”',
    },
  },
  {
    id: 'commons',
    title: 'THE OPEN STANDARD',
    kind: 'transformation',
    art: 'end_t_commons',
    scoreBonus: 5,
    skipYears: 2,
    prose:
      'You donate the relay rules and patents to an international standards group for free. Within eighteen months, eleven countries are running compatible lunar relay networks in four languages, all following your rule that bans faking the delay. Your company becomes one builder among many, smaller and steady, while the honest standard spreads everywhere.',
    interlude: {
      kicker: 'INTERLUDE · TWO YEARS',
      title: 'RUNNING THE STANDARD',
      art: 'inter_t_commons',
      prose:
        'You spend two years chairing the international standards committee. The smaller company you kept stays profitable and grows steadily as more nations adopt the relay standard. Space agencies listen to your technical reviews, and even rocket monopolies have to follow your published rules. At the second annual meeting, a group of engineers corners you with blueprints for a space elevator. They want to build a cable from Earth to orbit as open public infrastructure so no single rocket company can ever own it. “You gave away the relay standard,” they tell you. “Now come help us build an open elevator.”',
    },
  },
]

const PROLOGUE: readonly PrologueBeat[] = [
  {
    kicker: 'PROLOGUE',
    title: 'LOOKING UP',
    art: 'prologue_t_itch',
    prose:
      'It starts when you look back up at the sky.\n\nYour time running Hyperchute is over. Whatever money it made you and whatever stress it caused, you still want to build again. You keep checking rocket launch schedules in your spare time while other companies fly machines and cargo overhead. One huge problem is still sitting up there unsolved.',
  },
  {
    kicker: 'PROLOGUE',
    title: 'THE PROBLEM',
    art: 'prologue_t_problem',
    prose:
      'People are working on the Moon now, with real bases, shifts, and supply contracts at the south pole. Every hour a human works on the lunar surface costs a fortune and puts a life in danger. Back on Earth, skilled operators sit ready to control lunar robots from safety. The problem is physics: radio signals take 1.3 seconds to reach the Moon and 1.3 seconds to come back. An operator has to wait 2.6 seconds to see a robot on the Moon respond.\n\nEveryone in the space industry says that 2.6-second gap makes remote work too slow and too risky to sell.\n\nPeople said your last company was impossible too.',
  },
  {
    kicker: 'PROLOGUE',
    title: 'THE THESIS',
    art: 'prologue_t_thesis',
    prose:
      'Then someone sends you a nine-year-old, four-hundred-page engineering paper. The author self-published it because no science journal wanted to print math that long.\n\nThe paper lays out a chain of relay satellites between Earth and the Moon that pass signals from one node to the next without drops. Built properly, the network locks the connection to a steady 2.6 seconds, the fastest speed physics allows.\n\nEvery agency and venture fund turned the author down for nine years. His name is Dr. Omid Farrokh. On page one, he wrote a note in the margin: THE DELAY IS THE PROOF. PRETENDING IS THE ENEMY.',
  },
  {
    kicker: 'PROLOGUE',
    title: 'THE CAPE',
    art: 'prologue_t_cape',
    prose:
      'You lease an old hangar at Cape Canaveral over the phone without visiting it first. It is right on the Florida coast where rockets have launched for a century.\n\nYou have a starting budget, a building lease, and a Tuesday meeting with a scientist carrying nine years of research in a cardboard box.\n\nYour product is simple: a control chair on Earth, a robot on the Moon, and an honest 2.6-second link between them.\n\nLast night you filed the papers for TELEPORT, INC. The pitch fits in four words: be there without going.',
  },
]

/** The decisions the whole player base gets measured on. */
const SIGNATURES: readonly SignatureDef[] = [
  { scene: 't_pact', choice: 0, text: 'split the company fifty-fifty with Dr. Farrokh' },
  { scene: 't_june_condition', choice: 0, text: 'brought June Park on as the third cofounder' },
  { scene: 't_expo_demo', choice: 0, text: 'told the expo crowd the real signal delay out loud' },
  { scene: 't_blend_debate', choice: 0, text: 'kept the real delay instead of faking instant motion' },
  { scene: 't_telemetry', choice: 0, text: 'published the full eleven-second log and paused tourist rides' },
  { scene: 't_coup_move', choice: 0, text: 'fought the boardroom coup directly at the table' },
  { scene: 't_halcyon_offer', choice: 1, text: 'turned down HALCYON’s three hundred and forty million buyout' },
]

/** End-of-chapter badges, judged against final true state. Pure reads. */
const ACHIEVEMENTS: readonly AchievementDef[] = [
  {
    id: 'even_pact',
    title: 'EVEN PARTNERS',
    desc: 'You split equity fifty-fifty with Dr. Farrokh.',
    when: { k: 'flag', scope: 'company', key: 'pact_even', cmp: 'eq', v: true },
  },
  {
    id: 'third_founder',
    title: 'THE THIRD FOUNDER',
    desc: 'June Park joined inside the company as CFO and cofounder.',
    when: { k: 'flag', scope: 'company', key: 'june_seat', cmp: 'eq', v: true },
  },
  {
    id: 'number_wall',
    title: 'THE REAL NUMBER',
    desc: 'You announced the 2.6-second delay live on the expo floor.',
    when: { k: 'flag', scope: 'company', key: 'delay_named', cmp: 'eq', v: true },
  },
  {
    id: 'eleven_seconds',
    title: 'THE ELEVEN SECONDS',
    desc: 'You sent the full sensor log to the family, the base, and the public.',
    when: { k: 'flag', scope: 'company', key: 't_transparent', cmp: 'eq', v: true },
  },
  {
    id: 'held_room',
    title: 'SURVIVED THE COUP',
    desc: 'ALEPH tried to remove you, and your board voted to keep you.',
    when: { k: 'flag', scope: 'company', key: 'coup_survived', cmp: 'eq', v: true },
  },
  {
    id: 'clean_money',
    title: 'SKIPPED ALEPH',
    desc: 'You funded TELEPORT with customer revenue and took zero ALEPH money.',
    when: { k: 'flag', scope: 'company', key: 'no_aleph', cmp: 'eq', v: true },
  },
  {
    id: 'still_partners',
    title: 'STILL PARTNERS',
    desc: 'You and Dr. Farrokh finished the chapter working together.',
    when: {
      k: 'any',
      of: [
        { k: 'flag', scope: 'company', key: 'farrokh_stays', cmp: 'eq', v: true },
        { k: 'flag', scope: 'company', key: 'farrokh_mended', cmp: 'eq', v: true },
      ],
    },
  },
  {
    id: 'her_chair',
    title: 'BACKED THE CHIEF',
    desc: 'Cass Rivera built your operator team, and you never blamed him.',
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'cass_chief', cmp: 'eq', v: true },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'blamed_cass', cmp: 'eq', v: true } },
      ],
    },
  },
  {
    id: 'second_bell',
    title: 'SECOND IPO',
    desc: 'You took a second company public at a fair share price.',
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'world', key: 'rang_bell', cmp: 'eq', v: true },
        { k: 'flag', scope: 'company', key: 'rang_bell_t', cmp: 'eq', v: true },
      ],
    },
  },
]

export const TELEPORT: ChapterDef = {
  id: 'teleport',
  title: 'TELEPORT',
  tagline: 'Be there without going.',
  blurb:
    'Relay satellites that let operators on Earth control working robots on the Moon.',
  entry: 't_entry',
  insolvency: 't_insolvency',
  burnout: 't_burnout',
  opening: { treasury: 240000, burn: 9000, revenue: 0 },
  prologue: PROLOGUE,
  dateline: 'YEARS LATER\nTHE CAPE',
  score: 'latency',
  scenes: [...ACT_ONE, ...ACT_TWO, ...ACT_THREE, ...SURVIVAL, ...LATE_STUBS],
  endings: ENDINGS,
  eras: [
    { when: { k: 'seen', scene: 't_endgame' }, mood: 'endgame' },
    { when: { k: 'seen', scene: 't_coup_move' }, mood: 'siege' },
    { when: { k: 'seen', scene: 't_jonah' }, mood: 'aftermath' },
    { when: { k: 'seen', scene: 't_cut_first_light' }, mood: 'hustle' },
  ],
  signatures: SIGNATURES,
  achievements: ACHIEVEMENTS,
}
