import type { Pred } from '../engine/predicates'
import type { ChapterDef, EndingDef, SceneDef } from './schema'
import { HYPERCHUTE } from './hyperchute'
import { ACT_ONE } from './hyperchute/act-one'
import { SURVIVAL } from './hyperchute/survival'
import { LATE_STUBS } from './hyperchute/late-stubs'

// The standalone edition ends on a decision, with a different offer for each route.
const food: Pred = { k: 'flag', scope: 'company', key: 'foodbank', cmp: 'eq', v: true }
const unlicensed: Pred = { k: 'flag', scope: 'company', key: 'grey_market', cmp: 'eq', v: true }
const lastDay: SceneDef = {
  id: 'h_last_day',
  title: 'THE LAST FLIGHT',
  art: 'world_dawn_flights',
  ambience: 'street',
  landmark: true,
  leadIn: 'A week before HYPERCHUTE turns one, Mrs. Delgado brings you the keys to the empty shop downstairs.',
  prose: 'You can turn the shop into a pickup point. People outside your flight area could collect orders there. The city also offers you a contract to fly medicine to homes on your approved route. You only have enough staff for one job.',
  vary: [
    {
      when: food,
      prose: 'The food bank wants to hire your team for a full year under its permit. You could also open the shop as a pickup point for the whole block. You only have enough staff for one job.',
    },
    {
      when: unlicensed,
      prose: 'The city wants to review the flights you made before you had a permit. You can give up the route and open a pickup point in the shop. To keep flying, you must turn over your records and attend a public hearing.',
    },
  ],
  choices: [
    {
      label: 'Open the shop for pickups',
      effects: [{ e: 'rep', d: 1 }, { e: 'end', ending: 'shop' }],
    },
    {
      label: 'Sign the city contract for medicine deliveries',
      hideWhenLocked: true,
      requires: { k: 'not', p: { k: 'any', of: [food, unlicensed] } },
      effects: [{ e: 'end', ending: 'medicine' }],
    },
    {
      label: 'Sign a full year with the food bank',
      hideWhenLocked: true,
      requires: food,
      effects: [{ e: 'end', ending: 'food' }],
    },
    {
      label: 'Report the flights and face the hearing',
      hideWhenLocked: true,
      requires: unlicensed,
      effects: [{ e: 'end', ending: 'hearing' }],
    },
  ],
}

const endings: readonly EndingDef[] = [
  {
    id: 'shop', title: 'OPEN FOR PICKUP', kind: 'transformation', scoreBonus: 6, art: 'world_waitlist',
    prose: 'You park the shuttle and put a counter by the window. Mrs. Delgado tapes the hours to the door. By closing time, every package on the shelf has gone home with someone from the Flats.',
  },
  {
    id: 'medicine', title: 'THE MEDICINE ROUTE', kind: 'triumph', scoreBonus: 8, art: 'world_first_drop',
    prose: 'The clinic hands you a list of patients who need medicine every week. The first delivery takes four minutes. The patient used to take two buses each way to pick it up.',
  },
  {
    id: 'food', title: 'A YEAR OF MEALS', kind: 'triumph', scoreBonus: 8, art: 'world_dawn_flights',
    prose: 'The food bank adds your team to its budget for the year. The first family on the list lives above the shop. You take their groceries upstairs yourself.',
  },
  {
    id: 'hearing', title: 'ON THE RECORD', kind: 'transformation', scoreBonus: 5, art: 'world_garage',
    prose: 'You give the city the date and time of every flight. The clerk sets a hearing for next month. Your shuttle stays in the garage. Twelve neighbors sign up to speak on your behalf.',
  },
  {
    id: 'bankrupt', title: 'THE LAST BOX', kind: 'noble', scoreBonus: 0, art: 'end_bankrupt',
    prose: 'You close HYPERCHUTE and carry the last box downstairs. Mrs. Delgado takes the keys and asks what you learned. You sit with her until the last dryer stops.',
  },
  {
    id: 'acquired', title: 'SOLD TO MERIDIAN', kind: 'sale', scoreBonus: 4, art: 'end_acquired',
    vary: [{
      when: { k: 'flag', scope: 'company', key: 'delgado_loan', cmp: 'eq', v: true },
      prose: 'MERIDIAN buys the company. You bring the sale papers downstairs to Mrs. Delgado. As you promised, the first $20,000 of your personal proceeds belongs to her.',
    }],
    prose: 'MERIDIAN buys the company. The team has jobs on Monday, but the new owner gets to decide which neighborhoods receive service.',
  },
]

export const YEAR_ONE_CHAPTER: ChapterDef = {
  ...HYPERCHUTE,
  scenes: [
    ...ACT_ONE.map((scene): SceneDef => scene.id !== 'h_act1_close' ? scene : {
      ...scene,
      title: 'THE RENT GOES UP',
      leadIn: 'By the time you have been in business for four months, Mrs. Delgado has a new lease ready for you.',
      prose: 'She raises the rent. You sign anyway. Your waitlist fills a spreadsheet now, and you can cover the increase with delivery fees.',
      vary: [{
        when: { k: 'any', of: [{ k: 'treasury', cmp: 'lt', v: 45000 }, { k: 'runway', cmp: 'lt', v: 8 }] },
        prose: 'She raises the rent. You sign anyway. Your waitlist fills a spreadsheet now, but the bank balance is low. You will have to watch every bill.',
      }],
      // A signed check is resolved at week 15 in the survival scenes. Keep both
      // consequences playable before summarizing the rest of the year.
      when: { k: 'all', of: [scene.when!, { k: 'any', of: [
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'ghost_signed', cmp: 'eq', v: true } },
        { k: 'flag', scope: 'company', key: 'ghost_dead', cmp: 'eq', v: true },
      ] }] },
      skipToWeek: 51,
      choices: scene.choices.map((choice) => ({
        ...choice, label: 'Finish the year', goto: lastDay.id,
        result: 'For the rest of the year, you cover expenses and keep the team together.',
      })),
    }),
    lastDay, ...SURVIVAL, ...LATE_STUBS,
  ],
  endings, signatures: [], achievements: [], eras: [],
}
