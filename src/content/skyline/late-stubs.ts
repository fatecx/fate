import type { SceneDef } from '../schema'

/**
 * SKYLINE — engine ladders (shared by every act): insolvency and burnout.
 * First trigger opens the authored scene; a second trigger ends the chapter.
 */
export const LATE_STUBS: readonly SceneDef[] = [
  {
    id: 's_insolvency',
    ambience: 'night',
    place: 'FIRST RUNG',
    art: 'world_s_runway_zero',
    landmark: true,
    title: 'RUNWAY ZERO',
    leadIn:
      'A billion-dollar space company runs out of money the exact same way a garage startup does. The bank account drops into the red, investors stop calling back, and four hundred workers are living right on top of the platform running dry.',
    prose:
      'Payroll for your ocean platform bounces, and the news hits evening broadcasts on six continents before the bank’s warning email finishes loading. Insurers demand urgent calls, the commission asks for stability guarantees, and Aurelia’s port authority sends a formal notice of concern. Anders keeps the cable crews working anyway so the structure stays safe. Only a few painful choices remain.',
    choices: [
      {
        label: 'Take a $250M bridge loan against the cable',
        requires: { k: 'not', p: { k: 'flag', scope: 'company', key: 'bridge_used', cmp: 'eq', v: true } },
        effects: [
          { e: 'treasury', d: 250000000 },
          { e: 'stress', d: 12 },
          { e: 'flag', scope: 'company', key: 'bridge_used', v: true },
        ],
        result:
          'A group of lenders gives you two hundred and fifty million dollars using the space elevator cable itself as collateral. At the signing table, one banker asks how they would ever repossess a space elevator, and nobody laughs because everyone has wondered the same thing.',
      },
      {
        label: 'Sell the elevator to the World Orbital Commission',
        effects: [{ e: 'end', ending: 'eminent_domain' }],
        result:
          'Accountants close the takeover in eleven days at a steep distress discount. The nations now own your space elevator, and their press release politely thanks you for your service to humanity.',
      },
      {
        label: 'Shut down SKYLINE and declare bankruptcy',
        effects: [{ e: 'end', ending: 'bankrupt' }],
        result:
          'You close the company and turn the assets over to bankruptcy trustees. Even without SKYLINE, the cable you built stays standing in the ocean.',
      },
    ],
  },
  {
    id: 's_burnout',
    ambience: 'night',
    place: 'THE MEDICAL BAY',
    art: 'world_s_burnout',
    landmark: true,
    title: 'BREAKING POINT',
    leadIn:
      'You collapse on the helicopter deck between meetings after missing a step and losing your balance. You wake up in the platform medical bay with new diagnostic monitors beeping steadily beside your bed.',
    prose:
      'The platform doctor spent years on oil rigs and navy ships, and she has seen your test results before. “Founders and ship captains always look the same on these charts,” she says calmly. Twenty years and three huge companies have pushed your body past its limit. She shows you the numbers and reminds you that platform safety rules let her ground anyone unfit for duty, then asks if she needs to order you ashore.',
    choices: [
      {
        label: 'Take a full month off on shore to recover',
        effects: [
          { e: 'stress', d: -45 },
          { e: 'treasury', d: -1000000 },
        ],
        result:
          'You spend a full month in a quiet house on shore with your phone locked in a drawer. By week two you are sleeping nine hours a night, and by week four your head is finally clear. Mateo keeps the entire operation running smoothly while you recover.',
      },
      {
        label: 'Ignore the doctor and push through the schedule',
        effects: [
          { e: 'stress', d: -12 },
          { e: 'rep', d: -1 },
        ],
        result:
          'You talk the doctor into clearing you for work one last time. Before signing off, she reads her chart note out loud: “Nothing left in the tank after this.” She underlines it and has you initial the page.',
      },
      {
        label: 'Step down and shut down the company',
        effects: [{ e: 'end', ending: 'bankrupt' }],
        result:
          'You decide your health comes first and end the run. Mateo oversees an orderly shutdown, and the last transfer off the platform pays every worker’s final check on time with a personal letter from you.',
      },
    ],
  },
]
