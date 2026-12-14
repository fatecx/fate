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
      'Payroll bounces while your relay satellites are still circling the Moon. Hardware in orbit keeps moving regardless of your bank account. On the ground, everything hits at once: the insurer calls, the landlord calls, and engineers who moved their families to Florida deserve honest answers. You only have a few hard options left.',
    choices: [
      {
        label: 'Take a $500,000 bridge loan against your satellites',
        requires: { k: 'not', p: { k: 'flag', scope: 'company', key: 'bridge_used', cmp: 'eq', v: true } },
        effects: [
          { e: 'treasury', d: 500000 },
          { e: 'stress', d: 12 },
          { e: 'flag', scope: 'company', key: 'bridge_used', v: true },
        ],
        result:
          'You sign the loan papers at midnight, pledging the satellites, the lunar robots, and your patents as collateral. During the review, the lender’s engineer asks how anyone repossesses a satellite, and nobody in the room laughs.',
      },
      {
        label: 'Take June’s $900,000 down round for 8% equity',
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
          'Your main funding round falls apart right before signing. You call June immediately to tell her yourself. Just like at Hyperchute, she listens and says, “I’m still in for my share.” It costs you eight percent equity at a lower valuation, and she wires nine hundred thousand dollars before the call even ends.',
      },
      {
        label: 'Sell the team and satellite network to HALCYON',
        effects: [{ e: 'end', ending: 'swallowed' }],
        result:
          'HALCYON buys your engineers, your patents, and your satellites at the bargain price its software planned for from the start. Your independent network gets folded into their company.',
      },
      {
        label: 'Shut down TELEPORT and file for bankruptcy',
        effects: [{ e: 'end', ending: 'bankrupt' }],
        result:
          'You close the company and hand the paperwork to the trustees. Even with the doors closed, your relays and robots proved remote lunar work is real.',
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
      'The diagnosis is mild for now, and the doctor tells you that is your one warning before a real emergency. You run a company that lets people work on the Moon, while you have barely left your hangar in two years. Every machine in your control room gets regular maintenance, and the doctor makes it clear that you need the same.',
    choices: [
      {
        label: 'Take three full weeks off to recover',
        effects: [
          { e: 'stress', d: -45 },
          { e: 'treasury', d: -30000 },
        ],
        result:
          'You hand off daily decisions and stay off your phone for three weeks. When you get back, the company is still running smoothly without you. Learning that the team can handle things on its own helps you almost as much as the rest.',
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
