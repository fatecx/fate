import type { SceneDef } from '../schema'

/**
 * TELEPORT — engine ladders (shared by every act): insolvency and burnout.
 * First trigger opens the authored scene; a second trigger ends the chapter.
 */
export const LATE_STUBS: readonly SceneDef[] = [
  {
    id: 't_insolvency',
    mood: 'dread',
    ambience: 'night',
    place: 'TELEPORT HQ',
    art: 'world_t_runway_zero',
    landmark: true,
    title: 'RUNWAY ZERO',
    leadIn:
      'A space startup runs out of cash the exact same way a garage startup does. The bank balance drops into the red, investors stop calling back, and the numbers just have more zeros.',
    prose:
      'Payroll bounces, the landlord calls, and engineers who moved their families to Florida deserve honest answers. The relay designs on the hangar wall may be worth more than everything you own. You only have a few hard options left.',
    choices: [
      {
        label: 'Take a $500,000 bridge loan against your technology',
        requires: { k: 'not', p: { k: 'flag', scope: 'company', key: 'bridge_used', cmp: 'eq', v: true } },
        effects: [
          { e: 'treasury', d: 500000 },
          { e: 'stress', d: 12 },
          { e: 'flag', scope: 'company', key: 'bridge_used', v: true },
        ],
        result:
          'You sign the loan papers at midnight, pledging your hardware and patents as collateral. The lender wants the serial number of every machine in the hangar before the bank opens.',
      },
      {
        label: 'Take June’s $900,000 rescue round for 8% equity',
        requires: {
          k: 'all',
          of: [
            {
              k: 'any',
              of: [
                { k: 'flag', scope: 'company', key: 'june_seat', cmp: 'eq', v: true },
                { k: 'flag', scope: 'company', key: 'june_angel', cmp: 'eq', v: true },
              ],
            },
            { k: 'not', p: { k: 'flag', scope: 'company', key: 'down_used', cmp: 'eq', v: true } },
          ],
        },
        effects: [
          { e: 'treasury', d: 900000 },
          { e: 'stake', who: 'june', d: 8 },
          { e: 'rel', who: 'june', resp: 2 },
          { e: 'stress', d: 10 },
          { e: 'flag', scope: 'company', key: 'down_used', v: true },
        ],
        result:
          'You call June with the shortfall. She checks the figures and says, “I’m still in for my share.” It costs you eight percent equity at a lower valuation, and she wires nine hundred thousand dollars before the call even ends.',
      },
      {
        label: 'Sell the team and relay technology to HALCYON',
        effects: [{ e: 'end', ending: 'swallowed' }],
        result:
          'HALCYON buys the relay designs at a steep discount and offers jobs to the people who built them.',
      },
      {
        label: 'Shut down TELEPORT and file for bankruptcy',
        effects: [{ e: 'end', ending: 'bankrupt' }],
        result:
          'You close the company and hand the paperwork to the trustees. The last thing you take down is the map of the Moon.',
      },
    ],
  },
  {
    id: 't_burnout',
    mood: 'aftermath',
    ambience: 'night',
    place: 'THE CLINIC',
    art: 'world_t_burnout',
    landmark: true,
    title: 'BREAKING POINT',
    leadIn:
      'Your body finally forces you to stop. You end up in a clinic waiting room at 4 a.m. with a blood pressure cuff on your arm and a doctor looking closely at your chart.',
    prose:
      'The diagnosis is mild for now, and the doctor tells you that is your one warning before a real emergency. You have spent too many nights sleeping at your desk in the hangar. Every machine in your control room gets regular maintenance, and the doctor makes it clear that you need the same.',
    choices: [
      {
        label: 'Pay $30,000 for three weeks of cover',
        requires: { k: 'treasury', cmp: 'gte', v: 30000 },
        effects: [
          { e: 'stress', d: -45 },
          { e: 'treasury', d: -30000 },
        ],
        result:
          'You approve three weeks of overtime and check the new shift schedule. For once, your name is missing from the list. You leave your phone in the kitchen and go back to bed.',
      },
      {
        label: 'Ignore the doctor and keep working anyway',
        effects: [
          { e: 'stress', d: -12 },
          { e: 'rep', d: -1 },
        ],
        result:
          'You argue with the doctor and insist on returning to work right away. She writes one clear warning across your chart before letting you leave: “Nothing left in the tank next time.”',
      },
      {
        label: 'Step down and shut down the company',
        effects: [{ e: 'end', ending: 'bankrupt' }],
        result:
          'You choose your health over keeping the company alive. The staff runs an orderly shutdown, and the last thing you sign is everyone’s final paycheck on time.',
      },
    ],
  },
]
