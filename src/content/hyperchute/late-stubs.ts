import type { SceneDef } from '../schema'

/**
 * HYPERCHUTE — engine ladders (shared by every act): insolvency and burnout.
 * First trigger opens the authored scene; a second trigger ends the chapter.
 */
export const LATE_STUBS: readonly SceneDef[] = [
  {
    id: 'h_insolvency',
    ambience: 'night',
    place: 'THE EMPTY OFFICE',
    mood: 'dread',
    art: 'world_runway_zero',
    landmark: true,
    title: 'RUNWAY ZERO',
    leadIn:
      'The cash crunch built up for months. On Tuesday morning, you open the banking app and see your balance drop into the red.',
    prose:
      'Payroll bounces, and the bank sends an automated warning email. Investors stop answering your texts once word gets out that you are out of cash. HYPERCHUTE has only weeks left to survive, and every option left on the table is painful.',
    choices: [
      {
        label: 'Take a $40,000 bridge loan against company assets',
        requires: { k: 'not', p: { k: 'flag', scope: 'company', key: 'bridge_used', cmp: 'eq', v: true } },
        effects: [
          { e: 'treasury', d: 40000 },
          { e: 'stress', d: 12 },
          { e: 'flag', scope: 'company', key: 'bridge_used', v: true },
        ],
        result:
          'You sign the loan documents at 11 p.m., putting up the patents, the shuttles, and the delivery tube designs as collateral.',
      },
      {
        label: 'Take June’s $90,000 down round for 10% equity',
        requires: {
          k: 'all',
          of: [
            { k: 'met', who: 'june' },
            { k: 'not', p: { k: 'flag', scope: 'company', key: 'down_used', cmp: 'eq', v: true } },
          ],
        },
        effects: [
          { e: 'treasury', d: 90000 },
          { e: 'stake', who: 'june', d: 10 },
          { e: 'rel', who: 'june', resp: 2 },
          { e: 'stress', d: 10 },
          { e: 'flag', scope: 'company', key: 'down_used', v: true },
          { e: 'flag', scope: 'company', key: 'june_board', v: true },
        ],
        result:
          'Your main funding round fell apart this morning when the lead investor backed out. You call June so she hears the bad news directly from you. She listens carefully and says, “I’m still in for my share.” She gets a lower price, ten percent ownership, and a board seat, and she wires the money when nobody else will.',
      },
      {
        label: 'Sell the team and patents to MERIDIAN',
        requires: { k: 'met', who: 'marcus' },
        effects: [{ e: 'end', ending: 'acquired' }],
        result:
          'MERIDIAN buys your engineers, your patents, and your domain name. Your neighborhood delivery network gets folded into one of their corporate divisions.',
      },
      {
        label: 'Shut down the company and declare bankruptcy',
        effects: [{ e: 'end', ending: 'bankrupt' }],
        result:
          'You pay off the final bills using your personal savings. Sixty customers mail you thank-you cards, and people in the Flats still talk about your shuttles.',
      },
    ],
  },
  {
    id: 'h_burnout',
    ambience: 'night',
    place: 'THE APARTMENT',
    mood: 'aftermath',
    art: 'world_burnout',
    title: 'BREAKING POINT',
    landmark: true,
    leadIn:
      'It starts with small mistakes. You miss your usual highway exit, reread the same email four times, and coffee stops waking you up. Then one morning your hands start shaking over the keyboard and you break down crying.',
    prose:
      'Sofia would call this a system failure, and Priya would warn you that exhaustion kills founders faster than low cash. Looking in the mirror tells you everything you need to know. The entire company depends on your health, and you are out of strength. Something has to change this week.',
    choices: [
      {
        label: 'Take three weeks off on doctor’s orders',
        effects: [
          { e: 'stress', d: -45 },
          { e: 'treasury', d: -6000 },
          { e: 'flag', scope: 'company', key: 'burnout_rested', v: true },
        ],
        result:
          'The company keeps running for three weeks without you, which is humbling and reassuring at the same time. You return rested and immediately write down every key process so it is no longer trapped in your head.',
      },
      {
        label: 'Push through the exhaustion and keep working',
        effects: [
          { e: 'stress', d: -12 },
          { e: 'rep', d: -1 },
        ],
        result:
          'You refuse to step away from the workbench. Your work gets sloppier, and your team quietly starts working around you. The next crisis will hit you while you are already worn down.',
      },
      {
        label: 'Walk away and shut down the company',
        effects: [{ e: 'end', ending: 'bankrupt' }],
        result:
          'You decide your health matters more than saving the business. You hand the keys to the wind-down lawyers and close the doors.',
      },
    ],
  },
]
