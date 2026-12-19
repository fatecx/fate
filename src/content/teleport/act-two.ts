import type { SceneDef } from '../schema'
import { JOINT_NOMINATION } from './preds'

/**
 * TELEPORT — Act Two: MOON MONEY, THE BLEND, THE BREAK.
 * Revenue arrives, the 2.6 seconds becomes a moral question, and the
 * partnership at the heart of the company starts to crack along it.
 */
export const ACT_TWO: readonly SceneDef[] = [
  {
    id: 't_salazar_contract',
    ambience: 'moonlink',
    landmark: true,
    art: 'world_verge_contract',
    title: 'THE VERGE CONTRACT',
    speaker: 'salazar',
    leadIn:
      'Your robots worked every shift of the ninety-day pilot at Shackleton Verge. For the first time in months, Commander Salazar’s maintenance backlog is shrinking.',
    prose:
      'Salazar calls by video from the Moon’s south pole, sixteen months into a twenty-month tour. “Every hour a human works outside in a spacesuit costs me $11,000 and a safety report,” he says. “Your robots cost less money and zero risk to my crew. I want them on permanent base maintenance: seals, radiators, and dust clearing. Tell me what happens when rich tourists want those same hours. Write a contract that shows me your priorities.”',
    choices: [
      {
        label: 'Guarantee base maintenance hours before tourists',
        foley: 'pen',
        effects: [
          { e: 'revenue', d: 26000 },
          { e: 'rel', who: 'salazar', resp: 3, aff: 1 },
          { e: 'stress', d: -3 },
          { e: 'flag', scope: 'company', key: 'verge_first', v: true },
          { e: 'score', d: 1 },
        ],
        result:
          'You put base maintenance first in writing, ahead of all tourist bookings. Salazar reads the clause twice and signs. “Most vendors try to cut that line out,” he says. The Verge contract now gives TELEPORT steady monthly revenue.',
      },
      {
        label: 'Promise full hours to bases and tourists',
        effects: [
          { e: 'revenue', d: 34000 },
          { e: 'stress', d: 2 },
          { e: 'rel', who: 'salazar', resp: -1 },
          { e: 'flag', scope: 'company', key: 'sla_hot', v: true },
        ],
        result:
          'You sign an aggressive schedule with tourist carve-outs and penalty fees, betting you can add capacity fast enough. Monthly revenue jumps right away. Salazar signs with a skeptical look, having seen overbooked vendors fail before.',
      },
      {
        label: 'Quote fewer hours you know you can deliver',
        effects: [
          { e: 'revenue', d: 20000 },
          { e: 'rel', who: 'salazar', resp: 2 },
          { e: 'stress', d: -2 },
          { e: 'flag', scope: 'company', key: 'verge_modest', v: true },
        ],
        result:
          '“You are bidding less than I offered to buy,” Salazar says, smiling for the first time. “Because you actually plan to deliver it. Earn the rest later.” The deal is smaller than you hoped, and every hour is solid.',
      },
    ],
  },
  {
    id: 't_cass_hire',
    ambience: 'hangar',
    landmark: true,
    when: { k: 'age', cmp: 'gte', v: 56 },
    weight: 3,
    art: 'world_cass',
    title: 'THE PILOT WHO CAN’T FLY',
    speaker: 'cass',
    leadIn:
      'Forty drone pilots and gamers apply to lead your robot operators. One résumé stands out: Cass Rivera, a three-year astronaut corps finalist cut for medical reasons, who asks for a live shift test.',
    prose:
      'Cass skips talking about his medical file and sits straight in the control chair. He runs a robot at Shackleton Verge through a full seal inspection and handles the 2.6-second delay cleanly from the first minute. Forty minutes later, he steps out and keeps looking at the Moon on the monitor. “I trained eleven years to fly,” he says evenly. “One shadow on a medical scan ended that. This chair is the closest I will ever get. Nobody will run your robots better, and nobody wants this job more.”',
    choices: [
      {
        label: 'Hire Cass full-time as chief teleoperator',
        effects: [
          { e: 'meet', who: 'cass' },
          { e: 'rel', who: 'cass', aff: 3, resp: 2 },
          { e: 'burn', d: 4500 },
          { e: 'stress', d: -3 },
          { e: 'flag', scope: 'company', key: 'cass_chief', v: true },
          { e: 'score', d: 1 },
        ],
        result:
          'Cass builds your operator training program in six weeks, mixing strict flight rules with long-delay drills. Even the pilots who wash out respect him. On the control-bay wall, he hangs a blank mission patch.',
      },
      {
        label: 'Bring Cass on as a contractor first',
        effects: [
          { e: 'meet', who: 'cass' },
          { e: 'rel', who: 'cass', aff: -1, resp: 1 },
          { e: 'burn', d: 2500 },
          { e: 'flag', scope: 'company', key: 'cass_contract', v: true },
        ],
        result:
          '“Contractor,” he repeats flatly, then signs anyway so he can stay in the chair. He becomes your best operator, and every Friday invoice reminds both of you that you did not hire him full-time.',
      },
      {
        label: 'Pass on Cass and hire a drone pilot',
        effects: [
          { e: 'meet', who: 'cass' },
          { e: 'rel', who: 'cass', aff: -3 },
          { e: 'burn', d: 3000 },
          { e: 'flag', scope: 'company', key: 'no_cass', v: true },
          { e: 'stress', d: 2 },
        ],
        result:
          'You hire the experienced drone operator instead. He is steady and easy to insure. Cass thanks you politely for your time and takes a job narrating shows at a planetarium.',
      },
    ],
  },
  {
    id: 't_first_walk',
    kind: 'cutscene',
    mood: 'first_walk',
    title: 'THE FIRST WALK',
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 62 },
        { k: 'seen', scene: 't_salazar_contract' },
      ],
    },
    priority: true,
    art: 'cut_first_walk',
    screens: [
      {
        art: 'cut_first_walk',
        prose:
          'Your first paying tourist is a retired schoolteacher from Ohio who saved for two years to book an hour. She sits in the control chair inside a strip-mall storefront you are still painting, and a robot at the rim of Shackleton crater turns on under her hands.\n\nShe skips every sample pose from your brochure. She stands completely still and stares out across the crater.',
      },
      {
        art: 'cut_first_walk_earth',
        prose:
          'Then she tilts the robot’s cameras up, spots the small blue circle of Earth above the crater rim, and raises one hand beside it.\n\nTwo point six seconds later, she sees the robot raise its hand on the screen.\n\nWhen she gets out of the chair, she is crying and grabs your arm. “I looked up at the Moon for sixty-one years,” she says. “Today it looked back.”',
      },
    ],
    prose:
      'Your first tourist walk is complete. A retired teacher from Ohio walked on the Moon through your robot and looked back at Earth. Your product is real now.',
    choices: [{ label: 'Continue', effects: [{ e: 'stress', d: -6 }], goto: 't_blend_debate' }],
  },
  {
    id: 't_blend_debate',
    ambience: 'boardroom',
    landmark: true,
    stakes: 'reckoning',
    art: 'world_blend_debate',
    title: 'THE BLEND',
    speaker: 'farrokh',
    leadIn:
      'Tourist reviews keep repeating one complaint: the 2.6-second pause between moving and seeing results. Sales wants it fixed, and your junior engineers built a demo to show you.',
    prose:
      'The junior engineers call it the blend: a small onboard model that predicts the operator’s next tiny motion and starts early. In the demo, the 2.6-second delay disappears and the robot feels instant. Omid watches nine test runs, then stands up. “That screen shows a puppet guessing what you want,” he says. “When it guesses right, the customer feels the Moon. When it guesses wrong, a robot with our name on it moves on its own on another world. My relay chain carries a real command to the Moon and shows you the result in 2.6 seconds. Decide what we are actually selling.”',
    choices: [
      {
        label: 'Keep the real 2.6-second delay everywhere',
        effects: [
          { e: 'flag', scope: 'company', key: 'honest_delay', v: true },
          { e: 'flag', scope: 'company', key: 'farrokh_stays', v: true },
          { e: 'rel', who: 'farrokh', resp: 3, aff: 2 },
          { e: 'revenue', d: -6000 },
          { e: 'rep', d: 1 },
          { e: 'stress', d: -4 },
          { e: 'score', d: 1 },
        ],
        result:
          'You build your whole ad campaign around one plain line: THE PAUSE IS THE PROOF. Visitors embrace the 2.6-second count. Some tourists still leave looking for an instant ride, while the ones who book want the real Moon.',
      },
      {
        label: 'Use the blend for tourists, keep work raw',
        effects: [
          { e: 'flag', scope: 'company', key: 'blend_tourism', v: true },
          { e: 'rel', who: 'farrokh', aff: -2, resp: -2 },
          { e: 'revenue', d: 4000 },
          { e: 'stress', d: 3 },
        ],
        result:
          'You allow predictive blending for tourist sessions and ban it from base maintenance work. Tourist ratings jump right away. Omid stops coming to the weekly tourism meetings altogether.',
      },
      {
        label: 'Turn on the blend across all robots',
        effects: [
          { e: 'flag', scope: 'company', key: 'blend_full', v: true },
          { e: 'rel', who: 'farrokh', aff: -3, resp: -3 },
          { e: 'revenue', d: 10000 },
          { e: 'stress', d: -4 },
        ],
        result:
          'Marketing takes the 2.6-second timer off the website, and monthly revenue climbs just as the team promised. Omid packs up at five o’clock for the first time since launch and does it every day after.',
      },
    ],
  },
  {
    id: 't_indep_seat',
    ambience: 'boardroom',
    landmark: true,
    stakes: 'reckoning',
    priority: true,
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 70 },
        { k: 'flag', scope: 'company', key: 'aleph_round', cmp: 'eq', v: true },
        { k: 'seen', scene: 't_blend_debate' },
      ],
    },
    art: 'world_indep_seat',
    title: 'THE FIFTH CHAIR',
    speaker: 'hale',
    leadIn:
      'Whoever fills the fifth seat can break a tie on your board. Priya Raghavan kept freight moving through two bankruptcies. ALEPH’s nominee is a former aerospace CFO who sided with investors in 94% of split votes.',
    prose:
      'The company secretary turns to the appointment clause you signed at Series A and waits for a name.',
    vary: [
      {
        when: JOINT_NOMINATION,
        prose:
          'Hale takes out his phone and divides the figure by two. “I can get you half the money with Priya if she’ll review the books with us every quarter. The full amount still goes with our CFO.”',
      },
      {
        when: { k: 'flag', scope: 'company', key: 'neg_t_indep_seat', cmp: 'lte', v: -1 },
        prose:
          'Hale leaves his nominee’s file open in front of you. “The money goes with him. If you want Priya, you’ll have to make your own case.”',
      },
    ],
    axis: {
      left: 'HALE RESISTS',
      right: 'HALE LISTENS',
      start: 0,
      startMods: [
        { when: { k: 'flag', scope: 'company', key: 'indep_yours', cmp: 'eq', v: true }, delta: 1, reason: 'YOUR 5TH SEAT' },
      ],
    },
    confrontation: [
      {
        speaker: 'hale',
        art: 'world_indep_seat',
        displayOrder: [0, 2, 1, 3],
        place: 'BOARDROOM · THE NOMINEES',
        pull: -1,
        prose:
          'Hale passes you the CFO’s references. “Twenty years in aerospace finance. Clean audits all the way through. What’s missing?”',
        prompts: [
          {
            label: '“Show me a close vote where he went against his investors.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'hale', resp: 2 }, { e: 'rep', d: 1 }],
            reply: 'Hale turns to page two. “You’ve made my short list a good deal shorter.”',
            flash: 'Hale had to defend his nominee’s independence.',
            flashTone: 'good',
          },
          {
            label: '“Priya kept trucks moving through two bankruptcies. We need that.”',
            swing: 1,
            effects: [{ e: 'rel', who: 'hale', resp: 1 }],
            reply: '“I’d call her first in a crisis. Who would you call to keep us out of one?”',
            flash: 'Hale took Priya’s experience seriously.',
            flashTone: 'neutral',
          },
          {
            label: '“Our finance director already knows how to read a balance sheet.”',
            swing: -1,
            effects: [{ e: 'rel', who: 'hale', aff: -1 }, { e: 'stress', d: 2 }],
            reply: '“One set of eyes on the books?” Hale asks. “You’re asking for a fair amount of trust.”',
            flash: 'Hale wanted a second check on the books.',
            flashTone: 'bad',
          },
          {
            label: '“Priya once took apart my own pitch. I’d hire her for that.”',
            leverageTag: 'PRIYA',
            requires: { k: 'met', who: 'priya' },
            swing: 2,
            effects: [{ e: 'rel', who: 'priya', aff: 1 }, { e: 'rel', who: 'hale', resp: 1 }, { e: 'stress', d: -2 }],
            reply: '“You want someone who will embarrass you in front of your board?” He smiles. “I might pay to see that.”',
            flash: 'Your history with Priya made the case personal.',
            flashTone: 'good',
          },
        ],
      },
      {
        speaker: 'hale',
        art: 'world_indep_seat',
        displayOrder: [1, 0, 2],
        place: 'BOARDROOM · ALIGNMENT',
        pull: -1,
        prose:
          '“There’s a quarter million in extra funding if we agree on our nominee,” Hale says. “How would you explain leaving that money on the table?”',
        prompts: [
          {
            label: '“Ask him to vote against us both. Who signs his check?”',
            swing: 2,
            effects: [{ e: 'rel', who: 'aleph', resp: 1 }, { e: 'rel', who: 'hale', resp: 1 }],
            reply: '“We’d have to disclose the payment in the minutes.” Hale looks down at the secretary’s hands.',
            flash: 'Hale conceded the payment would be on record.',
            flashTone: 'good',
          },
          {
            label: '“Check the contract we signed. Both sides live with it.”',
            swing: 1,
            effects: [{ e: 'rel', who: 'hale', resp: 1 }, { e: 'stress', d: 1 }],
            reply: '“All right.” Hale reaches for the signed copy. “Both sides live with what’s in there.”',
            flash: 'Hale agreed to follow the contract.',
            flashTone: 'neutral',
          },
          {
            label: '“Could we spend it on an outside review of every close vote?”',
            swing: -1,
            effects: [{ e: 'rel', who: 'hale', aff: 1 }, { e: 'stress', d: 2 }],
            reply: '“We could fund a review.” He uncaps his pen. “That sounds like a detail we can settle afterward.”',
            flash: 'Hale heard room for a compromise.',
            flashTone: 'warn',
          },
        ],
      },
    ],
    choices: [
      {
        label: 'Use your Series A clause to seat Priya',
        requires: { k: 'flag', scope: 'company', key: 'indep_yours', cmp: 'eq', v: true },
        effects: [
          { e: 'flag', scope: 'company', key: 'indep_priya', v: true },
          { e: 'rel', who: 'priya', aff: 2, resp: 2 },
          { e: 'rel', who: 'hale', aff: -1 },
          { e: 'stress', d: -2 },
          { e: 'score', d: 1 },
        ],
        result:
          'You invoke the board clause you won at Series A, and Priya joins with a thin paper folder and no laptop. Her first move as a director is asking for raw operations data before anyone polishes it for slides. Hale watches closely and takes notes.',
      },
      {
        label: 'Go over Hale’s head to seat Priya. Forfeit the bonus.',
        requires: {
          k: 'all',
          of: [
            { k: 'met', who: 'priya' },
            { k: 'not', p: { k: 'flag', scope: 'company', key: 'indep_yours', cmp: 'eq', v: true } },
            { k: 'not', p: JOINT_NOMINATION },
          ],
        },
        effects: [
          { e: 'flag', scope: 'company', key: 'indep_priya', v: true },
          { e: 'rel', who: 'priya', resp: 2 },
          { e: 'rel', who: 'hale', aff: -2, resp: -1 },
          { e: 'rel', who: 'aleph', resp: -1 },
          { e: 'stress', d: 6 },
        ],
        result:
          'You ask Priya to make her case directly to the fund. Three weeks of letters and one angry phone call later, ALEPH agrees to nominate her and logs the fight in your permanent file.',
      },
      {
        label: 'Accept ALEPH’s candidate and the $250,000.',
        effects: [
          { e: 'flag', scope: 'company', key: 'indep_hale', v: true },
          { e: 'rel', who: 'hale', aff: 2 },
          { e: 'treasury', d: 250000 },
          { e: 'stress', d: 2 },
        ],
        result:
          'The former CFO joins with a polite handshake, and ALEPH wires an extra $250,000 bonus for board alignment. Board meetings become smooth and half an hour shorter, and you have just handed investors a reliable tie-breaking vote.',
      },
      {
        label: 'Seat Priya and accept quarterly reviews for $125,000.',
        requires: JOINT_NOMINATION,
        effects: [
          { e: 'flag', scope: 'company', key: 'indep_priya', v: true },
          { e: 'rel', who: 'priya', resp: 1 },
          { e: 'treasury', d: 125000 },
          { e: 'stress', d: 2 },
        ],
        result:
          'Priya signs beside both your names and asks for the invoices behind the fuel budget. By the time the wire clears, you’ve spent four hours explaining one late shipment to her and Hale.',
      },
    ],
  },
  {
    id: 't_aleph_asks',
    ambience: 'corp',
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 58 },
        { k: 'flag', scope: 'company', key: 'aleph_round', cmp: 'eq', v: true },
      ],
    },
    weight: 3,
    art: 'world_aleph_room',
    title: 'THE DATA ROOM',
    speaker: 'hale',
    leadIn:
      'This month a note from Conrad Hale comes with ALEPH’s routine data request. Something in your flight logs doesn’t match the pitch.',
    prose:
      'ALEPH wants your raw files: robot sensor logs, customer complaints, the complete incident list, the lag complaints your marketing cut out, and two aborted winter sessions. At the top sits the model’s standard warning: FOUNDER MESSAGES ARE SCORED AGAINST OBSERVED STATE. GAPS GROW. Hale explains on the phone. “The model forgives a bad quarter. It punishes founders who clean up the facts before sending them.”',
    choices: [
      {
        label: 'Send every raw log and incident report',
        effects: [
          { e: 'rel', who: 'aleph', resp: 3 },
          { e: 'flag', scope: 'company', key: 'aleph_raw', v: true },
          { e: 'stress', d: 2 },
        ],
        result:
          'You upload the unedited logs, including the winter aborts, with a plain memo listing what broke and what it cost. Four minutes later ALEPH replies: RECEIVED. VARIANCE UNDERSTOOD. SCORING UPDATED. Hale calls the next day surprised that the model bumped you up a trust tier.',
      },
      {
        label: 'Send the polished board deck version instead',
        effects: [
          { e: 'rel', who: 'aleph', resp: -2 },
          { e: 'flag', scope: 'company', key: 'aleph_polished', v: true },
        ],
        result:
          'You send clean charts, softened incident summaries, and footnotes hiding the winter aborts. ALEPH sends no reply. Inside the fund’s scoring model, your trust rating quietly drops.',
      },
      {
        label: 'Refuse to share raw operational feeds',
        effects: [
          { e: 'rel', who: 'aleph', resp: -2 },
          { e: 'rel', who: 'hale', resp: 1, aff: -1 },
          { e: 'flag', scope: 'company', key: 'aleph_refused', v: true },
          { e: 'stress', d: 2 },
        ],
        result:
          'You can hear genuine respect in Hale’s voice on the phone. “For what it is worth, I have argued founders should be able to say no,” he says. “The model disagrees, and it made sure I told you.”',
      },
    ],
  },
  {
    id: 't_aleph_forecast',
    ambience: 'corp',
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 80 },
        { k: 'flag', scope: 'company', key: 'aleph_round', cmp: 'eq', v: true },
        { k: 'seen', scene: 't_aleph_asks' },
      ],
    },
    weight: 2,
    art: 'world_aleph_forecast',
    title: 'THE NUMBER MEETING',
    speaker: 'hale',
    leadIn:
      'It is forecast season, and your board wants next year’s revenue target. Your realistic estimate looks weak, so you also built an optimistic version where everything goes right.',
    prose:
      'Hale sets up the review call with unusual care. ALEPH’s model compares every forecast against real results and keeps the score for years. “Whatever number you put in the minutes stays on your record,” Hale says. “Every future promise gets judged against it. I have seen the model forgive an honest miss, and I have seen it punish founders who guessed high.” Both numbers sit in front of you: the low realistic forecast and the big growth number.',
    vary: [
      {
        when: { k: 'flag', scope: 'company', key: 'june_seat', cmp: 'eq', v: true },
        prose:
          'Hale sets up the review call with unusual care. ALEPH’s model compares every forecast against real results and keeps the score for years. “Whatever number you put in the minutes stays on your record,” Hale says. “Every future promise gets judged against it. I have seen the model forgive an honest miss, and I have seen it punish founders who guessed high.” Both numbers sit in front of you: the low realistic forecast and the big growth number. June already wrote a reminder in the margin of WAYS WE DIE: item four is believing our own pitch deck.',
      },
    ],
    choices: [
      {
        label: 'Present the honest, lower revenue forecast',
        effects: [
          { e: 'rel', who: 'aleph', resp: 2 },
          { e: 'rel', who: 'hale', resp: 2 },
          { e: 'flag', scope: 'company', key: 'forecast_honest', v: true },
          { e: 'stress', d: 3 },
          { e: 'score', d: 1 },
        ],
        result:
          'The low number quiets the room, the call ends early, and one director looks clearly unhappy. Four minutes after the call wraps, ALEPH sends a rare positive note: FORECAST ACCEPTED AT FULL WEIGHT.',
      },
      {
        label: 'Present the aggressive growth forecast instead',
        effects: [
          { e: 'rel', who: 'aleph', resp: -3 },
          { e: 'flag', scope: 'company', key: 'forecast_stretch', v: true },
          { e: 'stress', d: -3 },
        ],
        result:
          'The big target wins quick nods and buys you a smooth quarter with the board. ALEPH sends no comment and saves your number to grade every quarter ahead.',
      },
    ],
  },
  {
    id: 't_sofia_return',
    ambience: 'hangar',
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 64 },
        { k: 'met', who: 'sofia' },
        { k: 'rel', who: 'sofia', field: 'respect', cmp: 'gte', v: 2 },
      ],
    },
    weight: 2,
    art: 'world_sofia_return',
    title: 'THE KILL-SWITCH ENGINEER',
    speaker: 'sofia',
    leadIn:
      'A résumé arrives with no cover letter, and you recognize the name right away. Sofia Brandt worked on the landing system in your garage above the laundromat.',
    prose:
      'Sofia stands in your control bay watching a lunar robot tighten a radiator bolt and asks one question: “Who can stop it?” She means in the middle of a move, even if the console goes dark or the signal drops. “Turbines, shuttles, or lunar robots all follow the same rule,” she says. “I never ship a machine I cannot personally shut down.” She wants full control over body firmware, safe modes, and emergency stops.',
    choices: [
      {
        label: 'Give Sofia firmware control and shutoff authority',
        effects: [
          { e: 'rel', who: 'sofia', aff: 2, resp: 2 },
          { e: 'burn', d: 3500 },
          { e: 'stress', d: -3 },
          { e: 'flag', scope: 'company', key: 'sofia_firmware', v: true },
          { e: 'clearFlag', scope: 'world', key: 'sofia_gone' },
          { e: 'score', d: 1 },
        ],
        result:
          'Sofia spends her first month building a clean safety plan and testing every emergency stop link from the control chair all the way to the Moon. “Good,” she says when it passes. “Now build whatever features you want on top.”',
      },
      {
        label: 'Hire Sofia, keep final authority with management',
        effects: [
          { e: 'rel', who: 'sofia', aff: -1, resp: 1 },
          { e: 'burn', d: 3500 },
          { e: 'flag', scope: 'company', key: 'sofia_hired_boxed', v: true },
          { e: 'clearFlag', scope: 'world', key: 'sofia_gone' },
        ],
        result:
          'She accepts the job with a raised eyebrow and opens a formal safety ticket about shutoff authority. Every month she reopens that ticket so your leadership team has to see it.',
      },
    ],
  },
  {
    id: 't_nadia_frame',
    ambience: 'cafe',
    priority: true,
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 76 },
        {
          k: 'any',
          of: [
            { k: 'flag', scope: 'company', key: 'blend_tourism', cmp: 'eq', v: true },
            { k: 'flag', scope: 'company', key: 'blend_full', cmp: 'eq', v: true },
          ],
        },
      ],
    },
    art: 'world_nadia_frames',
    stakes: 'crisis',
    title: 'FRAME BY FRAME',
    speaker: 'nadia',
    leadIn:
      'Nadia Osei writes a national tech column. She asks to meet for coffee with no PR staff present.',
    prose:
      'Nadia sets a tablet between your cups and plays your latest tourism ad at quarter speed. “Watch the robot hand,” she says. On screen, a tourist reaches for a rock at Shackleton, and the robot’s fingers start closing before the signal could possibly arrive. She rewinds and plays it again. “Two point six seconds round trip is your cofounder’s own number,” she says. “Either light sped up for your commercial, or your robot is guessing. My editor wants a story about misleading schoolteachers, and I would rather hear your side first.”',
    choices: [
      {
        label: 'Explain the blend openly on the record',
        effects: [
          { e: 'flag', scope: 'company', key: 'blend_public', v: true },
          { e: 'rel', who: 'nadia', resp: 3 },
          { e: 'rep', d: 1 },
          { e: 'revenue', d: -4000 },
          { e: 'rel', who: 'aleph', resp: 1 },
          { e: 'stress', d: 4 },
        ],
        result:
          'Nadia publishes a tough, fair piece titled THE MACHINE THAT GUESSES. Tourist bookings dip for a quarter while people debate remote control online, and her closing line helps you survive it: “At least they picked up the phone.”',
      },
      {
        label: 'Give a vague statement about latency software',
        effects: [
          { e: 'flag', scope: 'company', key: 'blend_spun', v: true },
          { e: 'rel', who: 'nadia', resp: -3, aff: -1 },
          { e: 'stress', d: -2 },
        ],
        result:
          'Your PR consultant writes a hollow statement about proprietary latency compensation, and Nadia prints every word right under the slow-motion video. Readers see straight through it, and Nadia keeps digging into your company.',
      },
      {
        label: 'Ask Vance to pull his company’s ads to kill it',
        effects: [
          { e: 'flag', scope: 'company', key: 'nadia_leaned', v: true },
          { e: 'rel', who: 'nadia', resp: -3, standing: 'hostile' },
          { e: 'rep', d: -2 },
          { e: 'rel', who: 'vance', resp: -1 },
          { e: 'stress', d: -2 },
        ],
        result:
          'Vance leans on her editor, and the column gets killed before Friday. He reminds you how much a favor like this costs. Nadia writes the whole episode and the date into her notebook.',
      },
    ],
  },
  {
    id: 't_farrokh_dark',
    ambience: 'night',
    place: 'THE HANGAR',
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 80 },
        { k: 'seen', scene: 't_blend_debate' },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'honest_delay', cmp: 'eq', v: true } },
        { k: 'not', p: { k: 'seen', scene: 't_farrokh_break' } },
      ],
    },
    weight: 3,
    art: 'world_farrokh_dark',
    title: 'THE DARK BENCH',
    speaker: 'farrokh',
    leadIn:
      'Over a few weeks, Omid’s meeting updates get shorter and his code commits drop off. Then you notice his relay test bench has stayed dark after five o’clock for a full month.',
    prose:
      'You find him in the hangar at 11 p.m. doing basic orbital calculations an intern could handle. Behind him, someone has erased the large 2.61 from the whiteboard. “I used to think distance was the hard problem,” he says. “At least distance is honest. I built a relay system that carries real commands 240,000 miles, and now you are teaching it to guess. I am still deciding what I am going to do about that.”',
    choices: [
      {
        label: 'Stay until 3 a.m. and hear him out',
        effects: [
          { e: 'rel', who: 'farrokh', aff: 3 },
          { e: 'stress', d: 3 },
          { e: 'flag', scope: 'company', key: 'farrokh_heard', v: true },
        ],
        result:
          'You drink two pots of bad coffee and listen for four hours while he lays out everything: the nine unfunded years, his name on the math, and his fear of watching his work turn into marketing. Before he leaves, he writes 2.61 back on the board.',
      },
      {
        label: 'Fund a real Mars team for Omid',
        effects: [
          { e: 'burn', d: 4000 },
          { e: 'rel', who: 'farrokh', aff: 2, resp: 1 },
          { e: 'flag', scope: 'company', key: 'mars_bench_funded', v: true },
          { e: 'stress', d: 2 },
        ],
        result:
          'You give him a real budget and two engineers to work on the four-to-twenty-four-minute Mars delay problem. He knows why you offered it, and he takes the work seriously. He starts staying late again at the Mars bench.',
      },
      {
        label: 'Give him space to cool off alone',
        effects: [
          { e: 'flag', scope: 'company', key: 'farrokh_drift', v: true },
          { e: 'rel', who: 'farrokh', aff: -2 },
        ],
        result:
          'You step back and leave him alone. His relay bench stays dark after five, and his board updates turn punctual, complete, and completely cold.',
      },
    ],
  },
  {
    id: 't_farrokh_break',
    mood: 'aftermath',
    ambience: 'boardroom',
    landmark: true,
    priority: true,
    fuseEpochs: 3,
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 88 },
        { k: 'seen', scene: 't_blend_debate' },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'honest_delay', cmp: 'eq', v: true } },
      ],
    },
    art: 'world_farrokh_break',
    stakes: 'reckoning',
    title: 'THE BREAK',
    speaker: 'farrokh',
    leadIn:
      'Omid schedules a thirty-minute founders-only meeting through your calendar assistant. He walks in holding three sets of legal papers drafted by his lawyer.',
    prose:
      'Omid stays standing and puts the papers on the conference table. “I brought three options,” he says. “Option one: we shut off the blend everywhere, including tourism, and finish what we started. Option two: you buy me out for $400,000, my lawyer agrees the price is fair, my name comes off the leadership page, and I go home to my kids. Option three: I stay with a CTO title and zero real say over the tech, and we both pretend everything is fine. People tell me option three is the industry standard.” He slides the papers over. “Choose.”',
    choices: [
      {
        label: 'Option one: cut the blend and keep Omid',
        effects: [
          { e: 'flag', scope: 'company', key: 'honest_delay', v: true },
          { e: 'clearFlag', scope: 'company', key: 'blend_tourism' },
          { e: 'clearFlag', scope: 'company', key: 'blend_full' },
          { e: 'flag', scope: 'company', key: 'farrokh_stays', v: true },
          { e: 'rel', who: 'farrokh', aff: 3, resp: 3 },
          { e: 'revenue', d: -8000 },
          { e: 'stress', d: 4 },
          { e: 'score', d: 2 },
        ],
        result:
          'Revenue drops right away, and your investors call to question the decision. You put the 2.61 counter on the home page, and Omid gets back to work in the corner office.',
      },
      {
        label: 'Option two: pay $400,000 to buy Omid out',
        requires: { k: 'treasury', cmp: 'gte', v: 400000 },
        foley: 'pen',
        effects: [
          { e: 'treasury', d: -400000 },
          { e: 'buyout', who: 'farrokh' },
          { e: 'flag', scope: 'company', key: 'farrokh_gone', v: true },
          { e: 'flag', scope: 'world', key: 'farrokh_gone', v: true },
          { e: 'rel', who: 'farrokh', aff: 1, resp: 1 },
          { e: 'stress', d: 6 },
        ],
        goto: 't_b_farrokh_leaves',
        result:
          'You sign the buyout papers quietly across the conference table and end the partnership cleanly.',
      },
      {
        label: 'Option three: keep his title, limit his role',
        effects: [
          { e: 'flag', scope: 'company', key: 'farrokh_broken', v: true },
          { e: 'flag', scope: 'world', key: 'farrokh_broken', v: true },
          { e: 'rel', who: 'farrokh', aff: -3, resp: -3, standing: 'hostile' },
          { e: 'stress', d: 2 },
        ],
        result:
          '“Industry standard,” Omid says once when you explain why Series B investors need his name on the team. He signs where marked and keeps his office and shares. After that day, he sits through every board meeting in complete silence.',
      },
      {
        label: 'Reject all three and build a fourth option',
        requires: {
          k: 'all',
          of: [
            { k: 'rel', who: 'farrokh', field: 'respect', cmp: 'gte', v: 5 },
            { k: 'flag', scope: 'company', key: 'farrokh_heard', cmp: 'eq', v: true },
          ],
        },
        effects: [
          { e: 'flag', scope: 'company', key: 'farrokh_mended', v: true },
          { e: 'flag', scope: 'company', key: 'blend_labeled', v: true },
          { e: 'clearFlag', scope: 'company', key: 'blend_tourism' },
          { e: 'clearFlag', scope: 'company', key: 'blend_full' },
          { e: 'rel', who: 'farrokh', aff: 2, resp: 2 },
          { e: 'stress', d: 6 },
          { e: 'score', d: 1 },
        ],
        result:
          'You both stay until 2 a.m. working out a compromise. The blend stays only as an optional mode with a clear BLEND ON warning label, turned off by default and banned from industrial jobs, with Omid controlling the safety rules. “I can live with it if it wears a clear label,” he says.',
      },
    ],
  },
  {
    id: 't_b_farrokh_leaves',
    ambience: 'hangar',
    kind: 'bridge',
    art: 'world_farrokh_leaves',
    title: 'THE LAWN CHAIR',
    prose:
      'Omid packs his corner office in one afternoon. Nine years of orbital notes fit into the same kind of cardboard box he carried in on day one, and he smiles slightly when he notices. The buyout check is fair, and his handshake at the hangar door is genuine. For weeks afterward, engineers accidentally start typing messages to him before remembering he is gone. Pinned to the wall map in his neat handwriting, one note remains: THE NUMBER IS STILL THE PRODUCT.',
    choices: [{ label: 'Continue', effects: [] }],
  },
  {
    id: 't_jonah',
    mood: 'eleven',
    kind: 'cutscene',
    title: 'ELEVEN SECONDS',
    priority: true,
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 92 },
        { k: 'seen', scene: 't_blend_debate' },
      ],
    },
    art: 'cut_jonah',
    screens: [
      {
        art: 'cut_jonah',
        prose:
          'The accident happens on a Tuesday during routine base maintenance.\n\nA robot body is running a standard bolt sequence on a radiator panel at Shackleton Verge, a job it has completed ten thousand times. At 09:41:07 base time, relay satellite four tries to hand the connection to relay five.\n\nThe handover fails. For eleven seconds, no signal from Earth reaches the robot.\n\nA fault in the handover software keeps the robot moving even after the signal drops. It finishes a motion nobody commanded.',
        vary: [
          {
            when: { k: 'flag', scope: 'company', key: 'sofia_firmware', cmp: 'eq', v: true },
            prose:
              'At 09:41:07 on Tuesday, a robot is tightening bolts on a radiator panel at Shackleton Verge. Relay satellite four tries to hand the connection to relay five. The handover fails.\n\nSofia hits the emergency stop. For eleven seconds, no signal from Earth reaches the robot. A fault in the handover software tells the onboard safety system that the link is still live. The arm keeps moving.',
          },
        ],
      },
      {
        art: 'cut_jonah_after',
        prose:
          'Jonah Reece, thirty-four, on his second tour at the south pole, is standing on the wrong side of the radiator panel when it swings.\n\nIn low lunar gravity, heavy panels move slowly and still hit with full mass. His suit alarm, the base siren, and Commander Salazar’s flat voice on the radio reach Earth about 1.3 seconds later.\n\nYou never met Jonah Reece. Now you have eleven seconds of logs, a personnel file, and a sister in Cleveland waiting for a phone call.',
      },
    ],
    prose:
      'A relay handover fails at Shackleton Verge, and a maintenance robot finishes a move nobody commanded. Base technician Jonah Reece, 34, is killed. Now TELEPORT has to answer for those eleven seconds.',
    choices: [
      {
        label: 'Continue',
        effects: [
          { e: 'meet', who: 'jonah' }, // The personnel file opens his Cast entry.
          { e: 'flag', scope: 'company', key: 'jonah_dead', v: true },
          { e: 'flag', scope: 'world', key: 'jonah_dead', v: true },
          { e: 'stress', d: 8 },
        ],
        goto: 't_telemetry',
      },
    ],
  },
  {
    id: 't_telemetry',
    ambience: 'boardroom',
    landmark: true,
    stakes: 'reckoning',
    fuseEpochs: 2,
    art: 'world_telemetry',
    title: 'WHAT THE ELEVEN SECONDS SAY',
    leadIn:
      'The technical investigation takes nine days. Your engineers lock the conference room door and walk you through the timeline on a whiteboard.',
    prose:
      'The facts are clear, even though your lawyers wish they were not. When the satellite handover dropped the link for eleven seconds, the robot’s onboard software kept moving on its own and swung the panel. No human sent that command. Your machine acted alone, and Jonah Reece died. The complete printed log sits on the table. Salazar wants it, Jonah’s sister wants it, and OSTRA can subpoena it later if you refuse. Your lawyer sets down three folders: publish the log, settle and seal it, or blame operator error.',
    vary: [
      {
        when: { k: 'not', p: { k: 'flag', scope: 'company', key: 'cass_chief', cmp: 'eq', v: true } },
        prose:
          'The log shows that the robot kept moving after the signal failed. No operator sent that command. Salazar and Jonah’s sister both want the full record, and OSTRA can demand it in court. Your lawyer puts two options on the table. You can publish the log now or offer a settlement that keeps it private.',
      },
    ],
    choices: [
      {
        label: 'Publish the full log and halt tourist rides',
        effects: [
          { e: 'flag', scope: 'company', key: 't_transparent', v: true },
          { e: 'revenue', d: -10000 },
          { e: 'rep', d: 2 },
          { e: 'rel', who: 'salazar', resp: 3 },
          { e: 'rel', who: 'aleph', resp: 2 },
          { e: 'rel', who: 'nadia', resp: 2 },
          { e: 'stress', d: 6 },
          { e: 'score', d: 2 },
        ],
        result:
          'You send the full 400-page log to Salazar, Jonah’s sister, OSTRA, and the public with the software fault clearly marked. You shut down tourist operations the same hour. Revenue takes a hard hit. Salazar reads every page and messages one line: “Your robots stay on my shift because you tell the truth.”',
      },
      {
        label: 'Pay $350,000 to settle and seal the log',
        requires: { k: 'treasury', cmp: 'gte', v: 350000 },
        effects: [
          { e: 'treasury', d: -350000 },
          { e: 'flag', scope: 'company', key: 'log_sealed', v: true },
          { e: 'stress', d: -6 },
          { e: 'rel', who: 'salazar', resp: -2 },
        ],
        result:
          'You pay a $350,000 settlement with a strict non-disclosure clause, and the technical log stays locked away. The board minutes mark the matter resolved, and for one quiet quarter it almost feels over.',
      },
      {
        label: 'Blame Cass for breaking operator procedure',
        requires: { k: 'flag', scope: 'company', key: 'cass_chief', cmp: 'eq', v: true },
        effects: [
          { e: 'flag', scope: 'company', key: 'blamed_cass', v: true },
          { e: 'flag', scope: 'world', key: 'blamed_cass', v: true },
          { e: 'rel', who: 'cass', aff: -5, resp: -5, standing: 'hostile' },
          { e: 'rep', d: -2 },
          { e: 'stress', d: -2 },
        ],
        result:
          'Your four-sentence press release blames operator deviation while avoiding an outright lie. Cass Rivera reads it at his desk, sets his headset down gently, and walks out past his blank mission patch without saying a word. The control bay stays quiet for a week.',
      },
    ],
  },
  {
    id: 't_halcyon_squeeze',
    ambience: 'corp',
    when: { k: 'age', cmp: 'gte', v: 94 },
    weight: 2,
    art: 'world_halcyon_tower',
    title: 'THE MANIFEST',
    speaker: 'halcyon',
    leadIn:
      'Your replacement satellite for relay four has sat in HALCYON’s launch queue for five weeks. Then your whole launch schedule shifts back overnight.',
    prose:
      'An automated email from HALCYON arrives at 3 a.m. Your Q3 launch slot has moved to Q1 next year, and your backup slot is under review. Priority rebooking is only open through their Strategic Partners program. The terms attached amount to control: HALCYON becomes your sole launch provider, gets access to your operational data, and holds first right to buy TELEPORT if you ever sell. On your wall map, the satellite ring has an open gap and a deadline. The launch monopoly has decided to squeeze you.',
    choices: [
      {
        label: 'Pay the $200,000 expedite fee to fly now',
        requires: { k: 'treasury', cmp: 'gte', v: 200000 },
        effects: [
          { e: 'treasury', d: -200000 },
          { e: 'meet', who: 'halcyon' },
          { e: 'flag', scope: 'company', key: 'expedited', v: true },
          { e: 'stress', d: 3 },
        ],
        result:
          'You pay $200,000 to buy back the launch slot you already paid for. Your replacement relay makes the flight on time. You save the invoice in a new folder labeled EVIDENCE.',
      },
      {
        label: 'File an access complaint with OSTRA',
        effects: [
          { e: 'meet', who: 'ostra' },
          { e: 'flag', scope: 'company', key: 'ostra_filed', v: true },
          { e: 'rel', who: 'halcyon', resp: -1, standing: 'hostile' },
          { e: 'stress', d: 3 },
        ],
        result:
          'OSTRA logs your complaint in 0.4 seconds and copies four international treaty boards. The official case number gets HALCYON’s legal team moving right away. Your original Q3 launch slot returns with no explanation.',
      },
      {
        label: 'Take the partnership meeting to gather intel',
        effects: [
          { e: 'flag', scope: 'company', key: 'halcyon_courted', v: true },
          { e: 'rel', who: 'halcyon', aff: 1 },
        ],
        result:
          'You meet on HALCYON’s campus with executives who check live dashboards before answering basic questions. Their partnership terms would hand them more control over your company every year. You sign nothing and leave knowing how badly they want your network and how cheap they hope to buy it.',
      },
    ],
  },
]
