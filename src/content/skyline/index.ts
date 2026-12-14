import type { AchievementDef, ChapterDef, EndingDef, PrologueBeat, SignatureDef } from '../schema'
import { ACT_ONE } from './act-one'
import { ACT_TWO } from './act-two'
import { ACT_THREE } from './act-three'
import { SURVIVAL } from './survival'
import { LATE_STUBS } from './late-stubs'

const ENDINGS: readonly EndingDef[] = [
  {
    id: 'ascent',
    title: 'THE ROAD OPEN TO ALL',
    kind: 'triumph',
    art: 'end_s_ascent',
    score: 'the_road',
    scoreBonus: 14,
    skipYears: 2,
    screens: [
      {
        art: 'end_s_teacher',
        prose:
          'Her name is Dana Whitfield. She teaches fourth grade in Ohio, and three years ago she asked a TV reporter whether her class would ever afford a ride to space.\n\nOn the morning of the first passenger trip, she boards climber PILGRIM wearing her school lanyard because her students voted that she had to. The fare printed on her ticket matches your pledge: the price of a mid-sized car, locked into the company charter and enforced by the commission.',
      },
      {
        art: 'end_s_ascent',
        prose:
          'The climb takes two days. At four hundred kilometers up, she teaches a live lesson to eleven million students, and she tears up only once when the sky turns black outside the window while the cable keeps rising.\n\nWhen she reaches the orbital station, she holds her class photo up to the main window facing Earth.\n\nDown on FIRST RUNG, four hundred crew members pack the cafeteria and watch the live feed in total quiet.',
      },
      {
        art: 'end_s_flats',
        prose:
          'Back in the Flats, on the block where a laundromat once sat under your garage, a corner screen plays the climb all day.\n\nMrs. Delgado watched your first package land on her porch years ago, filming the whole thing on her phone. She has passed away now. Her granddaughter, who used to ride the bus forty minutes for insulin, stands on that same porch holding her young daughter up to see the screen.\n\n“That road to space started right here,” she tells her.',
      },
    ],
    prose:
      'The seizure treaty failed, your price pledge held, and a fourth-grade teacher rode the space elevator for the price of a mid-sized car. Your company owns the cable, the charter protects the low fare, and ordinary people can finally save up for a ticket to orbit.',
    interlude: {
      kicker: 'INTERLUDE · TWO YEARS',
      title: 'THE VIEW FROM THE TOP',
      art: 'inter_s_ascent',
      prose:
        'Two years of passenger climbs bring students, families, and retirees up to orbit for the price of a car. Your company makes steady profits like a shipping port while serving the public, which baffles Wall Street analysts and wins over everyone else. At the top of the cable, freight transfers to the Moon keep breaking records. Every traffic report highlights the same gap: hundreds of workers live in temporary dorms at the lunar south pole with no real town around them. Some evenings, you stand by the platform railing watching climbers rise and start working out the numbers for one final company.',
    },
  },
  {
    id: 'eminent_domain',
    title: 'EMINENT DOMAIN',
    kind: 'sale',
    art: 'end_s_domain',
    scoreBonus: 7,
    skipYears: 3,
    prose:
      'The governments seize the elevator and pay a large sum for the steel and patents, while cutting you out of the future. The commission runs the cable slowly by committee, and ticket prices stay high because officials avoid taking risks. Out on the ocean platform, the workers’ original FIRST RUNG paint still shows through under the new official coats.',
    interlude: {
      kicker: 'INTERLUDE · THREE YEARS',
      title: 'WATCHING FROM SHORE',
      art: 'inter_s_domain',
      prose:
        'You spend three years watching your elevator run from the shore. The government buyout left you unimaginably rich. You fund universities, buy back the old laundromat block for the neighborhood, and still cannot spend the interest. The commission runs the cable at half capacity, and you read every quarterly traffic report closely. What bothers you most is what is happening at the top of the line: the Moon has work crews and contracts, yet nobody is building a real town for them. In the third spring, you hire a team to survey the lunar south pole.',
    },
  },
  {
    id: 'bankrupt',
    title: 'THE STUMP',
    kind: 'noble',
    art: 'end_s_stump',
    scoreBonus: 4,
    skipYears: 1,
    prose:
      'Your company runs out of cash and shuts down, leaving the cable dark and tied up in court. Still, thirty-six thousand kilometers of cable remain standing from the ocean straight into orbit. At sunset, ships steer by it and kids point it out from the coast. People nickname it The Stump, and everyone knows you built it.',
    interlude: {
      kicker: 'INTERLUDE · ONE YEAR',
      title: 'AFTER THE SHUTDOWN',
      art: 'inter_s_stump',
      prose:
        'A year of legal meetings and quiet weeks passes. Your crews quickly find strong jobs because having FIRST RUNG on a résumé opens doors across three industries. Anders takes a university job teaching engineering students how to build safely at huge scale, and his lectures pack triple the normal crowd. You settle the debts, protect the workers as much as the law allows, and watch the dark cable stay standing through every storm. When a buyer group eventually acquires the elevator from bankruptcy court, they will need someone who knows how to restart it, and everyone knows who to call.',
    },
  },
  {
    id: 'garrison',
    title: 'THE GARRISON',
    kind: 'disgrace',
    art: 'end_s_garrison',
    scoreBonus: 3,
    skipYears: 4,
    prose:
      'The military warships keep every promise Admiral Reyes-Cain made. No treaty touches your cable, no rival interferes, and no unauthorized boat comes near the platform. Operations run smoothly and profitably under armed guard. When the fourth-grade teacher from Ohio applies for a ticket, she waits eleven weeks and receives a polite rejection citing security clearances. She does not apply again.',
    interlude: {
      kicker: 'INTERLUDE · FOUR YEARS',
      title: 'BEHIND THE FENCE',
      art: 'inter_s_garrison',
      prose:
        'Four years of tight military security pass. The cable makes huge profits hauling cargo and cleared staff, the platform gets a restricted floor you cannot enter, and twice a year the Admiral toasts you at formal dinners. You are wealthy, heavily guarded, and need a security escort to visit your own structure. At night, climbers carry supplies and troops toward a Moon run like an army base. In the fourth year, you privately start sketching plans for a civilian settlement up there with no military fence.',
    },
  },
  {
    id: 'venture_state',
    title: 'MINISTER OF THE CENTURY',
    kind: 'disgrace',
    art: 'end_s_minister',
    scoreBonus: 5,
    skipYears: 3,
    prose:
      'You receive Aurelia passport number 000001. Your space elevator becomes Aurelia’s national property, protected by sovereign treaties and backed by a massive treasury. Everything you built is permanently funded and safe, and none of it belongs to you anymore.',
    interlude: {
      kicker: 'INTERLUDE · THREE YEARS',
      title: 'THE FOUNDING MINISTER',
      art: 'inter_s_minister',
      prose:
        'You spend three years running infrastructure for a brand-new country built like a tech company, with short meetings and new flags everywhere. Rashid keeps every promise he made, and Katarina Volkov becomes a close ally who always tells you the blunt truth. The cable thrives, ticket prices drop, and Aurelia grows from nine buildings to ninety. Still, you sign every letter under a government title instead of your own company, and some mornings you miss being independent. In the third year, you draft Aurelia’s lunar settlement law and quietly register one plot at the lunar south pole in your own personal name.',
    },
  },
  {
    id: 'port_authority',
    title: 'THE PORT AUTHORITY OF THE SKY',
    kind: 'transformation',
    art: 'end_s_port',
    scoreBonus: 9,
    skipYears: 2,
    prose:
      'You turn the elevator into an international public trust on your own terms, locking in your low ticket pledge and Anders’s safety rules while keeping the chairman’s seat. World governments sign on because it removes their fear of a private monopoly, and your crews back it once Anders approves the charter. Ticket prices drop twice in the first year. Historians debate whether you gave away a fortune or secured permanent control of space access.',
    interlude: {
      kicker: 'INTERLUDE · TWO YEARS',
      title: 'CHAIRMAN OF THE PORT',
      art: 'inter_s_port',
      prose:
        'You spend two years chairing the orbital port authority without taking a salary. Governments file complaints that your safety board answers with clear data, and the elevator carries thousands of regular passengers every year at the pledged low fare. Meanwhile, the lunar south pole is filling up with rotating work crews who have nowhere permanent to stay. At the second annual board dinner, a retired Anders leans over and asks the exact question on your mind: “The road to space is finished. Now what are we building at the other end of it?”',
    },
  },
  {
    id: 'long_road',
    title: 'THE BUILDER STAYS',
    kind: 'transformation',
    art: 'end_s_builder',
    scoreBonus: 6,
    skipYears: 4,
    prose:
      'You keep control of the company and keep expanding. You survey a second elevator site and pick a name for the third while staying out at sea as the world gets used to daily climbs to orbit. Mateo steps up to run day-to-day operations and then takes the CEO title, while you stay focused on building what comes next.',
    interlude: {
      kicker: 'INTERLUDE · FOUR YEARS',
      title: 'YEARS AT SEA',
      art: 'inter_s_builder',
      prose:
        'Four years of rapid growth follow, with a second cable rising off the coast of Kiribela and filling that nation’s treasury with huge port fees. You hand the CEO job to Mateo during a loud cafeteria ceremony and take one simple role for yourself: leading the next big project. Your climbers now ship habitats, machinery, and work crews to the Moon around the clock. Every month, returning workers ask the same question during exit interviews: why is there still no real town on the Moon? In the fourth year, you launch a formal lunar survey to build one.',
    },
  },
  {
    id: 'cable_fall',
    title: 'THE NIGHT THE SKY FELL',
    kind: 'ruin',
    art: 'end_s_fall',
    scoreBonus: 0,
    skipYears: 2,
    prose:
      'The cable snaps and falls for four hours, burning across the night sky and halting space elevators for a generation. Nobody on the platform dies because Anders’s strict evacuation drills save every worker. The official investigation lasts three years and confirms every warning in his old safety memos. You proved a space elevator could be built, and you cut the safety margin that kept it standing.',
    interlude: {
      kicker: 'INTERLUDE · TWO YEARS',
      title: 'THE INQUIRY',
      art: 'inter_s_fall',
      prose:
        'Two years of hearings, legal settlements, and tense meetings follow. You testify honestly every single time, and Anders sits beside you giving plain factual answers without ever attacking you in public. One vital thing survives the wreck: the engineering proof. The cable held up for years before the thinner sections failed, so every engineer on Earth now knows both how to build one and what happens when you cut safety margins. In the second winter, a new engineering group calls to ask what you would change next time. You spend six hours walking them through every mistake while they take notes.',
    },
  },
]

