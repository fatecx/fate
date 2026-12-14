import type { SceneDef } from '../schema'

/**
 * HYPERCHUTE — the survival register. Scenes gated behind low runway and
 * arrears: the game only speaks this language when the money is dying.
 * Drawn from a real founder's early years. Prosperous runs never see these.
 */
export const SURVIVAL: readonly SceneDef[] = [
  {
    id: 'h_sublet',
    ambience: 'garage',
    accent: 'warehouse',
    mood: 'dread',
    art: 'world_sublet',
    title: 'HALF A GARAGE',
    when: {
      k: 'all',
      of: [
        { k: 'runway', cmp: 'lt', v: 6 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true } },
      ],
    },
    weight: 3,
    leadIn:
      'Rent is due Friday, and your bank balance is dangerously low. While you are going over the bills, a man from a nearby vinyl-cutting shop knocks on the door. He just lost his lease and asks if you know anyone with extra space.',
    prose:
      'You have extra space right here. Renting out half the garage would cover your lease and keep the lights on. He offers to pay the full quarter up front in cash today. He glances up at your shuttle hanging from the ceiling. “Is that thing safe?” he asks. Before you can answer, he shrugs and says it is safer than his old landlord, then pulls out his checkbook.',
    choices: [
      {
        label: 'Sublet half the garage for cash today.',
        effects: [
          { e: 'treasury', d: 9000 },
          { e: 'burn', d: -400 },
          { e: 'stress', d: 3 },
          { e: 'flag', scope: 'company', key: 'subletter', v: true },
        ],
        result:
          'By Monday, a loud vinyl cutter runs right under Shuttle One, and your new tenant’s coffee mug sits on your workbench. The space is cramped, though your rent is fully covered. Mrs. Delgado approves of the deal and brings him a potted plant.',
      },
      {
        label: 'Keep the whole garage and find rent elsewhere.',
        effects: [{ e: 'stress', d: 4 }],
        result:
          'You turn him down and keep the entire garage to yourself. You spend the next week sorting through equipment to see what you can sell to make rent.',
      },
    ],
  },
  {
    id: 'h_fare',
    ambience: 'street',
    accent: 'crowd',
    mood: 'dread',
    art: 'world_fare',
    title: 'THE FARE',
    when: {
      k: 'all',
      of: [
        { k: 'runway', cmp: 'lt', v: 4 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true } },
      ],
    },
    weight: 3,
    leadIn:
      'An angel investor across town from Priya’s contact list gives you thirty minutes on Thursday. That meeting could save the company, though your transit card and wallet are both empty.',
    prose:
      'You put on your only good suit and your tight dress shoes. At the train station turnstile, you pat your pockets, look frustrated, and act like you left your wallet at home. The station attendant sees your suit and waves you straight through the gate.',
    choices: [
      {
        label: 'Walk through the gate without paying the fare.',
        effects: [
          { e: 'treasury', d: 30000 },
          { e: 'stress', d: 4 },
          { e: 'score', d: 1 },
          { e: 'flag', scope: 'company', key: 'fare_blagged', v: true },
        ],
        result:
          'The attendant buzzes you through. Forty minutes later, you pitch the investor with total urgency and walk out with a thirty-thousand-dollar check. On the way home, you buy a loaded transit card for a kid waiting at the station.',
      },
      {
        label: 'Walk ninety minutes each way and pay nothing.',
        effects: [
          { e: 'treasury', d: 25000 },
          { e: 'stress', d: 6 },
          { e: 'flag', scope: 'company', key: 'fare_walked', v: true },
        ],
        result:
          'You show up sweaty with dust on your dress shoes and close a twenty-five-thousand-dollar check from an investor who hates late arrivals. Your feet ache for the rest of the week.',
      },
      {
        label: 'Ask Mrs. Delgado to lend you train fare.',
        effects: [
          { e: 'treasury', d: 30000 },
          { e: 'rel', who: 'marisol', aff: 1 },
          { e: 'stress', d: 2 },
        ],
        result:
          'She hands you a laminated senior transit pass with a photo of her retired neighbor Maria. “She won’t mind,” Mrs. Delgado says. You close the thirty-thousand-dollar check and return her pass with a full fare card taped to it.',
      },
    ],
  },
  {
    id: 'h_last_fifteen',
    ambience: 'garage',
    accent: 'night',
    mood: 'dread',
    art: 'world_fifteen',
    title: 'FIFTEEN DOLLARS',
    landmark: true,
    when: { k: 'treasury', cmp: 'lt', v: 0 },
    weight: 4,
    leadIn:
      'Once your bank account drops below zero, every dollar counts. The garage electric meter only runs when you feed it coins, and you are hungry. All the cash you have left is fifteen dollars.',
    prose:
      'You lay the fifteen dollars on the workbench and do the math. That cash buys either one week of electricity for the garage or one week of groceries for yourself. The shuttle needs power on the bench, and you need food. You stand there holding the money while trying to pick which one comes first.',
    choices: [
      {
        label: 'Pay the electric meter and work hungry.',
        effects: [
          { e: 'stress', d: 5 },
          { e: 'score', d: 2 },
          { e: 'flag', scope: 'company', key: 'chose_the_meter', v: true },
        ],
        result:
          'The workbench stays powered for seven more days. You work through the week dizzy and hungry, eating plain pasta and drinking tap water while you finish the wiring.',
      },
      {
        label: 'Buy groceries and work on paper this week.',
        effects: [
          { e: 'stress', d: -3 },
          { e: 'flag', scope: 'company', key: 'chose_the_food', v: true },
        ],
        result:
          'You buy rice, eggs, and tomatoes and eat a real meal. The workbench stays dark for a week while you sketch designs on paper using light from the laundromat stairwell. Mrs. Delgado leaves the stairwell light on for you without saying a word.',
      },
    ],
  },
  {
    id: 'h_plastic',
    ambience: 'night',
    place: 'THE KITCHEN TABLE',
    mood: 'dread',
    art: 'world_plastic',
    title: 'CREDIT CARDS',
    when: {
      k: 'all',
      of: [
        { k: 'runway', cmp: 'lt', v: 8 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'maxed_cards', cmp: 'eq', v: true } },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true } },
      ],
    },
    weight: 2,
    leadIn:
      'Three envelopes arrive in the mail during the same week, each holding a new credit card you applied for months ago. Combined, the limits barely equal the price of a used car, though with under eight weeks of runway, that cash looks huge.',
    prose:
      'People with comfortable savings call credit card debt reckless, while founders facing payroll on Friday understand the trap. The deal is simple and harsh. You can pull twenty-five thousand dollars across all three cards at terrible interest rates, and it is the only money available today.',
    choices: [
      {
        label: 'Max out all three credit cards for $25,000.',
        effects: [
          { e: 'treasury', d: 25000 },
          { e: 'burn', d: 350 },
          { e: 'stress', d: 4 },
          { e: 'flag', scope: 'company', key: 'maxed_cards', v: true },
        ],
        result:
          'Three card charges ruin your personal credit score and keep the company alive. High interest charges start piling up immediately, and you tape the maxed-out cards to the garage wall so you never forget the cost.',
      },
      {
        label: 'Cut up the cards and refuse the debt.',
        effects: [
          { e: 'stress', d: 2 },
          { e: 'flag', scope: 'company', key: 'maxed_cards', v: true },
        ],
        result:
          'You cut all three cards in half with scissors and throw them in the trash. Your cash shortage stays just as bad, though at least you are not buried in personal credit card debt.',
      },
    ],
  },

  // ---- the ghost check — signed at a coffee shop, dead by a job change --------
  {
    id: 'h_b_coffee_shop',
    ambience: 'cafe',
    accent: 'street',
    art: 'world_coffee_shop',
    kind: 'bridge',
    title: 'THE COFFEE SHOP',
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 10 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true } },
      ],
    },
    weight: 2,
    leadIn:
      'An introduction lands in your inbox from Elliot Vance, the president of ATLAS Retail. He wants to meet at a local coffee shop in the Flats.',
    prose:
      'The small coffee shop is four blocks from your garage, with fogged-up windows and one open table by the front glass. From the sidewalk, you spot Vance sitting inside with his coat off and a napkin covered in sketches of delivery routes. A black town car sits idling at the curb outside while you pull the front door open and head in.',
    choices: [{ label: 'Continue', effects: [], goto: 'h_ghost_check' }],
  },
  {
    id: 'h_ghost_check',
    ambience: 'cafe',
    title: 'SIGNED OVER COFFEE',
    speaker: 'vance',
    leadIn: 'He stands up to shake your hand before you even reach his table, drawing looks from half the room.',
    prose:
      'In person, he is sharper and warmer than in his conference videos. He asks smart questions about your numbers and checks your neighborhood corridor plan from memory. Between coffee refills, he makes a direct offer. “I’m in for two hundred and fifty thousand,” he says. “My own personal money, separate from ATLAS.” He signs the investment papers right on the table and shakes your hand. “The wire will hit within the month,” he promises while the nearby tables pretend they are not listening.',
    choices: [
      {
        label: 'Count on the wire and start hiring tonight.',
        effects: [
          { e: 'meet', who: 'vance' },
          { e: 'stress', d: -3 },
          { e: 'burn', d: 800 },
          { e: 'flag', scope: 'company', key: 'ghost_signed', v: true },
          { e: 'flag', scope: 'company', key: 'ghost_spent', v: true },
        ],
        result:
          'You post two job openings before leaving the shop. His signature is on the contract, witnesses watched him sign, and you assume the money is guaranteed.',
      },
      {
        label: 'File the papers and wait for the wire.',
        effects: [
          { e: 'meet', who: 'vance' },
          { e: 'stress', d: 2 },
          { e: 'score', d: 1 },
          { e: 'flag', scope: 'company', key: 'ghost_signed', v: true },
        ],
        result:
          'You lock the signed paperwork in a folder and refuse to hire anyone until the cash lands in your account. You only tell Priya, who nods and gives you one rule: “Celebrate after the wire clears.”',
      },
    ],
  },
  {
    id: 'h_ghost_dies_spent',
    ambience: 'night',
    place: 'HYPERCHUTE HQ',
    mood: 'dread',
    art: 'world_ghost_wire',
    title: 'THE CANCELED WIRE',
    priority: true,
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'ghost_spent', cmp: 'eq', v: true },
        { k: 'age', cmp: 'gte', v: 15 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'ghost_dead', cmp: 'eq', v: true } },
      ],
    },
    leadIn:
      'Elliot Vance’s two-hundred-and-fifty-thousand-dollar wire is now three weeks late. In week one, his office said legal was reviewing it. In week two, they stopped replying. In week three, his assistant sent one stiff line promising a call.',
    prose:
      'Elliot finally calls on Tuesday from his personal cell phone. “I owe you the truth,” he says. He is leaving ATLAS for a bigger executive job at a rival company, and his new employer bans him from making personal startup investments. The entire deal is canceled. You have two new hires starting Monday morning, and the money you promised to pay them is gone.',
    choices: [
      {
        label: 'Call both new hires tonight and rescind offers.',
        effects: [
          { e: 'burn', d: -800 },
          { e: 'stress', d: 8 },
          { e: 'rep', d: -1 },
          { e: 'flag', scope: 'company', key: 'ghost_dead', v: true },
        ],
        result:
          'You make two awful phone calls and cancel both start dates. Your weekly burn drops back to a survivable level, and you learn a hard rule for the rest of your career: money only counts after it hits the bank.',
      },
      {
        label: 'Keep both hires and find the money elsewhere.',
        effects: [
          { e: 'stress', d: 10 },
          { e: 'score', d: 2 },
          { e: 'rel', who: 'priya', resp: 2 },
          { e: 'flag', scope: 'company', key: 'ghost_dead', v: true },
        ],
        result:
          'Both hires start Monday without knowing how close you came to letting them go. Priya finds out anyway and quietly respects your choice. Her very next introduction is to an investor who actually wires money on time.',
      },
    ],
  },
  {
    id: 'h_ghost_dies_clean',
    ambience: 'night',
    place: 'HYPERCHUTE HQ',
    mood: 'aftermath',
    art: 'world_ghost_wire',
    title: 'THE CANCELED WIRE',
    priority: true,
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'ghost_signed', cmp: 'eq', v: true },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'ghost_spent', cmp: 'eq', v: true } },
        { k: 'age', cmp: 'gte', v: 15 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'ghost_dead', cmp: 'eq', v: true } },
      ],
    },
    leadIn:
      'Elliot Vance’s two-hundred-and-fifty-thousand-dollar wire is three weeks late. After a week of legal excuses and a week of silence, a call comes in from a personal phone number outside ATLAS.',
    prose:
      '“I owe you the truth,” Elliot says. He is leaving ATLAS for a rival company whose strict rules forbid his personal investments, including the deal he signed with you. He apologizes twice and sounds genuinely sorry. You hang up feeling disappointed, though your budget is completely safe because you refused to spend money before it arrived.',
    choices: [
      {
        label: 'Thank him for telling you and part cleanly.',
        effects: [
          { e: 'rel', who: 'vance', aff: 1, resp: 1 },
          { e: 'stress', d: 3 },
          { e: 'score', d: 1 },
          { e: 'flag', scope: 'company', key: 'ghost_dead', v: true },
        ],
        result:
          'He appreciates that you stayed calm and professional. Elliot moves through big retail jobs every few years with fresh budgets, and he puts your name in his private folder marked SOMEDAY, PROPERLY.',
      },
      {
        label: 'Tell him how badly his broken deal hurt.',
        effects: [
          { e: 'rel', who: 'vance', standing: 'hostile', aff: -2 },
          { e: 'stress', d: 1 },
          { e: 'flag', scope: 'company', key: 'ghost_dead', v: true },
        ],
        result:
          'Telling him off feels satisfying during the phone call. It also ruins the relationship and closes off any future help or introductions he might have given you later.',
      },
    ],
  },
]
