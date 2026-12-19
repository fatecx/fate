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
        { k: 'not', p: { k: 'seen', scene: 's_b_fully_funded' } },
        { k: 'age', cmp: 'gte', v: 30 },
      ],
    },
    weight: 3,
    art: 'world_s_guarantee',
    title: 'THE STEEL INVOICE',
    leadIn:
      'Your main steel supplier demands an urgent meeting. Your next shipment is sitting on the dock. The supplier will release it once you can show enough cash to cover the steel and the crews who install it.',
    prose:
      'A lender offers a $40 million loan today if you personally guarantee it. Otherwise the bank needs six weeks to review your paperwork. Your lawyer walks through the risk slowly to make sure you understand. If SKYLINE fails after you sign, the lender can come after your savings and your shares.',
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
          'The loan clears that afternoon and the steel ships out. Every delay now puts both the company and your own savings at risk.',
      },
      {
        label: 'Refuse the guarantee and delay the steel shipment.',
        effects: [
          { e: 'revenue', d: -60000 },
          { e: 'stress', d: 5 },
        ],
        result:
          'Your crews go on reduced shifts while the finance team works through the bank paperwork. It costs you a full season and bad press, though your personal savings stay protected.',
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
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'sold_bridge_rights', cmp: 'eq', v: true } },
        { k: 'age', cmp: 'gte', v: 40 },
      ],
    },
    weight: 2,
    art: 'world_s_sell_shares',
    title: 'THE PATENT SALE',
    leadIn:
      'The finance team has marked the next payroll date in red. A materials company has offered cash for some of your early patents.',
    prose:
      'The buyer wants the right to use your strand in bridges and tunnels. Mateo sets the offer on your desk. “We keep the elevator rights. They pay us $120 million now, and they keep every dollar they make on bridges. Or we keep the patents and cut costs here.”',
    choices: [
      {
        label: 'Sell the bridge and tunnel rights for $120M.',
        effects: [
          { e: 'treasury', d: 120000000 },
          { e: 'stress', d: 6 },
          { e: 'flag', scope: 'company', key: 'sold_bridge_rights', v: true },
          { e: 'score', d: 1 },
        ],
        result:
          'The buyer wires the money in time for payroll. You watch them announce a suspension bridge on the evening news and wonder what those rights will be worth in ten years.',
      },
      {
        label: 'Keep the rights and cut platform costs instead.',
        effects: [
          { e: 'burn', d: -120000 },
          { e: 'stress', d: 5 },
        ],
        result:
          'You cut platform expenses hard, stretching contractor shifts, combining supply boat runs, and closing the second cafeteria at night. The crews complain, though operations hold together and you keep the rights to the strand.',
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
        { k: 'seen', scene: 's_cut_flag' },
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
          { e: 'score', d: 1 },
        ],
        result:
          'Volkov accepts your refusal with quiet respect and jots a note in notebook forty-three. Cash stays painfully tight, but you keep the right to choose your own suppliers.',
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
      'The head welder, a woman named Osei who is no relation to the journalist, speaks for the group. “We can read a supply manifest, boss. You have less than six weeks of cash left.” She slides a stack of papers across the table with three hundred and eighty signatures. “Here is our business offer. Every crew member on FIRST RUNG takes a pay cut in exchange for two percent of the company. We built this platform, and we want to own part of it.” Four hundred workers wait quietly for your answer.',
    choices: [
      {
        label: 'Accept the pay cut and give crews 2% equity.',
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
        ],
        result:
          'You tell the room clearly that you will sell your own assets before cutting their paychecks. The crews respect the decision, even while grumbling a little. Osei folds up the signed petition and hands it to you anyway. “Keep it so you know we were ready to back you,” she says.',
      },
    ],
  },
]