const PROLOGUE: readonly PrologueBeat[] = [
  {
    kicker: 'PROLOGUE',
    title: 'THE ACCIDENT',
    art: 'prologue_s_accident',
    bg: 'warehouse',
    prose:
      'It begins with a lucky factory mistake.\n\nYour old plant, the one that built relay tethers for TELEPORT, was testing a cheaper cable formula. One batch came out wrong. When engineers put it in the stress tester to snap it, the testing machine broke instead. They figured the machine was faulty, ordered a stronger one, and broke that machine too.\n\nOn the third test, they used a massive hydraulic press built for ship anchors. The lab called you at 2 a.m. and gave you news you made them repeat twice.\n\n“Boss, we can’t break it.”',
  },
  {
    kicker: 'PROLOGUE',
    title: 'THE OLD DREAM',
    art: 'prologue_s_dream',
    prose:
      'A cable from Earth to orbit has been the biggest dream in spaceflight because it replaces expensive rockets.\n\nIf you anchor a thirty-six-thousand-kilometer cable to an ocean platform at the equator and attach it to a counterweight in orbit, Earth’s rotation pulls the line tight. Electric climber cars can ride straight up and down with zero rocket fuel and zero launches. Shipping cargo to orbit drops to one percent of rocket prices, and a passenger ticket could eventually cost what an average family pays for a car.\n\nEngineers ran the math for decades, and textbooks always claimed a strong enough material was thirty years away.\n\nThe batch sitting in your lab proves those textbooks wrong.',
  },
  {
    kicker: 'PROLOGUE',
    title: 'WHAT IT COSTS',
    art: 'prologue_s_costs',
    bg: 'night',
    prose:
      'You already know how much building companies takes out of you.\n\nHyperchute cost your personal savings and wore down your health. Teleport cost a worker’s life, strained your partnership with Omid, and took years while your father passed away after saving every newspaper clipping about you in his shoebox.\n\nEvery company carries a real human cost, and the money is just how people track the score.\n\nThis next project will be the largest gamble of your life: billions of dollars, thousands of workers, and powerful governments trying to stop or control you.\n\nYou are forty-five years old, and you realize this is the last company you have the energy to build from scratch.\n\nThen you pick up the phone and call Anders Voss.',
  },
  {
    kicker: 'PROLOGUE',
    title: 'THE ROAD',
    art: 'prologue_s_road',
    bg: 'wind',
    prose:
      'Your plan fits on a single sheet of paper.\n\nTest the new fiber at full length, anchor a massive platform in deep equatorial water, weave the cable kilometer by kilometer, and send electric climber cars up to orbit at three hundred kilometers an hour.\n\nThen price tickets low enough that space stops belonging only to governments and billionaires and opens up to regular people.\n\nEveryone who opposed you before will come back for this fight, along with new rivals backed by sovereign wealth funds and AI capital.\n\nLast night you filed the papers for SKYLINE, INC. Its pitch fits in three words: the road up.',
  },
]

