import type { SceneDef } from '../schema'

/**
 * SKYLINE — the survival register. Even at billion-dollar scale, there are
 * weeks where the money almost dies. The numbers grow. The dread is the same.
 */
export const SURVIVAL: readonly SceneDef[] = [
  {
    id: 's_s_guarantee',
    ambience: 'night',
    place: "THE LAWYER'S OFFICE",
    when: {
      k: 'all',
      of: [
        { k: 'runway', cmp: 'lt', v: 12 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'guaranteed_steel', cmp: 'eq', v: true } },
        { k: 'age', cmp: 'gte', v: 30 },
      ],
    },
    weight: 3,
    art: 'world_s_guarantee',
    title: 'THE STEEL INVOICE',
    leadIn:
      'Your main steel supplier demands an urgent meeting. You owe them forty million dollars, and they are holding the next steel shipment at the dock until someone guarantees payment. Without that steel, two thousand workers on the platform will sit idle at full pay in eleven days.',
    prose:
      'SKYLINE cannot cover the forty-million-dollar bill this month, and commercial banks want six weeks of paperwork you do not have. The supplier will accept one thing today: your personal financial guarantee backed by everything you earned from your last two companies. Your lawyer walks through the risk slowly to make sure you understand. If SKYLINE fails after you sign, the supplier can seize your homes, your shares, and every dollar in your personal accounts.',
    choices: [
      {
        label: 'Sign the $40M personal guarantee to keep building.',
        foley: 'pen',
        effects: [
          { e: 'treasury', d: 40000000 },
          { e: 'stress', d: 8 },
          { e: 'flag', scope: 'company', key: 'guaranteed_steel', v: true },
          { e: 'score', d: 1 },
        ],
        result:
          'The steel ships out that same afternoon. For the next four months until the funding round closes, every storm warning and shipping delay feels intensely personal because your entire net worth is on the line.',
      },
      {
        label: 'Refuse the guarantee and slow down construction.',
        effects: [
          { e: 'revenue', d: -60000 },
          { e: 'stress', d: 5 },
          { e: 'flag', scope: 'company', key: 'guaranteed_steel', v: true },
        ],
        result:
          'Work on the platform slows to half speed while your finance team finishes the bank paperwork, and two thousand workers go home on reduced shifts. It costs you a full season and bad press, though your personal savings stay protected.',
      },
    ],
  },
  {
    id: 's_s_sell_shares',
    ambience: 'office',
    when: {
      k: 'all',
      of: [
        { k: 'runway', cmp: 'lt', v: 10 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'sold_old_shares', cmp: 'eq', v: true } },
        { k: 'age', cmp: 'gte', v: 40 },
      ],
    },
    weight: 2,
    art: 'world_s_sell_shares',
    title: 'THE OLD FORTUNE',
    leadIn:
      'Your finance team’s weekly report sounds an urgent warning. Payroll for the floating platform is due in twenty days, the next investor round is stuck in review, and the only fast cash available is the stock you still own from TELEPORT.',
    prose:
      'Your TELEPORT shares sit safely in a personal account as your backup fortune from the last company. Selling a huge block of stock quickly means taking a sharp discount in public, and Wall Street analysts will either praise your commitment or panic about SKYLINE’s cash. Mateo lays out the choice plainly. “That is your personal safety net, boss. If you sell it to fund payroll, you either look heroic if we survive or wiped out if we fail.”',
    choices: [
      {
        label: 'Sell $120M in TELEPORT shares to make payroll.',
        effects: [
          { e: 'treasury', d: 120000000 },
          { e: 'stress', d: 6 },
          { e: 'flag', scope: 'company', key: 'sold_old_shares', v: true },
          { e: 'score', d: 1 },
        ],
        result:
          'The stock sale hits the market before opening bell, and analysts split right down the middle between praising your guts and warning about cash trouble. Payroll clears with nine days to spare, while your personal safety net shrinks sharply.',
      },
      {
        label: 'Keep your shares and slash platform spending instead.',
        effects: [
          { e: 'burn', d: -120000 },
          { e: 'stress', d: 5 },
          { e: 'flag', scope: 'company', key: 'sold_old_shares', v: true },
        ],
        result:
          'You cut platform expenses hard, stretching contractor shifts, combining supply boat runs, and closing the second cafeteria at night. The crews complain, though operations hold together and your personal shares stay untouched.',
      },
    ],
  },
  {
    id: 's_s_aurelia_advance',
    ambience: 'corp',
    when: {
      k: 'all',
      of: [
        { k: 'runway', cmp: 'lt', v: 8 },
        { k: 'met', who: 'volkov' },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'aurelia_advance', cmp: 'eq', v: true } },
      ],
    },
    weight: 2,
    art: 'world_s_advance',
    title: 'THE NEIGHBORLY OFFER',
    speaker: 'volkov',
    leadIn:
      'Katarina Volkov always shows up the exact week your cash runs thin, which tells you Aurelia tracks your supplier payments closely. She asks for ten minutes and places a single page on your desk.',
    prose:
      '“Here is a two-hundred-million-dollar advance against future transit fees,” she says. “We wire it this week, with zero equity and zero board seats.” She pauses so the number sinks in. “There is one condition. Aurelia’s port authority becomes the exclusive supplier for your platform, handling all fuel, food, and freight for ten years.” She caps her pen and states the trade directly. “You make payroll by Friday, and every supply boat reaching your platform belongs to us. You have four days to decide.”',
    choices: [
      {
        label: 'Take the $200M advance and give Aurelia supply control.',
        foley: 'pen',
        effects: [
          { e: 'treasury', d: 200000000 },
          { e: 'burn', d: 40000 },
          { e: 'rel', who: 'volkov', aff: 1 },
          { e: 'flag', scope: 'company', key: 'aurelia_advance', v: true },
          { e: 'stress', d: 4 },
        ],
        result:
          'The two hundred million dollars lands in thirty-one hours. From that week forward, every load of food, fuel, and steel arrives on ships flying Aurelia’s flag. Mateo writes one blunt note in his strategy file: WE HANDED THEM THE SUPPLY LINE.',
      },
      {
        label: 'Decline Aurelia’s cash and keep your supply boats independent.',
        effects: [
          { e: 'rel', who: 'volkov', resp: 2 },
          { e: 'stress', d: 6 },
          { e: 'flag', scope: 'company', key: 'aurelia_advance', v: true },
          { e: 'score', d: 1 },
        ],
        result:
          'Volkov accepts your refusal with quiet respect and jots a note in notebook forty-three. Cash stays painfully tight for weeks, while your supply ships keep flying your own flag and nobody controls your lifeline.',
      },
    ],
  },
  {
    id: 's_s_paycut',
    ambience: 'wind',
    place: 'THE CAFETERIA',
    when: {
      k: 'all',
      of: [
        { k: 'runway', cmp: 'lt', v: 6 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'platform_paycut', cmp: 'eq', v: true } },
      ],
    },
    weight: 2,
    art: 'world_s_paycut',
    title: 'THE CAFETERIA MEETING',
    leadIn:
      'Money gets tight enough that the platform crews notice before reporters do. Supply runs combine, overtime stops, and rumors spread quickly among four hundred workers. The shift leads ask to meet with you in the main cafeteria so everyone can attend.',
    prose:
      'The head welder, a woman named Osei who is no relation to the journalist, speaks for the group. “We can read a supply manifest, boss. You are maybe eight weeks from missing payroll.” She slides a stack of papers across the table with three hundred and eighty signatures. “Here is our business offer. Every crew member on FIRST RUNG takes a fifteen percent pay cut until your next round closes in exchange for company shares. We built this platform, and we want to own part of it.” Four hundred workers wait quietly for your answer.',
    choices: [
      {
        label: 'Accept the 15% pay cut and give crews equity.',
        foley: 'pen',
        effects: [
          { e: 'burn', d: -100000 },
          { e: 'stake', who: 'anders', d: 2 },
          { e: 'rep', d: 1 },
          { e: 'stress', d: -3 },
          { e: 'flag', scope: 'company', key: 'platform_paycut', v: true },
          { e: 'score', d: 2 },
        ],
        result:
          'Your lawyers set up the employee stock pool within a week with Anders acting as trustee, and the cafeteria erupts in cheers. Years later, business schools still study the deal, while the immediate effect is simple: four hundred workers head back onto the deck owning a real piece of the cable.',
      },
      {
        label: 'Refuse the pay cut and protect their wages.',
        effects: [
          { e: 'stress', d: 5 },
          { e: 'rep', d: 1 },
          { e: 'flag', scope: 'company', key: 'platform_paycut', v: true },
        ],
        result:
          'You tell the room clearly that you will sell your own assets before cutting their paychecks. The crews respect the decision, even while grumbling a little. Osei folds up the signed petition and hands it to you anyway. “Keep it so you know we were ready to back you,” she says.',
      },
    ],
  },
]
