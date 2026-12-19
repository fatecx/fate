import type { SceneDef } from '../schema'
import { CAN_INSIST, COURIERS_ALLY, COURIERS_ENEMY, COURIERS_MIDDLE, JUNE_BACKS, JUNE_OBJECTS } from './preds'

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
          { e: 'burn', d: 2600 },
          { e: 'rep', d: 1 },
          { e: 'clearFlag', scope: 'company', key: 'couriers_enemy' },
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
      'A certified letter arrives from the city office that oversees your flight routes. That same morning, two inspectors in gray suits park outside and photograph every receiver sleeve on your block.',
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 60 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true } },
      ],
    },
    prose:
      'The Office of Aerial Corridors opens a full safety audit of every Hyperchute route. Their statement calls it routine, though MERIDIAN’s lobbyists helped push for it. Three of your eleven routes must stop flying during the review. A hearing date is already on the calendar, and the inspectors want all your flight records.',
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
      'Sofia sets the offer letter on your desk. MERIDIAN is offering a raise of $6,000 a week, a team of nine engineers, and a Principal title. “I want to stay,” she says, “and I read every line of this offer.” She wrote the landing code that keeps every shuttle safe, and now she has a real option to leave.',
    choices: [
      {
        label: 'Give her 2% equity and $1,000 more a week.',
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
        label: 'Match the raise and keep your equity.',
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
          { e: 'burn', d: -4000 },
          { e: 'rel', who: 'sofia', aff: -2 },
          { e: 'stress', d: 6 },
          { e: 'flag', scope: 'company', key: 'sofia_gone', v: true },
          { e: 'flag', scope: 'world', key: 'sofia_gone', v: true },
        ],
        result: 'Sofia takes the job at MERIDIAN. After you budget for the crew taking over her work, you save $4,000 a week.',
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
      'A man on Forty-First Street collapses, and the city 911 drone is eleven minutes out. Your nearest tube delivers a defibrillator to his porch in four minutes, and Rosa, one of your couriers, performs CPR. She stays until the ambulance arrives, and she agrees to talk to reporters about the rescue. The video passes 40 million views nationwide.',
    vary: [
      {
        when: COURIERS_ENEMY,
        prose:
          'A man on Forty-First Street collapses. Your tube delivers a defibrillator in four minutes. Rosa, a courier you replaced with a stair machine, happens to be next door. She starts CPR and uses the device before the city drone arrives. The video gets 40 million views. Rosa agrees to an interview, but she plans to talk about losing her job too.',
      },
    ],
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
        label: 'Ask Rosa to tell her side on TV.',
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
    title: 'THE SERIES A OFFER',
    art: 'world_series_a',
    speaker: 'june',
    priority: true,
    fuseEpochs: 4,
    leadIn:
      'June slides a term sheet across the table. Her partner from Sandhill stops it halfway with two fingers.',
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
      'June slides the paper the rest of the way. “Two million for twenty percent. There’s a pen beside you if you want to change that number.”',
    vary: [
      {
        when: { k: 'flag', scope: 'company', key: 'neg_h_series_a', cmp: 'lte', v: -1 },
        prose:
          'The partner leaves without his copy. June stays. “I can arrange a $1.2 million rescue for twenty-six percent. That’s as far as I can go.”',
      },
      {
        when: { k: 'flag', scope: 'company', key: 'neg_h_series_a', cmp: 'eq', v: 0 },
        prose:
          'June writes one figure in the margin. “Two million for twenty percent. I couldn’t get him to move on the price.”',
      },
    ],
    axis: {
      left: 'LOST LEVERAGE',
      right: 'STRONG TERMS',
      start: 0,
      startMods: [
        { when: { k: 'flag', scope: 'company', key: 'sofia_gone', cmp: 'eq', v: true }, delta: -1, reason: 'SOFIA LEFT' },
      ],
    },
    confrontation: [
      {
        speakerLabel: 'Sandhill partner',
        art: 'world_series_a',
        displayOrder: [3, 2, 1, 0],
        place: 'SANDHILL ROOM · PRICE WAR',
        pull: -1,
        prose:
          '“Chute is taking four dollars off every delivery.” The Sandhill partner turns a chart toward you. “How much will you spend to keep this block?”',
        prompts: [
          {
            label: '“Add two stops per run. Our cost drops forty percent.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'june', resp: 1 }, { e: 'rep', d: 1 }],
            reply: '“Show me which two.” He leans over the map and starts tracing your route.',
            flash: 'The route math held up.',
            flashTone: 'good',
          },
          {
            label: '“Offer a monthly pass to the families who order most.”',
            swing: 0,
            effects: [{ e: 'rel', who: 'june', resp: -1 }, { e: 'stress', d: 2 }],
            reply: '“I like the cash up front. How many deliveries before that family starts costing you money?”',
            flash: 'Sandhill questioned the subscription margin.',
            flashTone: 'warn',
          },
          {
            label: '“Match Chute for a month while we sign the local stores.”',
            swing: -1,
            effects: [{ e: 'rel', who: 'june', aff: -1 }, { e: 'stress', d: 3 }],
            reply: '“A month sounds cheap until you count every package.” He writes the total where June can see it.',
            flash: 'June saw the cost of matching Chute.',
            flashTone: 'bad',
          },
          {
            label: '“Sofia halved landing time in crosswinds. We can double up.”',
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
            replySpeaker: 'june',
            reply: 'June pulls up the flight logs. “Look at Tuesday. Same crew, same wind, twice the drops.”',
            flash: 'Sofia’s flight logs backed your case.',
            flashTone: 'good',
          },
        ],
      },
      {
        speakerLabel: 'Sandhill partner',
        art: 'world_series_a',
        displayOrder: [2, 0, 1],
        place: 'SANDHILL ROOM · CASH CRUNCH',
        pull: -1,
        prose:
          'The partner flips to your cash forecast. “Suppose the city audits you again and we have eight weeks to get through it. I need costs down by Monday. What goes?”',
        prompts: [
          {
            label: '“Pause the two routes losing money on every drop.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'june', resp: 1 }, { e: 'score', d: 1 }],
            reply: '“Those are the lines I circled.” He lifts his fingers off the paper.',
            flash: 'Sandhill could see the savings.',
            flashTone: 'good',
          },
          {
            label: '“Freeze hiring and protect the routes we already serve.”',
            swing: -1,
            effects: [{ e: 'rel', who: 'june', resp: -2 }, { e: 'stress', d: 4 }],
            reply: '“You’ve saved next quarter’s money. Everyone on this week’s payroll is still on it.”',
            flash: 'Sandhill needed cash savings this week.',
            flashTone: 'bad',
          },
          {
            label: '“Offer the crew equity in exchange for a temporary pay cut.”',
            swing: -2,
            effects: [{ e: 'rel', who: 'june', aff: -1, resp: -1 }, { e: 'stress', d: 4 }],
            reply: '“How many signatures do you need by Monday?” He closes the folder while you count.',
            flash: 'The plan depended on the crew agreeing.',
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
        label: 'Negotiate $2M for 18% equity.',
        requires: { k: 'not', p: { k: 'flag', scope: 'company', key: 'neg_h_series_a', cmp: 'lte', v: 0 } },
        goto: 'h_b_after_a',
        effects: [
          { e: 'treasury', d: 2000000 },
          { e: 'stake', who: 'june', d: 18 },
          { e: 'rel', who: 'june', resp: 1 },
          { e: 'score', d: 3 },
          { e: 'flag', scope: 'company', key: 'series_a', v: true },
        ],
        result: 'June signs the deal for eighteen percent. The $2 million arrives in your bank account Friday.',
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
          { e: 'flag', scope: 'company', key: 'series_a_rescue', v: true },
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
    speaker: 'june',
    priority: true,
    leadIn:
      'After seven drafts the deciding vote is still up for grabs. With at least 55% of the shares you can insist on it. Below that, you’ll need June’s signature.',
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'series_a', cmp: 'eq', v: true },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'board_set', cmp: 'eq', v: true } },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true } },
      ],
    },
    prose:
      'June draws twelve boxes down the margin. “I can live with you breaking ties if we go through the books together every month. Otherwise, let’s pick an independent director.”',
    vary: [
      {
        when: { k: 'all', of: [{ k: 'not', p: CAN_INSIST }, JUNE_OBJECTS] },
        prose: 'June leaves the signature line blank. With your stake below 55%, you need to agree on an independent director to break ties.',
      },
      {
        when: JUNE_BACKS,
        prose: 'June slides the pen across the table. “I’ll back you for the deciding vote. Or we can still give it to someone we both trust.”',
      },
      {
        when: JUNE_OBJECTS,
        prose: 'June shuts her folder. “Pick an independent with me. Use your shares to push this through and I’ll put my objection in the minutes. Every investor will read it.”',
      },
    ],
    axis: {
      left: 'JUNE DOUBTS YOU',
      right: 'JUNE TRUSTS YOU',
      start: 0,
      startMods: [
        { when: { k: 'flag', scope: 'company', key: 'sofia_gone', cmp: 'eq', v: true }, delta: -1, reason: 'SOFIA LEFT' },
      ],
    },
    confrontation: [
      {
        speaker: 'june',
        art: 'world_gavel',
        displayOrder: [0, 1, 3, 2],
        place: 'BOARDROOM · SEAT COUNT',
        pull: -1,
        prose:
          '“I’ve just asked my investors to trust you with their savings,” June says. “What do I tell them when they ask who gets the last word?”',
        prompts: [
          {
            label: '“The person who has to face the couriers in the morning.”',
            swing: 1,
            effects: [{ e: 'rel', who: 'june', resp: 1 }, { e: 'rep', d: 1 }],
            reply: '“You know what a bad call costs them. That counts for something.”',
            flash: 'June respected your accountability.',
            flashTone: 'good',
          },
          {
            label: '“Give them a veto on new debt and leave operations to me.”',
            swing: 0,
            effects: [{ e: 'rel', who: 'june', aff: -1 }, { e: 'stress', d: 2 }],
            reply: '“Debt is only one way you can spend their money.” She turns the draft back toward you.',
            flash: 'June wanted broader protection.',
            flashTone: 'warn',
          },
          {
            label: '“Let them name the chair. I’ll keep running the company.”',
            swing: -2,
            effects: [{ e: 'rel', who: 'june', resp: -1 }, { e: 'stress', d: 3 }],
            reply: '“The chair sets the agenda. Are you comfortable letting someone else decide what gets heard?”',
            flash: 'June questioned your grip on the board.',
            flashTone: 'bad',
          },
          {
            label: '“Tomás drafted spending limits that apply even to me.”',
            leverageTag: 'TOMÁS',
            requires: { k: 'flag', scope: 'company', key: 'lawyer_ally', cmp: 'eq', v: true },
            swing: 2,
            effects: [{ e: 'rel', who: 'june', resp: 2 }, { e: 'rep', d: 1 }],
            reply: '“I read his draft twice. He’s given me something I can actually enforce.”',
            flash: 'Tomás’s spending limits reassured June.',
            flashTone: 'good',
          },
        ],
      },
      {
        speaker: 'june',
        art: 'world_gavel',
        displayOrder: [0, 2, 1],
        place: 'BOARDROOM · TIE VOTE',
        pull: -1,
        prose:
          '“MERIDIAN cuts prices on Friday. I want to conserve cash, you want to fight, and the board splits down the middle. Who makes the call before Monday?”',
        prompts: [
          {
            label: '“Our independent director. We both make our case tonight.”',
            swing: 1,
            effects: [{ e: 'rel', who: 'june', aff: 1, resp: 1 }, { e: 'rep', d: 1 }],
            reply: '“I’ll take those odds if we both have a say in who sits there.”',
            flash: 'June liked the shared appointment.',
            flashTone: 'good',
          },
          {
            label: '“I do. Give me a month and judge the numbers.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'june', resp: 1 }, { e: 'stress', d: 2 }],
            reply: '“One month.” June marks a date on her calendar. “I’ll want the numbers that morning.”',
            flash: 'June put you on the clock.',
            flashTone: 'good',
          },
          {
            label: '“Give each side one weekend to bring back a plan.”',
            swing: -2,
            effects: [{ e: 'rel', who: 'june', resp: -2 }, { e: 'stress', d: 3 }],
            reply: '“They’ve already changed their prices. What do the shops charge on Monday?”',
            flash: 'The delay worried June.',
            flashTone: 'bad',
          },
        ],
      },
    ],
    choices: [
      {
        label: 'Keep the deciding vote with June’s backing.',
        foley: 'pen',
        requires: JUNE_BACKS,
        effects: [
          { e: 'flag', scope: 'company', key: 'board_set', v: true },
          { e: 'flag', scope: 'company', key: 'control', v: 'founder' },
          { e: 'score', d: 1 },
        ],
        result: 'June initials the line beside your name and calls her partners from the hallway. Through the open door you hear her tell them why she trusts you with the vote.',
      },
      {
        label: 'Let an independent break ties and veto personal job deals.',
        foley: 'pen',
        effects: [
          { e: 'flag', scope: 'company', key: 'board_set', v: true },
          { e: 'flag', scope: 'company', key: 'control', v: 'shared' },
          { e: 'rep', d: 1 },
          { e: 'stress', d: 3 },
        ],
        result: 'You and June pick a retired ferry captain to break ties. She insists on one rule before she takes the seat. While the company is up for sale, you can’t negotiate a separate executive job with the buyer.',
      },
      {
        label: 'Force the vote through over June’s objection.',
        requires: { k: 'all', of: [CAN_INSIST, JUNE_OBJECTS] },
        effects: [
          { e: 'flag', scope: 'company', key: 'board_set', v: true },
          { e: 'flag', scope: 'company', key: 'control', v: 'founder' },
          { e: 'rel', who: 'june', aff: -2, resp: -1 },
          { e: 'rep', d: -1 },
          { e: 'stress', d: 7 },
        ],
        result: 'Your shares carry the motion. June emails the minutes to every investor before you reach the elevator. You spend the ride down watching their names light up your phone.',
      },
      {
        label: 'Keep the deciding vote and accept monthly reviews.',
        requires: { k: 'flag', scope: 'company', key: 'neg_h_board', cmp: 'eq', v: 0 },
        effects: [
          { e: 'flag', scope: 'company', key: 'board_set', v: true },
          { e: 'flag', scope: 'company', key: 'control', v: 'founder' },
          { e: 'stress', d: 3 },
        ],
        result: 'June signs beside your name. The first review runs past midnight while the two of you work out what each delivery costs on a rainy day.',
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
    title: 'A YEAR OF PRICE WAR',
    marker: 'A YEAR LATER',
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
      'Both sides settle into a long fight over every neighborhood block. Blue tubes get knocked down on your streets, and local customers straighten your tubes when they tilt. Both teams check the other side’s prices every hour. The daily discounts squeeze your suppliers and make bigger companies watch closely.',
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
      'Two more engineers tell you that MERIDIAN recruiters called them this week. You ask everyone in the garage what it would take to keep them on the team.',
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
      'A calendar invitation arrives for your first board meeting. You click to move it an hour later and discover you’re a guest. June has already put three items on the agenda, starting with the cost of every route you run.',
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
      'Turning down the round leaves you dependent on paying customers. Every Monday, you sit down with the bookkeeper and work out which invoices have to clear before Friday. You tape your weekly runway numbers onto the office wall so the whole team sees the exact math.',
    choices: [{ label: 'Continue', effects: [] }],
  },
]