/** The decisions the whole player base gets measured on. */
const SIGNATURES: readonly SignatureDef[] = [
  { scene: 's_entry', choice: 0, text: 'made Anders Voss chief engineer with real equity' },
  { scene: 's_marcus', choice: 0, text: 'partnered with Marcus Vale to build the alliance' },
  { scene: 's_anders_margin', choice: 0, text: 'kept Anders’s safety margin over the board’s schedule' },
  { scene: 's_fork', choice: 0, text: 'built the elevator for human passengers as well as cargo' },
  { scene: 's_strand_snap', choice: 0, text: 'published the cable tear at kilometer 921' },
  { scene: 's_citizenship', choice: 1, text: 'turned down Aurelia’s ministry and kept the cable independent' },
  { scene: 's_reyes_offer', choice: 1, text: 'refused Admiral Reyes-Cain’s military takeover before the vote' },
  { scene: 's_first_ride', choice: 0, text: 'gave the first passenger ticket to a teacher from Ohio' },
]

/** End-of-chapter badges, judged against final true state. Pure reads. */
const ACHIEVEMENTS: readonly AchievementDef[] = [
  {
    id: 'margin_keeper',
    title: 'THE SAFETY MARGIN',
    desc: 'You paid for Anders’s full safety margin even though it delayed launch.',
    when: { k: 'flag', scope: 'company', key: 'margin_kept', cmp: 'eq', v: true },
  },
  {
    id: 'k921',
    title: 'KILOMETER 921',
    desc: 'You publicly reported the cable tear even though hiding it was easy.',
    when: { k: 'flag', scope: 'company', key: 's_transparent', cmp: 'eq', v: true },
  },
  {
    id: 'old_rivals',
    title: 'FORMER RIVALS',
    desc: 'You teamed up with Marcus Vale to build the space elevator together.',
    when: { k: 'flag', scope: 'company', key: 'marcus_alliance', cmp: 'eq', v: true },
  },
  {
    id: 'flagless',
    title: 'INDEPENDENT CABLE',
    desc: 'You refused both Aurelia’s ministry and the military garrison.',
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'refused_ministry', cmp: 'eq', v: true },
        { k: 'flag', scope: 'company', key: 'refused_garrison', cmp: 'eq', v: true },
      ],
    },
  },
  {
    id: 'room_held',
    title: 'HELD CONTROL TWICE',
    desc: 'You survived a board coup and defeated the international takeover treaty.',
    when: { k: 'flag', scope: 'company', key: 'treaty_won', cmp: 'eq', v: true },
  },
  {
    id: 'crew_owners',
    title: 'FOUR HUNDRED OWNERS',
    desc: 'The crews on FIRST RUNG took a pay cut in exchange for company shares.',
    when: { k: 'flag', scope: 'company', key: 'platform_paycut', cmp: 'eq', v: true },
  },
  {
    id: 'uprooted_badge',
    title: 'LIVED AT SEA',
    desc: 'You moved out to the ocean platform full-time to lead the build.',
    when: { k: 'flag', scope: 'company', key: 'uprooted', cmp: 'eq', v: true },
  },
  {
    id: 'people_road',
    title: 'BUILT FOR PASSENGERS',
    desc: 'You rated the elevator for human passengers with full escape pods.',
    when: { k: 'flag', scope: 'company', key: 'humans_rated', cmp: 'eq', v: true },
  },
]

export const SKYLINE: ChapterDef = {
  id: 'skyline',
  title: 'SKYLINE',
  tagline: 'The road up.',
  blurb:
    'A cable from an ocean platform straight to orbit that turns space travel into regular scheduled climbs.',
  entry: 's_entry',
  insolvency: 's_insolvency',
  burnout: 's_burnout',
  opening: { treasury: 8000000, burn: 90000, revenue: 0 },
  prologue: PROLOGUE,
  dateline: '2042\nTHE ANCHOR SEA',
  score: 'hold',
  scenes: [...ACT_ONE, ...ACT_TWO, ...ACT_THREE, ...SURVIVAL, ...LATE_STUBS],
  endings: ENDINGS,
  signatures: SIGNATURES,
  achievements: ACHIEVEMENTS,
}
