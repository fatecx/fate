import type { Pred } from '../engine/predicates'

/**
 * Week-turn fillers — the connective tissue under "— WEEK N —" marks.
 * One line of authored world texture per turned week, gated by predicates so
 * it always reads as true state.
 */
export interface FillerDef {
  id: string
  /** Eligibility against true state. Omitted = always eligible. */
  when?: Pred
  text: string
}

const IN_HYPERCHUTE: Pred = { k: 'not', p: { k: 'corpse', company: 'hyperchute' } }
const IN_TELEPORT: Pred = {
  k: 'all',
  of: [{ k: 'corpse', company: 'hyperchute' }, { k: 'not', p: { k: 'corpse', company: 'teleport' } }],
}
const IN_SKYLINE: Pred = { k: 'corpse', company: 'teleport' }
const seen = (scene: string): Pred => ({ k: 'seen', scene })
const flag = (key: string, v = true): Pred => ({ k: 'flag', scope: 'company', key, cmp: 'eq', v })
const not = (p: Pred): Pred => ({ k: 'not', p })
const all = (...of: Pred[]): Pred => ({ k: 'all', of })

export const FILLERS: readonly FillerDef[] = [
  // ---- money dread -----------------------------------------------------------
  {
    id: 'f_runway_counting',
    when: { k: 'runway', cmp: 'lt', v: 8 },
    text: 'You keep doing the runway math in your head during other meetings. The cash left stays the same every time you check.',
  },
  {
    id: 'f_runway_groceries',
    when: all(IN_HYPERCHUTE, { k: 'runway', cmp: 'lt', v: 8 }),
    text: 'You cut your grocery list down to rice and basics. Mrs. Delgado hands you a free laundry token and refuses to take your money.',
  },
  {
    id: 'f_runway_invoices',
    when: { k: 'runway', cmp: 'lt', v: 10 },
    text: 'You stay awake until the exact hour the bank updates your account balance, refreshing the screen to see what cleared.',
  },
  {
    id: 'f_basement',
    when: all(IN_HYPERCHUTE, { k: 'runway', cmp: 'lt', v: 5 }),
    text: 'You give up your apartment and move back into your parents’ basement. Your old model rockets are still on the shelf, and nobody asks hard questions at dinner.',
  },
  {
    id: 'f_arrears_meter',
    when: all(IN_HYPERCHUTE, { k: 'treasury', cmp: 'lt', v: 0 }),
    text: 'You feed coins into the garage electric meter by hand just to keep the workbench lights running for another day.',
  },
  {
    id: 'f_subletter_hum',
    when: all(IN_HYPERCHUTE, flag('subletter')),
    text: 'The vinyl cutter in the garage runs all day. Your subletter waves at your hanging shuttle every morning when he unlocks the shop.',
  },
  // ---- stress ------------------------------------------------------------------
  {
    id: 'f_stress_sleep',
    when: all(IN_HYPERCHUTE, { k: 'stress', cmp: 'gte', v: 70 }),
    text: 'You wake up every few hours all night. At 4 a.m., you stare at the hanging prototype and run through everything that could still fail.',
  },
  {
    id: 'f_stress_jaw',
    when: all({ k: 'stress', cmp: 'gte', v: 70 }, { k: 'runway', cmp: 'lt', v: 12 }),
    text: 'Your jaw hurts all week before you realize you have been clenching your teeth. You skip the dentist because you cannot spare the cash.',
  },
  {
    id: 'f_stress_email',
    when: { k: 'stress', cmp: 'gte', v: 55 },
    text: 'You reread one sent email eleven times looking for a mistake. The message is fine, and you are just worn down from the pressure.',
  },
  {
    id: 'f_calm_bench',
    when: all(IN_HYPERCHUTE, { k: 'stress', cmp: 'lte', v: 30 }),
    text: 'You have a calm week for once. The workbench stays clean and organized for three days straight.',
  },
  // ---- team & cast texture ------------------------------------------------------
  {
    id: 'f_sofia_rig',
    when: all(IN_HYPERCHUTE, flag('sofia_resolved'), not(flag('sofia_gone'))),
    text: 'Sofia puts a new foam landing pad on the test rig and tapes a sign above it that says GRAVITY ALWAYS WINS.',
  },
  {
    id: 'f_sofia_commits',
    when: all(IN_HYPERCHUTE, flag('sofia_resolved'), not(flag('sofia_gone'))),
    text: 'Sofia pushes code updates at 2 a.m. with short notes like LAND SOFTER and TOO HARD. The software gets simpler, and the drop tests keep getting smoother.',
  },
  {
    id: 'f_priya_check',
    when: all(IN_HYPERCHUTE, { k: 'met', who: 'priya' }, not(flag('priya_declined')), not(flag('priya_waitlist'))),
    text: 'Priya’s weekly check-in is always short. This week she sends three words: “Watch your burn.” She is usually right.',
  },
  {
    id: 'f_couriers_wave',
    when: all(IN_HYPERCHUTE, flag('couriers_ally')),
    text: 'A courier waves up at the garage window while passing on her route. The drivers you hired as full employees have started calling the delivery tubes “ours.”',
  },
  {
    id: 'f_funded_burn',
    when: all(IN_HYPERCHUTE, flag('angel_funded'), { k: 'runway', cmp: 'gte', v: 12 }, { k: 'treasury', cmp: 'gte', v: 45000 }),
    text: 'Having real cash in the bank makes operations easier. You order good connectors without worrying about every dollar.',
  },
  // ---- reputation ---------------------------------------------------------------
  {
    id: 'f_rep_loved',
    when: all(IN_HYPERCHUTE, { k: 'rep', cmp: 'gte', v: 3 }),
    text: 'A neighborhood kid drew your shuttle in crayon on cardboard and taped it to the laundromat window. Mrs. Delgado leaves it right where it is.',
  },
  {
    id: 'f_rep_cold',
    when: all(IN_HYPERCHUTE, { k: 'rep', cmp: 'lte', v: -2 }),
    text: 'The coffee shop worker who used to ask about your shuttles now just takes your money without speaking. People in this neighborhood have long memories.',
  },
  // ---- grey market / storm texture ----------------------------------------------
  {
    id: 'f_grey_van',
    when: all(IN_HYPERCHUTE, flag('grey_market'), not({ k: 'flag', scope: 'company', key: 'corridor', cmp: 'eq', v: 'granted' })),
    text: 'The city compliance van drives slowly past the garage again. You write down the times it passes, and you assume the inspector is tracking your hours too.',
  },
  {
    id: 'f_storm_quiet',
    when: all(IN_HYPERCHUTE, flag('act3_open')),
    text: 'People around town have gone quiet around you, and you stop checking the news feeds. You focus on the work in front of you.',
  },
  {
    id: 'f_storm_letters',
    when: all(IN_HYPERCHUTE, flag('act3_open')),
    text: 'Thick city envelopes keep arriving at the garage with official stamps and required signatures. You sign for every one of them.',
  },
  // ---- hyperchute ambience ------------------------------------------------------
  {
    id: 'f_dryer_heat',
    when: IN_HYPERCHUTE,
    text: 'Warm air from the laundromat dryers rises through the garage floorboards every evening at six. Everything in the room smells faintly of fabric softener.',
  },
  {
    id: 'f_meridian_sky',
    when: IN_HYPERCHUTE,
    text: 'MERIDIAN’s delivery drones pass overhead on a strict schedule every evening, their blue lights heading toward the rich hills.',
  },
  {
    id: 'f_flats_night',
    when: IN_HYPERCHUTE,
    text: 'On Friday evening, neighbors fire up grills on the fire escapes and play music two blocks over. The Flats still feels like home.',
  },
  {
    id: 'f_shuttle_tether',
    when: all(IN_HYPERCHUTE, { k: 'age', cmp: 'gte', v: 8 }, not(flag('act3_open'))),
    text: 'You check the rope holding the prototype before locking up every night. It has been steady for months, and checking it is a habit now.',
  },
  {
    id: 'f_citation_list',
    when: IN_HYPERCHUTE,
    text: 'You keep the old parking ticket with your first customer waiting list on the back inside your desk drawer.',
  },
  {
    id: 'f_weather',
    when: all(IN_HYPERCHUTE, flag('drops_done'), not(flag('act3_open'))),
    text: 'Heavy rain hits the city midweek and grounds the local delivery drones. Your sheltered tubes keep running on schedule.',
  },
  // ---- always-eligible universal lines ------------------------------------------
  {
    id: 'f_todo_wall',
    text: 'You add nine new tasks to the wall and cross off four. One task has been sitting there since your very first week.',
  },
  {
    id: 'f_small_hours',
    text: 'At 2 a.m., the building settles and creaks while the rest of the street sleeps. You get used to the sound of working late alone.',
  },
  {
    id: 'f_receipt_folder',
    text: 'You find a stack of crumpled receipts in your jacket pocket and sort them into a folder before midnight.',
  },
  {
    id: 'f_coffee_ledger',
    when: { k: 'any', of: [IN_TELEPORT, IN_SKYLINE, flag('sofia_resolved')] },
    text: 'Someone adds up how much the team spends on coffee and puts it on a slide at standup. The person who bought the last three bags laughs the loudest.',
  },
  // ---- teleport era ---------------------------------------------------------------
  {
    id: 'f_cape_launch',
    when: IN_TELEPORT,
    text: 'A rocket lifts off from the launch pads south of your hangar, shaking the roof seconds later. Most of the staff barely look up anymore.',
  },
  {
    id: 'f_cape_gulls',
    when: IN_TELEPORT,
    text: 'Seagulls nest in the hangar rafters and squawk at the forklift every morning. The crew named all of them after old journal reviewers.',
  },
  {
    id: 'f_counter_hum',
    when: all(IN_TELEPORT, seen('t_cut_first_light')),
    text: 'The relay dashboard stays lit all night in the corner of the floor, tracking every signal handoff to the Moon. You check the numbers before you go home.',
  },
  {
    id: 'f_moon_sideways',
    when: all(IN_TELEPORT, seen('t_cut_first_light')),
    text: 'On the live video feed from the Moon, the sunlight hits the ground at a sharp angle. The whole shift pauses for a moment to watch the long black shadows move.',
  },
  {
    id: 'f_verge_traffic',
    when: all(IN_TELEPORT, seen('t_salazar_contract')),
    text: 'Commander Salazar’s weekly report from Shackleton Verge arrives at 4 a.m. His only comment this week is “Adequate,” and the team prints it out to pin on the wall.',
  },
  {
    id: 'f_operator_hands',
    when: all(IN_TELEPORT, flag('cass_chief'), not(flag('blamed_cass'))),
    text: 'Cass runs the morning calibration with his eyes closed so he can focus on the timing of the signal delay. The new trainees watch closely to learn how he does it.',
  },
  {
    id: 'f_tourist_letters',
    when: all(IN_TELEPORT, seen('t_first_walk'), not(flag('t_transparent')), { k: 'rep', cmp: 'gte', v: 3 }),
    text: 'Thank-you letters and photos from customers pile up in a shoebox beside the control chair. Someone writes KEEP THESE on the lid with a marker.',
  },
  {
    id: 'f_halcyon_watch',
    when: all(IN_TELEPORT, { k: 'met', who: 'halcyon' }),
    text: 'HALCYON’s quarterly presentation leaks to the press again. Slide forty-one mentions your company in very polite terms, and you pin a printed copy by the door.',
  },
  {
    id: 'f_burn_cape',
    when: all(IN_TELEPORT, { k: 'runway', cmp: 'lt', v: 8 }),
    text: 'You learn which spaceport vending machine still works and when the local bakery discounts leftover bread. Running a space company on tight cash feels just like the garage years.',
  },
  {
    id: 'f_june_ledger',
    when: all(IN_TELEPORT, flag('june_seat')),
    text: 'Every Friday, June updates her list called WAYS WE DIE and reads the funniest entry at standup. She says keeping morale up is part of the budget.',
  },
  // ---- skyline era ------------------------------------------------------------------
  {
    id: 'f_platform_weather',
    when: all(IN_SKYLINE, flag('uprooted')),
    text: 'You learn to read the ocean weather by listening to the platform’s mooring lines. Everyone on board knows the difference between calm wind and a coming storm.',
  },
  {
    id: 'f_cable_lights',
    when: all(IN_SKYLINE, seen('s_cut_year_two')),
    text: 'On clear nights, the warning lights along the space elevator cable stretch straight up into the dark. New crew members always stop to stare the first time they see it.',
  },
  {
    id: 'f_cafeteria_bets',
    when: all(IN_SKYLINE, seen('s_b_fork_set')),
    text: 'The cafeteria betting pool now covers storm times, climber speeds, and which visiting official will get seasick first. Mateo denies running it, even though he tracks all the payouts.',
  },
  {
    id: 'f_aurelia_paper',
    when: all(IN_SKYLINE, seen('s_cut_flag')),
    text: 'Aurelia’s weekly harbor notices arrive filled with stiff legal wording. Mateo reads them out loud at standup in a deadpan voice to make the crew laugh.',
  },
  {
    id: 'f_anders_walks',
    when: all(IN_SKYLINE, seen('s_cut_year_two')),
    text: 'Anders walks the main deck every morning before getting coffee, running his hand along the nearest anchor cable to check its tension.',
  },
  {
    id: 'f_treaty_chatter',
    when: all(IN_SKYLINE, seen('s_b_fork_set'), { k: 'rep', cmp: 'gte', v: 3 }),
    text: 'One think-tank report cites your safety record eleven times as proof the elevator is safe. A rival report cites the exact same record to call it dangerous.',
  },
  {
    id: 'f_flats_postcard',
    when: all(IN_SKYLINE, seen('s_b_famous')),
    text: 'A second-grade class from the Flats mails you a crayon drawing of the space elevator. Mateo frames it and hangs it in the office right away.',
  },
  {
    id: 'f_burn_platform',
    when: all(IN_SKYLINE, seen('s_cut_year_two'), { k: 'runway', cmp: 'lt', v: 12 }),
    text: 'You start measuring every expense on the platform in weeks of runway, from crane rentals to supply boats. Every budget line is up for review.',
  },
]

export const BLUR_FILLERS: readonly FillerDef[] = [
  {
    id: 'fb_weeks_blur',
    text: 'Several busy weeks blur together into hardware fixes, unpaid bills, and test runs. The equipment holds together through all of it.',
  },
  {
    id: 'fb_routine',
    text: 'A few quiet weeks pass with no major crises. You catch up on sleep and clear out the backlog.',
  },
  {
    id: 'fb_grind',
    text: 'Several ordinary weeks go by without a headline. The team steadily fixes dozens of small problems that make the whole operation run better.',
  },
]
