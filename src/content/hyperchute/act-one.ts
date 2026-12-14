import type { SceneDef } from '../schema'

/**
 * HYPERCHUTE — Act One: FOUND.
 * The vertical slice. Garage, cap table decisions, corridor politics, first drops.
 */
export const ACT_ONE: readonly SceneDef[] = [
  {
    id: 'h_seedling',
    ambience: 'garage',
    accent: 'street',
    title: 'DON’T YOU HAVE A JOB?',
    landmark: true,
    speaker: 'marisol',
    leadIn:
      'It is your first week working out of the room above the laundromat. At 8 a.m., while you solder a motor mount, you hear footsteps coming up the stairs. Your landlady wants to talk.',
    prose:
      'Mrs. Delgado owns the laundromat and the building, and everyone on this block respects her. She comes upstairs with your rent envelope and asks why your machines are running every day. “Don’t you have a job?” she asks. You explain your plan to build an overhead delivery line that lowers packages gently onto porches across the neighborhood, including the Flats. She looks at the hanging prototype for a minute. “My granddaughter waits forty minutes for a bus to bring her insulin,” she says. She pulls a second envelope from her apron with ten thousand dollars in cash inside and sets it on your workbench. “I was saving for a cruise, but I want to invest in your company instead.”',
    choices: [
      {
        label: 'Take $10k for 1% on a signed receipt',
        foley: 'pen',
        effects: [
          { e: 'meet', who: 'marisol' },
          { e: 'treasury', d: 10000 },
          { e: 'stake', who: 'marisol', d: 1 },
          { e: 'rel', who: 'marisol', aff: 2, resp: 1 },
          { e: 'score', d: 1 },
          { e: 'flag', scope: 'company', key: 'delgado_seed', v: true },
        ],
        goto: 'h_entry',
        result:
          'She signs the laundry receipt as her stock record and tapes a copy behind the front register for the neighborhood to see.',
      },
      {
        label: 'Take $10k as a loan and repay double',
        effects: [
          { e: 'meet', who: 'marisol' },
          { e: 'treasury', d: 10000 },
          { e: 'rel', who: 'marisol', aff: 1, resp: 2 },
          { e: 'stress', d: 2 },
          { e: 'flag', scope: 'company', key: 'delgado_loan', v: true },
        ],
        goto: 'h_entry',
        result:
          'She writes the loan terms into her paper ledger and shakes your hand. You owe her twenty thousand dollars once the business makes money.',
      },
      {
        label: 'Turn down her $10k cruise savings',
        effects: [
          { e: 'meet', who: 'marisol' },
          { e: 'rel', who: 'marisol', aff: 1, resp: 2 },
          { e: 'rep', d: 1 },
          { e: 'stress', d: 1 },
          { e: 'flag', scope: 'company', key: 'delgado_declined', v: true },
        ],
        goto: 'h_entry',
        result:
          'She puts the envelope back in her apron without getting upset. “Then make sure my porch gets the first delivery,” she says.',
      },
    ],
  },
  {
    id: 'h_entry',
    ambience: 'garage',
    landmark: true,
    art: 'world_garage',
    leadIn:
      'Mrs. Delgado heads back downstairs and the workspace is quiet again. Your prototype hangs from the ceiling, ready for your next move.',
    title: 'THE GARAGE',
    prose:
      'You rent this second-floor room above the Sudz & Spin laundromat in the Flats. Your prototype shuttle hangs from a rope above the workbench, built from rotors and a delivery tube pulled from an old bank drive-through. Your company paperwork says you own one hundred percent of HYPERCHUTE. Outside the window, a MERIDIAN delivery drone flies past. Nobody at City Hall knows you are working up here yet.',
    choices: [
      {
        label: 'Apply for a city flight permit first',
        effects: [
          { e: 'flag', scope: 'company', key: 'pilot_booked', v: true },
          { e: 'stress', d: 5 },
        ],
        goto: 'h_b_filing',
        result: 'You submit the permit application at 2 a.m. and stay up waiting for a receipt.',
      },
      {
        label: 'Find an experienced advisor first',
        effects: [],
        goto: 'h_b_advisor_hunt',
        result: 'You start looking for someone with freight experience who can get city officials to listen.',
      },
      {
        label: 'Hire a lawyer and set up proper paperwork',
        effects: [],
        goto: 'h_b_paper_first',
        result: 'You decide to fix the legal foundation before asking the city for flight approval.',
      },
    ],
  },
  {
    id: 'h_priya_pitch',
    ambience: 'garage',
    accent: 'street',
    title: 'TWO PERCENT',
    speaker: 'priya',
    when: { k: 'not', p: { k: 'met', who: 'priya' } },
    weight: 2,
    leadIn:
      'People in the Flats talk, and half the block has seen the receipt Mrs. Delgado taped behind her register. Combined with your public business filing, your workshop has drawn attention. On Monday, a veteran freight executive asks for twenty minutes.',
    vary: [
      {
        when: { k: 'not', p: { k: 'flag', scope: 'company', key: 'delgado_seed', cmp: 'eq', v: true } },
        leadIn:
          'People in the Flats talk, and half the block has seen your prototype testing above Mrs. Delgado’s laundromat. Combined with your public business filing, your workshop has drawn attention. On Monday, a veteran freight executive asks for twenty minutes.',
      },
    ],
    prose:
      'Priya Raghavan managed freight networks across three continents and worked through two company bankruptcies. She looks around the garage for a few seconds and gets straight to business. “You built a machine that drops boxes onto people’s homes,” she says. “You have no permits, no insurance, and you do not know which deputy commissioner already dislikes you. I can fix all three.” She slides a contract across the workbench offering to join as an advisor for two percent equity vesting over twelve months, including her industry introductions.',
    choices: [
      {
        label: 'Give Priya 2% equity as advisor',
        effects: [
          { e: 'meet', who: 'priya' },
          { e: 'rel', who: 'priya', aff: 2, resp: 2 },
          { e: 'stake', who: 'priya', d: 2 },
          { e: 'score', d: 1 },
          { e: 'stress', d: -3 },
        ],
        goto: 'h_b_priya_signed',
        result: 'She shakes your hand firmly and opens a legal pad to list the biggest risks facing your launch.',
      },
      {
        label: 'Offer to pay Priya cash after funding',
        effects: [
          { e: 'meet', who: 'priya' },
          { e: 'rel', who: 'priya', aff: -1 },
          { e: 'flag', scope: 'company', key: 'priya_waitlist', v: true },
          { e: 'stress', d: 2 },
        ],
        goto: 'h_b_priya_waitlist',
        result: 'She keeps her smile steady and says to call her when the money is in the bank.',
      },
      {
        label: 'Turn Priya down and work alone',
        effects: [
          { e: 'meet', who: 'priya' },
          { e: 'rel', who: 'priya', aff: -2, resp: -1 },
          { e: 'flag', scope: 'company', key: 'priya_declined', v: true },
          { e: 'stress', d: 2 },
        ],
        goto: 'h_b_priya_alone',
        result: 'She folds the contract, puts it back in her bag, and walks downstairs without arguing.',
      },
    ],
  },
  {
    id: 'h_b_container',
    ambience: 'street',
    accent: 'warehouse',
    art: 'world_container_office',
    kind: 'bridge',
    title: 'THE SHIPPING CONTAINER',
    when: { k: 'not', p: { k: 'met', who: 'tomas' } },
    weight: 2,
    leadIn: 'Everyone downtown gives you the same address for a startup lawyer, and it sounds like a joke until you arrive.',
    prose:
      'The law office really is a metal shipping container squeezed between two glass towers downtown. A brass sign on the door reads REYES, ABOGADO. Inside, the room is air-conditioned and lined with law books from floor to ceiling. A lawyer in rolled shirtsleeves waves you into a chair across from his desk.',
    choices: [{ label: 'Continue', effects: [], goto: 'h_tomas_terms' }],
  },
  {
    id: 'h_tomas_terms',
    ambience: 'office',
    accent: 'street',
    title: 'TWO WAYS TO PAY ME',
    speaker: 'tomas',
    leadIn: 'He pours two cups of coffee, sits down across from you, and gets straight to the cost of hiring him.',
    prose:
      'Tomás Reyes writes startup legal agreements from his converted shipping container downtown. He reads every contract line by line before letting a client sign. “Everyone wants a big law firm until the first invoice arrives,” he says. He writes two options on the wall with a dry-erase marker: $18,000 cash up front, or one percent equity with access to his contacts.',
    choices: [
      {
        label: 'Pay Tomás $18,000 in cash',
        foley: 'pen',
        requires: { k: 'treasury', cmp: 'gte', v: 18000 },
        effects: [
          { e: 'treasury', d: -18000 },
          { e: 'meet', who: 'tomas' },
          { e: 'rel', who: 'tomas', aff: 1 },
          { e: 'flag', scope: 'company', key: 'legal_solid', v: true },
          { e: 'stress', d: -3 },
        ],
        goto: 'h_b_papered',
        result: 'He drafts the assignment agreement on the spot so HYPERCHUTE legally owns every piece of your invention.',
      },
      {
        label: 'Give Tomás 1% equity and get his contacts',
        foley: 'pen',
        effects: [
          { e: 'meet', who: 'tomas' },
          { e: 'rel', who: 'tomas', aff: 2, resp: 2 },
          { e: 'stake', who: 'tomas', d: 1 },
          { e: 'flag', scope: 'company', key: 'lawyer_ally', v: true },
          { e: 'score', d: 1 },
          { e: 'stress', d: -2 },
        ],
        goto: 'h_b_rolodex',
        result: 'He caps the marker and nods. “Good call,” he says. “Founders who protect their cash usually work harder.”',
      },
      {
        label: 'Skip the lawyer and use free templates',
        effects: [
          { e: 'stress', d: 4 },
          { e: 'flag', scope: 'company', key: 'diy_legal', v: true },
        ],
        goto: 'h_b_diy',
        result: 'You thank him and head back to the garage to look up standard incorporation forms online.',
      },
    ],
  },
  {
    id: 'h_permit_wall',
    ambience: 'garage',
    landmark: true,
    stakes: 'reckoning',
    title: 'FLIGHT PERMIT DENIED',
    speaker: 'corr',
    priority: true,
    fuseEpochs: 3,
    leadIn:
      'Your application sits in PENDING status for eleven days. On Tuesday morning, the portal updates with a rejection notice that is longer than your filing.',
    when: { k: 'all', of: [{ k: 'flag', scope: 'company', key: 'pilot_booked', cmp: 'eq', v: true }, { k: 'not', p: { k: 'flag', scope: 'company', key: 'permit_done', cmp: 'eq', v: true } }] },
    prose:
      'The Office of Aerial Corridors rejects your pilot permit in less than a second. The automated notice copies three city agencies, including the Department of Sidewalk Integrity. At the bottom, the system states in capital letters: YOU MAY APPLY AGAIN ONCE YOU PROVE YOUR DROPS ARE SAFE.',
    choices: [
      {
        label: 'Appeal the denial with flight test data',
        effects: [
          { e: 'treasury', d: -6000 },
          { e: 'stress', d: 6 },
          { e: 'flag', scope: 'company', key: 'corridor', v: 'appealed' },
          { e: 'flag', scope: 'company', key: 'permit_done', v: true },
          { e: 'meet', who: 'corr' },
        ],
        goto: 'h_b_appeal_prep',
        result: 'The clerk schedules your appeal hearing for twenty-one days from now, giving you three weeks to compile test data.',
      },
      {
        label: 'Fly without a permit over your block',
        effects: [
          { e: 'stress', d: 8 },
          { e: 'rep', d: -1 },
          { e: 'flag', scope: 'company', key: 'corridor', v: 'rogue' },
          { e: 'flag', scope: 'company', key: 'permit_done', v: true },
          { e: 'meet', who: 'corr' },
        ],
        goto: 'h_b_rogue_nights',
        result: 'You run twelve clean test drops onto your own roof, and a neighbor records the thirteenth on their phone.',
      },
      {
        label: 'Pay $9,000 to lobby through Tomás’s contacts',
        requires: {
          k: 'all',
          of: [
            { k: 'met', who: 'tomas' },
            { k: 'not', p: { k: 'flag', scope: 'company', key: 'lawyer_ally', cmp: 'eq', v: true } },
          ],
        },
        effects: [
          { e: 'treasury', d: -9000 },
          { e: 'flag', scope: 'company', key: 'corridor', v: 'granted' },
          { e: 'flag', scope: 'company', key: 'permit_done', v: true },
          { e: 'meet', who: 'corr' },
          { e: 'rel', who: 'corr', aff: 1 },
        ],
        goto: 'h_b_corridor_granted',
        result: 'Tomás connects you with a city lobbyist who moves your paperwork to the top of the stack. Nine days later, the corridor is approved.',
      },
      {
        label: 'Ask Tomás to call in a favor',
        requires: { k: 'flag', scope: 'company', key: 'lawyer_ally', cmp: 'eq', v: true },
        effects: [
          { e: 'flag', scope: 'company', key: 'corridor', v: 'granted' },
          { e: 'flag', scope: 'company', key: 'permit_done', v: true },
          { e: 'rel', who: 'tomas', aff: 1 },
          { e: 'stress', d: -2 },
          { e: 'meet', who: 'corr' },
        ],
        goto: 'h_b_corridor_granted',
        result: 'Tomás makes one phone call from his office and gets your application fast-tracked. “Do not ask me to use that favor twice,” he says.',
      },
    ],
  },
  {
    id: 'h_hearing',
    ambience: 'hearing',
    landmark: true,
    title: 'THE SAFETY HEARING',
    art: 'world_hearing_4b',
    priority: true,
    leadIn:
      'Room 4-B sits on the third floor of the city permitting building. You put on your cleanest jacket and bring three printed binders of flight data for the review board.',
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'corridor', cmp: 'eq', v: 'appealed' },
        { k: 'age', cmp: 'gte', v: 5 },
      ],
    },
    fuseEpochs: 3,
    prose:
      'Room 4-B is small and bright, with a long table for the commissioners. Your forty pages of test data answer their questions better than anyone expected. After two rounds of technical questions, they watch your live test video and one commissioner nods in approval. Eleven minutes later, the board votes to grant your pilot flight corridor.',
    choices: [
      {
        label: 'Accept the flight corridor and fly legal',
        effects: [
          { e: 'flag', scope: 'company', key: 'corridor', v: 'granted' },
          { e: 'rep', d: 1 },
          { e: 'score', d: 1 },
          { e: 'stress', d: -5 },
          { e: 'meet', who: 'corr' },
          { e: 'rel', who: 'corr', resp: 1 },
        ],
        goto: 'h_b_first_corridor',
        result: 'The clerk stamps your permit and emails the signed copy. You now have legal permission to fly two hundred feet above the Flats.',
      },
    ],
  },
  {
    id: 'h_june_via_tomas',
    ambience: 'garage',
    art: 'june_garage',
    title: 'THE ANGEL INVESTOR',
    priority: true,
    leadIn:
      'Tomás calls ahead to warn you, which he rarely does. “Clear your workbench,” he says. “An investor is coming over. Stick to the facts.”',
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'lawyer_ally', cmp: 'eq', v: true },
        { k: 'not', p: { k: 'met', who: 'june' } },
      ],
    },
    prose:
      'June Park arrives thirty seconds after Tomás because she was already in the neighborhood. She has backed eleven early startups and moves quickly when she sees potential. She walks under the hanging shuttle and examines the delivery tube. “An overhead line for local deliveries,” she says. “People will pay for faster shipping if it actually works.”',
    choices: [
      {
        label: 'Hear June’s investment offer',
        effects: [],
        goto: 'h_june_term',
      },
    ],
  },
  {
    id: 'h_june_cold',
    ambience: 'garage',
    art: 'june_street',
    title: 'YOUR DEMO VIDEO LEAKS',
    priority: true,
    leadIn:
      'Your customer waitlist passes two hundred names the same week your rooftop test video leaks from a private group chat. Outside attention arrives earlier than planned.',
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'corridor', cmp: 'eq', v: 'granted' },
        { k: 'not', p: { k: 'met', who: 'june' } },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'lawyer_ally', cmp: 'eq', v: true } },
      ],
    },
    prose:
      'By Friday, the leaked rooftop test footage reaches four hundred thousand views, and commenters argue about noise and property values. On Monday morning, a well-dressed woman asks downstairs in the laundromat which unit belongs to HYPERCHUTE. June Park walks straight up the stairs to introduce herself.',
    choices: [
      {
        label: 'Hear June’s investment offer',
        effects: [],
        goto: 'h_june_term',
      },
    ],
  },
  {
    id: 'h_june_term',
    ambience: 'garage',
    landmark: true,
    stakes: 'reckoning',
    title: 'ONE FIFTY FOR EIGHT',
    speaker: 'june',
    prose:
      'June turns her phone toward you to show a wiring diagram of your shuttle marked up with her own notes. “I did my homework,” she says. “Here is my offer: one hundred fifty thousand dollars for eight percent of the company. I only back ideas I can explain clearly to other investors, and local overhead delivery makes sense to me.”',
    vary: [
      {
        when: { k: 'flag', scope: 'company', key: 'neg_h_june_term', cmp: 'lte', v: -1 },
        prose:
          'June closes her notebook and sets her phone face down. “My first offer is off the table,” she says plainly. “After that discussion, the best I can offer is one hundred thousand dollars for twelve percent. Take it or build on your own.”',
      },
      {
        when: { k: 'flag', scope: 'company', key: 'neg_h_june_term', cmp: 'eq', v: 0 },
        prose:
          'June taps her phone and leaves her original offer on the screen. “One hundred fifty thousand dollars for eight percent, firm,” she says. “You did not win enough ground to push me lower today. Take the deal or bootstrap.”',
      },
    ],
    axis: {
      left: 'LOST LEVERAGE',
      right: 'STRONG TERMS',
      start: 0,
      startMods: [
        { when: { k: 'flag', scope: 'company', key: 'lawyer_ally', cmp: 'eq', v: true }, delta: 1, reason: 'TOMÁS INTRO' },
        { when: { k: 'flag', scope: 'company', key: 'corridor', cmp: 'eq', v: 'rogue' }, delta: -1, reason: 'ROGUE FLIGHTS' },
      ],
    },
    confrontation: [
      {
        speaker: 'june',
        place: 'THE GARAGE · UNIT COSTS',
        pull: -1,
        prose:
          'June zooms in on your battery pack. “My engineer says wind cuts your battery range in half. What does one delivery cost you right now?”',
        prompts: [
          {
            label: '“Three forty today. Under eighty cents at scale.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'june', resp: 1 }],
            reply: 'June nods with real interest. “Exact numbers without checking a slide deck. That is a good start.”',
            flash: 'June respected that you knew your exact unit costs.',
            flashTone: 'good',
          },
          {
            label: '“Battery cost drops fast once we cover more blocks.”',
            swing: 0,
            effects: [{ e: 'rel', who: 'june', resp: -1 }, { e: 'stress', d: 2 }],
            reply: '“Every hardware founder says scale will fix their costs,” June replies flatly. “Give me real math next time.”',
            flash: 'June wanted exact numbers, not projections.',
            flashTone: 'warn',
          },
          {
            label: '“Let me pull up the spreadsheet on my laptop.”',
            swing: -1,
            effects: [{ e: 'rel', who: 'june', resp: -1 }, { e: 'stress', d: 3 }],
            reply: 'June sets her phone down. “If you need a laptop to know your cost per drop, you are too early for my valuation.”',
            flash: 'Checking your laptop cost you leverage with June.',
            flashTone: 'bad',
          },
          {
            label: '“Tomás already audited our flight logs. Three forty flat.”',
            leverageTag: 'TOMÁS',
            requires: { k: 'flag', scope: 'company', key: 'lawyer_ally', cmp: 'eq', v: true },
            swing: 2,
            effects: [{ e: 'rel', who: 'june', resp: 2 }, { e: 'stress', d: -1 }],
            reply: 'June smiles slightly. “Tomás never puts his name behind bad numbers. Now you have my full attention.”',
            flash: 'Tomás’s backing gave you an edge with June.',
            flashTone: 'good',
          },
        ],
      },
      {
        speaker: 'june',
        place: 'THE GARAGE · COMPETITION',
        pull: -1,
        prose:
          'June steps closer to the prototype. “MERIDIAN can outcompete you in a week with a price war. What is going to protect my investment?”',
        prompts: [
          {
            label: '“Their drones are too loud for dense blocks. Our tubes work there.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'june', aff: 1 }],
            reply: '“A physical advantage they cannot copy without new hardware,” June says, unlocking her phone. “That is the answer I wanted.”',
            flash: 'June bought your competitive advantage.',
            flashTone: 'good',
          },
          {
            label: '“Local customers will stay loyal to our brand.”',
            swing: -1,
            effects: [{ e: 'rel', who: 'june', resp: -2 }, { e: 'stress', d: 3 }],
            reply: 'June shakes her head. “Brand loyalty does not stop a ninety-billion-dollar competitor from undercutting your price.”',
            flash: 'June saw a weak defense against MERIDIAN.',
            flashTone: 'bad',
          },
          {
            label: '“We will figure out how to respond if they notice us.”',
            swing: -2,
            effects: [{ e: 'rel', who: 'june', aff: -1, resp: -1 }, { e: 'stress', d: 4 }],
            reply: 'June closes her notebook. “If you have no plan for MERIDIAN, I cannot price this risk at eight percent.”',
            flash: 'Having no answer for MERIDIAN broke June’s first offer.',
            flashTone: 'bad',
          },
        ],
      },
    ],
    choices: [
      {
        label: 'Take $150k for 8%',
        requires: { k: 'not', p: { k: 'flag', scope: 'company', key: 'neg_h_june_term', cmp: 'lte', v: -1 } },
        foley: 'pen',
        effects: [
          { e: 'treasury', d: 150000 },
          { e: 'meet', who: 'june' },
          { e: 'stake', who: 'june', d: 8 },
          { e: 'rel', who: 'june', aff: 1 },
          { e: 'score', d: 2 },
          { e: 'stress', d: -4 },
          { e: 'flag', scope: 'company', key: 'angel_funded', v: true },
        ],
        goto: 'h_b_wired',
        result: 'The money lands on Wednesday. You have real cash in the bank now.',
      },
      {
        label: 'Counter at 6%',
        requires: { k: 'not', p: { k: 'flag', scope: 'company', key: 'neg_h_june_term', cmp: 'lte', v: 0 } },
        effects: [
          { e: 'treasury', d: 150000 },
          { e: 'meet', who: 'june' },
          { e: 'stake', who: 'june', d: 7 },
          { e: 'rel', who: 'june', resp: 1, aff: -1 },
          { e: 'score', d: 2 },
          { e: 'stress', d: -3 },
          { e: 'flag', scope: 'company', key: 'angel_funded', v: true },
        ],
        goto: 'h_b_wired',
        result: 'She thinks for a second without blinking. “Seven percent, because you asked,” she says. “Take it now, because I will not negotiate again.”',
      },
      {
        label: 'Turn her down and bootstrap',
        effects: [
          { e: 'meet', who: 'june' },
          { e: 'rel', who: 'june', aff: 1, resp: 1 },
          { e: 'stress', d: 4 },
          { e: 'flag', scope: 'company', key: 'bootstrapping', v: true },
        ],
        goto: 'h_b_bootstrap',
        result: 'She leaves her business card on the workbench anyway. “Move fast if you change your mind,” she says. “My offer will not stay open forever.”',
      },
      {
        label: 'Take her repriced $100k for 12%',
        requires: { k: 'flag', scope: 'company', key: 'neg_h_june_term', cmp: 'lte', v: -1 },
        foley: 'pen',
        effects: [
          { e: 'treasury', d: 100000 },
          { e: 'meet', who: 'june' },
          { e: 'stake', who: 'june', d: 12 },
          { e: 'rel', who: 'june', resp: -1 },
          { e: 'score', d: 1 },
          { e: 'stress', d: 2 },
          { e: 'flag', scope: 'company', key: 'angel_funded', v: true },
        ],
        goto: 'h_b_wired',
        result: 'June writes the smaller check for twelve percent to cover the risk she saw in your pitch. You have cash to operate, and you gave up extra equity to get it.',
      },
    ],
  },
  {
    id: 'h_first_drops_clean',
    ambience: 'street',
    accent: 'wind',
    landmark: true,
    art: 'world_first_drop',
    title: 'FIRST LEGAL DROP',
    priority: true,
    leadIn:
      'The batteries finish charging at 4 a.m., and you are already awake to check the weather. The wind is calm, the sky is clear, and your first customer is scheduled for sunrise.',
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'corridor', cmp: 'eq', v: 'granted' },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'drops_done', cmp: 'eq', v: true } },
      ],
    },
    prose:
      'At 6:58 a.m., Shuttle One holds steady two hundred feet above Mrs. Delgado’s house. The delivery tube releases the package down the landing sleeve, and it lands safely on her porch. Mrs. Delgado cheers while filming the drop on her phone. By noon, sixty neighbors have written their names on a waitlist.',
    choices: [
      {
        label: 'Open the waitlist and take every order',
        effects: [
          { e: 'revenue', d: 2400 },
          { e: 'burn', d: 1500 },
          { e: 'stress', d: -5 },
          { e: 'rep', d: 1 },
          { e: 'score', d: 2 },
          { e: 'flag', scope: 'company', key: 'drops_done', v: true },
        ],
        goto: 'h_b_scale_strain',
        result: 'You decide to grow right away and start scheduling deliveries for the entire list.',
      },
      {
        label: 'Cap service at twenty homes for now',
        effects: [
          { e: 'revenue', d: 1400 },
          { e: 'stress', d: -8 },
          { e: 'rep', d: 1 },
          { e: 'score', d: 1 },
          { e: 'flag', scope: 'company', key: 'drops_done', v: true },
          { e: 'flag', scope: 'company', key: 'slow_growth', v: true },
        ],
        goto: 'h_b_scale_strain',
        result: 'You deliver to twenty porches with zero broken packages. The test data is clean, though you are leaving quick revenue behind.',
      },
    ],
  },
  {
    id: 'h_first_drops_rogue',
    ambience: 'street',
    accent: 'wind',
    landmark: true,
    art: 'world_first_drop',
    title: 'TWELVE ROOFS, NO PERMIT',
    priority: true,
    leadIn:
      'Signed customer waivers pile up next to your printer every night. After five early mornings, your test runs have turned into a real delivery service that operates before sunrise.',
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'corridor', cmp: 'eq', v: 'rogue' },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'drops_done', cmp: 'eq', v: true } },
      ],
    },
    prose:
      'You run all your deliveries at dawn before city inspectors start their shifts. Neighbors and their friends sign waivers printed at the laundromat, and they pay real money for the service. Last night, however, a city van circled your block twice while tracking your airspace.',
    choices: [
      {
        label: 'Keep flying unlicensed until the hearing',
        effects: [
          { e: 'revenue', d: 1900 },
          { e: 'stress', d: 6 },
          { e: 'rep', d: 1 },
          { e: 'score', d: 1 },
          { e: 'flag', scope: 'company', key: 'drops_done', v: true },
          { e: 'flag', scope: 'company', key: 'grey_market', v: true },
        ],
        goto: 'h_b_grey_strain',
        result: 'You keep running sunrise deliveries despite the risk, hoping the city stays one step behind.',
      },
      {
        label: 'Stop paid flights and help the food bank',
        effects: [
          { e: 'revenue', d: 300 },
          { e: 'stress', d: -4 },
          { e: 'rep', d: 2 },
          { e: 'score', d: 2 },
          { e: 'flag', scope: 'company', key: 'drops_done', v: true },
          { e: 'flag', scope: 'company', key: 'foodbank', v: true },
        ],
        goto: 'h_b_grey_strain',
        result: 'Your volunteer food-bank drops are legal and draw local press. Both the city attorney and June Park start following your updates.',
      },
    ],
  },
  {
    id: 'h_sofia_hire',
    ambience: 'garage',
    landmark: true,
    stakes: 'reckoning',
    title: 'HIRING SOFIA BRANDT',
    speaker: 'sofia',
    priority: true,
    leadIn:
      'Word spreads quickly about your landing software issues through the local parts shop and an engineering forum. On a rainy Monday morning, an engineer walks up your stairs looking for work.',
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'drops_done', cmp: 'eq', v: true },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'sofia_resolved', cmp: 'eq', v: true } },
      ],
    },
    fuseEpochs: 4,
    prose:
      'Sofia Brandt spent years writing emergency-stop software for wind turbines to keep heavy rotors safe. She reads your flight logs on her way up, spots the bug causing your rough landings, and patches it on your laptop before even sitting down. Then she states her terms: ninety-five hundred dollars a month full-time, or three percent equity with a smaller salary. “I looked at your cap table,” she says. “You can afford one of those.”',
    choices: [
      {
        label: 'Hire Sofia full-time for $9,500 a month',
        effects: [
          { e: 'burn', d: 9500 },
          { e: 'meet', who: 'sofia' },
          { e: 'rel', who: 'sofia', aff: 1 },
          { e: 'stress', d: -2 },
          { e: 'flag', scope: 'company', key: 'sofia_resolved', v: true },
          { e: 'flag', scope: 'company', key: 'sofia_full', v: true },
        ],
        goto: 'h_b_sofia_settled',
        result: 'By Friday, she cuts half the code out of your landing system and fixes the rough drops.',
      },
      {
        label: 'Give Sofia 3% equity and $5,200 a month',
        effects: [
          { e: 'burn', d: 5200 },
          { e: 'meet', who: 'sofia' },
          { e: 'stake', who: 'sofia', d: 3 },
          { e: 'rel', who: 'sofia', resp: 1 },
          { e: 'score', d: 1 },
          { e: 'flag', scope: 'company', key: 'sofia_resolved', v: true },
          { e: 'flag', scope: 'company', key: 'sofia_equity', v: true },
        ],
        goto: 'h_b_sofia_settled',
        result: 'She accepts the equity deal and shakes your hand. She works half-time for now, which keeps your monthly burn under control.',
      },
      {
        label: 'Hire Sofia as a $4,000 monthly contractor',
        effects: [
          { e: 'burn', d: 4000 },
          { e: 'meet', who: 'sofia' },
          { e: 'rel', who: 'sofia', aff: -1 },
          { e: 'stress', d: 3 },
          { e: 'flag', scope: 'company', key: 'sofia_resolved', v: true },
          { e: 'flag', scope: 'company', key: 'sofia_parttime', v: true },
        ],
        goto: 'h_b_sofia_settled',
        result: 'She agrees to work month to month, though she makes it clear she will not turn down a better offer.',
      },
    ],
  },
  {
    id: 'h_marcus_card',
    ambience: 'street',
    accent: 'corp',
    landmark: true,
    title: 'A VISITOR FROM MERIDIAN',
    speaker: 'marcus',
    priority: true,
    leadIn:
      'A black sedan has parked across from the laundromat several times this week. On Thursday afternoon, the rear door opens and a corporate executive walks toward your stairs.',
    when: { k: 'all', of: [{ k: 'age', cmp: 'gte', v: 6 }, { k: 'not', p: { k: 'met', who: 'marcus' } }] },
    prose:
      'Marcus Vale, Vice President of Logistics Networks at MERIDIAN, sends his driver away and climbs the stairs alone. He inspects your prototype shuttle carefully. “We tested delivery tubes back in 2027,” he says. “The physics worked, but the unit economics failed. Tell me why yours can make money.”',
    choices: [
      {
        label: 'Stay polite and answer his questions',
        requires: { k: 'stress', cmp: 'lt', v: 85 },
        effects: [
          { e: 'meet', who: 'marcus' },
          { e: 'rel', who: 'marcus', aff: 1 },
          { e: 'rep', d: 1 },
          { e: 'stress', d: 2 },
          { e: 'flag', scope: 'company', key: 'meridian_watching', v: true },
        ],
        goto: 'h_b_after_vale',
        result: 'He laughs at one of your jokes and hands you a thick business card before heading back downstairs.',
      },
      {
        label: 'Tell him MERIDIAN drones are too loud',
        effects: [
          { e: 'meet', who: 'marcus' },
          { e: 'rel', who: 'marcus', standing: 'hostile' },
          { e: 'rep', d: 1 },
          { e: 'score', d: 1 },
          { e: 'stress', d: 4 },
          { e: 'flag', scope: 'company', key: 'meridian_enemy', v: true },
        ],
        goto: 'h_b_after_vale',
        result: 'His smile disappears immediately. “You sound like someone who has never answered to a board,” he says, then walks out.',
      },
      {
        label: 'Pitch him a partnership right now',
        effects: [
          { e: 'meet', who: 'marcus' },
          { e: 'rel', who: 'marcus', aff: 1 },
          { e: 'stress', d: 3 },
          { e: 'flag', scope: 'company', key: 'meridian_talks', v: true },
        ],
        goto: 'h_b_after_vale',
        result: 'He shakes his head, looking amused. “Not yet,” he says. “Grow the business first, then call me.”',
      },
    ],
  },
  {
    id: 'h_nadia_call',
    ambience: 'garage',
    title: 'THE JOURNALIST',
    speaker: 'nadia',
    leadIn:
      'Your inbox is filling up with podcast invites, cold pitches, and recruiters trying to poach your engineer. Buried among those messages is one email you cannot ignore.',
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'drops_done', cmp: 'eq', v: true },
        { k: 'age', cmp: 'gte', v: 8 },
        { k: 'not', p: { k: 'met', who: 'nadia' } },
      ],
    },
    weight: 3,
    prose:
      'Nadia Osei writes the tech column that every local investor reads. Her email is short: “Coffee? Off the record?” Below her signature is a link to her recent report on MERIDIAN’s warehouse injuries, which forced a company vice president out of headquarters. A story from her could put HYPERCHUTE in front of every major investor in the city.',
    choices: [
      {
        label: 'Give Nadia full access to the workshop',
        goto: 'h_b_after_nadia',
        effects: [
          { e: 'meet', who: 'nadia' },
          { e: 'rel', who: 'nadia', aff: 2, resp: 1 },
          { e: 'rep', d: 2 },
          { e: 'score', d: 1 },
          { e: 'stress', d: 3 },
          { e: 'flag', scope: 'company', key: 'press_friend', v: true },
        ],
        result: 'She spends a full day asking tough questions about your hardware and finances. Her feature story runs under the headline THE RAILWAY IN THE SKY.',
      },
      {
        label: 'Meet off the record and stay careful',
        goto: 'h_b_after_nadia',
        effects: [
          { e: 'meet', who: 'nadia' },
          { e: 'rel', who: 'nadia', aff: 1 },
          { e: 'flag', scope: 'company', key: 'press_cautious', v: true },
        ],
        result: 'You talk over coffee for two hours without giving away trade secrets. She respects your discipline and takes careful notes.',
      },
      {
        label: 'Decline the interview with no comment',
        goto: 'h_b_after_nadia',
        effects: [
          { e: 'meet', who: 'nadia' },
          { e: 'rel', who: 'nadia', standing: 'hostile', aff: -2 },
          { e: 'flag', scope: 'company', key: 'press_enemy', v: true },
        ],
        result: '“Founders always say that right before something big happens,” she replies, writing a note in her pad anyway.',
      },
    ],
  },
  {
    id: 'h_act1_close',
    ambience: 'garage',
    accent: 'night',
    art: 'world_waitlist',
    landmark: true,
    title: 'ELEVEN WEEKS IN',
    priority: true,
    leadIn:
      'Three months pass quickly when you are busy keeping a new business running. On a Tuesday morning, you stand at the top of the stairs and look at how much has changed.',
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 12 },
        { k: 'flag', scope: 'company', key: 'drops_done', cmp: 'eq', v: true },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'act1_done', cmp: 'eq', v: true } },
      ],
    },
    prose:
      'Mrs. Delgado raises your rent and congratulates you on surviving the first quarter. Your waitlist has grown into a real spreadsheet, and customer orders are bringing in steady revenue. In the next room, thick folders of city correspondence from the Office of Aerial Corridors cover the desk. Bigger challenges are already forming ahead, including copycats and tougher competitors, but you built a working delivery line and picked the people standing beside you.',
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
          'Mrs. Delgado raises your rent and congratulates you on surviving the first quarter. Your waitlist has grown into a real spreadsheet, and delivery fees keep the lights on, though your bank balance is still dangerously low. In the next room, thick folders of city correspondence from the Office of Aerial Corridors cover the desk. Bigger challenges are already forming ahead, including copycats and tougher competitors, but you built a working delivery line and picked the people standing beside you.',
      },
    ],
    choices: [
      {
        label: 'Move into year two',
        effects: [
          { e: 'score', d: 2 },
          { e: 'stress', d: -4 },
          { e: 'flag', scope: 'company', key: 'act1_done', v: true },
        ],
        goto: 'h_bridge_y2',
        result: 'Your first year ends with real customers, and year two starts moving even faster.',
      },
    ],
  },

  // The pilot application is the company's oxygen: any opening path that
  // didn't file at entry gets pulled back to it here. A railway needs sky.
  {
    id: 'h_file_pilot',
    ambience: 'garage',
    accent: 'wind',
    art: 'world_permit_office',
    title: 'YOU NEED A FLIGHT PERMIT',
    priority: true,
    fuseEpochs: 3,
    leadIn:
      'Your practice drops are working reliably now. From sixty feet up, package after package lands safely on your own roof without a scratch.',
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 2 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'pilot_booked', cmp: 'eq', v: true } },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'permit_done', cmp: 'eq', v: true } },
      ],
    },
    prose:
      'You have your hardware, your plans, and your early prep in place, and one major piece is still missing: legal airspace. The Office of Aerial Corridors accepts pilot applications every Tuesday. Until you file, you cannot serve paying customers while MERIDIAN’s permitting team keeps claiming new routes across town.',
    choices: [
      {
        label: 'File the corridor pilot application',
        effects: [
          { e: 'flag', scope: 'company', key: 'pilot_booked', v: true },
          { e: 'stress', d: 4 },
        ],
        goto: 'h_b_filing',
        result: 'You spend forty minutes filling out city forms and check a rare box marked PROPOSED USE: DESCENT LOGISTICS.',
      },
    ],
  },

  // ---- connective tissue — the weeks between decisions -------------------------
  // Bridges are full beats: aftermath of the choice, then the pressure that
  // makes the next scene inevitable. Single exit, no stats, pure story.
  {
    id: 'h_b_filing',
    ambience: 'garage',
    art: 'world_filing_night',
    kind: 'bridge',
    title: 'WAITING ON CITY HALL',
    prose:
      'The confirmation email arrives at 2:07 a.m. with the subject line APPLICATION RECEIVED. By sunrise, the city system routes your paperwork to Zoning, Insurance, and a sidewalk safety bureau you have never heard of. Over the next week, you keep running roof tests and checking the status page while city reviewers decide whether to let you fly.',
    choices: [{ label: 'Continue', effects: [], goto: 'h_permit_wall' }],
  },
  {
    id: 'h_b_advisor_hunt',
    ambience: 'cafe',
    accent: 'street',
    art: 'world_coldmail',
    kind: 'bridge',
    title: 'FINDING AN ADVISOR',
    prose:
      'You make a list of eleven experienced operators who might answer a cold email from a new founder. After cutting the long shots, you send seven messages and get two replies. One consultant asks for an upfront fee just to meet. The other is Priya Raghavan, a retired freight executive your former boss once credited with saving cargo across two strikes. She sends back a meeting time and your own workshop address.',
    choices: [{ label: 'Continue', effects: [], goto: 'h_priya_pitch' }],
  },
  {
    id: 'h_b_paper_first',
    ambience: 'office',
    art: 'world_postmortems',
    kind: 'bridge',
    title: 'HOW STARTUPS FAIL ON PAPER',
    prose:
      'You spend the evening reading stories about failed startups. Many of them died from bad legal paperwork before they ever ran out of customers. One founder never assigned his invention to the company and lost it in a dispute with a former employer. Another missed a bad clause in a funding agreement, and a third ended up in court over a handshake deal. Every postmortem gives the same advice: hire a real startup lawyer early. People keep recommending an attorney who works downtown.',
    choices: [{ label: 'Continue', effects: [], goto: 'h_b_container' }],
  },
  {
    id: 'h_b_priya_signed',
    ambience: 'garage',
    art: 'priya_signed',
    kind: 'bridge',
    title: 'THINGS THAT WILL KILL YOU FIRST',
    speaker: 'priya',
    prose:
      'Priya puts legal paperwork at the top of her priority list ahead of permits and insurance. “Serious investors will ask for your company files within a month,” she says while sending out her first introductions from your workbench. “You need clean incorporation papers, invention ownership assigned to HYPERCHUTE, and a clear cap table.” Her second contact replies that evening with one question: who is your lawyer? Priya writes down an address downtown and tells you to visit as soon as possible.',
    vary: [
      {
        when: { k: 'met', who: 'tomas' },
        prose:
          'Priya puts legal paperwork at the top of her priority list, then pauses when you hand her Tomás’s folder. She reviews the incorporation papers, the invention assignment, and the cap table, then nods in approval. “Good, that saves us a month,” she says. She crosses off item one in red pen and underlines permits, insurance, and the deputy commissioner who controls local airspace. Her first investor introductions go out before evening.',
      },
      {
        when: { k: 'seen', scene: 'h_b_container' },
        prose:
          'Priya puts legal paperwork at the top of her priority list ahead of permits and insurance. “Serious investors will ask for your company files within a month,” she says while sending out her first introductions from your workbench. When you mention the online templates you put together after leaving that downtown law office, she stays calm, circles item one in red pen, and moves on to your flight permits.',
      },
    ],
    choices: [{ label: 'Continue', effects: [], goto: 'h_b_container' }],
  },
  {
    id: 'h_b_priya_waitlist',
    ambience: 'garage',
    art: 'world_kill_list',
    kind: 'bridge',
    title: 'THE LIST SHE LEFT BEHIND',
    prose:
      'Priya leaves the advisor contract unsigned, though she still hands you a single handwritten page titled THINGS THAT WILL KILL YOU FIRST. “Take this for free so you survive long enough to hire me,” she says. The list names permits, insurance, and the deputy commissioner, with PAPERWORK underlined twice at the top because messy legal records ruin real companies. At the bottom is an address downtown for a startup lawyer, which you pin beside your permit deadlines.',
    vary: [
      {
        when: { k: 'met', who: 'tomas' },
        prose:
          'Priya leaves the advisor contract unsigned, though she still hands you a single handwritten page titled THINGS THAT WILL KILL YOU FIRST. “Take this for free so you survive long enough to hire me,” she says. Tomás already handled your legal paperwork, leaving permits, insurance, and the deputy commissioner on the page. You pin the notes above your workbench anyway, because honest advice from a veteran operator is hard to find.',
      },
      {
        when: { k: 'seen', scene: 'h_b_container' },
        prose:
          'Priya leaves the advisor contract unsigned, though she still hands you a single handwritten page titled THINGS THAT WILL KILL YOU FIRST. “Take this for free so you survive long enough to hire me,” she says. The list names permits, insurance, and the deputy commissioner, with PAPERWORK underlined twice at the top. You glance at the downloaded templates in your drawer, pin her notes above the workbench, and get back to work on your flight plans.',
      },
    ],
    choices: [{ label: 'Continue', effects: [], goto: 'h_b_container' }],
  },
  {
    id: 'h_b_priya_alone',
    ambience: 'night',
    place: 'THE GARAGE',
    art: 'world_alone_night',
    kind: 'bridge',
    title: 'DOING IT ALONE',
    prose:
      'Working without an advisor means handling every detail yourself, from late-night incorporation forms to insurance rules and supplier agreements. By Thursday, you have signed eleven pages of paperwork and barely understood seven of them. When you try to order motor parts, the vendor portal rejects your homemade contract and flashes a blunt error: GET A LAWYER. Everyone you ask recommends the same downtown attorney, so you write his address on your whiteboard next to this week’s test schedule.',
    vary: [
      {
        when: { k: 'met', who: 'tomas' },
        prose:
          'Working without an advisor means handling every operational detail yourself, from late-night permit filings to insurance questions and vendor onboarding. Your parts supplier takes three days to review Tomás’s standard contract, then approves your account without trouble. Your legal foundation is solid, while permits, batteries, and local flight tests remain entirely on your shoulders.',
      },
      {
        when: { k: 'seen', scene: 'h_b_container' },
        prose:
          'Working without an advisor means handling every detail yourself, from late-night incorporation forms to insurance rules and supplier agreements. By Thursday, your downloaded templates have drawn two rejections from parts vendors and cost you half a week of work. You patch the missing clauses by hand, resubmit the purchase order, and turn back to the flight deadlines written on your whiteboard.',
      },
    ],
    choices: [{ label: 'Continue', effects: [], goto: 'h_b_container' }],
  },
  {
    id: 'h_b_papered',
    ambience: 'office',
    art: 'world_signing',
    kind: 'bridge',
    title: 'REAL ON PAPER',
    prose:
      'The legal packet arrives three days later with sticky tabs marking every signature line. Inside are your corporate charter, company bylaws, the invention assignment giving HYPERCHUTE ownership of your hardware, and a standard stock option plan. Spending $18,000 on paperwork feels dull, though Tomás insists it is the smartest money you will spend all year. “Nobody calls me when things go smoothly,” he says before leaving. He adds one free tip at the door: “Paperwork protects you from lawsuits, and you still need an experienced operator who knows real freight.”',
    choices: [{ label: 'Continue', effects: [] }],
  },
  {
    id: 'h_b_rolodex',
    ambience: 'office',
    accent: 'street',
    art: 'tomas_rolodex',
    kind: 'bridge',
    title: 'TOMÁS OPENS HIS CONTACTS',
    speaker: 'tomas',
    prose:
      'Your one percent equity grant pays off right away. Tomás sends over introductions every couple of days: an insurance broker who understands aerial delivery, a local machine shop with open capacity, and an expensive permit consultant. Near the end of the week, he mentions one more name casually. “An angel investor named June Park has been asking about your delivery tube in the Flats,” he says. “If she shows up, stand firm on your terms.”',
    choices: [{ label: 'Continue', effects: [] }],
  },
  {
    id: 'h_b_diy',
    ambience: 'night',
    place: 'THE GARAGE',
    art: 'world_diy_legal',
    kind: 'bridge',
    title: 'PROBABLY FINE',
    prose:
      'You download free incorporation templates from three different websites and combine them at 3 a.m. using find-and-replace. You sign pages referencing Delaware corporate law that you barely understand. By Friday, the state database lists HYPERCHUTE as an active company with all filing fees paid. Even so, you know there could be a hidden mistake buried in those forms that will hurt you later.',
    choices: [{ label: 'Continue', effects: [] }],
  },
  {
    id: 'h_b_appeal_prep',
    ambience: 'night',
    place: 'THE GARAGE',
    art: 'world_appeal_doc',
    kind: 'bridge',
    title: 'FORTY PAGES OF TEST DATA',
    prose:
      'You run two hundred tethered test drops over six days and record every metric, including descent speed, wind gusts, mechanical failures, and every design fix afterward. By page thirty, your report reads like real engineering documentation backed by hard numbers. A few days later, the city mails your hearing notice for Room 4-B.',
    choices: [{ label: 'Continue', effects: [] }],
  },
  {
    id: 'h_b_rogue_nights',
    ambience: 'night',
    place: 'THE FLATS',
    accent: 'wind',
    art: 'world_dawn_flights',
    kind: 'bridge',
    title: 'DAWN FLIGHTS',
    prose:
      'You set strict rules for your unlicensed flights: run only at sunrise, stay on your own block, collect signed waivers, and mount catch-nets on every participating porch. Neighbors who joined the test start leaving their porch lights on for the 6 a.m. delivery run. On Thursday morning, a government van drives slowly past the building, and everyone on the street pretends to ignore it.',
    choices: [{ label: 'Continue', effects: [], goto: 'h_first_drops_rogue' }],
  },
  {
    id: 'h_b_corridor_granted',
    ambience: 'street',
    accent: 'wind',
    art: 'world_corridor_map',
    kind: 'bridge',
    title: 'APPROVED AIRSPACE',
    prose:
      'The permit arrives as a signed map file granting one flight corridor two hundred feet up across your block and four neighboring streets. You print the map and pin it above the workbench to mark the first legal airspace approved for HYPERCHUTE. At the bottom, the order reads OPERATIONS MAY COMMENCE UPON RECEIPT. Once the packs top off tonight, you can start real deliveries tomorrow morning.',
    choices: [{ label: 'Continue', effects: [], goto: 'h_first_drops_clean' }],
  },
  {
    id: 'h_b_first_corridor',
    ambience: 'hearing',
    art: 'world_certificate',
    kind: 'bridge',
    title: 'STAMPED AND APPROVED',
    prose:
      'The flight certificate arrives by email first, followed by a paper copy in the mail with an official raised seal. You are approved for one flight corridor two hundred feet above ground, and renewal depends on safe operations and clean logs. Your first legal delivery is scheduled for Tuesday morning at Mrs. Delgado’s house, right after she signed the porch-sleeve consent form.',
    choices: [{ label: 'Continue', effects: [], goto: 'h_first_drops_clean' }],
  },
  {
    id: 'h_b_wired',
    ambience: 'garage',
    art: 'world_wire',
    kind: 'bridge',
    title: 'CASH IN THE BANK',
    prose:
      'Once the wire arrives, you pay three months of rent up front, buy higher-grade electrical connectors, and reserve time at a local machine shop. June sends one simple rule as your new investor: “Monthly numbers, and no surprises.” You tape her note above the workbench. Having funding solves your immediate cash crunch, and now your main job is keeping spending disciplined while you grow.',
    choices: [{ label: 'Continue', effects: [] }],
  },
  {
    id: 'h_b_bootstrap',
    ambience: 'night',
    place: 'THE GARAGE',
    art: 'world_ramen_math',
    kind: 'bridge',
    title: 'BOOTSTRAPPING',
    prose:
      'Staying independent means tracking every dollar you spend. You write your weekly budget on the whiteboard to see how many paid drops it takes to cover parts, power, and rent. Every week is a simple math test: customer revenue has to grow faster than your expenses. June’s business card stays face up on your workbench in case you ever need outside capital.',
    choices: [{ label: 'Continue', effects: [] }],
  },
  {
    id: 'h_b_scale_strain',
    ambience: 'garage',
    accent: 'street',
    art: 'world_jitter',
    kind: 'bridge',
    title: 'ROUGH LANDINGS',
    prose:
      'Real customer deliveries turn out harder than your roof tests. Wind coming off Mrs. Delgado’s roof pushes the shuttle off course, her porch catch-sleeve loosens, and your control software reacts too slowly to steady the drop. Delivery forty-one lands hard enough to bruise a box of pears. After reading the flight logs past midnight, you accept reality: your waitlist is growing, your landings are getting worse, and you need to hire a stronger controls engineer.',
    choices: [{ label: 'Continue', effects: [], goto: 'h_sofia_hire' }],
  },
  {
    id: 'h_b_grey_strain',
    ambience: 'garage',
    accent: 'wind',
    art: 'world_grey_margin',
    kind: 'bridge',
    title: 'NO ROOM FOR ERROR',
    prose:
      'Flying without a permit means a single bad drop on the wrong porch could put HYPERCHUTE in the news and shut you down. Even on cautious runs, your shuttle shakes in crosswinds because the landing code reacts too late. Sitting on the stairs at midnight reviewing flight logs, you realize you cannot fix this software on your own. You need an expert safety engineer before a gust causes a real accident.',
    choices: [{ label: 'Continue', effects: [], goto: 'h_sofia_hire' }],
  },
  {
    id: 'h_b_sofia_settled',
    ambience: 'garage',
    art: 'world_sofia_landing',
    kind: 'bridge',
    title: 'STEADY LANDINGS',
    prose:
      'In her first week, Sofia rewrites the landing controller from scratch and labels her code updates with blunt notes like “fixed” and “do not touch.” The shuttle stops oscillating in wind gusts, and hard landings disappear from your daily logs. She builds a foam crash-test rig in the corner with one rule: ask before touching her equipment. Late that night, a black sedan parks across the street for twenty minutes before driving away. People outside the neighborhood are starting to pay attention.',
    choices: [{ label: 'Continue', effects: [] }],
  },
  {
    id: 'h_b_after_vale',
    ambience: 'street',
    accent: 'corp',
    art: 'world_vale_card',
    kind: 'bridge',
    title: 'ON MERIDIAN’S RADAR',
    prose:
      'You leave Marcus Vale’s card on the workbench for a day, then pin it to your corkboard as a reminder. MERIDIAN officially knows what you are building, and its logistics division spends more in one morning than your entire annual budget. Whether Marcus came to scout you, intimidate you, or explore a future buyout, the conclusion is the same: a major rival is watching, so you need to move faster.',
    choices: [{ label: 'Continue', effects: [] }],
  },
  {
    id: 'h_b_after_nadia',
    ambience: 'garage',
    art: 'nadia_notebook',
    kind: 'bridge',
    title: 'IN HER NOTEBOOK',
    prose:
      'Reporters leave the building and keep the story on file. Nadia now has a draft profile of you and HYPERCHUTE ready for the next time aerial delivery makes local news, and in this city that moment always comes. Even before anything prints, the meeting was useful. Hearing your company questioned by a sharp reporter showed you exactly which weak spots outsiders notice first.',
    choices: [{ label: 'Continue', effects: [] }],
  },
]
