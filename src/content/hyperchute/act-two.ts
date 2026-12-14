import type { SceneDef } from '../schema'
import { COURIERS_ALLY, COURIERS_ENEMY, COURIERS_MIDDLE } from './preds'

/** HYPERCHUTE — Act Two: FIGHT. The clone war, the street, the money. */
export const ACT_TWO: readonly SceneDef[] = [
  {
    id: 'h_bridge_y2',
    art: 'cut_year_two',
    kind: 'cutscene',
    mood: 'clone_war',
    title: 'YEAR TWO',
    marker: 'YEAR TWO',
    skipToWeek: 52,
    screens: [
      {
        title: 'YEAR TWO',
        art: 'cut_year_two',
        bg: 'street',
        prose:
          'Your garage is now a real office with six desks and a server rack where your workbench sat. Nine months of delivery fees paid for the setup and kept your bank account steady while your route map grew onto a second wall.',
        vary: [
          {
            when: {
              k: 'any',
              of: [
                { k: 'treasury', cmp: 'lt', v: 45000 },
                { k: 'runway', cmp: 'lt', v: 8 },
              ],
            },
            prose:
              'Your garage is now a small office with six used desks and a secondhand server rack where your workbench sat. Nine months of delivery fees paid for the setup and kept the business open, though cash is tight while your route map grows onto a second wall.',
          },
        ],
      },
      {
        title: 'THE CLONE',
        art: 'cut_chute_launch',
        bg: 'street',
        prose:
          'Then MERIDIAN launches Chute, a cheaper copy of Hyperchute. Chute charges forty percent less for the same deliveries and loses money on every drop because MERIDIAN can afford the loss. Your company is now their main target.',
      },
    ],
    prose:
      'Your garage is now a real office with six desks and a server rack where your workbench sat. Nine months of delivery fees paid for the setup while your route map grew onto a second wall. Then MERIDIAN launches Chute, a cheaper copy of Hyperchute. Chute charges forty percent less for the same deliveries and loses money on every drop because MERIDIAN can afford the loss. Your company is now their main target.',
    choices: [{ label: 'Continue', effects: [], goto: 'h_price_war' }],
  },
  {
    id: 'h_price_war',
    ambience: 'street',
    accent: 'crowd',
    art: 'world_price_war',
    title: 'CHUTE CUTS THE PRICE',
    priority: true,
    fuseEpochs: 3,
    leadIn:
      'A blue Chute tube shows up on a lamppost four blocks east, and six more go up overnight. Every sign offers an introductory discount, and your phone starts ringing before you finish your morning walk.',
    when: { k: 'flag', scope: 'company', key: 'act1_done', cmp: 'eq', v: true },
    prose:
      'Chute’s discount is working. Your waitlist stops growing, and two customers a day switch to the blue tubes. You sit down with your team over cold pizza to plan a response. Someone has to make the first move.',
    choices: [
      {
        label: 'Match Chute’s prices and spend cash to keep customers.',
        effects: [
          { e: 'burn', d: 2600 },
          { e: 'revenue', d: 2200 },
          { e: 'stress', d: 5 },
          { e: 'flag', scope: 'company', key: 'price_war', v: true },
        ],
        result: 'Your new prices barely cover costs, though customers stop leaving the waitlist. Your weekly burn climbs fast.',
        goto: 'h_b_after_pricewar',
      },
      {
        label: 'Keep your prices and promote your on-time record.',
        effects: [
          { e: 'revenue', d: 900 },
          { e: 'rep', d: 1 },
        ],
        result: 'You publish a weekly report showing a 99.97% on-time rate. Businesses in the Flats pay attention, and insurance companies start calling.',
        goto: 'h_b_after_pricewar',
      },
      {
        label: 'Leak Chute’s safety incident reports to city regulators.',
        effects: [
          { e: 'stress', d: 4 },
          { e: 'flag', scope: 'company', key: 'chute_dirt', v: true },
          { e: 'rep', d: -1 },
        ],
        result: 'You send the incident files to the city anonymously. Most of the reports check out, and city staff start asking questions.',
        goto: 'h_b_after_pricewar',
      },
    ],
  },
  {
    id: 'h_couriers',
    ambience: 'street',
    accent: 'crowd',
    art: 'world_couriers',
    title: 'THE COURIERS DEMAND MORE',
    weight: 3,
    leadIn:
      'You know your contract couriers by name now, including Rosa, Dmitri, and the twins who share a route. Their group chat has gone quiet whenever you walk by, and a formal request is clearly coming.',
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 54 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true } },
      ],
    },
    prose:
      'Contract couriers still carry packages from your ground-floor tubes up to apartment doors. Today they hand you a signed letter asking to become full employees with steady pay and benefits. If you refuse, they will stop carrying Hyperchute packages. MERIDIAN’s couriers stayed quiet, while yours follow the news closely.',
    choices: [
      {
        label: 'Hire them as full W-2 employees with benefits.',
        effects: [
          { e: 'burn', d: 3200 },
          { e: 'rep', d: 2 },
          { e: 'score', d: 1 },
          { e: 'flag', scope: 'company', key: 'couriers_ally', v: true },
          { e: 'stress', d: -3 },
        ],
        result: 'They return the contract signed with a short thank-you note on top. Your payroll jumps, and the whole neighborhood hears about the deal.',
        goto: 'h_b_after_couriers',
      },
      {
        label: 'Offer guaranteed hourly pay with no benefits.',
        effects: [
          { e: 'burn', d: 1400 },
          { e: 'stress', d: 3 },
          { e: 'flag', scope: 'company', key: 'couriers_middle', v: true },
        ],
        result: 'Half of the couriers accept the guaranteed pay. The other half keep organizing for full employee status.',
        goto: 'h_b_after_couriers',
      },
      {
        label: 'Buy stair-climbing attachments to replace human couriers.',
        effects: [
          { e: 'burn', d: 600 },
          { e: 'rep', d: -2 },
          { e: 'stress', d: 5 },
          { e: 'flag', scope: 'company', key: 'couriers_enemy', v: true },
        ],
        result: 'You order stair-climbing units that ship in six weeks. Five weeks later, couriers show up outside your garage with picket signs.',
        goto: 'h_b_after_couriers',
      },
    ],
  },
  {
    id: 'h_strike',
    ambience: 'crowd',
    place: 'THE FLATS',
    accent: 'street',
    landmark: true,
    art: 'world_strike',
    title: 'THE COURIER STRIKE',
    priority: true,
    fuseEpochs: 2,
    leadIn:
      'Monday morning starts with zero completed routes across the neighborhood. By noon, someone has taped the same strike flyer onto every Hyperchute receiver sleeve on the block.',
    when: { k: 'flag', scope: 'company', key: 'couriers_enemy', cmp: 'eq', v: true },
    prose:
      'The strike is organized and costly. Couriers refuse every Hyperchute address and explain the dispute to residents at each porch. Chute pays its couriers double to deliver on your blocks. The neighborhood is watching how you handle the standoff.',
    choices: [
      {
        label: 'Negotiate a fair deal with the couriers.',
        effects: [
          { e: 'burn', d: 1800 },
          { e: 'rep', d: 1 },
          { e: 'flag', scope: 'company', key: 'couriers_ally', v: true },
          { e: 'stress', d: -4 },
        ],
        result: 'You meet the couriers at the laundromat and sign a real contract on a folding table. Local TV news airs the clip that night.',
        goto: 'h_b_after_strike',
      },
      {
        label: 'Hold firm and rely on the stair machines.',
        effects: [
          { e: 'revenue', d: -900 },
          { e: 'stress', d: 6 },
          { e: 'rep', d: -1 },
        ],
        result: 'Your delivery success rate starts at 94% and drops a point every week. Residents in the Flats start a list of buildings that ban your tubes.',
        goto: 'h_b_after_strike',
      },
    ],
  },
  {
    id: 'h_cut_meridian_ipo',
    ambience: 'exchange',
    art: 'cut_meridian_ipo',
    kind: 'cutscene',
    mood: 'meridian',
    priority: true,
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'act1_done', cmp: 'eq', v: true },
        { k: 'age', cmp: 'gte', v: 58 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true } },
      ],
    },
    title: 'MERIDIAN GOES PUBLIC',
    prose:
      'MERIDIAN goes public on a Tuesday and finishes the day worth $91B. Its founder appears on every financial network looking calm under the studio lights. “Delivery is solved,” he says. “The last mile belongs to whoever owns the sky.” Meanwhile, your company still operates out of a garage above a laundromat.',
    choices: [{ label: 'Continue', effects: [], goto: 'h_permit_war' }],
  },
  {
    id: 'h_permit_war',
    ambience: 'garage',
    accent: 'office',
    art: 'world_audit',
    title: 'THE CITY AUDIT',
    priority: true,
    fuseEpochs: 4,
    leadIn:
      'A certified letter arrives from the same city office that approved your first flight corridor. That same morning, two inspectors in gray suits park outside and photograph every receiver sleeve on your block.',
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 60 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true } },
      ],
    },
    prose:
      'The Office of Aerial Corridors opens a full safety audit of every Hyperchute route. Their statement calls it routine, though MERIDIAN’s lobbyists helped push for it. Three of your eleven routes must stop flying during the review. City officials used to back you, and now better-funded rivals are pressuring them.',
    choices: [
      {
        label: 'Give Nadia the lobbying story to publish.',
        requires: { k: 'met', who: 'nadia' },
        goto: 'h_b_after_audit',
        effects: [
          { e: 'rep', d: 2 },
          { e: 'stress', d: 4 },
          { e: 'flag', scope: 'company', key: 'press_war', v: true },
          { e: 'score', d: 1 },
        ],
        result: 'Nadia’s story runs Sunday under the headline THE SKY IS FOR SALE. By Monday morning, TV cameras show up at every city hearing.',
      },
      {
        label: 'Hire a former city regulator for 1.5% equity.',
        goto: 'h_b_after_audit',
        effects: [
          { e: 'meet', who: 'dana' },
          { e: 'stake', who: 'dana', d: 1.5 },
          { e: 'rep', d: 1 },
          { e: 'flag', scope: 'company', key: 'regulator_insider', v: true },
        ],
        result: 'Dana Okafor ran the corridors office for nine years and knows who makes the real calls. The audit closes weeks later with a brief clearance letter.',
      },
      {
        label: 'Comply fully and pause the three flagged routes.',
        goto: 'h_b_after_audit',
        effects: [
          { e: 'revenue', d: -1100 },
          { e: 'stress', d: -3 },
          { e: 'rel', who: 'corr', resp: 1 },
        ],
        result: 'You shut down the flagged routes and hand over every requested file. Nine weeks later, the office reopens all three routes with a quiet approval.',
      },
    ],
  },
  {
    id: 'h_fresno',
    ambience: 'warehouse',
    art: 'world_fresno',
    title: 'FACTORY DELAYS IN FRESNO',
    weight: 2,
    leadIn:
      'First your supplier sends a polite email saying key parts went to bigger buyers. Then your account manager’s calendar fills up for three straight weeks with no open slots for a call.',
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 62 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true } },
      ],
    },
    prose:
      'The Fresno factory builds your shuttles along with drones for larger rivals, and those rivals just placed bigger orders. Your wait time jumps from six weeks to nineteen. Every grounded shuttle forces you to pay a human courier at a loss.',
    choices: [
      {
        label: 'Double your order and pay $80,000 up front.',
        requires: { k: 'treasury', cmp: 'gte', v: 80000 },
        goto: 'h_b_after_fresno',
        effects: [
          { e: 'treasury', d: -80000 },
          { e: 'revenue', d: 1300 },
          { e: 'stress', d: 3 },
        ],
        result: 'Fresno moves your shuttles onto line three ahead of Chute’s order. Paying cash up front gets immediate priority.',
      },
      {
        label: 'Add a second parts supplier in Reno.',
        goto: 'h_b_after_fresno',
        effects: [
          { e: 'burn', d: 900 },
          { e: 'stress', d: 3 },
          { e: 'flag', scope: 'company', key: 'dual_source', v: true },
        ],
        result: 'Reno’s parts cost more and need extra fitting work. When Fresno falls behind again, your shuttles keep shipping.',
      },
      {
        label: 'Give Fresno’s owner 2% equity for guaranteed slots.',
        goto: 'h_b_after_fresno',
        effects: [
          { e: 'meet', who: 'ray' },
          { e: 'stake', who: 'ray', d: 2 },
          { e: 'flag', scope: 'company', key: 'fresno_points', v: true },
          { e: 'revenue', d: 700 },
        ],
        result: 'You transfer two percent of your own shares to the factory owner. He frames the stock certificate next to his first dollar and locks in your schedule.',
      },
    ],
  },
  {
    id: 'h_poach_sofia',
    ambience: 'garage',
    accent: 'corp',
    title: 'MERIDIAN TRIES TO HIRE SOFIA',
    speaker: 'sofia',
    priority: true,
    fuseEpochs: 3,
    leadIn:
      'A MERIDIAN recruiter called the garage twice this month asking for your lead engineer, and Sofia hung up both times. Today a courier delivers a formal written offer directly to her bench.',
    stakes: 'reckoning',
    landmark: true,
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'sofia_resolved', cmp: 'eq', v: true },
        { k: 'age', cmp: 'gte', v: 64 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true } },
      ],
    },
    prose:
      'Sofia sets the offer letter on your desk. MERIDIAN is offering double her salary, a team of nine engineers, and a Principal title. “I want to stay,” she says, “and I read every line of this offer.” She wrote the landing code that keeps every shuttle safe, and now she has a real option to leave.',
    choices: [
      {
        label: 'Give her 2% more equity as a co-founder.',
        goto: 'h_b_after_poach',
        effects: [
          { e: 'stake', who: 'sofia', d: 2 },
          { e: 'rel', who: 'sofia', aff: 2, resp: 2 },
          { e: 'burn', d: 1000 },
          { e: 'score', d: 1 },
          { e: 'stress', d: -3 },
        ],
        result: 'Sofia tears the offer letter in half before you finish speaking. “Principal of a garage,” she says with a quick laugh.',
      },
      {
        label: 'Match the salary and keep your equity.',
        goto: 'h_b_after_poach',
        effects: [
          { e: 'burn', d: 6000 },
          { e: 'rel', who: 'sofia', aff: -1 },
        ],
        result: 'Sofia stays for the raise. Both of you know the arrangement is strictly about the paycheck now.',
      },
      {
        label: 'Let her take the job with your blessing.',
        goto: 'h_b_after_poach',
        effects: [
          { e: 'rel', who: 'sofia', aff: -2 },
          { e: 'stress', d: 6 },
          { e: 'flag', scope: 'company', key: 'sofia_gone', v: true },
        ],
        result: 'Sofia packs up her notes by Friday. MERIDIAN just hired the engineer who built your safety system, and your garage feels exposed immediately.',
      },
    ],
  },
  {
    id: 'h_viral',
    ambience: 'garage',
    accent: 'street',
    art: 'world_four_minutes',
    title: 'THE FOUR-MINUTE SAVE',
    weight: 3,
    leadIn:
      'Tuesday feels ordinary until 3:12 p.m., when every phone in the garage lights up with the same porch-camera video. The view count climbs by millions while you watch.',
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 66 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true } },
      ],
    },
    prose:
      'A man on Forty-First Street collapses, and the city 911 drone is eleven minutes out. Your nearest tube delivers a defibrillator to his porch in four minutes, and the first courier on scene performs CPR. The video hits 40 million views nationwide, and people everywhere share it as proof of why your service matters.',
    choices: [
      {
        label: 'Do the national TV interviews and op-eds yourself.',
        goto: 'h_b_after_viral',
        effects: [
          { e: 'rep', d: 2 },
          { e: 'score', d: 1 },
          { e: 'stress', d: 5 },
          { e: 'flag', scope: 'company', key: 'went_national', v: true },
        ],
        result: 'You do eleven interviews in six days and repeat one simple point about helping real neighborhoods. Forty thousand people join your waitlist.',
      },
      {
        label: 'Send Rosa the courier to do the interviews.',
        goto: 'h_b_after_viral',
        effects: [
          { e: 'rep', d: 1 },
          { e: 'stress', d: 1 },
          { e: 'rel', who: 'nadia', resp: 1 },
        ],
        result: 'Rosa goes on national TV and tells the story better than any executive could. Viewers trust her immediately, and the response grows even larger.',
      },
    ],
  },
  {
    id: 'h_series_a',
    ambience: 'office',
    accent: 'corp',
    mood: 'negotiate',
    landmark: true,
    stakes: 'reckoning',
    title: 'TWO MILLION FOR TWENTY PERCENT',
    art: 'world_series_a',
    speaker: 'june',
    priority: true,
    fuseEpochs: 4,
    leadIn:
      'June schedules a formal meeting a week ahead and sends a written agenda. She brings a partner from Sandhill who has already studied every file in your data room.',
    when: {
      k: 'all',
      of: [
        { k: 'met', who: 'june' },
        { k: 'age', cmp: 'gte', v: 64 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'series_a', cmp: 'eq', v: true } },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'independent', cmp: 'eq', v: true } },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true } },
      ],
    },
    prose:
      'The Sandhill partner asks twenty minutes of tough questions, and then June makes the offer. “Two million dollars for twenty percent of the company,” she says. “You get a real board, clear rules, and enough runway to beat MERIDIAN. Take this deal now, because it only comes once.”',
    vary: [
      {
        when: { k: 'flag', scope: 'company', key: 'neg_h_series_a', cmp: 'lte', v: -1 },
        prose:
          'The Sandhill partner packs his laptop and leaves the conference room. June stays behind across the table. “The two million lead offer is gone,” she says plainly. “I can put together a $1.2 million rescue for twenty-six percent, or you stay independent.”',
      },
      {
        when: { k: 'flag', scope: 'company', key: 'neg_h_series_a', cmp: 'eq', v: 0 },
        prose:
          'The Sandhill partner caps his pen and looks at June. “Two million dollars for twenty percent stays on the table, firm,” June tells you. “Fifteen percent is off the table after that discussion. Sign or go alone.”',
      },
    ],
    axis: {
      left: 'LOST LEVERAGE',
      right: 'STRONG TERMS',
      start: 0,
      startMods: [
        { when: { k: 'flag', scope: 'company', key: 'went_national', cmp: 'eq', v: true }, delta: 1, reason: 'NATIONAL PRESS' },
        { when: { k: 'flag', scope: 'company', key: 'sofia_gone', cmp: 'eq', v: true }, delta: -1, reason: 'SOFIA LEFT' },
      ],
    },
    confrontation: [
      {
        speaker: 'june',
        art: 'world_series_a',
        place: 'SANDHILL ROOM · PRICE WAR',
        pull: -1,
        prose:
          'The Sandhill partner taps a chart of Chute’s clone service. “They discount every delivery by four dollars. What stops our two million from funding a losing price war?”',
        prompts: [
          {
            label: '“Higher route density cuts our unit cost forty percent.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'june', resp: 1 }, { e: 'rep', d: 1 }],
            reply: 'The partner circles one line on your cost sheet and nods. June looks relieved. “Go on,” he says.',
            flash: 'Your unit economics kept Sandhill engaged.',
            flashTone: 'good',
          },
          {
            label: '“Local customers prefer our service over a cheap discount.”',
            swing: 0,
            effects: [{ e: 'rel', who: 'june', resp: -1 }, { e: 'stress', d: 2 }],
            reply: 'The partner caps his pen. “Customers switch for ninety-nine cents. That answer weakens your valuation.”',
            flash: 'Sandhill pushed back on your brand argument.',
            flashTone: 'warn',
          },
          {
            label: '“June can walk you through our neighborhood numbers.”',
            swing: -1,
            effects: [{ e: 'rel', who: 'june', aff: -1 }, { e: 'stress', d: 3 }],
            reply: 'June jumps in to cover for you, though the partner looks cold. “You need to own your own numbers,” June whispers.',
            flash: 'Passing the question to June hurt your leverage.',
            flashTone: 'bad',
          },
          {
            label: '“Sofia’s landing software runs twice as fast in crosswinds.”',
            leverageTag: 'SOFIA',
            requires: {
              k: 'all',
              of: [
                { k: 'flag', scope: 'company', key: 'sofia_resolved', cmp: 'eq', v: true },
                { k: 'not', p: { k: 'flag', scope: 'company', key: 'sofia_gone', cmp: 'eq', v: true } },
              ],
            },
            swing: 2,
            effects: [{ e: 'rel', who: 'june', resp: 2 }, { e: 'rep', d: 1 }],
            reply: 'The partner checks Sofia’s name on your team list and nods. “Real technical edge. That helps.”',
            flash: 'Sofia’s engineering record boosted your Series A position.',
            flashTone: 'good',
          },
        ],
      },
      {
        speaker: 'june',
        art: 'world_series_a',
        place: 'SANDHILL ROOM · CASH CRUNCH',
        pull: -1,
        prose:
          'He turns to your cash burn sheet. “If a city audit drops you to eight weeks of runway, what do you cut first—staff, safety tests, or routes?”',
        prompts: [
          {
            label: '“Never safety. Cut ads, trim weak routes, tell the board.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'june', resp: 1 }, { e: 'score', d: 1 }],
            reply: 'June smiles with real confidence as the partner pushes the clean term sheet forward. “That is a disciplined answer.”',
            flash: 'You held strong in the Sandhill room.',
            flashTone: 'good',
          },
          {
            label: '“With two million wired, we will not hit that crunch.”',
            swing: -1,
            effects: [{ e: 'rel', who: 'june', resp: -2 }, { e: 'stress', d: 4 }],
            reply: 'The partner shuts his laptop. “Every hardware founder who ran out of cash said that exact line. We are passing on the lead.”',
            flash: 'Sandhill pulled out of the $2M lead check.',
            flashTone: 'bad',
          },
          {
            label: '“We will decide what to cut if that problem happens.”',
            swing: -2,
            effects: [{ e: 'rel', who: 'june', aff: -1, resp: -1 }, { e: 'stress', d: 4 }],
            reply: 'He packs his binder into his bag. “We do not wire two million without a real downside plan. Good luck.”',
            flash: 'Having no downside plan cost you the $2M round.',
            flashTone: 'bad',
          },
        ],
      },
    ],
    choices: [
      {
        label: 'Accept $2M for 20% equity.',
        requires: { k: 'not', p: { k: 'flag', scope: 'company', key: 'neg_h_series_a', cmp: 'lte', v: -1 } },
        foley: 'pen',
        goto: 'h_b_after_a',
        effects: [
          { e: 'treasury', d: 2000000 },
          { e: 'stake', who: 'june', d: 20 },
          { e: 'score', d: 3 },
          { e: 'stress', d: -5 },
          { e: 'flag', scope: 'company', key: 'series_a', v: true },
        ],
        result: 'The $2 million lands in your account on Friday. By Monday you have a hiring plan, a legal budget, and a board meeting scheduled with outside investors.',
      },
      {
        label: 'Counter at $2M for 15% equity.',
        requires: { k: 'not', p: { k: 'flag', scope: 'company', key: 'neg_h_series_a', cmp: 'lte', v: 0 } },
        goto: 'h_b_after_a',
        effects: [
          { e: 'treasury', d: 2000000 },
          { e: 'stake', who: 'june', d: 18 },
          { e: 'rel', who: 'june', resp: 1 },
          { e: 'score', d: 3 },
          { e: 'flag', scope: 'company', key: 'series_a', v: true },
        ],
        result: 'June pushes back and settles at eighteen percent because you stood your ground. The $2 million arrives in your bank account Friday.',
      },
      {
        label: 'Turn down the deal and stay independent.',
        goto: 'h_b_after_indep',
        effects: [
          { e: 'stress', d: 6 },
          { e: 'score', d: 1 },
          { e: 'flag', scope: 'company', key: 'independent', v: true },
          { e: 'rel', who: 'june', aff: -1 },
        ],
        result: 'June nods and closes her folder. “Then you are betting the company on customer cash every single week,” she says, and leaves without looking back.',
      },
      {
        label: 'Take $1.2M rescue for 26% equity.',
        requires: { k: 'flag', scope: 'company', key: 'neg_h_series_a', cmp: 'lte', v: -1 },
        foley: 'pen',
        goto: 'h_b_after_a',
        effects: [
          { e: 'treasury', d: 1200000 },
          { e: 'stake', who: 'june', d: 26 },
          { e: 'rel', who: 'june', resp: -1 },
          { e: 'score', d: 1 },
          { e: 'stress', d: 5 },
          { e: 'flag', scope: 'company', key: 'series_a', v: true },
        ],
        result: 'June backs a smaller rescue wire on tough terms. Giving up twenty-six percent hurts your ownership, yet the company survives to fight MERIDIAN.',
      },
    ],
  },
  {
    id: 'h_board',
    ambience: 'office',
    accent: 'corp',
    mood: 'negotiate',
    landmark: true,
    stakes: 'reckoning',
    art: 'world_gavel',
    title: 'WHO HOLDS THE GAVEL',
    priority: true,
    leadIn:
      'Your lawyers and June’s lawyers trade contract drafts for a full week. Now everyone meets in a conference room at June’s fund to settle who controls the board.',
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'series_a', cmp: 'eq', v: true },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'board_set', cmp: 'eq', v: true } },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true } },
      ],
    },
    prose:
      'Three pages of standard paperwork come down to one key line: who holds the deciding vote on your board of directors. June’s term sheet left the board split open, so you have to settle the seat count right here in this room.',
    axis: {
      left: 'INVESTOR CONTROL',
      right: 'FOUNDER CONTROL',
      start: 0,
      startMods: [
        { when: { k: 'flag', scope: 'company', key: 'went_national', cmp: 'eq', v: true }, delta: 1, reason: 'NATIONAL PRESS' },
        { when: { k: 'flag', scope: 'company', key: 'sofia_gone', cmp: 'eq', v: true }, delta: -1, reason: 'SOFIA LEFT' },
      ],
    },
    confrontation: [
      {
        speaker: 'june',
        art: 'world_gavel',
        place: 'BOARDROOM · SEAT COUNT',
        pull: -1,
        prose:
          'June taps the term sheet. “Sandhill and I just wired two million dollars. Why should a first-time founder keep the deciding board vote?”',
        prompts: [
          {
            label: '“I built the routes and know this city best.”',
            swing: 1,
            effects: [{ e: 'rel', who: 'june', resp: 1 }, { e: 'rep', d: 1 }],
            reply: 'The Sandhill partner nods slowly. “Local knowledge helps, and you still have to protect two million dollars.”',
            flash: 'June respected your direct answer.',
            flashTone: 'good',
          },
          {
            label: '“Two investor seats let you replace me next year.”',
            swing: 0,
            effects: [{ e: 'rel', who: 'june', aff: -1 }, { e: 'stress', d: 2 }],
            reply: 'June leans forward across the table. “We want clear checks on big spending, and we want you running the company.”',
            flash: 'Your blunt reply made the room tense.',
            flashTone: 'warn',
          },
          {
            label: '“Take the seats if that gets this signed.”',
            swing: -2,
            effects: [{ e: 'rel', who: 'june', resp: -1 }, { e: 'stress', d: 3 }],
            reply: 'The Sandhill partner smiles and marks his pad. June watches you closely. “Never give up control just to finish a meeting.”',
            flash: 'Giving ground fast weakened your leverage.',
            flashTone: 'bad',
          },
          {
            label: '“Tomás drafted a charter that protects your cash.”',
            leverageTag: 'TOMÁS',
            requires: { k: 'flag', scope: 'company', key: 'lawyer_ally', cmp: 'eq', v: true },
            swing: 2,
            effects: [{ e: 'rel', who: 'june', resp: 2 }, { e: 'rep', d: 1 }],
            reply: 'June reads Tomás’s page and passes it to Sandhill. “Protective votes on debt and sales, with you keeping operations. That is fair.”',
            flash: 'Tomás’s draft won over the table.',
            flashTone: 'good',
          },
        ],
      },
      {
        speaker: 'june',
        art: 'world_gavel',
        place: 'BOARDROOM · TIE VOTE',
        pull: -1,
        prose:
          'June sets down her pen. “Say MERIDIAN cuts prices again and we disagree on cutting burn. Who breaks a tie in a real crisis?”',
        prompts: [
          {
            label: '“Give the deciding vote to a trusted independent.”',
            swing: 1,
            effects: [{ e: 'rel', who: 'june', aff: 1, resp: 1 }, { e: 'rep', d: 1 }],
            reply: 'June nods once. “A neutral third seat forces both of us to make a real case with real numbers.”',
            flash: 'June liked your focus on a fair tiebreaker.',
            flashTone: 'good',
          },
          {
            label: '“The CEO decides, and the board reviews monthly numbers.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'june', resp: 1 }, { e: 'stress', d: 2 }],
            reply: '“Fast calls matter in a price war,” June says. “Just remember you answer for those monthly numbers if they miss.”',
            flash: 'You made a strong case for CEO authority.',
            flashTone: 'good',
          },
          {
            label: '“We will figure that out when a crisis hits.”',
            swing: -2,
            effects: [{ e: 'rel', who: 'june', resp: -2 }, { e: 'stress', d: 3 }],
            reply: 'June shakes her head. “Board fights always start when cash gets low. Hoping for peace is a bad plan.”',
            flash: 'Dodging the tiebreaker cost you credibility.',
            flashTone: 'bad',
          },
        ],
      },
    ],
    choices: [
      {
        label: 'Keep founder control with one neutral tiebreaker.',
        foley: 'pen',
        requires: { k: 'stake', who: 'founder', cmp: 'gte', v: 55 },
        effects: [
          { e: 'flag', scope: 'company', key: 'board_set', v: true },
          { e: 'flag', scope: 'company', key: 'control', v: 'founder' },
          { e: 'score', d: 1 },
        ],
        result: 'You keep control of the board. June backs your decisions twice during the first year, and on the third major vote she votes against you.',
      },
      {
        label: 'Split control evenly with one shared independent.',
        foley: 'pen',
        effects: [
          { e: 'flag', scope: 'company', key: 'board_set', v: true },
          { e: 'flag', scope: 'company', key: 'control', v: 'shared' },
          { e: 'rep', d: 1 },
          { e: 'stress', d: 3 },
        ],
        result: 'Every major decision now requires persuading both June and the independent seat. You pick a retired ferry captain who keeps every meeting short and honest.',
      },
    ],
  },
  {
    id: 'h_bridge_pre_act3',
    ambience: 'night',
    place: 'THE CITY',
    art: 'cut_eighteen_months',
    kind: 'cutscene',
    mood: 'eighteen',
    priority: true,
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'act1_done', cmp: 'eq', v: true },
        { k: 'age', cmp: 'gte', v: 70 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true } },
      ],
    },
    title: 'EIGHTEEN MONTHS OF PRICE WAR',
    marker: 'EIGHTEEN MONTHS LATER',
    skipToWeek: 130,
    prose:
      'Three flight corridors shut down for audits and later reopened. The price war drained cash on both sides and made both companies famous across the city. Your landing software reached version nine. The grind continues week after week until everything changes on Richmond Street.',
    vary: [
      {
        when: COURIERS_ALLY,
        prose:
          'Three flight corridors shut down for audits and later reopened. The price war drained cash on both sides and made both companies famous across the city. Your couriers now have health insurance, and your landing software reached version nine. The grind continues week after week until everything changes on Richmond Street.',
      },
      {
        when: COURIERS_ENEMY,
        prose:
          'Three flight corridors shut down for audits and later reopened. The price war drained cash on both sides and made both companies famous across the city. Your stair machines took over the routes, the Flats kept its boycott list, and your landing software reached version nine. The grind continues week after week until everything changes on Richmond Street.',
      },
      {
        when: COURIERS_MIDDLE,
        prose:
          'Three flight corridors shut down for audits and later reopened. The price war drained cash on both sides and made both companies famous across the city. Half your couriers earn guaranteed pay while the other half stay unhappy, and your landing software reached version nine. The grind continues week after week until everything changes on Richmond Street.',
      },
    ],
    choices: [{ label: 'Continue', effects: [], goto: 'h_cut_accident' }],
  },

  // ---- aftermath bridges — the week after each act-two decision ---------------
  {
    id: 'h_b_after_pricewar',
    ambience: 'street',
    accent: 'crowd',
    art: 'world_trenches',
    kind: 'bridge',
    title: 'SETTLING IN',
    prose:
      'Both sides settle into a long fight over every neighborhood block. Blue tubes get knocked down on your streets, and local customers straighten your tubes when they tilt. Both teams update their prices every hour as they study each other. The daily discounts squeeze your suppliers and make bigger companies watch closely.',
    choices: [{ label: 'Continue', effects: [], goto: 'h_couriers' }],
  },
  {
    id: 'h_b_after_couriers',
    ambience: 'street',
    art: 'world_courier_bench',
    kind: 'bridge',
    title: 'WORD SPREADS ON THE STREET',
    prose:
      'News of your decision moves through the courier group chat faster than any company email. Drivers talk about it in apartment stairwells and on the bench outside the laundromat. Deliveries continue for now, while residents hear every detail directly from the people at their doors. In the Flats, how you treat your workers shapes how the whole neighborhood treats you.',
    choices: [{ label: 'Continue', effects: [] }],
  },
  {
    id: 'h_b_after_strike',
    ambience: 'street',
    art: 'world_flyer_sleeve',
    kind: 'bridge',
    title: 'AFTER THE STRIKE',
    prose:
      'A labor fight leaves lasting marks regardless of how it ends. Deliveries start moving again, though some residents leave the strike flyer taped inside their receiver sleeves as a reminder. Both the couriers and the neighborhood remember your choice. MERIDIAN-backed news channels cover the dispute all week to show investors your growing pains.',
    choices: [{ label: 'Continue', effects: [] }],
  },
  {
    id: 'h_b_after_audit',
    ambience: 'office',
    art: 'world_paper_weather',
    kind: 'bridge',
    title: 'AFTER THE AUDIT',
    prose:
      'The city review finally wraps up. The gray sedans stop parking outside your building, and an official letter thanks you for your cooperation. One hard fact stays clear after the paperwork closes. City officials control the airspace you need, and politics shape their decisions. Downtown, a MERIDIAN lobbyist closes this file and prepares the next complaint.',
    choices: [{ label: 'Continue', effects: [] }],
  },
  {
    id: 'h_b_after_fresno',
    ambience: 'warehouse',
    art: 'world_build_dates',
    kind: 'bridge',
    title: 'KEEPING THE SHUTTLES COMING',
    prose:
      'Your shuttle supply becomes steady again. You memorize every machine’s delivery date and check the factory schedule first thing every morning. Each shuttle that arrives on time protects another neighborhood block while Chute waits for you to slip. This quiet factory work happens away from the press, and it matters more than any ad campaign.',
    choices: [{ label: 'Continue', effects: [] }],
  },
  {
    id: 'h_b_after_poach',
    ambience: 'garage',
    art: 'world_poach_letter',
    kind: 'bridge',
    title: 'WHAT THE OFFER MEANT',
    prose:
      'The offer letter goes into a drawer, though its message stays clear. MERIDIAN is now trying to weaken your company by hiring away your key people one by one. Somewhere in their corporate offices, recruiters keep an updated list of everyone working in your garage. From now on, keeping your team is just as important as keeping your customers.',
    choices: [{ label: 'Continue', effects: [] }],
  },
  {
    id: 'h_b_after_viral',
    ambience: 'garage',
    accent: 'street',
    art: 'world_legend_clip',
    kind: 'bridge',
    title: 'AFTER THE VIRAL VIDEO',
    prose:
      'The video spreads across the entire country in a single day. People clip it, share it, and talk about it on every major news show. Your waitlist grows by an entire suburb overnight. City hall calls first to congratulate you, and then calls back to ask how much volume you can handle. For the next few weeks, every move your company makes happens in public.',
    choices: [{ label: 'Continue', effects: [] }],
  },
  {
    id: 'h_b_after_a',
    ambience: 'office',
    accent: 'corp',
    art: 'world_board_invite',
    kind: 'bridge',
    title: 'NEW INVESTORS, NEW RULES',
    prose:
      'Two million dollars changes how the company operates right away. Your rough hiring notes turn into formal plans with real start dates. A calendar invite lands in your inbox titled BOARD MEETING, the first major meeting at Hyperchute that someone else scheduled. June’s messages get shorter and more direct, and outside eyes now watch every big call you make.',
    choices: [{ label: 'Continue', effects: [] }],
  },
  {
    id: 'h_b_after_indep',
    ambience: 'night',
    place: 'THE GARAGE',
    art: 'world_runway_taped',
    kind: 'bridge',
    title: 'ON YOUR OWN',
    prose:
      'Turning down investor money leaves you completely in charge and completely exposed. From now on, you only make payroll when customers pay their bills that week. Every dollar has to come from real deliveries, with no outside rescue waiting if things go wrong. You tape your weekly runway numbers onto the office wall so the whole team sees the exact math.',
    choices: [{ label: 'Continue', effects: [] }],
  },
]
