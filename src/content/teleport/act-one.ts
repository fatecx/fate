import type { SceneDef } from '../schema'

/**
 * TELEPORT — Act One: THE PACT AND THE EXPO.
 * Three founders, one thesis, and every dollar in the world bet on a booth.
 */
export const ACT_ONE: readonly SceneDef[] = [
  {
    id: 't_entry',
    ambience: 'hangar',
    foley: 'door',
    landmark: true,
    art: 'world_cape_hangar',
    title: 'THE MAN WITH THE THESIS',
    speaker: 'farrokh',
    leadIn:
      'You leased an empty hangar near Cape Canaveral without seeing it first. After your last company ended, you finally have room to build something new.',
    prose:
      'Dr. Omid Farrokh arrives with a cardboard box of bound papers and skips the small talk. He spent nine years at NASA trying to fund one system: a ring of relay satellites that passes a signal around the Moon and cuts a round trip to 2.6 seconds. “Everyone called the market science fiction,” he says, setting the box on your table. “Then you flew parcels over a neighborhood nobody wanted to serve. I want my work built with my name on it beside someone who actually ships. I read everything about you, including your bad quarter.” He slides over the top printout. On the cover, he wrote: A BODY ON THE MOON, A CHAIR ON EARTH.',
    choices: [
      {
        label: 'Shake his hand and build it together',
        effects: [
          { e: 'meet', who: 'farrokh' },
          { e: 'rel', who: 'farrokh', aff: 2, resp: 2 },
          { e: 'score', d: 1 },
        ],
        goto: 't_pact',
        result:
          'He shakes your hand firmly. “Good,” he says. “Now we need to have the hard conversation before lawyers get involved.”',
      },
      {
        label: 'Question his math for an hour first',
        effects: [
          { e: 'meet', who: 'farrokh' },
          { e: 'rel', who: 'farrokh', resp: 3 },
          { e: 'stress', d: 2 },
        ],
        goto: 't_pact',
        result:
          'You push him on signal strength, satellite handovers, and station-keeping fuel. He answers every question cleanly and fills the whole whiteboard. By the end of the hour, he is smiling.',
      },
      {
        label: 'Tell him you wanted to build alone',
        effects: [
          { e: 'meet', who: 'farrokh' },
          { e: 'rel', who: 'farrokh', aff: -1, resp: 1 },
          { e: 'stress', d: 1 },
        ],
        goto: 't_pact',
        result:
          '“I know,” he says calmly. “Hyperchute was yours alone. This company needs deep orbital physics, and you need me to build it.” You look at the cover page again and know he is right.',
      },
    ],
  },
  {
    id: 't_pact',
    mood: 'negotiate',
    ambience: 'hangar',
    landmark: true,
    stakes: 'reckoning',
    title: 'THE SPLIT',
    speaker: 'farrokh',
    leadIn:
      'Before lawyers draft anything, Omid wants the ownership split settled in plain terms. He wants to know who owns what and who makes the final call.',
    prose:
      'Omid writes three equity splits on a yellow legal pad. “Fifty-fifty means equal partners. Sixty-forty means you run the company and my life’s work sits inside it. Anything lower,” he taps the third line, “makes me an employee with a fancy title, and we should admit that out loud.” He sets the pen between you. “I invented the relay chain. You know how to keep a company alive. Circle the split that fits. I will sign it, and I will remember it.”',
    choices: [
      {
        label: 'Split the company fifty-fifty as equal partners',
        foley: 'pen',
        effects: [
          { e: 'stake', who: 'farrokh', d: 50 },
          { e: 'rel', who: 'farrokh', aff: 3, resp: 2 },
          { e: 'flag', scope: 'company', key: 'pact_even', v: true },
          { e: 'score', d: 1 },
        ],
        goto: 't_b_first_night',
        result:
          'He signs right away. Then he writes the date on the corner of the page, tears it off, and hands it to you. “Keep that for when things get tough,” he says.',
      },
      {
        label: 'Take sixty-forty so someone breaks ties',
        foley: 'pen',
        effects: [
          { e: 'stake', who: 'farrokh', d: 40 },
          { e: 'rel', who: 'farrokh', resp: 1 },
          { e: 'flag', scope: 'company', key: 'pact_sixty', v: true },
        ],
        goto: 't_b_first_night',
        result:
          '“Sixty-forty,” he repeats, and signs the sheet. “For the record, I would have taken fifty-five.” He smiles once, then folds his copy and puts it in his pocket.',
      },
      {
        label: 'Offer seventy-thirty as a standard technical split',
        foley: 'pen',
        effects: [
          { e: 'stake', who: 'farrokh', d: 30 },
          { e: 'rel', who: 'farrokh', aff: -2, resp: -1 },
          { e: 'flag', scope: 'company', key: 'pact_lopsided', v: true },
        ],
        goto: 't_b_first_night',
        result:
          'He pauses, signs the paper, and folds his copy neatly. “Standard technical split,” he says. “I spent nine years learning what people think my work is worth.” He stays polite all afternoon, and the warmth leaves the room.',
      },
    ],
  },
  {
    id: 't_b_first_night',
    ambience: 'night',
    place: 'THE HANGAR',
    kind: 'bridge',
    art: 'world_hangar_night',
    title: 'TWO CHAIRS, ONE HANGAR',
    prose:
      'The incorporation papers file at 11 p.m. TELEPORT, INC. now exists on paper with two signatures, a hangar lease, and a cardboard box of orbital math. Omid stays late and lines up his printouts neatly on a steel shelf. Outside, a HALCYON rocket lifts off from a pad eleven miles south. You see the bright flash first, and the sound hits the roof several seconds later because sound travels slowly across that distance. Neither of you speaks. That short delay is the whole problem your company exists to solve.',
    choices: [{ label: 'Continue', effects: [], goto: 't_june_condition' }],
  },
  {
    id: 't_june_condition',
    mood: 'negotiate',
    ambience: 'cafe',
    foley: 'phone',
    landmark: true,
    art: 'world_june_condition',
    title: 'JUNE’S CONDITION',
    speaker: 'june',
    leadIn:
      'June Park calls right after your incorporation papers go through. Two days later she flies to the Cape, picks a diner by the causeway, and brings a closed folder.',
    prose:
      'June listens to your full pitch, then opens the folder and slides a drafted seed term sheet across the table. “Six hundred and fifty thousand dollars,” she says. “I have one condition. The money comes with me.” The second page lists her as Chief Financial Officer. “I wrote eleven angel checks and watched other people build. Before I had money, I ran operations for nine years, and that is what I am best at. I want to be your third founder.” For the first time since you met her, June looks nervous.',
    choices: [
      {
        label: 'Make June your third founder and CFO',
        foley: 'pen',
        effects: [
          { e: 'treasury', d: 650000 },
          { e: 'stake', who: 'june', d: 12 },
          { e: 'rel', who: 'june', aff: 3, resp: 2 },
          { e: 'burn', d: 1500 },
          { e: 'flag', scope: 'company', key: 'june_seat', v: true },
          { e: 'score', d: 1 },
        ],
        goto: 't_b_warroom',
        result:
          'She lets out a long breath and smiles. By Friday she has a desk in the hangar, a working payroll system, and a weekly spreadsheet titled WAYS WE DIE that she sends to all three founders.',
      },
      {
        label: 'Take her money and keep her an angel',
        effects: [
          { e: 'treasury', d: 400000 },
          { e: 'stake', who: 'june', d: 9 },
          { e: 'rel', who: 'june', aff: -2, resp: 0 },
          { e: 'stress', d: 2 },
          { e: 'flag', scope: 'company', key: 'june_angel', v: true },
        ],
        goto: 't_b_warroom',
        result:
          'She handles the refusal calmly. She lowers the check to $400,000, wires it the same day, and wishes you luck. After that, her messages turn formal and arrive during office hours full of hard questions.',
      },
      {
        label: 'Turn down all investors for now',
        effects: [
          { e: 'rel', who: 'june', resp: 1, aff: -1 },
          { e: 'stress', d: 4 },
          { e: 'flag', scope: 'company', key: 'june_refused', v: true },
        ],
        goto: 't_b_warroom',
        result:
          '“Bootstrapping a space company,” she says. “That is either your smartest call or your worst.” She pays for lunch and leaves the folder behind. “Call me when the bills get big.”',
      },
    ],
  },
  {
    id: 't_b_warroom',
    ambience: 'mission',
    kind: 'bridge',
    art: 'world_warroom',
    title: 'THE MAP OF EVERYTHING',
    prose:
      'Omid takes over the back wall of the hangar and builds what he calls the map of everything. He draws lunar flight paths in chalk, places magnets for relay satellites, and tapes new cost charts over old ones. In the center he pins two photos: the gray Moon nearby, and red Mars much farther away. All week, every meeting turns back into an argument over those two photos. On Friday, Omid calls a one-hour founders-only meeting and closes the door.',
    choices: [{ label: 'Continue', effects: [], goto: 't_moon_v_mars' }],
  },
  {
    id: 't_moon_v_mars',
    ambience: 'mission',
    landmark: true,
    stakes: 'reckoning',
    art: 'world_moon_v_mars',
    title: 'MOON VERSUS MARS',
    speaker: 'farrokh',
    leadIn:
      'The door closes, and the debate you put off all week is now on the table. This meeting decides which world TELEPORT serves first.',
    prose:
      'Omid argues for Mars first. “The Moon is just a demo. Mars is the real mission. A four-to-twenty-four-minute signal delay is a problem worth a lifetime.” He originally designed the relay chain for Mars, and everyone in space knows it. The budget charts on the wall tell a harder truth. Mars is ten years and a billion dollars away. The Moon already has bases, contracts, tourists, and a 2.6-second delay you can sell today. Omid looks at you. “You break the tie,” he says quietly. “Make the call.”',
    vary: [
      {
        when: { k: 'flag', scope: 'company', key: 'june_seat', cmp: 'eq', v: true },
        prose:
          'Omid argues for Mars first. “The Moon is just a demo. Mars is the real mission. A four-to-twenty-four-minute signal delay is a problem worth a lifetime.” He originally designed the relay chain for Mars, and everyone in space knows it. The budget charts on the wall tell a harder truth. Mars is ten years and a billion dollars away. The Moon already has bases, contracts, tourists, and a 2.6-second delay you can sell today. June says it plainly: “Mars is a dream. The Moon is a real business.” Omid looks at you. “You break the tie,” he says quietly. “Make the call.”',
      },
    ],
    choices: [
      {
        label: 'Start with the Moon, promise Mars in writing',
        effects: [
          { e: 'rel', who: 'farrokh', resp: 2, aff: 1 },
          { e: 'flag', scope: 'company', key: 'mars_promised', v: true },
          { e: 'score', d: 1 },
        ],
        goto: 't_b_moon_won',
        result:
          'You write under the Mars photo, dated and signed: MARS, WHEN THE MOON PAYS FOR IT. Omid reads it twice. “Then I will build a Moon business that earns us Mars,” he says.',
      },
      {
        label: 'Commit to the Moon and drop Mars',
        effects: [
          { e: 'rel', who: 'farrokh', aff: -2, resp: -1 },
          { e: 'rel', who: 'june', resp: 2 },
          { e: 'flag', scope: 'company', key: 'mars_killed', v: true },
        ],
        goto: 't_b_moon_won',
        result:
          'You take the Mars photo off the wall yourself. Omid nods, says “Understood,” and works in silence the rest of the day. The next morning, the photo is missing from the trash can.',
      },
      {
        label: 'Focus on the Moon, fund one small Mars bench',
        effects: [
          { e: 'burn', d: 2500 },
          { e: 'rel', who: 'farrokh', aff: 3 },
          { e: 'stress', d: 2 },
          { e: 'flag', scope: 'company', key: 'mars_bench', v: true },
        ],
        goto: 't_b_moon_won',
        result:
          'You assign one bench and one junior engineer to run Mars simulations at night on spare servers. It is small, and Omid protects it carefully. The cost is low enough that nobody complains right away.',
      },
    ],
  },
  {
    id: 't_b_moon_won',
    ambience: 'hangar',
    kind: 'bridge',
    art: 'world_moon_won',
    title: 'THE COMPANY THE HOUR BUILT',
    prose:
      'The decision holds, and the wall map is redrawn around the Moon. The company plan is simpler now: relay satellites in lunar orbit, robot bodies at the south pole, and a control chair on Earth. Every few days another company’s rocket launches down the coast while your rent and payroll bills keep arriving. Next, TELEPORT needs robot hardware tough enough to work in space. The best machinist you know runs his shop an hour north in Fresno.',
    choices: [{ label: 'Continue', effects: [], goto: 't_ray_bodies' }],
  },
  {
    id: 't_ray_bodies',
    ambience: 'warehouse',
    title: 'THE ONLY HANDS IN TOWN',
    speaker: 'ray',
    leadIn:
      'Ray Freres moved his machine shop twice since Hyperchute, yet his setup looks the same. His handwritten ledger still sits by the register, and he still finishes jobs early.',
    prose:
      'Ray reads your spec sheet once. You need three prototype robot bodies that handle sharp moon dust, 300-degree temperature swings, and clumsy tourist operators. “Everyone wants to build for space now,” he says. “Space is just harsh weather.” His price is direct: $120,000 for space-grade parts and three prototype builds. “Pay cash up front and I start Monday. Ask for payment terms and you wait behind my paying clients. I remember how you paid last time, and my ledger does too.”',
    choices: [
      {
        label: 'Pay $120,000 cash up front to start Monday',
        requires: { k: 'treasury', cmp: 'gte', v: 120000 },
        foley: 'pen',
        effects: [
          { e: 'treasury', d: -120000 },
          { e: 'rel', who: 'ray', resp: 2 },
          { e: 'flag', scope: 'company', key: 'bodies_early', v: true },
        ],
        goto: 't_b_bodies_started',
        result:
          'Ray initials his ledger in front of you and nods once. His crew puts the first frame on the workbench before your wire even clears.',
      },
      {
        label: 'Pay $60,000 now and the rest on delivery',
        requires: { k: 'treasury', cmp: 'gte', v: 60000 },
        effects: [
          { e: 'treasury', d: -60000 },
          { e: 'flag', scope: 'company', key: 'bodies_terms', v: true },
          { e: 'stress', d: 2 },
        ],
        goto: 't_b_bodies_started',
        result:
          '“Half works,” he says, and puts your order behind a satellite bracket job and a defense contract. You will get your robot bodies, just on his schedule.',
      },
      {
        label: 'Build the robot bodies yourself in-house',
        effects: [
          { e: 'burn', d: 3000 },
          { e: 'stress', d: 5 },
          { e: 'flag', scope: 'company', key: 'bodies_diy', v: true },
        ],
        goto: 't_b_bodies_started',
        result:
          'Ray shrugs and closes his ledger. You hire two machinists and buy a milling machine for the hangar. The shop starts building parts fast and spending cash even faster.',
      },
    ],
  },
  {
    id: 't_b_bodies_started',
    ambience: 'cleanroom',
    kind: 'bridge',
    art: 'world_first_body',
    title: 'SOMETHING WITH HANDS',
    prose:
      'Six weeks later, a finished prototype stands in the corner of the hangar with cables running to a test rack. It is bare gray metal with camera masts on top instead of a head. Whenever Omid runs the arm through its startup test, everyone on the shop floor stops to watch. The relay software hides inside server racks, so this robot body is the first part of TELEPORT anyone can actually see and understand.',
    choices: [{ label: 'Continue', effects: [], goto: 't_cascade_test' }],
  },
  {
    id: 't_cascade_test',
    ambience: 'mission',
    landmark: true,
    art: 'world_cascade_test',
    title: 'TWO POINT SIX',
    speaker: 'farrokh',
    leadIn:
      'For the first full relay test, you rent time on three commercial satellites and a ground dish in Chile. Every command travels to the Moon and back for real.',
    prose:
      'Mission control is four desks pushed together in the hangar. Omid calls out the handover countdown while a giant red timer climbs on the main screen. At 2.61 seconds, the test robot at the far end closes its fingers around a rubber ball, and everyone at the desks cheers. Omid stays in his chair and stares at the screen. “Two point six seconds,” he says. “That number is our real product. Marketing can say whatever it wants, and customers are still buying those 2.6 seconds. Protect that number.”',
    choices: [
      {
        label: 'Frame 2.61 and hang it by the door',
        effects: [
          { e: 'rel', who: 'farrokh', resp: 2 },
          { e: 'flag', scope: 'company', key: 'cascade_proven', v: true },
          { e: 'flag', scope: 'company', key: 'number_framed', v: true },
          { e: 'score', d: 1 },
        ],
        result:
          'You print 2.61 on a plain poster and hang it by the front entrance. Half your visitors ask what it means. Omid never talks about the poster, though you catch him straightening the frame as he walks past.',
      },
      {
        label: 'Throw a hangar dinner for the team tonight',
        effects: [
          { e: 'stress', d: -4 },
          { e: 'flag', scope: 'company', key: 'cascade_proven', v: true },
          { e: 'treasury', d: -2000 },
        ],
        result:
          'Someone finds a taco shop willing to cater at 9 p.m., and the machinists bring their families. It is the first relaxed night since you started, and nobody brings up runway once.',
      },
      {
        label: 'Invite a Shackleton Verge commander to watch',
        effects: [
          { e: 'meet', who: 'salazar' },
          { e: 'rel', who: 'salazar', resp: 2 },
          { e: 'flag', scope: 'company', key: 'cascade_proven', v: true },
          { e: 'flag', scope: 'company', key: 'verge_watching', v: true },
          { e: 'stress', d: 2 },
        ],
        result:
          'Commander Rafael Salazar watches by video from the lunar south pole with his arms folded. After forty minutes he says, “Run it again.” You run it again and it holds at 2.61 seconds. “Interesting,” he says, which his staff later tells you is high praise.',
      },
    ],
  },
  {
    id: 't_quote',
    mood: 'dread',
    ambience: 'hangar',
    landmark: true,
    priority: true,
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 16 },
        { k: 'flag', scope: 'company', key: 'cascade_proven', cmp: 'eq', v: true },
      ],
    },
    fuseEpochs: 3,
    art: 'world_quote_duo',
    vary: [
      {
        when: { k: 'flag', scope: 'company', key: 'june_seat', cmp: 'eq', v: true },
        art: 'world_quote',
      },
    ],
    title: 'THE QUOTE',
    leadIn:
      'The Lunar Commerce Expo is eleven weeks away. Every Moon base operator, tourist broker, and space investor will be in one hall, and your prototype must pass safety rules for a live demo.',
    prose:
      'The safety and relay quote arrives on Tuesday. It covers flight-rating the demo robot, reserving live satellite relay windows during the expo, and buying the hall insurance required to drive a remote robot in front of a crowd. The full package costs $180,000, nearly all the cash you have left. Paying it will drop your bank balance near zero until new funding arrives, and skipping the safety work means risking the whole demo.',
    choices: [
      {
        label: 'Pay $180,000 to flight-rate the full setup',
        requires: { k: 'treasury', cmp: 'gte', v: 180000 },
        foley: 'pen',
        effects: [
          { e: 'treasury', d: -180000 },
          { e: 'flag', scope: 'company', key: 'demo_flight_rated', v: true },
          { e: 'stress', d: 4 },
        ],
        goto: 't_allin_expo',
        result:
          'The wire leaves at 4:59 p.m., draining most of your checking account. Omid looks over your shoulder at the balance and says quietly, “Good. Now we are serious.”',
      },
      {
        label: 'Pay $95,000 and skip the backup relay',
        requires: { k: 'treasury', cmp: 'gte', v: 95000 },
        effects: [
          { e: 'treasury', d: -95000 },
          { e: 'flag', scope: 'company', key: 'demo_single_thread', v: true },
          { e: 'stress', d: 6 },
        ],
        goto: 't_allin_expo',
        result:
          'You pay for the robot safety kit and cut the backup relay path. Omid signs off unhappily, then doubles his own testing hours to make sure the single line holds.',
      },
      {
        label: 'Ask Ray to build the kit on credit',
        effects: [
          { e: 'flag', scope: 'company', key: 'demo_fragile', v: true },
          { e: 'rel', who: 'ray', resp: -1 },
          { e: 'stress', d: 7 },
        ],
        goto: 't_allin_expo',
        result:
          'Ray guesses how low your bank account is before you finish asking. He agrees to build the kit on credit, writes a new line in his ledger, and says, “Everyone gets one favor.” Both of you know you owe him.',
      },
    ],
  },
  {
    id: 't_allin_expo',
    ambience: 'office',
    landmark: true,
    art: 'world_allin',
    title: 'ALL OF IT',
    leadIn:
      'After the safety quote clears, you have just enough cash left for rent and payroll. Then the expo sends a second invoice for the booth and travel.',
    prose:
      'The invoice lists floor space, heavy freight for a robot crate, mandatory union hall labor, and non-refundable hotel deposits. A big booth costs $45,000 and leaves your account almost empty. A tiny booth costs $18,000 and makes you look small next to ten thousand attendees. Skipping the expo means waiting a full year for another room with these buyers. Three days in that convention hall will decide if TELEPORT raises money or stalls.',
    choices: [
      {
        label: 'Spend $45,000 on a full island booth',
        requires: { k: 'treasury', cmp: 'gte', v: 45000 },
        foley: 'pen',
        effects: [
          { e: 'treasury', d: -45000 },
          { e: 'flag', scope: 'company', key: 'expo_full', v: true },
          { e: 'stress', d: 3 },
        ],
        goto: 't_b_expo_eve',
        result:
          'You book a twenty-by-twenty island booth with the robot on a raised stage under a spotlight. The layout makes your tiny team look like a major aerospace company.',
      },
      {
        label: 'Spend $18,000 on a small corner booth',
        requires: { k: 'treasury', cmp: 'gte', v: 18000 },
        effects: [
          { e: 'treasury', d: -18000 },
          { e: 'flag', scope: 'company', key: 'expo_modest', v: true },
          { e: 'stress', d: 3 },
        ],
        goto: 't_b_expo_eve',
        result:
          'You rent a ten-by-ten booth at the end of an aisle between a valve shop and a moon-dust grease startup. It is cramped, and the robot works the same either way.',
      },
      {
        label: 'Skip the booth and crash with borrowed badges',
        effects: [
          { e: 'flag', scope: 'company', key: 'expo_crash', v: true },
          { e: 'stress', d: 5 },
        ],
        goto: 't_b_expo_eve',
        result:
          'Ray lends you spare exhibitor badges and connects you with a friendly freight handler. The plan is simple: park the crate beside his booth, borrow power, and run demos in the aisle until security stops you.',
      },
    ],
  },
  {
    id: 't_b_expo_eve',
    ambience: 'hotel',
    kind: 'bridge',
    art: 'world_expo_eve',
    title: 'THE NIGHT BEFORE',
    prose:
      'You check into a mid-priced hotel near the convention hall and hand over the company card. The card reader pauses for an extra second before it approves the rooms, and you try not to think about your bank balance. Upstairs, Omid checks the satellite relay booking confirmations again and again. Down in the loading dock, your wooden crate holds the only robot you own. Tomorrow morning, ten thousand people from the space industry will walk past your demo.',
    choices: [{ label: 'Continue', effects: [], goto: 't_expo_demo' }],
  },
  {
    id: 't_expo_demo',
    ambience: 'expo',
    landmark: true,
    art: 'world_expo_demo',
    title: 'A CHAIR ON EARTH',
    leadIn:
      'Day one opens inside a hall packed with expensive displays: full-size lander mockups, a sixty-foot LED Moon, and HALCYON’s two-story pavilion. Your setup is one robot, one control chair, a live test-yard link, and a big red timer.',
    prose:
      'The demo is built to be simple. A visitor sits in the control chair and moves their arm. At the distant test yard, the robot arm moves 2.6 seconds later on the screen. Everyone in the crowd can see the lag. Most remote-robot demos try to disguise that pause, and the audience is waiting to see how you handle it.',
    choices: [
      {
        label: 'Call out the 2.6-second delay out loud',
        effects: [
          { e: 'flag', scope: 'company', key: 'delay_named', v: true },
          { e: 'rel', who: 'farrokh', resp: 3, aff: 2 },
          { e: 'rep', d: 1 },
          { e: 'score', d: 1 },
        ],
        goto: 't_expo_checks',
        result:
          'Every hour, you tell the crowd that 2.6 seconds is the real speed of light to the Moon. By day two, visitors count the seconds out loud and cheer when the robot hand closes. Your booth draws the loudest crowd on the floor.',
      },
      {
        label: 'Hide the lag with timed demo scripts',
        effects: [
          { e: 'flag', scope: 'company', key: 'delay_masked', v: true },
          { e: 'rel', who: 'farrokh', resp: -2 },
          { e: 'rep', d: 1 },
        ],
        goto: 't_expo_checks',
        result:
          'You script every move and time your talking points to cover the 2.6-second gap. Visitors walk away thinking the link is instant. Omid hates hiding the truth and looks grim behind the console all day.',
      },
      {
        label: 'Let strangers drive freely with zero script',
        effects: [
          { e: 'flag', scope: 'company', key: 'delay_raw', v: true },
          { e: 'stress', d: 5 },
          { e: 'rep', d: 1 },
          { e: 'rel', who: 'farrokh', resp: 2 },
        ],
        goto: 't_expo_checks',
        result:
          'Visitors sit down, fumble the controls, and feel the real delay. One signal hiccup freezes the screen for thirty stressful seconds. Even after that, strangers walk away telling friends they moved a real machine.',
      },
    ],
  },
  {
    id: 't_expo_checks',
    mood: 'tender',
    ambience: 'expo',
    landmark: true,
    art: 'world_expo_checks',
    title: 'THREE PIECES OF PAPER',
    leadIn:
      'By the final afternoon, your voice is hoarse and the demo robot needs a new wrist motor. Three serious buyers are waiting at your booth at the same time.',
    prose:
      'Commander Rafael Salazar from the lunar south pole watches the demo twice. “My maintenance backlog at Shackleton Verge is nine months,” he says. “Put your robot at my base for a paid pilot. I will sign a letter of intent today.” Next, Elliot Vance of ATLAS steps up. “I owed you a real deal from your last company. Four hundred thousand dollars, strategic investment, no board seat.” At the end of the aisle stands Conrad Hale in a gray suit. “ALEPH reviewed your test data all week,” he says. “We want to lead your Series A. Can we have dinner tonight?”',
    choices: [
      {
        label: 'Sign Salazar’s pilot letter on the crate first',
        foley: 'pen',
        effects: [
          { e: 'meet', who: 'salazar' },
          { e: 'rel', who: 'salazar', resp: 2 },
          { e: 'meet', who: 'vance' },
          { e: 'meet', who: 'hale' },
          { e: 'flag', scope: 'company', key: 'verge_loi', v: true },
          { e: 'stress', d: -6 },
          { e: 'score', d: 1 },
        ],
        goto: 't_hotel_card',
        result:
          'Salazar signs on the wooden crate lid right away. “Signed contracts first, fancy dinners later,” he says, and heads for his flight. An hour later Vance writes his $400,000 check at the booth, and Hale still holds your dinner table.',
      },
      {
        label: 'Take Vance’s $400,000 check at the booth first',
        foley: 'pen',
        effects: [
          { e: 'meet', who: 'vance' },
          { e: 'rel', who: 'vance', aff: 2, resp: 1 },
          { e: 'meet', who: 'salazar' },
          { e: 'meet', who: 'hale' },
          { e: 'flag', scope: 'company', key: 'verge_loi', v: true },
          { e: 'flag', scope: 'company', key: 'vance_signed_expo', v: true },
          { e: 'stress', d: -6 },
        ],
        goto: 't_hotel_card',
        result:
          'Vance signs the check at the counter and writes SOMEDAY, PROPERLY on the memo line. Twenty minutes later, Salazar signs the pilot letter on the crate lid anyway, arms folded while he makes you wait.',
      },
      {
        label: 'Close Salazar, Vance, and Hale all tonight',
        effects: [
          { e: 'meet', who: 'salazar' },
          { e: 'meet', who: 'vance' },
          { e: 'meet', who: 'hale' },
          { e: 'rel', who: 'hale', aff: 1 },
          { e: 'flag', scope: 'company', key: 'verge_loi', v: true },
          { e: 'stress', d: 2 },
        ],
        goto: 't_hotel_card',
        result:
          'You get Salazar’s letter at five, Vance’s check at seven, and sit down with Conrad Hale at nine. Hale orders for the table and asks sharp questions that clearly came straight from your financial history.',
      },
    ],
  },
  {
    id: 't_hotel_card',
    mood: 'dread',
    ambience: 'hotel',
    landmark: true,
    art: 'world_hotel_card',
    title: 'DECLINED',
    leadIn:
      'On checkout morning, you have a signed lunar pilot letter, a $400,000 check waiting to clear, and a Series A lead. Then the hotel clerk swipes your company card.',
    prose:
      'The card terminal beeps and flashes DECLINED. The clerk tries a second time and gets the same error. The money is in your account, because you checked your balance in the elevator. The problem is that the freight company’s automatic charge hit at 6 a.m. and tripped your bank’s fraud lock. The fraud desk does not reopen until Monday, and today is Friday. Half the space industry is standing in line behind you while the clerk politely asks for another card.',
    choices: [
      {
        label: 'Ask June to pay on her personal card',
        requires: {
          k: 'any',
          of: [
            { k: 'flag', scope: 'company', key: 'june_seat', cmp: 'eq', v: true },
            { k: 'flag', scope: 'company', key: 'june_angel', cmp: 'eq', v: true },
          ],
        },
        effects: [
          { e: 'rel', who: 'june', aff: 2 },
          { e: 'treasury', d: -9000 },
          { e: 'stress', d: 3 },
          { e: 'flag', scope: 'company', key: 'card_june', v: true },
          { e: 'treasury', d: 400000 },
        ],
        goto: 't_hale_terms',
        result:
          'June taps her personal card without blinking and keeps talking about freight schedules so nobody notices. On the airport shuttle, she finally says, “We never tell Hale about this,” and you both laugh.',
      },
      {
        label: 'Let Omid put the bill on his card',
        effects: [
          { e: 'rel', who: 'farrokh', aff: 2 },
          { e: 'treasury', d: -9000 },
          { e: 'stress', d: 3 },
          { e: 'flag', scope: 'company', key: 'card_farrokh', v: true },
          { e: 'treasury', d: 400000 },
        ],
        goto: 't_hale_terms',
        result:
          'Omid pulls out his wallet before the second beep ends and pays the $9,000 bill calmly. Later on the plane he says, “Nobody funded me for nine years. I know that beep. I pay and move on.”',
      },
      {
        label: 'Convince the hotel manager to invoice you later',
        effects: [
          { e: 'stress', d: 6 },
          { e: 'flag', scope: 'company', key: 'card_talked', v: true },
          { e: 'treasury', d: 400000 },
        ],
        goto: 't_hale_terms',
        result:
          'You bring out a manager, show Salazar’s signed letter as proof your company is real, and use what is left of your voice to negotiate. The hotel agrees to send an invoice, and you walk out with your cash frozen until Monday.',
      },
    ],
  },
  {
    id: 't_hale_terms',
    mood: 'negotiate',
    ambience: 'boardroom',
    landmark: true,
    stakes: 'reckoning',
    priority: true,
    when: { k: 'all', of: [{ k: 'seen', scene: 't_hotel_card' }, { k: 'age', cmp: 'gte', v: 24 }] },
    fuseEpochs: 4,
    art: 'world_hale_terms',
    title: 'THE MODEL’S OFFER',
    speaker: 'hale',
    leadIn:
      'Vance’s $400,000 wire clears, and the Verge pilot is turning into a contract. Then ALEPH sends a Series A term sheet along with an AI analysis of your company.',
    prose:
      'Conrad Hale sits across from you in a borrowed conference room and points to the numbers. ALEPH is offering $2.5 million at a fair valuation. The catch sits in clause 8(c): Hale gets one board seat, and ALEPH gets the right to pick the fifth independent director when the board expands. Whoever picks that fifth seat can control any tie vote later. “Our model insists on clean board control,” Hale says. “It set those terms after reading every file you ever signed.”',
    vary: [
      {
        when: { k: 'flag', scope: 'company', key: 'neg_t_hale_terms', cmp: 'lte', v: -1 },
        prose:
          'Hale closes his tablet and leaves the standard term sheet between you. “ALEPH will not concede clause 8(c) after that conversation,” he says calmly. “Take the $2.5 million as written, or grow on revenue without us.”',
      },
      {
        when: { k: 'flag', scope: 'company', key: 'neg_t_hale_terms', cmp: 'gte', v: 2 },
        prose:
          'Hale checks a brief update on his tablet and looks up with genuine surprise. “The model updated its governance weight,” he says. “You earned the right to keep the fifth board seat if you want to take the $2.5 million.”',
      },
    ],
    axis: {
      left: 'MODEL CONTROLS',
      right: 'FOUNDER HOLDS',
      start: 0,
      startMods: [
        { when: { k: 'flag', scope: 'company', key: 'delay_named', cmp: 'eq', v: true }, delta: 1, reason: 'NAMED DELAY' },
      ],
    },
    confrontation: [
      {
        speaker: 'hale',
        art: 'world_hale_terms',
        place: 'CONFERENCE ROOM · CLAUSE 8(C)',
        pull: -1,
        prose:
          'Hale taps clause 8(c) on the term sheet. “ALEPH never alters its governance template. Why should a five-person startup get our first exception?”',
        prompts: [
          {
            label: '“Your model cannot run a lunar base when hardware breaks.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'hale', resp: 2 }, { e: 'rel', who: 'aleph', resp: 1 }],
            reply: 'Hale pauses with a slight nod. “Direct and accurate. The model tracks founders who speak plainly.”',
            flash: 'Hale respected your pushback on clause 8(c).',
            flashTone: 'good',
          },
          {
            label: '“Let us run the board and we will double your return.”',
            swing: 0,
            effects: [{ e: 'rel', who: 'hale', resp: -1 }, { e: 'stress', d: 2 }],
            reply: '“Every founder promises double returns,” Hale replies evenly. “Our model prices control, not optimism.”',
            flash: 'Hale brushed off the return promise.',
            flashTone: 'warn',
          },
          {
            label: '“We need the cash fast so we can start building.”',
            swing: -1,
            effects: [{ e: 'rel', who: 'hale', aff: -1 }, { e: 'stress', d: 2 }],
            reply: '“Then signing our standard paperwork is the fastest path,” Hale says, sliding the pen toward you.',
            flash: 'Showing urgency handed Hale the advantage.',
            flashTone: 'bad',
          },
          {
            label: '“Salazar signed for me on a crate, not for a fund.”',
            leverageTag: 'SALAZAR LOI',
            requires: { k: 'flag', scope: 'company', key: 'verge_loi', cmp: 'eq', v: true },
            swing: 2,
            effects: [{ e: 'rel', who: 'hale', resp: 2 }, { e: 'stress', d: -2 }],
            reply: 'Hale glances at the signed Verge letter in his binder. “Salazar only signs for operators he trusts. Fair point.”',
            flash: 'Salazar’s signed pilot gave you real leverage.',
            flashTone: 'good',
          },
        ],
      },
      {
        speaker: 'hale',
        art: 'world_hale_terms',
        place: 'CONFERENCE ROOM · DEADLOCK',
        pull: -1,
        prose:
          'Hale checks his notes. “If you and Omid split over strategy next year, who breaks a deadlocked board without an investor seat?”',
        prompts: [
          {
            label: '“A real industry operator we agree on, not a fund proxy.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'hale', resp: 1 }, { e: 'rel', who: 'aleph', resp: 1 }],
            reply: 'Hale taps the table once. “An independent operator with real accountability. That is a case I can take back to the model.”',
            flash: 'You made a strong governance case to ALEPH.',
            flashTone: 'good',
          },
          {
            label: '“Omid and I will handle our own disagreements privately.”',
            swing: 0,
            effects: [{ e: 'rel', who: 'hale', resp: -1 }, { e: 'stress', d: 2 }],
            reply: '“Cofounders always believe that in year one,” Hale says mildly. “Our model has seen too many splits.”',
            flash: 'Hale doubted informal cofounder promises.',
            flashTone: 'warn',
          },
          {
            label: '“We can worry about the fifth seat after Series B.”',
            swing: -2,
            effects: [{ e: 'rel', who: 'aleph', resp: -1 }, { e: 'stress', d: 2 }],
            reply: 'Hale closes the binder. “Deferring governance until a crisis is exactly why ALEPH keeps clause 8(c).”',
            flash: 'Putting off governance locked clause 8(c).',
            flashTone: 'bad',
          },
        ],
      },
    ],
    choices: [
      {
        label: 'Take $2.5M, but keep the fifth board seat',
        requires: {
          k: 'any',
          of: [
            {
              k: 'all',
              of: [
                { k: 'flag', scope: 'company', key: 'delay_named', cmp: 'eq', v: true },
                { k: 'not', p: { k: 'flag', scope: 'company', key: 'neg_t_hale_terms', cmp: 'lte', v: -1 } },
              ],
            },
            { k: 'flag', scope: 'company', key: 'neg_t_hale_terms', cmp: 'gte', v: 2 },
          ],
        },
        foley: 'pen',
        effects: [
          { e: 'treasury', d: 2500000 },
          { e: 'stake', who: 'aleph', d: 18 },
          { e: 'meet', who: 'aleph' },
          { e: 'rel', who: 'aleph', resp: 1 },
          { e: 'flag', scope: 'company', key: 'aleph_round', v: true },
          { e: 'flag', scope: 'company', key: 'hale_seat', v: true },
          { e: 'flag', scope: 'company', key: 'indep_yours', v: true },
          { e: 'burn', d: 9000 },
          { e: 'score', d: 1 },
        ],
        goto: 't_cut_first_light',
        result:
          'Hale steps outside to check with ALEPH’s model and returns eleven minutes later. “The model saw your expo demo,” he says. “It says a founder who tells the truth about the lag can pick the fifth director.” He initials the change by hand.',
      },
      {
        label: 'Accept the $2.5M term sheet as written',
        foley: 'pen',
        effects: [
          { e: 'treasury', d: 2500000 },
          { e: 'stake', who: 'aleph', d: 18 },
          { e: 'meet', who: 'aleph' },
          { e: 'flag', scope: 'company', key: 'aleph_round', v: true },
          { e: 'flag', scope: 'company', key: 'hale_seat', v: true },
          { e: 'flag', scope: 'company', key: 'indep_option_hale', v: true },
          { e: 'burn', d: 9000 },
        ],
        goto: 't_cut_first_light',
        result:
          'You sign the papers without changes. The $2.5 million wire hits your account before Hale reaches the parking lot, and clause 8(c) stays locked in the agreement.',
      },
      {
        label: 'Refuse ALEPH’s $2.5M and grow on revenue',
        effects: [
          { e: 'flag', scope: 'company', key: 'no_aleph', v: true },
          { e: 'rel', who: 'hale', resp: 2 },
          { e: 'stress', d: 4 },
          { e: 'score', d: 1 },
        ],
        goto: 't_cut_first_light',
        result:
          'Hale closes his folder calmly. “I told the model you might say no, and it gave that a nine percent chance.” He shakes your hand at the door and admits he rarely sees founders turn down their check.',
      },
    ],
  },
  {
    id: 't_cut_first_light',
    kind: 'cutscene',
    mood: 'ring',
    title: 'FIRST LIGHT',
    marker: 'YEAR TWO',
    skipToWeek: 52,
    art: 'cut_first_light',
    screens: [
      {
        art: 'cut_first_light',
        prose:
          'The satellites launch three at a time across four rockets after a long winter of permits and radio licenses. Late one night in the hangar, Omid brings the final satellite online. The full ring lights up across the wall map around the Moon.',
        vary: [
          {
            when: {
              k: 'any',
              of: [
                { k: 'treasury', cmp: 'lt', v: 200000 },
                { k: 'runway', cmp: 'lt', v: 10 },
              ],
            },
            prose:
              'The satellites launch three at a time across four rockets after a long winter of permits, licenses, and launch bills that take almost every dollar from your contracts. Late one night in the hangar, Omid brings the final satellite online. The full ring lights up across the wall map around the Moon.',
          },
        ],
      },
      {
        art: 'cut_ring_alive',
        prose:
          'Omid stands in front of the map with his hands in his pockets, watching nine years of unfunded research finally work in orbit.\n\nThen he picks up the desk microphone, opens the live channel to the robot body at the lunar south pole, and speaks the first word sent across his relay chain:\n\n“Hello.”\n\nTwo point six seconds later, the robot hand at Shackleton waves back.',
      },
    ],
    prose:
      'The satellite relay ring is complete and running around the Moon. TELEPORT is now a working orbital service, and year two begins.',
    choices: [{ label: 'Begin year two', effects: [{ e: 'stress', d: -8 }], goto: 't_salazar_contract' }],
  },
]
