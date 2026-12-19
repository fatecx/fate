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
      'A space company runs out of money the same way a garage startup does. The bank freezes payments and investors stop calling back.',
    prose:
      'Payroll bounces. Before the bank’s warning email finishes loading, an insurer is on the phone asking how you plan to keep the crews safe. Anders asks who can cover the next shift. Only a few painful choices remain.',
    choices: [
      {
        label: 'Take a $250M bridge loan against the project',
        requires: { k: 'not', p: { k: 'flag', scope: 'company', key: 'bridge_used', cmp: 'eq', v: true } },
        effects: [
          { e: 'treasury', d: 250000000 },
          { e: 'stress', d: 12 },
          { e: 'flag', scope: 'company', key: 'bridge_used', v: true },
        ],
        result:
          'A group of lenders accepts the patents, equipment, and strand inventory as collateral. As you sign the last page, one banker asks how they would ever repossess a space elevator. Nobody laughs.',
      },
      {
        label: 'Sell the project to the World Orbital Commission',
        effects: [{ e: 'end', ending: 'eminent_domain' }],
        result:
          'Accountants close the takeover in eleven days at a steep distress discount. The member nations now own the project, and their press release politely thanks you for your service to humanity.',
      },
      {
        label: 'Shut down SKYLINE and declare bankruptcy',
        effects: [{ e: 'end', ending: 'bankrupt' }],
        result:
          'You close the company and turn the assets over to bankruptcy trustees. The crews bring in the equipment and lock the last gate.',
      },
    ],
  },
  {
    id: 's_burnout',
    ambience: 'night',
    place: 'THE CLINIC',
    art: 'world_s_burnout',
    landmark: true,
    title: 'BREAKING POINT',
    leadIn:
      'You collapse between meetings after missing a step and losing your balance. You wake up in the clinic with diagnostic monitors beeping steadily beside your bed.',
    prose:
      'The doctor spent years on oil rigs and navy ships, and she has seen your test results before. “Founders and ship captains always look the same on these charts,” she says calmly. Three companies have pushed your body past its limit. She shows you the numbers and reminds you that company safety rules let her ground anyone unfit for duty, then asks if she needs to order you off the schedule.',
    choices: [
      {
        label: 'Pay $1M for a month of relief crews',
        requires: { k: 'treasury', cmp: 'gte', v: 1000000 },
        effects: [
          { e: 'stress', d: -45 },
          { e: 'treasury', d: -1000000 },
        ],
        result:
          'You put Mateo in charge and authorize the relief crews. On shore, you lock your phone in a drawer. That night you sleep nine hours without once dreaming of the cable.',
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
