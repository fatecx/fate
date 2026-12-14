import type { SceneDef } from '../schema'
import { DELAY_NAMED } from './preds'

/**
 * TELEPORT — the survival register. Desperation scenes gated behind low
 * runway; prosperous runs never see them. Space-scale versions of the
 * fifteen-dollar weeks — drawn from the same well.
 */
export const SURVIVAL: readonly SceneDef[] = [
  {
    id: 't_s_farrokh_loan',
    mood: 'dread',
    ambience: 'night',
    place: 'TELEPORT HQ',
    when: {
      k: 'all',
      of: [
        { k: 'runway', cmp: 'lt', v: 8 },
        { k: 'met', who: 'farrokh' },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'farrokh_gone', cmp: 'eq', v: true } },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'farrokh_lent', cmp: 'eq', v: true } },
      ],
    },
    weight: 2,
    art: 'world_farrokh_loan',
    title: 'OMID’S SAVINGS',
    speaker: 'farrokh',
    leadIn:
      'Everyone on the team knows the bank balance is running low, even though nobody brings it up anymore. After standup, Omid asks for five minutes alone and closes the office door.',
    prose:
      'He sets a signed personal check on your desk with the amount left blank. “This is from my consulting years,” he says. “Sixty thousand dollars. It is everything I have saved.” You try to say no, and he raises a hand to stop you. “Listen to me. If this company dies, my research goes back into a cardboard box, and I already spent nine years waiting.” He pushes the check toward you. “Partners cover the gap when cash runs short.”',
    choices: [
      {
        label: 'Take the $60,000 as a formal loan with interest.',
        foley: 'pen',
        effects: [
          { e: 'treasury', d: 60000 },
          { e: 'flag', scope: 'company', key: 'farrokh_lent', v: true },
          { e: 'rel', who: 'farrokh', aff: 2, resp: 1 },
          { e: 'stress', d: 3 },
        ],
        result:
          'Your lawyer writes up a proper loan agreement with fair interest so everything is clear on paper. Both of you sign it and keep the partnership on solid ground.',
      },
      {
        label: 'Refuse his personal savings and find money elsewhere.',
        effects: [
          { e: 'rel', who: 'farrokh', resp: 2 },
          { e: 'stress', d: 4 },
          { e: 'flag', scope: 'company', key: 'farrokh_lent', v: true },
        ],
        result:
          'Omid takes the check back without arguing, rips it in half, and puts it in his pocket. “Then find the cash,” he says. “I am not going back to waiting.”',
      },
    ],
  },
  {
    id: 't_s_pawn_body',
    mood: 'dread',
    ambience: 'hangar',
    when: {
      k: 'all',
      of: [
        { k: 'runway', cmp: 'lt', v: 6 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'body_pawned', cmp: 'eq', v: true } },
        { k: 'seen', scene: 't_expo_demo' },
      ],
    },
    weight: 2,
    art: 'world_pawn_body',
    title: 'THE DEMO ROBOT',
    leadIn:
      'An email from a wealthy space-history collector has been sitting in your inbox for a month. He buys early remote-robotics hardware, and you know the exact machine he wants sitting under a cover in the hangar.',
    prose:
      'Demo Body One sits retired against the far wall. It is the original expo robot whose wrist motor you fixed in a hotel bathroom with a borrowed wrench. Newer models replaced it a year ago. Now the collector is offering ninety thousand dollars in cash, and payroll is due in nineteen days.',
    vary: [
      {
        when: DELAY_NAMED,
        prose:
          'Demo Body One sits retired against the far wall. It is the original expo robot the crowd counted out loud for, and the one whose wrist motor you fixed in a hotel bathroom with a borrowed wrench. Newer models replaced it a year ago. Now the collector is offering ninety thousand dollars in cash, and payroll is due in nineteen days.',
      },
    ],
    choices: [
      {
        label: 'Sell Demo Body One for $90,000 in cash.',
        effects: [
          { e: 'treasury', d: 90000 },
          { e: 'flag', scope: 'company', key: 'body_pawned', v: true },
          { e: 'stress', d: 4 },
        ],
        result:
          'Movers load the original robot into its big shipping crate and haul it off to stand under lights in a collector’s lobby with the wrong date on its plaque. Payroll clears on time, while that corner of the hangar stays empty for months.',
      },
      {
        label: 'Keep the demo robot and find payroll elsewhere.',
        effects: [
          { e: 'flag', scope: 'company', key: 'body_pawned', v: true },
          { e: 'stress', d: 3 },
          { e: 'score', d: 1 },
        ],
        result:
          'You send a one-line email turning down the offer. You walk over to look at the machine that proved your company worked, then head back to your desk with nineteen days left to make payroll.',
      },
    ],
  },
  {
    id: 't_s_halcyon_consult',
    mood: 'dread',
    ambience: 'corp',
    when: {
      k: 'all',
      of: [
        { k: 'runway', cmp: 'lt', v: 8 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'consulted_enemy', cmp: 'eq', v: true } },
        { k: 'age', cmp: 'gte', v: 60 },
      ],
    },
    weight: 2,
    art: 'world_consult_enemy',
    title: 'TRAINING HALCYON',
    speaker: 'halcyon',
    leadIn:
      'HALCYON’s partnership portal sends over an unusually polite offer: a six-week paid consulting job where your operations staff trains their team on remote lunar robotics.',
    prose:
      'They are offering one hundred and fifty thousand dollars for six weeks of lessons covering your checklists, shift handovers, and operator hiring. Everyone on your team knows why HALCYON wants this. Their internal robotics group spent a year trying to copy your system and failed, so their software decided paying for training is cheaper. Your budget sheet adds one blunt fact: that fee covers exactly one payroll, right before your cash runs out.',
    choices: [
      {
        label: 'Take the $150,000 consulting job and share only basics.',
        effects: [
          { e: 'treasury', d: 150000 },
          { e: 'flag', scope: 'company', key: 'consulted_enemy', v: true },
          { e: 'rel', who: 'halcyon', aff: 1 },
          { e: 'rep', d: -1 },
          { e: 'stress', d: 3 },
        ],
        result:
          'Your team spends six weeks teaching HALCYON basic procedures while guarding your core secrets. The checks clear on time and cover payroll, though trade reporters write snide articles suggesting you are already folding to your biggest rival.',
      },
      {
        label: 'Turn down HALCYON’s money and protect your methods.',
        effects: [
          { e: 'flag', scope: 'company', key: 'consulted_enemy', v: true },
          { e: 'stress', d: 4 },
          { e: 'score', d: 1 },
        ],
        result:
          'Turning down the cash makes the next payroll cycle brutal. At the same time, everyone on staff sees that you refuse to sell out your advantage to a rival, and morale jumps the next morning.',
      },
    ],
  },
  {
    id: 't_s_ramen',
    mood: 'dread',
    ambience: 'hangar',
    when: {
      k: 'all',
      of: [
        { k: 'runway', cmp: 'lt', v: 5 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'great_cut', cmp: 'eq', v: true } },
      ],
    },
    weight: 2,
    art: 'world_great_cut',
    title: 'THE CUT LIST',
    leadIn:
      'You open the spending spreadsheet first thing every morning and stare at it again late at night. Cash is nearly gone, and someone has to decide what gets cut. That job falls on you.',
    prose:
      'Every budget line represents real people and real work: the second operator shift, the Mars test bench, the travel budget, and the contractor who fixed the hangar roof for cheap because he believed in the mission. You have to cut enough spending to survive without gutting the company’s ability to operate. Every founder who has ever made this list remembers the faces for years.',
    choices: [
      {
        label: 'Make deep cuts and lay off eleven people.',
        effects: [
          { e: 'burn', d: -8000 },
          { e: 'flag', scope: 'company', key: 'great_cut', v: true },
          { e: 'stress', d: 8 },
          { e: 'rep', d: -1 },
        ],
        result:
          'You cut eleven jobs, shut down a test bench, and strip the budget down to essentials. You tell every person face to face yourself. The monthly burn drops sharply, and the hangar feels painfully quiet for weeks.',
      },
      {
        label: 'Make smaller cuts and bet the next deal closes.',
        effects: [
          { e: 'burn', d: -3000 },
          { e: 'flag', scope: 'company', key: 'great_cut', v: true },
          { e: 'stress', d: 5 },
        ],
        result:
          'You cancel vendor contracts, trim overhead, and drop your own salary to one dollar without laying off core staff. It buys fewer weeks of runway, though your team stays intact while you chase the next deal.',
      },
    ],
  },
]
