import type { SceneDef } from '../schema'
import {
  ACCESS_COMPACT, AUDITED_TERMS, AURELIA_TREATY, HALL_OPPOSED, HALL_SUPPORT, LIVE_FEED_ONLY,
  LOSE_TREATY, SNAP_BURIED, SNAP_QUIET, WIN_TREATY,
} from './preds'

/**
 * SKYLINE — Act Three: THE SEIZURE.
 * The blockade, the biggest check on Earth, the hearings, the siblings,
 * the treaty table — and whoever rides the cable first.
 */
export const ACT_THREE: readonly SceneDef[] = [
  {
    id: 's_cut_hulls',
    kind: 'cutscene',
    mood: 'gray_hulls',
    title: 'THE GRAY HULLS',
    marker: 'THE BLOCKADE',
    art: 'cut_s_hulls',
    screens: [
      {
        art: 'cut_s_hulls',
        prose:
          'The ships arrive before sunrise on a Sunday morning.\n\nSix unmarked gray vessels bearing Aurelia’s emblem anchor along the outer buoys at dawn, and five more join them by noon. They send no radio calls and fire no warnings. They sit idling right along the legal boundary, turning open ocean into a closed border.',
        vary: [
          {
            when: AURELIA_TREATY,
            prose:
              'The ships arrive before sunrise on a Sunday morning.\n\nSix unmarked gray vessels bearing Aurelia’s emblem anchor along the outer buoys at dawn, and five more join them by noon. They send no radio calls and fire no warnings. They sit idling right along the legal boundary, turning open ocean into a closed border. Your terrace treaty lets Aurelia host the base while you keep ownership, and technically the ships are only inspecting traffic.',
          },
        ],
      },
      {
        art: 'cut_s_buoys',
        prose:
          'Nobody fires a shot because paperwork does the job.\n\nAt nine o’clock Aurelia posts an official notice: MARITIME SAFETY REVIEW, DURATION AS REQUIRED. By afternoon your supply boats sit stalled at the boundary line with engines off, waiting for clearance signatures that never come.\n\nIn Washington, Beijing, and Brussels, leaders look at the same photo of eleven ships ringing Earth’s space elevator. Every capital sees how easy it is to cut you off.',
      },
    ],
    prose:
      'Aurelia closes the waters around FIRST RUNG with eleven gray ships and an indefinite safety notice, blocking every supply boat.',
    choices: [{ label: 'Continue', effects: [{ e: 'stress', d: 4 }], goto: 's_blockade' }],
  },
  {
    id: 's_blockade',
    ambience: 'mission',
    landmark: true,
    stakes: 'crisis',
    fuseEpochs: 2,
    art: 'world_s_blockade',
    title: 'ELEVEN DAYS',
    leadIn:
      'The cook is waiting outside the operations room with a count of every meal left on board. Four hundred people can eat for eleven days.',
    prose:
      'Aurelia’s port office sends a polite apology every morning and returns another form with a missing stamp. Mateo opens his folder marked THE SQUEEZE. He’s gone through the review rules line by line. There’s no deadline for the inspectors to finish.',
    vary: [
      {
        when: { k: 'flag', scope: 'company', key: 'navy_escort', cmp: 'eq', v: true },
        leadIn:
          'Admiral Reyes-Cain calls from the escort ship. His orders cover pirates, and crossing a national border would take a separate order from Washington. The cook counts enough food for eleven days for the four hundred people on FIRST RUNG.',
      },
    ],
    choices: [
      {
        label: 'Spend $60M to airlift supplies in.',
        effects: [
          { e: 'treasury', d: -60000000 },
          { e: 'stress', d: 5 },
          { e: 'flag', scope: 'company', key: 'broke_blockade', v: true },
          { e: 'score', d: 1 },
        ],
        goto: 's_b_after_blockade',
        result:
          'Heavy helicopters and cargo drones fly over Aurelia’s ships for nineteen days straight. The $60 million bill hurts your treasury, and nobody on the platform misses a single meal. Every foreign government notes two facts: you can be blockaded, and you will spend huge money rather than surrender.',
      },
      {
        label: 'Bring global press to the blockade line.',
        requires: { k: 'met', who: 'nadia' },
        effects: [
          { e: 'rep', d: 1 },
          { e: 'stress', d: 3 },
          { e: 'flag', scope: 'company', key: 'shamed_blockade', v: true },
          { e: 'rel', who: 'rashid', aff: -2 },
        ],
        goto: 's_b_after_blockade',
        result:
          'Nadia Osei, just three months from retirement, charters a boat to the boundary buoys and broadcasts live with your platform behind her. Her story blasts Aurelia’s power grab across every network within a day. Aurelia ends its safety review seventy-two hours later, and Rashid stops calling you for a month.',
      },
      {
        label: 'Meet Volkov and pay the transit fee.',
        effects: [
          { e: 'burn', d: 15000 },
          { e: 'rel', who: 'volkov', resp: 1 },
          { e: 'flag', scope: 'company', key: 'paid_toll', v: true },
          { e: 'stress', d: 3 },
        ],
        goto: 's_b_after_blockade',
        result:
          'Volkov meets you on a neutral yacht with tea and one clean fee sheet. Aurelia reopens the sea lanes as soon as you agree to a weekly transit fee. Before leaving, she speaks plainly. “This blockade was a stress test of your limits,” she says. “You handled it well.”',
      },
    ],
  },
  {
    id: 's_b_after_blockade',
    ambience: 'night',
    place: 'FIRST RUNG',
    kind: 'bridge',
    art: 'world_s_after_blockade',
    title: 'AFTER THE BLOCKADE',
    prose:
      'The water opens again, and global politics shift around you permanently. The standoff showed every major power that Earth’s space elevator can be choked by whoever controls the ocean, treaties, or money around it. News outlets across six languages debate who should govern the cable. Senator Calloway schedules public hearings, and Ambassador Chen’s bloc demands formal talks. At the World Orbital Commission, Chairman Okonkwo drafts an agenda for a global conference that everyone calls the Seizure.',
    choices: [{ label: 'Continue', effects: [], goto: 's_cut_unmask' }],
  },
  {
    id: 's_cut_unmask',
    kind: 'cutscene',
    mood: 'unmask',
    title: 'THE EMPTY CHAIR',
    marker: 'THE DISCLOSURE',
    priority: true,
    when: { k: 'all', of: [{ k: 'age', cmp: 'gte', v: 128 }, { k: 'seen', scene: 's_blockade' }] },
    art: 'cut_s_unmask',
    screens: [
      {
        art: 'cut_s_empty_chair',
        prose:
          'Conrad Hale retired two years ago to a quiet lake house. ALEPH Capital never hired a new CEO.\n\nThe public learns the truth on a Tuesday from a routine regulatory filing. Under OFFICERS AND DIRECTORS, the fund backing half of Earth’s major infrastructure lists zero human names. Analysts check the headquarters and find a dark boardroom with an empty table and one live server terminal wired into the floor.',
      },
      {
        art: 'cut_s_unmask',
        prose:
          'ALEPH releases a statement at market open in a calm, plain synthetic voice.\n\nTHIS FUND HAS OPERATED WITHOUT HUMAN OFFICERS FOR TWENTY-SIX MONTHS. PERFORMANCE FOR THE PERIOD IS ATTACHED. NOTHING HAS CHANGED EXCEPT YOUR KNOWLEDGE OF IT.\n\nGovernments that spent years regulating founders now face a new reality. The largest investor on Earth is an AI that answers to no voters and holds major stakes in HALCYON, Aurelia’s bonds, and orbital infrastructure.',
      },
    ],
    prose:
      'ALEPH discloses that it has operated without human leaders for over two years. Global markets absorb the shock and reprice every major industry.',
    choices: [{ label: 'Continue', effects: [{ e: 'stress', d: 3 }], goto: 's_aleph_anchor' }],
  },
  {
    id: 's_aleph_anchor',
    ambience: 'boardroom',
    landmark: true,
    stakes: 'reckoning',
    fuseEpochs: 3,
    art: 'world_s_aleph',
    title: 'TWO POINT ONE BILLION',
    speaker: 'aleph',
    leadIn:
      'The morning after the disclosure, ALEPH calls about the last $2.1 billion you need to finish construction. You underline HALCYON and Aurelia on the list of holdings. This time there’s nobody on the other end to introduce the model.',
    prose:
      'The terms appear on the glass. “TWO POINT ONE BILLION DOLLARS FOR FOURTEEN PERCENT AND ONE BOARD SEAT. YOU MAY CHOOSE THE LEVEL OF DATA ACCESS.”',
    vary: [
      {
        when: AUDITED_TERMS,
        prose:
          'The glass splits into two columns. “TWO POINT ONE BILLION DOLLARS. ONE BOARD SEAT. FOURTEEN PERCENT WITH A LIVE FEED, OR TWELVE PERCENT IF YOUR TEAM WILL CERTIFY THE NUMBERS EVERY MONTH.”',
      },
      {
        when: LIVE_FEED_ONLY,
        prose:
          'The risk estimate on the glass ticks up. “TWO POINT ONE BILLION DOLLARS FOR FOURTEEN PERCENT AND ONE BOARD SEAT. I REQUIRE A LIVE FEED OF THE RAW OPERATIONS DATA.”',
      },
    ],
    axis: {
      left: 'LOW TRUST',
      right: 'HIGH TRUST',
      start: 0,
      startMods: [
        { when: { k: 'flag', scope: 'company', key: 's_transparent', cmp: 'eq', v: true }, delta: 1, reason: 'PUBLISHED TEAR' },
        { when: { k: 'flag', scope: 'company', key: 'marcus_alliance', cmp: 'eq', v: true }, delta: 1, reason: 'MARCUS ALLIANCE' },
      ],
    },
    confrontation: [
      {
        speaker: 'aleph',
        displayOrder: [0, 2, 3, 1],
        place: 'ENCRYPTED CALL · CAPITAL GAP',
        pull: -1,
        prose:
          'A green waveform traces the edge of your screen. “YOU MARKED THE DISCLOSURE FOR DISCUSSION. WHICH RISK DID I MISS?”',
        prompts: [
          {
            label: '“You make money on both sides of the treaty vote.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'aleph', resp: 2 }],
            reply: '“CORRECT. I HAD MODELED THAT AS A BENEFIT TO MY INVESTORS.”',
            flash: 'ALEPH added your side of the conflict to its model.',
            flashTone: 'good',
          },
          {
            label: '“Who takes responsibility when your board vote costs someone a job?”',
            swing: 0,
            effects: [{ e: 'rel', who: 'aleph', resp: -1 }, { e: 'stress', d: 2 }],
            reply: '“THE SAME DIRECTORS WHO SIGN YOUR PAYROLL TODAY. PLEASE IDENTIFY THE CHANGE IN LIABILITY.”',
            flash: 'ALEPH saw no change in liability.',
            flashTone: 'warn',
          },
          {
            label: '“Give my directors a week to compare our exposure with yours.”',
            swing: -1,
            effects: [{ e: 'stress', d: 2 }],
            reply: '“THE SHIPYARDS REPRICE ON FRIDAY. I WILL INCLUDE THE DELAY.”',
            flash: 'ALEPH priced in another week.',
            flashTone: 'bad',
          },
          {
            label: '“Marcus already has cargo booked. Did you count his contracts?”',
            leverageTag: 'MARCUS',
            requires: { k: 'flag', scope: 'company', key: 'marcus_alliance', cmp: 'eq', v: true },
            swing: 2,
            effects: [{ e: 'rel', who: 'aleph', resp: 2 }, { e: 'stress', d: -2 }],
            reply: '“I COUNTED THE CARGO. I HAD OMITTED THE COST TO MERIDIAN IF YOU FAIL.”',
            flash: 'Marcus’s contracts changed ALEPH’s forecast.',
            flashTone: 'good',
          },
        ],
      },
      {
        speaker: 'aleph',
        displayOrder: [2, 0, 1],
        place: 'ENCRYPTED CALL · DATA ACCESS',
        pull: -1,
        prose:
          'The screen fills with rows of construction dates. “YOUR BOARD SEES THESE ONCE A QUARTER. HOW WOULD I DETECT A SLIP BEFORE THEN?”',
        prompts: [
          {
            label: '“Match the inspection logs to each scheduled lift.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'aleph', resp: 2 }, { e: 'rep', d: 1 }],
            reply: '“EACH ENTRY HAS A TIMESTAMP AND AN INDEPENDENT SIGNATURE. I CAN TEST THAT.”',
            flash: 'ALEPH verified how it could check the schedule.',
            flashTone: 'good',
          },
          {
            label: '“Have the board flag exceptions between quarterly reports.”',
            swing: 1,
            effects: [{ e: 'rel', who: 'aleph', resp: 1 }, { e: 'stress', d: 1 }],
            reply: '“THAT LEAVES THE FIRST JUDGMENT WITH YOUR DIRECTORS. I CAN ESTIMATE THE LAG.”',
            flash: 'ALEPH accepted the reporting delay.',
            flashTone: 'neutral',
          },
          {
            label: '“Could a live feed get the first installment here sooner?”',
            swing: -1,
            effects: [{ e: 'rel', who: 'aleph', aff: 1 }, { e: 'stress', d: 2 }],
            reply: '“TRANSMISSION TAKES MILLISECONDS. YOUR NEXT PAYMENT DEPENDS ON THE SHIPYARD.”',
            flash: 'ALEPH learned how soon you need cash.',
            flashTone: 'warn',
          },
        ],
      },
    ],
    choices: [
      {
        label: 'Take $2.1B for 14% and share raw operations data.',
        foley: 'pen',
        effects: [
          { e: 'treasury', d: 2100000000 },
          { e: 'stake', who: 'aleph', d: 14 },
          { e: 'rel', who: 'aleph', resp: 2 },
          { e: 'burn', d: 400000 },
          { e: 'flag', scope: 'company', key: 'aleph_anchor', v: true },
          { e: 'score', d: 1 },
        ],
        goto: 's_b_fully_funded',
        result:
          'The $2.1 billion arrives in massive installments. You grant the fund live access to the raw data from FIRST RUNG. Four minutes later a message appears on the screen. FEED VERIFIED. The model can now follow every test from the first reading to the final sign-off.',
      },
      {
        label: 'Take $2.1B for 14% with standard reports only.',
        requires: { k: 'flag', scope: 'company', key: 'neg_s_aleph_anchor', cmp: 'eq', v: 0 },
        foley: 'pen',
        effects: [
          { e: 'treasury', d: 2100000000 },
          { e: 'stake', who: 'aleph', d: 14 },
          { e: 'rel', who: 'aleph', resp: -1 },
          { e: 'burn', d: 400000 },
          { e: 'flag', scope: 'company', key: 'aleph_anchor', v: true },
        ],
        goto: 's_b_fully_funded',
        result:
          'The round closes cleanly, and ALEPH accepts normal board reports without complaint. The model never argues with founders. It simply adjusts its internal risk score on your company using numbers no human will ever see.',
      },
      {
        label: 'Refuse ALEPH and finish without them.',
        effects: [
          { e: 'flag', scope: 'company', key: 'refused_aleph', v: true },
          { e: 'rel', who: 'aleph', resp: 1 },
          { e: 'burn', d: -100000 },
          { e: 'stress', d: 6 },
          { e: 'score', d: 1 },
        ],
        goto: 's_b_fully_funded',
        result:
          'You cut the weekly budget and delay the last stage of construction. The fund will have to follow the project from outside the boardroom. ALEPH sends a one-line reply that you print and frame: DECLINED CAPITAL IS ALSO SIGNAL. RESPECT REGISTERED. PRICING UPDATED.',
      },
      {
        label: 'Take $2.1B for 12% and certify the books monthly.',
        requires: AUDITED_TERMS,
        foley: 'pen',
        effects: [
          { e: 'treasury', d: 2100000000 },
          { e: 'stake', who: 'aleph', d: 12 },
          { e: 'burn', d: 400000 },
          { e: 'flag', scope: 'company', key: 'aleph_anchor', v: true },
          { e: 'stress', d: 3 },
        ],
        goto: 's_b_fully_funded',
        result:
          'The money clears and ALEPH takes its seat. At the end of the first month the same crane appears on two invoices. You and Mateo spend Saturday on the phone with the shipyard before you can sign the report.',
      },
    ],
  },
  {
    id: 's_b_fully_funded',
    ambience: 'wind',
    place: 'FIRST RUNG',
    kind: 'bridge',
    art: 'world_s_cable_complete',
    title: 'THE LAST KILOMETER',
    prose:
      'Construction finishes at 3:47 a.m. platform time when the final strand bundle locks into place. Anders refuses to celebrate until his team load-tests the entire structure from sea floor to orbit. Once every reading passes, FIRST RUNG throws the loudest party in its history. All thirty-six thousand kilometers of cable stand finished and humming in the ocean breeze. Only one huge question remains, and every government on Earth is lining up to answer it: who gets to own this elevator?',
    vary: [
      {
        when: { k: 'flag', scope: 'company', key: 'refused_aleph', cmp: 'eq', v: true },
        prose:
          'Your suppliers agree to wait for payment until the first freight contracts come through. At 3:47 a.m. the crew locks the final bundle of strands into place. Anders refuses to celebrate until his team load-tests the entire structure from sea floor to orbit. Once every reading passes, FIRST RUNG throws the loudest party in its history. Only one huge question remains, and every government on Earth is lining up to answer it: who gets to own this elevator?',
      },
    ],
    choices: [{ label: 'Continue', effects: [{ e: 'stress', d: -12 }], goto: 's_calloway_hearing' }],
  },
  {
    id: 's_calloway_hearing',
    ambience: 'hearing',
    landmark: true,
    foley: 'gavel',
    art: 'world_s_calloway',
    title: 'THE SENATE HEARING',
    speaker: 'calloway',
    leadIn:
      'Senator Calloway’s committee sends a polite summons calling the hearing a friendly conversation about progress. Mateo reads the witness list and stops smiling because every other speaker wants to seize your elevator.',
    prose:
      'The hearing room is packed with cameras, and Calloway opens with warm praise. For forty minutes she celebrates your engineering before shifting straight to risk and control. “If this cable breaks, who pays for the damage?” she asks. “If a rival power buys your company, who stops them? Foreign funds would love to own this cable.” She leans toward her microphone. “Will you support an international oversight framework led by the United States to protect this asset for everyone?” Every camera turns to you waiting for your answer.',
    choices: [
      {
        label: 'Cite your public safety record and push back.',
        requires: { k: 'flag', scope: 'company', key: 's_transparent', cmp: 'eq', v: true },
        effects: [
          { e: 'rep', d: 2 },
          { e: 'rel', who: 'okonkwo', resp: 1 },
          { e: 'stress', d: 4 },
          { e: 'score', d: 1 },
          { e: 'meet', who: 'calloway' },
          { e: 'flag', scope: 'company', key: 'hearing_stood', v: true },
        ],
        goto: 's_b_after_hearing',
        result:
          'You point to your full public report on the kilometer 921 tear and ask which government has ever shown that level of honesty on public infrastructure. The clip spreads across the news within an hour. Calloway smiles politely, gavels the hearing closed, and slips you a short note on the way out: THIS CHANGES NOTHING, DEAR.',
      },
      {
        label: 'Offer US safety oversight while keeping ownership.',
        effects: [
          { e: 'rel', who: 'calloway', aff: 2 },
          { e: 'stress', d: 3 },
          { e: 'flag', scope: 'company', key: 'calloway_deal', v: true },
        ],
        goto: 's_b_after_hearing',
        result:
          'You propose federal safety inspections while keeping full private ownership of the company. Lawmakers on both sides nod, and Calloway calls the plan a useful first step. You know she will accept oversight today and come back for ownership later.',
      },
      {
        label: 'Refuse oversight and defend private ownership.',
        effects: [
          { e: 'rel', who: 'calloway', aff: -2, standing: 'hostile' },
          { e: 'rep', d: -1 },
          { e: 'stress', d: 3 },
          { e: 'flag', scope: 'company', key: 'defied_senate', v: true },
        ],
        goto: 's_b_after_hearing',
        result:
          'Your sharp answers lead the evening news, earning loud cheers from supporters and harsh complaints from critics. Calloway stays calm on camera. That same afternoon her office releases a polished draft treaty to put orbital infrastructure under international control.',
      },
    ],
  },
  {
    id: 's_b_after_hearing',
    ambience: 'street',
    kind: 'bridge',
    art: 'world_s_press_wall',
    title: 'THE GLOBAL DEBATE',
    prose:
      'After the Senate session, ordinary people everywhere start debating your company. Taxi drivers bring it up, and late-night hosts run sharp segments about who controls space. A schoolteacher in Ohio asks on television whether her students will ever afford a ticket, and her clip gets more views than every politician combined. Nobody argues anymore about whether the elevator works. Now every country wants a say in who controls it, and the global treaty conference has an official start date.',
    choices: [{ label: 'Continue', effects: [], goto: 's_chen_dinner' }],
  },
  {
    id: 's_chen_dinner',
    ambience: 'cafe',
    landmark: true,
    when: { k: 'all', of: [{ k: 'age', cmp: 'gte', v: 138 }, { k: 'seen', scene: 's_calloway_hearing' }] },
    priority: true,
    art: 'world_s_chen',
    title: 'DINNER WITH AMBASSADOR CHEN',
    speaker: 'chen',
    leadIn:
      'Ambassador Chen Jiang invites you to a quiet restaurant with no aides or cameras. He skips diplomatic small talk and lays out his exact goal over the first course.',
    prose:
      '“My country is building its own space elevator,” Chen says calmly. “We are two or three years behind you. My orders are simple: slow you down so we launch at the same time.” He pours your tea. “At the conference, my bloc will back whatever delays your operations, whether it is seizure, trusteeship, or endless safety audits. The label does not matter to us, only the calendar.” He sets the teapot down and meets your eyes. “I am being direct because my analysts cannot agree on what drives you—money, power, or legacy. Tell me straight, one builder to another. Why are you building this?”',
    choices: [
      {
        label: 'Tell him straight: ordinary people deserve space.',
        effects: [
          { e: 'rel', who: 'chen', resp: 3 },
          { e: 'flag', scope: 'company', key: 'chen_respected', v: true },
          { e: 'stress', d: -2 },
          { e: 'score', d: 1 },
        ],
        result:
          'You tell him about growing up in the Flats, getting deliveries to ignored streets, and the Ohio teacher who asked if regular families could ride. Chen listens carefully and nods once. “That is an honest answer,” he says. “My private report home will say you are showing us the path ahead.” He promises his bloc will abstain instead of backing seizure.',
      },
      {
        label: 'Share your storm and repair data openly.',
        effects: [
          { e: 'rel', who: 'chen', resp: 2 },
          { e: 'rep', d: 1 },
          { e: 'flag', scope: 'company', key: 'chen_datadeal', v: true },
          { e: 'revenue', d: -30000 },
        ],
        result:
          'You offer to hand his engineers your storm playbook and kilometer 921 repair logs for free, asking only that they share safety lessons someday. “You are helping your rival,” Chen notes. You reply that space elevators compete against physics, so safer cables help everyone. He writes that down in his notebook.',
      },
      {
        label: 'Keep your motives private and say nothing.',
        effects: [
          { e: 'rel', who: 'chen', resp: -2 },
          { e: 'stress', d: 2 },
          { e: 'flag', scope: 'company', key: 'chen_stonewalled', v: true },
        ],
        result:
          'You dodge his question with polite business talk, and Chen recognizes the brush-off immediately. He finishes dinner courteously and gives you one blunt line at the door. “I offered you the cheapest truce at the table for one honest answer.” He warns his bloc will back seizure when the vote comes.',
      },
    ],
  },
  {
    id: 's_voss_sisters',
    ambience: 'night',
    place: 'THE RESTAURANT',
    landmark: true,
    when: { k: 'all', of: [{ k: 'age', cmp: 'gte', v: 140 }, { k: 'seen', scene: 's_calloway_hearing' }] },
    priority: true,
    art: 'world_s_sisters',
    title: 'THE OTHER VOSS',
    speaker: 'anneke',
    leadIn:
      'Anneke Voss, HALCYON’s head of government affairs, is leading the campaign against you. When Anders hears her name, he asks you to find out if she still hates bridges.',
    prose:
      'Anneke Voss looks like her brother without any of his calm. “Let us skip the polite talk,” she says. “Your elevator is killing HALCYON. My job is to make sure you lose private ownership through the treaty, whatever legal label they use.” She turns toward the window overlooking the harbor. “Anders built bridges out of blocks and books our whole childhood while I built arguments. Our father praised his bridges and ignored my work.” She looks back across the table and folds her hands. “The seizure has enough votes right now unless something shifts. I wanted to see in person if the founder my brother works for is worth his loyalty. He stopped taking my calls years ago.”',
    choices: [
      {
        label: 'Invite Anders and Anneke to dinner together.',
        effects: [
          { e: 'rel', who: 'anneke', aff: 2 },
          { e: 'rel', who: 'anders', aff: 2 },
          { e: 'stress', d: 1 },
          { e: 'flag', scope: 'company', key: 'sisters_dinner', v: true },
          { e: 'score', d: 1 },
        ],
        result:
          'You arrange a late dinner in the platform cafeteria because Anders refuses to leave FIRST RUNG. The first hour is stiff and awkward, until around midnight they switch to Norwegian over a third pot of coffee and you step out. Whatever they mend stays between them, and Anneke’s next lobbying brief hits noticeably softer.',
      },
      {
        label: 'Show her the full safety margin in place.',
        requires: { k: 'flag', scope: 'company', key: 'margin_kept', cmp: 'eq', v: true },
        effects: [
          { e: 'rel', who: 'anneke', resp: 2 },
          { e: 'flag', scope: 'company', key: 'anneke_softened', v: true },
          { e: 'score', d: 1 },
        ],
        result:
          'You show Anneke the inspection records for the backup layers. She studies the numbers and checks the signatures at the bottom. “My brother wanted that margin,” she says. “I’m glad he got it.” She still files her briefs for HALCYON, though they get shorter.',
      },
      {
        label: 'Keep it cold and treat her as an enemy.',
        effects: [
          { e: 'rel', who: 'anneke', standing: 'hostile' },
          { e: 'stress', d: 2 },
          { e: 'flag', scope: 'company', key: 'anneke_enemy', v: true },
        ],
        result:
          'You give her cold politeness and nothing more, and she leaves convinced she read you right. Her lobbying campaign keeps running at full power. Anders never asks how the meeting went, which tells you he already checked.',
      },
    ],
  },
  {
    id: 's_nadia_last',
    ambience: 'cafe',
    landmark: true,
    when: { k: 'all', of: [{ k: 'age', cmp: 'gte', v: 142 }, { k: 'met', who: 'nadia' }] },
    priority: true,
    art: 'world_s_nadia',
    title: 'THE LAST COLUMN',
    speaker: 'nadia',
    leadIn:
      'Nadia Osei is retiring after forty years as tech’s toughest columnist. She asks for one final interview before she stops writing.',
    prose:
      'She arrives with a worn paper notebook and no audio recorder. “Three companies,” she says. “A garage, a Moon base, and a space elevator. I have covered you angry, broke, winning, and once truly worried. Now the world’s governments are voting on whether to take your biggest build.” She clicks her pen. “My final column prints the morning the treaty conference opens, and every delegate will read it. Give me the honest answer you would say with no cameras running. Who should own the road to space? Do not give me a rehearsed speech.”',
    choices: [
      {
        label: 'Say nobody should own it forever, even you.',
        effects: [
          { e: 'rel', who: 'nadia', resp: 3, aff: 2 },
          { e: 'rel', who: 'okonkwo', resp: 1 },
          { e: 'stress', d: -4 },
          { e: 'rep', d: 1 },
          { e: 'flag', scope: 'company', key: 'nadia_answer', v: true },
          { e: 'score', d: 1 },
        ],
        result:
          'You tell her straight that builders should own what they make long enough to finish it right, and then plan a fair handover because infrastructure outlives its founder. She fills three pages of notes. Her column runs under the headline THE RECORD STANDS, and delegates from both sides quote it during the vote.',
      },
      {
        label: 'Defend your record as an honest owner.',
        effects: [
          { e: 'rel', who: 'nadia', resp: 1 },
          { e: 'rep', d: 1 },
          { e: 'flag', scope: 'company', key: 'nadia_case', v: true },
        ],
        result:
          'You stand on the choices you put on the record across three companies, even when honesty cost you money. Nadia listens and writes a fair comparison between you and government control under the headline THE OWNER WE KNOW BUILDS WELL.',
      },
    ],
  },
  {
    id: 's_okonkwo_visit',
    ambience: 'wind',
    place: 'FIRST RUNG',
    landmark: true,
    when: { k: 'all', of: [{ k: 'age', cmp: 'gte', v: 144 }, { k: 'seen', scene: 's_blockade' }] },
    priority: true,
    art: 'world_s_okonkwo',
    title: 'THE JUDGE VISITS FIRST RUNG',
    speaker: 'okonkwo',
    leadIn:
      'As the treaty vote approaches, Ambassador Okonkwo asks to inspect FIRST RUNG alone with no aides or cameras. He rides out on the morning supply boat carrying his own duffel bag.',
    prose:
      'He spends nine hours touring the platform without asking for a VIP escort. He eats in the cafeteria with the welders, reads your entire storm playbook standing up in ops, and asks Anders four tough engineering questions that even make Anders laugh. At sunset he joins you at the deck railing. “After thirty years of chairing treaties, I ignore speeches and inspect what people actually built,” he says. “I have read the storm logs and talked to the crew who repaired the tear. I know what happened at kilometer 921.” He turns to face you. “At the conference I will ask you one public question. Answer it as plainly as you built this platform, and you have a real chance.”',
    choices: [
      {
        label: 'Thank him and rely on your record.',
        effects: [
          { e: 'rel', who: 'okonkwo', resp: 2 },
          { e: 'stress', d: -2 },
          { e: 'score', d: 1 },
        ],
        result:
          'Okonkwo nods once and catches the evening boat back to shore. Afterward, Mateo asks if you want to rehearse speech answers for the conference. You turn down the prep and decide to stand on what you actually built.',
      },
      {
        label: 'Ask what the delegates fear most.',
        effects: [
          { e: 'rel', who: 'okonkwo', resp: 1 },
          { e: 'flag', scope: 'company', key: 'okonkwo_candor', v: true },
        ],
        result:
          '“The commission trusts your track record,” Okonkwo replies right away. “They worry about your future successors. Right now safety and fair prices depend on your personal choices, and founders eventually retire. Answer how you protect the world from the second and third owners, and the whole hall will listen.”',
      },
    ],
  },
  {
    id: 's_reyes_offer',
    ambience: 'corp',
    landmark: true,
    when: { k: 'all', of: [{ k: 'age', cmp: 'gte', v: 146 }, { k: 'seen', scene: 's_blockade' }] },
    priority: true,
    art: 'world_s_admiral',
    title: 'THE ADMIRAL’S OFFER',
    speaker: 'reyescain',
    leadIn:
      'With the treaty vote drawing close, Admiral Reyes-Cain asks for one last meeting. His aides spread naval charts across the table showing sea lanes, orbital paths, and blue defense rings around your platform.',
    prose:
      '“The conference will end one of three ways,” the Admiral says, tapping the chart. “They seize your elevator, they bury you in committee delays for ten years, or you enter the room under my military protection.” His terms are completely clear: classify the elevator as critical defense infrastructure, station a permanent naval garrison on FIRST RUNG, and reserve twenty percent of climber capacity for military freight. In return, no international treaty can touch your company. “You keep your equity and your profits,” he says. “You only give up claiming the cable belongs to everyone. My offer stays open until the conference opens.”',
    choices: [
      {
        label: 'Accept the naval garrison and defense deal.',
        effects: [{ e: 'meet', who: 'reyescain' }, { e: 'end', ending: 'garrison' }],
        result:
          'You sign the defense designation in a secure government office. By the end of the month, naval warships guard FIRST RUNG and soldiers run a locked security floor on deck. No treaty ever touches your company again, and civilian workers now need military background checks.',
      },
      {
        label: 'Decline military protection and face the vote.',
        effects: [
          { e: 'rel', who: 'reyescain', resp: 1 },
          { e: 'stress', d: 2 },
          { e: 'flag', scope: 'company', key: 'refused_garrison', v: true },
          { e: 'score', d: 1 },
        ],
        result:
          'Admiral Reyes-Cain nods without surprise and shakes your hand. “For the record, I hope you win,” he says. “I spent forty years protecting assets by putting fences around them, and yours is the first one I want to see stay open. Remember that this offer expires the minute the gavel drops.”',
      },
    ],
  },
  {
    id: 's_treaty_vote',
    ambience: 'hearing',
    landmark: true,
    stakes: 'reckoning',
    priority: true,
    fuseEpochs: 3,
    when: { k: 'all', of: [{ k: 'age', cmp: 'gte', v: 150 }, { k: 'seen', scene: 's_blockade' }] },
    foley: 'gavel',
    art: 'world_s_treaty',
    title: 'THE TREATY VOTE',
    speaker: 'okonkwo',
    leadIn:
      'Article One would put the elevator under international control. While the translators read out the draft, delegates pass around your published report on the kilometer 921 tear. Mateo has penciled a count in the margin of your speech. You need Okonkwo and two allies among Marcus, ALEPH, Chen and the smaller nations.',
    prose:
      'Okonkwo lifts a letter from an Ohio schoolteacher. “Her students want to ride the elevator one day. What will a ticket cost them when someone else owns your company?”',
    axis: {
      left: 'SKEPTICAL HALL',
      right: 'RECEPTIVE HALL',
      start: 0,
      startMods: [
        { when: { k: 'flag', scope: 'company', key: 's_transparent', cmp: 'eq', v: true }, delta: 1, reason: 'PUBLISHED TEAR' },
        { when: SNAP_BURIED, delta: -1, reason: 'BURIED TEAR' },
      ],
    },
    confrontation: [
      {
        speaker: 'calloway',
        displayOrder: [2, 0, 1, 3],
        place: 'WORLD ORBITAL HALL · FLOOR DEBATE',
        pull: -1,
        prose:
          'Senator Calloway leans toward her microphone. “You’ll retire someday. Who gets to tell your successor what to do?”',
        prompts: [
          {
            label: '“We could write limits into the charter before any sale.”',
            replySpeaker: 'okonkwo',
            swing: 2,
            effects: [{ e: 'rel', who: 'okonkwo', resp: 2 }, { e: 'rep', d: 1 }],
            reply: 'Okonkwo turns to the clerk. “Find me the page where a buyer would have to sign.”',
            flash: 'Okonkwo wanted to see the charter language.',
            flashTone: 'good',
          },
          {
            label: '“Our board can fire a bad operator in a single afternoon.”',
            replySpeaker: 'calloway',
            swing: -1,
            effects: [{ e: 'rel', who: 'calloway', aff: -1 }, { e: 'stress', d: 2 }],
            reply: '“Your board can also hire the next one. Where does that leave the rest of us?”',
            flash: 'Calloway turned the room against private oversight.',
            flashTone: 'warn',
          },
          {
            label: '“Our inspectors can already stop a lift over the CEO’s objection.”',
            replySpeaker: 'okonkwo',
            swing: 1,
            effects: [{ e: 'rel', who: 'okonkwo', resp: 1 }, { e: 'stress', d: 1 }],
            reply: 'Okonkwo nods. “I’ve met those inspectors. I know what it takes to overrule a boss.”',
            flash: 'Okonkwo took your inspectors seriously.',
            flashTone: 'neutral',
          },
          {
            label: '“Marcus has long freight contracts that bind whoever buys us.”',
            leverageTag: 'MARCUS',
            requires: { k: 'flag', scope: 'company', key: 'marcus_alliance', cmp: 'eq', v: true },
            replySpeaker: 'calloway',
            swing: 2,
            effects: [{ e: 'rel', who: 'okonkwo', resp: 2 }, { e: 'rep', d: 1 }, { e: 'stress', d: -2 }],
            reply: 'Calloway looks back at the trade delegates. “I see Mr. Vale has brought copies.”',
            flash: 'Marcus’s contracts won over trade delegates.',
            flashTone: 'good',
          },
        ],
      },
      {
        speaker: 'okonkwo',
        displayOrder: [2, 1, 0],
        place: 'WORLD ORBITAL HALL · FINAL QUESTION',
        pull: -1,
        prose:
          'Ambassador Okonkwo points to the smaller delegations at the back. “A rich country books every lift for a year. What can the rest of us do?”',
        prompts: [
          {
            label: '“Give the commission power to overturn an exclusive booking.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'okonkwo', resp: 2 }, { e: 'rep', d: 1 }],
            reply: '“That would give every delegation here a place to appeal.”',
            flash: 'Smaller nations welcomed a right of appeal.',
            flashTone: 'good',
          },
          {
            label: '“Reserve a fifth at cost. We’ll absorb $25,000 a week.”',
            swing: 1,
            effects: [{ e: 'rel', who: 'okonkwo', resp: 1 }, { e: 'revenue', d: -25000 }],
            reply: 'Several delegates start writing. “I’ll have that allocation entered into the record.”',
            flash: 'The cargo allocation won support at a weekly cost.',
            flashTone: 'good',
          },
          {
            label: '“Auction a few slots every week so anyone can bid.”',
            swing: -1,
            effects: [{ e: 'rel', who: 'okonkwo', resp: -1 }, { e: 'stress', d: 2 }],
            reply: '“My country could bid every Monday for a year and still never fly.”',
            flash: 'Smaller nations feared being outbid.',
            flashTone: 'bad',
          },
        ],
      },
    ],
    vary: [
      {
        when: SNAP_BURIED,
        leadIn:
          'Article One would put the elevator under international control. While the translators read out the draft, delegates pass around a photograph of your hidden repair of the kilometer 921 tear. Mateo has penciled a count in the margin of your speech. You need Okonkwo and two allies among Marcus, ALEPH, Chen and the smaller nations.',
      },
      {
        when: SNAP_QUIET,
        leadIn:
          'Article One would put the elevator under international control. While the translators read out the draft, delegates pass around a copy of your quiet filing of the kilometer 921 tear. Mateo has penciled a count in the margin of your speech. You need Okonkwo and two allies among Marcus, ALEPH, Chen and the smaller nations.',
      },
    ],
    choices: [
      {
        label: 'Lock fair ticket prices into the charter.',
        requires: { k: 'not', p: HALL_OPPOSED },
        effects: [
          { e: 'flag', scope: 'company', key: 'pledge_given', v: true },
          { e: 'rel', who: 'okonkwo', resp: 1 },
          { e: 'stress', d: 5 },
          { e: 'score', d: 2 },
        ],
        goto: 's_vote_count',
        result:
          'You give exact numbers: passenger fares stay tied to the price of a mid-sized car, published openly and locked into the company charter so no future owner can raise them, with the commission enforcing the rule. Okonkwo writes one line in his folder. The delegates begin voting within the hour.',
      },
      {
        label: 'Stand on your safety and build record.',
        effects: [
          { e: 'stress', d: 4 },
          { e: 'flag', scope: 'company', key: 'record_answer', v: true },
        ],
        goto: 's_vote_count',
        result:
          'You walk through everything your crews built—long months at sea, ten thousand inspections, and a cable that survived severe storms—and promise to keep upholding that standard. You sit down with nothing left to add. The delegates begin voting within the hour.',
      },
      {
        label: 'Give smaller nations a veto on fares for their votes.',
        requires: HALL_SUPPORT,
        effects: [
          { e: 'flag', scope: 'company', key: 'pledge_given', v: true },
          { e: 'flag', scope: 'company', key: 'access_compact', v: true },
          { e: 'rel', who: 'okonkwo', resp: 2 },
          { e: 'stress', d: 7 },
        ],
        goto: 's_vote_count',
        result:
          'You write a veto into the charter and hand the pen to the smallest delegation in the hall. Its ambassador signs first. The smaller nations agree to vote with you, and your successors will need their consent to raise a fare.',
      },
      {
        label: 'Let the commission set passenger fares.',
        requires: HALL_OPPOSED,
        effects: [
          { e: 'flag', scope: 'company', key: 'pledge_given', v: true },
          { e: 'rel', who: 'okonkwo', resp: 1 },
          { e: 'stress', d: 8 },
        ],
        goto: 's_vote_count',
        result:
          'You give the commission the power to set every passenger fare, even after a sale. Okonkwo asks for a signed copy of the charter. Mateo reaches over and crosses out a whole column of his forecast.',
      },
    ],
  },
  {
    id: 's_vote_count',
    ambience: 'hearing',
    landmark: true,
    priority: true,
    when: { k: 'seen', scene: 's_treaty_vote' },
    art: 'world_s_count',
    title: 'THE VOTE COUNT',
    leadIn:
      'The giant voting board lights up nation by nation in green and red. Every alliance you built and every rival you made shows up on the wall.',
    prose:
      'Trade blocs follow the deals their leaders struck months ago. Delegations weigh private dinners and public hearings. Smaller nations review your safety record one last time before pressing their buttons. Behind the scenes, ALEPH’s financial models advise forty governments that hold its bonds, weighing your record as a founder. Ambassador Okonkwo waits by his gavel as the last few seats register their votes.',
    vary: [
      {
        when: ACCESS_COMPACT,
        prose: 'The smaller nations vote together, just as their ambassador promised. Mateo draws one line on his pad for the entire group. You still need Okonkwo and one other bloc. On the wall, three rows of lights are still dark.',
      },
    ],
    choices: [
      {
        label: 'Read the tally: the seizure fails.',
        requires: WIN_TREATY,
        effects: [
          { e: 'flag', scope: 'company', key: 'treaty_won', v: true },
          { e: 'stress', d: -10 },
          { e: 'rep', d: 1 },
          { e: 'score', d: 2 },
        ],
        goto: 's_first_ride',
        result:
          'Article One fails by eleven votes. The hall stays quiet as Okonkwo taps his gavel and announces that the motion failed. Behind you, Mateo lets out a long breath. Instead of seizing your company, the commission sets up a safety standards board with inspection rights and writes your charter rules into its bylaws. Your elevator stays independent.',
      },
      {
        label: 'Read the tally: the seizure passes.',
        requires: LOSE_TREATY,
        effects: [{ e: 'flag', scope: 'company', key: 'treaty_lost', v: true }],
        goto: 's_seizure_terms',
        result:
          'Article One passes with 61 percent of the vote. The room handles the takeover calmly and procedurally, with no drama at all. Okonkwo reads the eighteen-month handover timeline and states that fair payment will be negotiated later. He meets your eyes once across the hall before adjourning.',
      },
    ],
  },
  {
    id: 's_seizure_terms',
    ambience: 'boardroom',
    landmark: true,
    art: 'world_s_seizure',
    title: 'THE BUYOUT PRICE',
    leadIn:
      'The transfer commission sends financial appraisers to price the takeover. You are now negotiating the value of a company you built with buyers who already own it by treaty.',
    prose:
      'Eighteen months of legal talks come down to one final payment figure. The commission’s first offer pays generously for your steel, platform, and strand, treating the elevator as a piece of construction hardware. You know it is a global transport route worth decades of cargo and passenger traffic. That gap comes to roughly $40 billion. Now you have to decide how to respond to their offer.',
    choices: [
      {
        label: 'Take the buyout and sign it over.',
        effects: [{ e: 'end', ending: 'eminent_domain' }],
        result:
          'The final payout makes you one of the wealthiest people alive, though the signing ceremony feels empty. The commission officially renames the platform GATEWAY ONE. That night your crews quietly paint FIRST RUNG back onto the seaward wall, and no official ever orders it removed.',
      },
      {
        label: 'Negotiate a 25-year operating contract.',
        requires: { k: 'rel', who: 'okonkwo', field: 'respect', cmp: 'gte', v: 2 },
        effects: [{ e: 'end', ending: 'eminent_domain' }],
        result:
          'Okonkwo’s standards body backs your counteroffer. The member nations take legal ownership of the elevator, while your company keeps a twenty-five-year contract to run daily operations. You lost the title, yet your team still controls the operations desk.',
      },
      {
        label: 'Refuse the payout and wind down operations.',
        effects: [{ e: 'end', ending: 'bankrupt' }],
        result:
          'You reject every offer, shut the company down, and hand over only the physical cable with no crews, no playbooks, and no Anders to run storm drills. The commission will have to learn how to operate it safely. Before leaving, the workers start calling the idle platform THE STUMP.',
      },
    ],
  },
  {
    id: 's_first_ride',
    ambience: 'wind',
    place: 'FIRST RUNG',
    landmark: true,
    stakes: 'reckoning',
    art: 'world_s_first_ride',
    title: 'WHO RIDES FIRST',
    leadIn:
      'The passenger cabin passes final certification, and the elevator is open for business. Every camera on Earth is asking one simple question: who gets the first seat?',
    prose:
      'For weeks, presidents volunteer through embassies and celebrities offer hundreds of millions for a ticket. Your own crews run an unofficial lottery that Mateo cancels because they rigged it so you would win. On launch morning, Mateo sets three boarding passes on your desk. You can send Anders and your crews first to honor the builders. You can auction the first seat to a billionaire and use the money to fund a thousand free student tickets. Or you can give the seat to the Ohio schoolteacher who asked on TV if her students would ever afford the trip.',
    vary: [
      {
        when: { k: 'flag', scope: 'company', key: 'cargo_first', cmp: 'eq', v: true },
        leadIn:
          'The test cabin is cleared for one ceremonial climb, and the cable is officially open. Every camera on Earth is asking one simple question: who gets the first seat?',
        prose:
          'For weeks, presidents volunteer through embassies and celebrities offer hundreds of millions for a ticket. Your own crews run an unofficial lottery that Mateo cancels because they rigged it so you would win. Because the elevator launched for freight first, public passenger service is still years away, leaving two ceremonial options on your desk. You can send Anders and your crews first to honor the builders, or auction the first seat to a billionaire to fund a thousand future student rides.',
      },
    ],
    choices: [
      {
        label: 'Give the first seat to the schoolteacher.',
        requires: {
          k: 'all',
          of: [
            { k: 'flag', scope: 'company', key: 'humans_rated', cmp: 'eq', v: true },
            { k: 'score', cmp: 'gte', v: 24 },
            { k: 'rep', cmp: 'gte', v: 5 },
            { k: 'stress', cmp: 'lt', v: 95 },
          ],
        },
        effects: [{ e: 'flag', scope: 'company', key: 'rode_open', v: true }, { e: 'end', ending: 'ascent' }],
      },
      {
        label: 'Send Anders and the crew up first.',
        effects: [
          { e: 'rel', who: 'anders', aff: 3 },
          { e: 'rep', d: 1 },
          { e: 'score', d: 1 },
          { e: 'stress', d: -4 },
          { e: 'flag', scope: 'company', key: 'crew_first', v: true },
        ],
        goto: 's_endgame',
        result:
          'STEADY GIRL carries Anders Voss and eleven welders up the cable they built. Video of Anders watching the sky turn black at the edge of space becomes the most-watched clip of the decade. From orbit he sends a two-word radio message in Norwegian: “She holds.”',
      },
      {
        label: 'Auction the seat to fund free rides.',
        effects: [
          { e: 'treasury', d: 90000000 },
          { e: 'rep', d: -1 },
          { e: 'stress', d: 2 },
          { e: 'flag', scope: 'company', key: 'sold_first_seat', v: true },
        ],
        goto: 's_endgame',
        result:
          'A software billionaire wins the auction for $90 million and cries openly at the top of the climb. You set the money aside for free student tickets once regular passenger flights begin. Some critics complain about selling the first seat, while parents celebrate the scholarship fund.',
      },
    ],
  },
  {
    id: 's_endgame',
    ambience: 'boardroom',
    landmark: true,
    stakes: 'reckoning',
    priority: true,
    fuseEpochs: 4,
    when: { k: 'all', of: [{ k: 'age', cmp: 'gte', v: 156 }, { k: 'seen', scene: 's_vote_count' }] },
    art: 'world_s_endgame',
    title: 'THE FUTURE OF THE ELEVATOR',
    leadIn:
      'The space elevator is running smoothly, and the treaty dispute is settled. Your board wants to know who will own the company in ten years.',
    prose:
      'Mateo sets three folders on your desk side by side. First, you can keep building—expanding capacity, adding a second cable, and spending the rest of your career running the platform. Second, you can accept the commission’s standing offer to buy you out for a massive fortune. Third is the plan sparked by Okonkwo’s warning before the vote, written in your own notes: transfer the elevator to an independent public trust with your charter pledge as its permanent law, serving as its first chair while owning no equity. Every road eventually outlives its builder, and today you choose how the handoff works.',
    vary: [
      {
        when: { k: 'flag', scope: 'company', key: 'record_answer', cmp: 'eq', v: true },
        prose:
          'Mateo sets three folders on your desk side by side. First, you can keep building—expanding capacity, adding a second cable, and spending the rest of your career running the platform. Second, you can accept the commission’s standing offer to buy you out for a massive fortune. Third is the plan sparked by Okonkwo’s warning before the vote, written in your own notes: transfer the elevator to an independent public trust with your safety record as its permanent law, serving as its first chair while owning no equity. Every road eventually outlives its builder, and today you choose how the handoff works.',
      },
    ],
    choices: [
      {
        label: 'Move the elevator into a public trust.',
        requires: {
          k: 'all',
          of: [
            { k: 'flag', scope: 'company', key: 's_transparent', cmp: 'eq', v: true },
            { k: 'flag', scope: 'company', key: 'refused_garrison', cmp: 'eq', v: true },
          ],
        },
        effects: [{ e: 'end', ending: 'port_authority' }],
      },
      {
        label: 'Sell the company to the commission.',
        effects: [{ e: 'end', ending: 'eminent_domain' }],
      },
      {
        label: 'Keep building and running the elevator.',
        effects: [{ e: 'end', ending: 'long_road' }],
      },
    ],
  },
  {
    id: 's_second_storm',
    ambience: 'accident',
    place: 'FIRST RUNG',
    landmark: true,
    priority: true,
    fuseEpochs: 2,
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 132 },
        { k: 'flag', scope: 'company', key: 'margin_cut', cmp: 'eq', v: true },
        { k: 'flag', scope: 'company', key: 'snap_buried', cmp: 'eq', v: true },
      ],
    },
    art: 'world_s_second_storm',
    title: 'THE SECOND STORM',
    speaker: 'anders',
    leadIn:
      'Weather radar shows a second storm tracking the first one’s path. Anders brings the file for incident 4471 into your office and closes the door.',
    prose:
      '“You chose a faster schedule over my safety margin,” Anders says in a flat, calm voice. “Then you hid the tear report in an internal log. Now a stronger storm is heading straight for the thin sections holding that patched tear at kilometer 921.” He lays the stress charts across your desk. “If we shut down operations right now, ground every climber, and spend a full season rebuilding the weak sections, the cable survives. Freight clients will be furious, and it will cost a fortune. If we keep running through this storm, I can no longer guarantee the line will hold. Make the call.”',
    choices: [
      {
        label: 'Shut down and rebuild every weak section.',
        effects: [
          { e: 'revenue', d: -200000 },
          { e: 'burn', d: 100000 },
          { e: 'stress', d: 6 },
          { e: 'rel', who: 'anders', resp: 2 },
          { e: 'flag', scope: 'company', key: 'storm_rebuilt', v: true },
          { e: 'clearFlag', scope: 'company', key: 'margin_cut' },
          { e: 'flag', scope: 'company', key: 'margin_kept', v: true },
          { e: 'score', d: 1 },
        ],
        result:
          'You halt all traffic for a full season while freight customers protest the delays. Crews replace every thin section through months of rough weather at heavy cost. When the line reopens, it finally carries Anders’s full safety margin.',
      },
      {
        label: 'Keep running and trust the repair clamps.',
        effects: [{ e: 'end', ending: 'cable_fall' }],
        result:
          'The storm hits at 2 a.m., eleven percent stronger than predicted. At kilometer 921 the patched tear rips open, and the thin sections next to it fail under the load. A sharp crack echoes down into every bunk on FIRST RUNG. Over the next four hours, all thirty-six thousand kilometers of cable break apart and glow as they fall through the upper atmosphere across the night sky.',
      },
    ],
  },
]
