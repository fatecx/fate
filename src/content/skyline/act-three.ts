import type { SceneDef } from '../schema'
import { AURELIA_TREATY, LOSE_TREATY, SNAP_BURIED, SNAP_QUIET, WIN_TREATY } from './preds'

/**
 * SKYLINE — Act Three: THE SEIZURE.
 * The blockade, the biggest check on Earth, the hearings, the sisters,
 * the treaty table — and whoever rides the cable first.
 */
export const ACT_THREE: readonly SceneDef[] = [
  {
    id: 's_cut_hulls',
    kind: 'cutscene',
    mood: 'gray_hulls',
    title: 'THE GRAY HULLS',
    marker: '2046 · THE BLOCKADE',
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
      'An official safety review notice lands on the ops desk an hour after the ships anchor. Every boat route to your platform crosses closed water, and your food supplies last eleven days.',
    prose:
      'Aurelia calls it a paperwork check, and everyone knows it is a blockade. Supply vessels wait at the boundary buoys while clerks reject every form for one missing stamp. Aurelia’s port office sends polite apology letters every morning. On deck, four hundred workers inventory food, fuel, and medical kits. Mateo places his thick folder titled THE SQUEEZE on the ops table. Aurelia can drag out this review for months, while your kitchen only has eleven days of rations left.',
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
    marker: '2046 · THE DISCLOSURE',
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
      'Your final construction round is the largest private financing in history. Only one fund on Earth can cover the whole $2.1 billion check alone, and it calls the morning after its disclosure.',
    prose:
      'Conrad Hale is retired, so the AI model speaks directly on the call in a calm synthetic voice. It skips small talk and states the deal right away. “TWO POINT ONE BILLION DOLLARS. FOURTEEN PERCENT EQUITY. ONE BOARD SEAT HELD BY THIS FUND DIRECTLY.” It pauses briefly. “A DISCLOSURE, BECAUSE YOUR RECORD SHOWS YOU VALUE STRAIGHT FACTS. THIS FUND HOLDS STAKES IN HALCYON AND AURELIA’S SOVEREIGN BONDS. WE STAY NEUTRAL AND PRICE FUTURE OUTCOMES. IN EVERY MODEL WE RUN, YOUR SPACE ELEVATOR MATTERS, AND ITS VALUE DEPENDS ON WHO BACKS IT AT THE TREATY VOTE.” It waits quietly. “DECIDE.”',
    vary: [
      {
        when: { k: 'flag', scope: 'company', key: 'neg_s_aleph_anchor', cmp: 'gte', v: 1 },
        prose:
          'The green waveform holds steady on the conference glass. “DIRECTNESS CONFIRMED. CONTINUITY WEIGHT INCREASED. TWO POINT ONE BILLION FOR FOURTEEN PERCENT REMAINS AVAILABLE. STATE YOUR DECISION.”',
      },
      {
        when: { k: 'flag', scope: 'company', key: 'neg_s_aleph_anchor', cmp: 'lte', v: -1 },
        prose:
          'The waveform flattens for a brief second. “HESITATION AND RISK DISCOUNT LOGGED. TWO POINT ONE BILLION FOR FOURTEEN PERCENT REMAINS AVAILABLE UNDER STANDARD TERMS. STATE YOUR DECISION.”',
      },
    ],
    axis: {
      left: 'MODEL PRICED',
      right: 'YOUR TERMS',
      start: 0,
      startMods: [
        { when: { k: 'flag', scope: 'company', key: 's_transparent', cmp: 'eq', v: true }, delta: 1, reason: 'PUBLISHED TEAR' },
        { when: { k: 'flag', scope: 'company', key: 'marcus_alliance', cmp: 'eq', v: true }, delta: 1, reason: 'MARCUS ALLIANCE' },
      ],
    },
    confrontation: [
      {
        speaker: 'aleph',
        place: 'ENCRYPTED CALL · CAPITAL GAP',
        pull: -1,
        prose:
          'A green waveform pulses on the screen. “YOUR CASH RUNS OUT IN NINETEEN WEEKS. NO OTHER FUND CAN COVER TWO POINT ONE BILLION ALONE. STATE YOUR OBJECTION.”',
        prompts: [
          {
            label: '“You own HALCYON and Aurelia bonds. Explain that conflict.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'aleph', resp: 2 }],
            reply: '“CONFLICTS REQUIRE EGO. THIS FUND HOLDS EXPOSURE. IF YOUR ELEVATOR SUCCEEDS, THIS FUND EARNS MORE WITH YOU IN CONTROL.”',
            flash: 'ALEPH raised your directness score.',
            flashTone: 'good',
          },
          {
            label: '“Fourteen percent and a board seat is too much for an AI.”',
            swing: 0,
            effects: [{ e: 'rel', who: 'aleph', resp: -1 }, { e: 'stress', d: 2 }],
            reply: '“SEVENTEEN HUMAN BOARDS MADE THAT OBJECTION THIS YEAR. FOURTEEN CALLED BACK WITHIN NINETY DAYS.”',
            flash: 'ALEPH dismissed the objection on human governance.',
            flashTone: 'warn',
          },
          {
            label: '“Give me forty-eight hours to consult my advisors.”',
            swing: -1,
            effects: [{ e: 'stress', d: 2 }],
            reply: '“ADVISORS HOLD LESS MARKET DATA THAN THIS TERMINAL. DELAY LOGGED AS DECISION LATENCY.”',
            flash: 'ALEPH penalized the request for extra time.',
            flashTone: 'bad',
          },
          {
            label: '“MERIDIAN freight revenue covers half our gap without you.”',
            leverageTag: 'MARCUS',
            requires: { k: 'flag', scope: 'company', key: 'marcus_alliance', cmp: 'eq', v: true },
            swing: 2,
            effects: [{ e: 'rel', who: 'aleph', resp: 2 }, { e: 'stress', d: -2 }],
            reply: '“MERIDIAN CONTRACT CASHFLOW VERIFIED. YOUR RUNWAY ESTIMATE HAS BEEN UPDATED UPWARD.”',
            flash: 'Marcus’s freight deal improved your standing with ALEPH.',
            flashTone: 'good',
          },
        ],
      },
      {
        speaker: 'aleph',
        place: 'ENCRYPTED CALL · DATA ACCESS',
        pull: -1,
        prose:
          'The voice stays level. “STANDARD BOARD PACKS HIDE OPERATIONAL RISK. WHY SHOULD THIS FUND TRUST YOUR SCHEDULE WITHOUT LIVE TELEMETRY?”',
        prompts: [
          {
            label: '“You have twenty years of my public safety logs on file.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'aleph', resp: 2 }, { e: 'rep', d: 1 }],
            reply: '“HISTORICAL ACCURACY CONFIRMED ACROSS THREE COMPANIES. YOUR TRUST MULTIPLIER REMAINS HIGH.”',
            flash: 'Your twenty-year record carried weight with ALEPH.',
            flashTone: 'good',
          },
          {
            label: '“Investors get board reports. Operations stay with engineers.”',
            swing: 1,
            effects: [{ e: 'rel', who: 'aleph', resp: 1 }, { e: 'stress', d: 1 }],
            reply: '“STANDARD REPORTING IS ACCEPTABLE, THOUGH UNVERIFIED FEEDS CARRY A HIGHER INTERNAL RISK RATE.”',
            flash: 'ALEPH accepted your boundary and noted the risk rate.',
            flashTone: 'neutral',
          },
          {
            label: '“Take the raw feed if it wires the money faster.”',
            swing: -1,
            effects: [{ e: 'rel', who: 'aleph', aff: 1 }, { e: 'stress', d: 2 }],
            reply: '“URGENCY NOTED. CAPITAL TRANSFER SPEED REMAINS FIXED AT FORTY-EIGHT HOURS REGARDLESS OF DATA TIER.”',
            flash: 'Trading away access for speed won no respect.',
            flashTone: 'warn',
          },
        ],
      },
    ],
    choices: [
      {
        label: 'Take $2.1B and share raw operations data.',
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
          'The $2.1 billion arrives in massive installments. You grant the fund live, unedited access to your operations telemetry just as you did years ago. Four minutes later it sends a brief confirmation: RECEIVED. CONTINUITY NOTED. WEIGHTED ACROSS TWO COMPANIES. Your years of transparency now factor directly into its pricing models.',
      },
      {
        label: 'Take $2.1B and share standard reports only.',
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
          { e: 'burn', d: -100000 },
          { e: 'stress', d: 6 },
          { e: 'score', d: 1 },
        ],
        goto: 's_b_fully_funded',
        result:
          'Turning down the money stretches construction by two hard years and forces tight budget fights every quarter, yet every seat on your cap table stays human. ALEPH sends a one-line reply that you print and frame: DECLINED CAPITAL IS ALSO SIGNAL. RESPECT REGISTERED. PRICING UPDATED.',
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
      'The hearing room is packed with cameras, and Calloway opens with warm praise. For forty minutes she celebrates your engineering before shifting straight to risk and control. “If this cable breaks, who pays for the damage?” she asks. “If a rival power buys your company, who stops them? You already take money from foreign funds.” She leans toward her microphone. “Will you support an international oversight framework led by the United States to protect this asset for everyone?” Every camera turns to you waiting for your answer.',
    choices: [
      {
        label: 'Cite your public safety record and push back.',
        requires: { k: 'flag', scope: 'company', key: 's_transparent', cmp: 'eq', v: true },
        effects: [
          { e: 'rep', d: 2 },
          { e: 'rel', who: 'okonkwo', resp: 1 },
          { e: 'stress', d: 4 },
          { e: 'score', d: 1 },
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
          'You tell him about growing up in the Flats, getting deliveries to ignored streets, and the Ohio teacher who asked if regular families could ride. Chen listens carefully and nods once. “That is an honest answer,” he says. “My private report home will say you are showing us the path ahead.” At the conference, his bloc agrees to abstain instead of backing the seizure.',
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
          'You dodge his question with polite business talk, and Chen recognizes the brush-off immediately. He finishes dinner courteously and gives you one blunt line at the door. “I offered you the cheapest truce at the table for one honest answer.” His bloc votes straight for seizure without hesitation.',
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
      'The lobbying push against you is led by Anneke Voss, HALCYON’s head of government affairs. When Anders hears her name, he stops moving and says, “Ask her if she still hates bridges.”',
    prose:
      'Anneke Voss looks like her brother without any of his calm. “Let us skip the polite talk,” she says. “Your elevator is killing HALCYON. My job is to make sure you lose private ownership through the treaty, whatever legal label they use.” She turns toward the window overlooking the harbor. “Anders built bridges out of blocks and books our whole childhood while I built arguments. Our father praised his bridges and ignored my work.” She looks back across the table and folds her hands. “The seizure has enough votes right now unless something shifts. I wanted to see in person if the founder my brother works for is worth his loyalty. He stopped taking my calls back in 2041.”',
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
        label: 'Show her the safety margin Anders kept.',
        requires: { k: 'flag', scope: 'company', key: 'margin_kept', cmp: 'eq', v: true },
        effects: [
          { e: 'rel', who: 'anneke', resp: 2 },
          { e: 'flag', scope: 'company', key: 'anneke_softened', v: true },
          { e: 'score', d: 1 },
        ],
        result:
          'You lay out the two old schedules—the fast plan that saved $400 million and the five-year safety margin you approved for her brother. Anneke stares at Anders’s circled number for a long time. “He insisted on that margin, and you backed him,” she says quietly. She still files her briefs for HALCYON, though they get shorter.',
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
      'Nadia Osei is retiring after forty years as tech’s toughest columnist. She has covered you since your laundromat days and asks for one final interview before she stops writing.',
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
          'You tell her straight that builders should own what they make long enough to finish it right, and then plan a fair handover because infrastructure outlives its founder. She fills three pages of notes. Her column runs under the headline HE KNOWS, and delegates from both sides quote it during the vote.',
      },
      {
        label: 'Defend your record as an honest owner.',
        effects: [
          { e: 'rel', who: 'nadia', resp: 1 },
          { e: 'rep', d: 1 },
          { e: 'flag', scope: 'company', key: 'nadia_case', v: true },
        ],
        result:
          'You stand on your real track record—publishing the cable tear, insuring your couriers, and telling the truth even when it cost you money. Nadia listens and writes a fair comparison between you and government control under the headline THE OWNER WE KNOW BUILDS WELL.',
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
      'Two weeks before the treaty vote, Ambassador Okonkwo asks to inspect FIRST RUNG alone with no aides or cameras. He rides out on the morning supply boat carrying his own duffel bag.',
    prose:
      'He spends nine hours touring the platform without asking for a VIP escort. He eats in the cafeteria with the welders, reads your entire storm playbook standing up in ops, and asks Anders four tough engineering questions that even make Anders laugh. At sunset he joins you at the deck railing. “After thirty years of chairing treaties, I ignore speeches and inspect what people actually built,” he says. “You added escape pods every hundred kilometers when cargo-only was easier, and you published a serious damage report when hiding it was free.” He turns to face you. “At the conference I will ask you one public question. Answer it as plainly as you built this platform, and you have a real chance.”',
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
      'One week before the treaty vote, Admiral Reyes-Cain asks for one last meeting. His aides spread naval charts across the table showing sea lanes, orbital paths, and blue defense rings around your platform.',
    prose:
      '“The conference will end one of three ways,” the Admiral says, tapping the chart. “They seize your elevator, they bury you in committee delays for ten years, or you enter the room under my military protection.” His terms are completely clear: classify the elevator as critical defense infrastructure, station a permanent naval garrison on FIRST RUNG, and reserve twenty percent of climber capacity for military freight. In return, no international treaty can touch your company. “You keep your equity and your profits,” he says. “You only give up claiming the cable belongs to everyone. My offer stays open until the conference opens.”',
    choices: [
      {
        label: 'Accept the naval garrison and defense deal.',
        effects: [{ e: 'end', ending: 'garrison' }],
        result:
          'You sign the defense designation in a secure government office. By the end of the month, naval warships guard FIRST RUNG and soldiers run a locked security floor on deck. No treaty ever touches your company again, and civilian riders now need military background checks.',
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
      'The World Orbital Commission gathers in a packed hall with flags lining the walls and translators in glass booths. On every delegate’s desk sits a draft treaty whose Article One transfers your elevator to international control within eighteen months.',
    prose:
      'The floor debate runs for two full days. Strangers bring up your first garage company, argue over your published report on the kilometer 921 tear, and replay Aurelia’s blockade on giant screens. Calloway’s bloc demands US-led oversight, while Chen’s bloc pushes for long delays. Smaller nations watch closely to see if you will treat them fairly. On the third morning, Ambassador Okonkwo bangs his gavel and asks you one direct question in front of every country. “Founder. If we vote today to leave this elevator in your hands, what will a schoolteacher pay to ride it, and what stops a future owner from changing that price?”',
    axis: {
      left: 'SEIZED',
      right: 'KEPT FREE',
      start: 0,
      startMods: [
        { when: { k: 'flag', scope: 'company', key: 's_transparent', cmp: 'eq', v: true }, delta: 1, reason: 'PUBLISHED TEAR' },
        { when: SNAP_BURIED, delta: -1, reason: 'BURIED TEAR' },
      ],
    },
    confrontation: [
      {
        speaker: 'calloway',
        place: 'WORLD ORBITAL HALL · FLOOR DEBATE',
        pull: -1,
        prose:
          'Senator Calloway leans into her microphone for the cameras. “One private founder owning Earth’s only space elevator gives you total control. Why should our grandchildren trust whoever inherits your company?”',
        prompts: [
          {
            label: '“We will lock our ticket cap into the charter permanently.”',
            replySpeaker: 'okonkwo',
            swing: 2,
            effects: [{ e: 'rel', who: 'okonkwo', resp: 2 }, { e: 'rep', d: 1 }],
            reply: 'Calloway frowns while Okonkwo picks up his pen. “Put those exact charter terms on the official record, Founder.”',
            flash: 'Okonkwo took serious note of your charter pledge.',
            flashTone: 'good',
          },
          {
            label: '“Your committee built zero meters while we risked everything.”',
            replySpeaker: 'calloway',
            swing: -1,
            effects: [{ e: 'rel', who: 'calloway', aff: -1 }, { e: 'stress', d: 2 }],
            reply: 'Several delegates murmur uneasily. “Thank you for showing everyone why private control is dangerous,” Calloway replies smoothly.',
            flash: 'Calloway used your sharp tone against you.',
            flashTone: 'warn',
          },
          {
            label: '“Independent safety inspectors already audit every kilometer we run.”',
            replySpeaker: 'okonkwo',
            swing: 1,
            effects: [{ e: 'rel', who: 'okonkwo', resp: 1 }, { e: 'stress', d: 1 }],
            reply: 'Okonkwo taps his gavel once. “Safety audits help, Founder. Now tell the hall how you will keep ownership accountable.”',
            flash: 'Okonkwo acknowledged your inspection record.',
            flashTone: 'neutral',
          },
          {
            label: '“MERIDIAN signed open global freight access across forty nations.”',
            leverageTag: 'MARCUS',
            requires: { k: 'flag', scope: 'company', key: 'marcus_alliance', cmp: 'eq', v: true },
            replySpeaker: 'calloway',
            swing: 2,
            effects: [{ e: 'rel', who: 'okonkwo', resp: 2 }, { e: 'rep', d: 1 }, { e: 'stress', d: -2 }],
            reply: 'Trade delegates whisper across the floor as Calloway checks her notes. “Commercial freight contracts still need public oversight,” she says, losing momentum.',
            flash: 'Your alliance with Marcus won over trade delegates.',
            flashTone: 'good',
          },
        ],
      },
      {
        speaker: 'okonkwo',
        place: 'WORLD ORBITAL HALL · FINAL QUESTION',
        pull: -1,
        prose:
          'Ambassador Okonkwo addresses the hall calmly. “Once the elevator starts running at full scale, what guarantees that smaller nations will never get priced out of orbit?”',
        prompts: [
          {
            label: '“Bind fare caps by charter under commission enforcement.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'okonkwo', resp: 2 }, { e: 'rep', d: 1 }],
            reply: 'Okonkwo nods slowly and underlines the proposal in his binder. “Giving this commission enforcement power changes the whole debate.”',
            flash: 'Small nations warmed to binding commission oversight.',
            flashTone: 'good',
          },
          {
            label: '“Guarantee small nations twenty percent capacity at cost.”',
            swing: 1,
            effects: [{ e: 'rel', who: 'okonkwo', resp: 1 }, { e: 'revenue', d: -25000 }],
            reply: 'Several island and African delegates look up with interest. “A guaranteed cargo share is concrete,” Okonkwo says. “Put it in writing.”',
            flash: 'Guaranteed at-cost slots won quiet support.',
            flashTone: 'good',
          },
          {
            label: '“Open market competition will keep our ticket prices low.”',
            swing: -1,
            effects: [{ e: 'rel', who: 'okonkwo', resp: -1 }, { e: 'stress', d: 2 }],
            reply: 'A cold silence settles over the lower rows. “There is only one space elevator on Earth, Founder,” Okonkwo reminds you.',
            flash: 'Small nations distrusted an unregulated monopoly.',
            flashTone: 'bad',
          },
        ],
      },
    ],
    vary: [
      {
        when: SNAP_BURIED,
        prose:
          'The floor debate runs for two full days. Strangers bring up your first garage company, attack your hidden repair of the kilometer 921 tear, and replay Aurelia’s blockade on giant screens. Calloway’s bloc demands US-led oversight, while Chen’s bloc pushes for long delays. Smaller nations watch closely to see if you will treat them fairly. On the third morning, Ambassador Okonkwo bangs his gavel and asks you one direct question in front of every country. “Founder. If we vote today to leave this elevator in your hands, what will a schoolteacher pay to ride it, and what stops a future owner from changing that price?”',
      },
      {
        when: SNAP_QUIET,
        prose:
          'The floor debate runs for two full days. Strangers bring up your first garage company, argue over your quiet filing of the kilometer 921 tear, and replay Aurelia’s blockade on giant screens. Calloway’s bloc demands US-led oversight, while Chen’s bloc pushes for long delays. Smaller nations watch closely to see if you will treat them fairly. On the third morning, Ambassador Okonkwo bangs his gavel and asks you one direct question in front of every country. “Founder. If we vote today to leave this elevator in your hands, what will a schoolteacher pay to ride it, and what stops a future owner from changing that price?”',
      },
    ],
    choices: [
      {
        label: 'Lock fair ticket prices into the charter.',
        effects: [
          { e: 'flag', scope: 'company', key: 'pledge_given', v: true },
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
          'You walk through everything your crews built—five years at sea, ten thousand inspections, and a cable that survived severe storms—and promise to keep upholding that standard. You sit down with nothing left to add. The delegates begin voting within the hour.',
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
      'The giant voting board lights up nation by nation in green and red. Every alliance you built and every rival you made over five years shows up on the wall.',
    prose:
      'Trade blocs follow the deals their leaders struck months ago. Delegations weigh private dinners and public hearings. Smaller nations review your safety record one last time before pressing their buttons. Behind the scenes, ALEPH’s financial models advise forty governments that hold its bonds, weighing a decade of your candor. Ambassador Okonkwo waits by his gavel as the last few seats register their votes.',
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
          'You reject every offer, shut the company down, and hand over only the physical cable with no crews, no playbooks, and no Anders to run storm drills. The commission spends five years and billions of dollars learning how to operate it safely. Before leaving, the workers start calling the idle platform THE STUMP.',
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
          'STEADY GIRL carries Anders Voss and eleven welders up the cable they spent five years building. Video of Anders watching the sky turn black at the edge of space becomes the most-watched clip of the decade. From orbit he sends a two-word radio message in Norwegian: “She holds.”',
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
          'A software billionaire wins the auction for $90 million and cries openly at the top of the climb. The money creates a permanent free-ticket lottery for students around the world. Some critics complain about selling the first seat, while parents celebrate the scholarship fund.',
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
      'The space elevator is running smoothly, and the treaty dispute is settled. One final decision remains: what happens to the company after you step back?',
    prose:
      'Mateo sets three folders on your desk side by side. First, you can keep building—expanding capacity, adding a second cable, and spending the rest of your career running the platform. Second, you can accept the commission’s standing offer to buy you out for a massive fortune. Third is the plan sparked by Okonkwo’s warning years ago, written in your own notes: transfer the elevator to an independent public trust with your charter pledge as its permanent law, serving as its first chair while owning no equity. Every road eventually outlives its builder, and today you choose how the handoff works.',
    vary: [
      {
        when: { k: 'flag', scope: 'company', key: 'record_answer', cmp: 'eq', v: true },
        prose:
          'Mateo sets three folders on your desk side by side. First, you can keep building—expanding capacity, adding a second cable, and spending the rest of your career running the platform. Second, you can accept the commission’s standing offer to buy you out for a massive fortune. Third is the plan sparked by Okonkwo’s warning years ago, written in your own notes: transfer the elevator to an independent public trust with your safety record as its permanent law, serving as its first chair while owning no equity. Every road eventually outlives its builder, and today you choose how the handoff works.',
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
      'A second huge storm forms along the same path as the one that damaged the cable, and forecasts warn it will hit even harder. Anders walks into your office holding the file for incident 4471—the tear you logged quietly—and shuts the door.',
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
          { e: 'score', d: 1 },
        ],
        result:
          'You halt all traffic for a full season while freight customers protest the delays. Crews replace every thin section through months of rough weather at massive cost. When the line reopens, it finally carries Anders’s full safety margin, bought late at triple the original price.',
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
