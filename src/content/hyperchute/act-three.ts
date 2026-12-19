import type { SceneDef } from '../schema'
import { SHARED_BOARD, SOFIA_GONE } from './preds'

/** HYPERCHUTE — Act Three: RECKONING. The accident, the storm, the offer. */
export const ACT_THREE: readonly SceneDef[] = [
  {
    id: 'h_cut_accident',
    ambience: 'accident',
    place: 'RICHMOND STREET',
    art: 'cut_richmond_451',
    kind: 'cutscene',
    mood: 'richmond',
    title: 'RICHMOND STREET, 4:51 P.M.',
    prose:
      'A part in the version-nine landing software fails, and Shuttle Fourteen drops a forty-pound package from sixty feet up. A fifty-eight-year-old nurse is biking home after a shift at the hospital where she has worked for thirty-one years. The package strikes her and leaves her badly injured. A bystander films the scene, and by midnight every news station in the city leads with Hyperchute.',
    vary: [
      {
        when: SOFIA_GONE,
        prose:
          'A part in the version-nine landing software fails after Sofia’s former team ships an update, and Shuttle Fourteen drops a forty-pound package from sixty feet up. A fifty-eight-year-old nurse is biking home after a shift at the hospital where she has worked for thirty-one years. The package strikes her and leaves her badly injured. A bystander films the scene, and by midnight every news station in the city leads with Hyperchute.',
      },
    ],
    choices: [{ label: 'Continue', effects: [{ e: 'flag', scope: 'company', key: 'act3_open', v: true }], goto: 'h_accident' }],
  },
  {
    id: 'h_accident',
    ambience: 'accident',
    place: 'RICHMOND STREET',
    landmark: true,
    stakes: 'reckoning',
    art: 'world_richmond',
    title: 'THE FIRST FORTY-EIGHT HOURS',
    priority: true,
    fuseEpochs: 2,
    leadIn:
      'You get the call at 4:53 and reach Richmond Street by 5:20, just ahead of the second news van. The damaged package sits inside a police chalk box on the pavement, and you realize you turned off the shuttle’s tracking beacon from your phone on the drive over.',
    prose:
      'Your lawyers advise you to say nothing, and your insurer tells you to hold off on any payment. You know the faulty shuttle belonged to your company. The corridors office has launched an emergency investigation, while Chute’s couriers deliver flowers to Ms. Chen’s neighborhood. It is a calculated stunt, and it is winning over the block.',
    vary: [
      {
        when: { k: 'not', p: { k: 'met', who: 'tomas' } },
        prose:
          'Your insurer tells you to say nothing and hold off on any payment. You know the faulty shuttle belonged to your company. The corridors office has launched an emergency investigation, while Chute’s couriers deliver flowers to Ms. Chen’s neighborhood. It is a calculated stunt, and it is winning over the block.',
      },
    ],
    choices: [
      {
        label: 'Ground the fleet, pay $40,000, release the report.',
        requires: { k: 'treasury', cmp: 'gte', v: 40000 },
        effects: [
          { e: 'revenue', d: -1500 },
          { e: 'treasury', d: -40000 },
          { e: 'rep', d: 2 },
          { e: 'stress', d: 8 },
          { e: 'flag', scope: 'company', key: 'transparent', v: true },
        ],
        result: 'You ground every shuttle, pay $40,000 toward Ms. Chen’s care and publish the full technical fault report. Your insurer warns it creates legal risk, while city officials praise you for acting responsibly.',
      },
      {
        label: 'Pay a $90,000 private settlement with an NDA.',
        requires: { k: 'treasury', cmp: 'gte', v: 90000 },
        effects: [
          { e: 'treasury', d: -90000 },
          { e: 'stress', d: 5 },
          { e: 'flag', scope: 'company', key: 'nda', v: true },
        ],
        result: 'Ms. Chen’s lawyer agrees to a fair payout, and you write a huge check with a strict silence clause. Your shuttles keep flying with the same bug still inside version nine.',
      },
      {
        label: 'Blame the outside contractor who mounted the sleeve.',
        effects: [
          { e: 'rep', d: -2 },
          { e: 'stress', d: 4 },
          { e: 'flag', scope: 'company', key: 'blame_shift', v: true },
        ],
        result: 'Your filing blames the installation contractor, and people see right through it. The contractor’s lawyers fire back the next day, turning the crash into a public fight.',
      },
    ],
  },
  {
    id: 'h_press_storm',
    ambience: 'cafe',
    accent: 'street',
    mood: 'siege',
    title: 'NADIA HAS THE LEAKED REPORT',
    speaker: 'nadia',
    priority: true,
    leadIn:
      'The crash is now national news, with cable channels looping the porch video and a senator mentioning Hyperchute during a press conference. By noon the number of missed calls from Nadia has reached double digits.',
    when: { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true },
    prose:
      'When you call back, she picks up on the first ring. Someone inside the corridors office leaked her the early investigation draft, and she goes to print in forty-eight hours. “I would rather get your side directly,” she says. “Either way, I am publishing this story.”',
    choices: [
      {
        label: 'Give her everything on the record.',
        requires: { k: 'flag', scope: 'company', key: 'transparent', cmp: 'eq', v: true },
        effects: [
          { e: 'rep', d: 2 },
          { e: 'score', d: 1 },
          { e: 'stress', d: 3 },
          { e: 'rel', who: 'nadia', aff: 2, resp: 2 },
        ],
        result: 'Nadia prints your full fault report and highlights that you grounded the fleet before the city ordered it. Ms. Chen is still recovering, and the public knows you told the truth.',
      },
      {
        label: 'Try to steer her coverage and downplay details.',
        effects: [
          { e: 'rep', d: 1 },
          { e: 'stress', d: 2 },
          { e: 'rel', who: 'nadia', resp: -1 },
        ],
        result: 'The published article is softer than it could have been. Nadia keeps careful notes on every fact you tried to leave out.',
      },
      {
        label: 'Give her no comment and end the meeting.',
        effects: [
          { e: 'rel', who: 'nadia', standing: 'hostile', aff: -2 },
          { e: 'rep', d: -2 },
        ],
        result: 'Nadia publishes the leaked draft without your response. The headline puts the word “cover-up” right above Hyperchute’s name.',
      },
    ],
  },
  {
    id: 'h_sofia_verdict',
    ambience: 'garage',
    accent: 'night',
    stakes: 'reckoning',
    title: 'VERSION NINE',
    speaker: 'sofia',
    priority: true,
    leadIn:
      'The garage lights have stayed on all night for a week. You find Sofia at her workbench at 6 a.m. surrounded by cold coffee and error logs with the failed line circled heavily in red.',
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true },
        { k: 'flag', scope: 'company', key: 'sofia_resolved', cmp: 'eq', v: true },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'sofia_gone', cmp: 'eq', v: true } },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'sofia_verdict', cmp: 'eq', v: true } },
      ],
    },
    prose:
      'Sofia wrote the version-nine code that failed, and she has barely slept while rebuilding the landing system from scratch. Version ten stops safely from any height. Now she wants to know what kind of company she works for before deciding whether to stay. “Tell me how we handle mistakes,” she says, “and I will tell you if I am staying.”',
    choices: [
      {
        label: 'Promise full honesty and public safety fixes.',
        requires: { k: 'flag', scope: 'company', key: 'transparent', cmp: 'eq', v: true },
        effects: [
          { e: 'rel', who: 'sofia', aff: 2, resp: 2 },
          { e: 'score', d: 1 },
          { e: 'rep', d: 1 },
          { e: 'flag', scope: 'company', key: 'sofia_verdict', v: true },
        ],
        result: 'Sofia stays and puts her name on version ten. She proves the new emergency stop in front of the whole team by dropping a test shuttle onto foam blocks outside.',
      },
      {
        label: 'Tell her survival comes before everything else.',
        effects: [
          { e: 'burn', d: -4000 },
          { e: 'rel', who: 'sofia', aff: -3 },
          { e: 'stress', d: 6 },
          { e: 'flag', scope: 'company', key: 'sofia_verdict', v: true },
          { e: 'flag', scope: 'company', key: 'sofia_gone', v: true },
          { e: 'flag', scope: 'world', key: 'sofia_gone', v: true },
        ],
        result: 'Sofia quits and leaves instructions for the engineers taking over her code. After covering her shifts, the company saves $4,000 a week.',
      },
    ],
  },
  {
    id: 'h_suspension',
    ambience: 'hearing',
    accent: 'crowd',
    mood: 'siege',
    art: 'world_suspension',
    landmark: true,
    title: 'EMERGENCY SUSPENSION HEARING',
    priority: true,
    fuseEpochs: 3,
    leadIn:
      'This time the city posts the hearing notice straight to its public website with no advance call. Friday morning in Room 4-B, the committee that oversees your routes will vote on shutting down your fleet.',
    when: { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true },
    prose:
      'The corridors office votes Friday on grounding every Hyperchute route during the investigation. Chute’s lobbyists are pushing their own system as a safer replacement right away. You can testify in person, send Tomás, or accept a temporary pause.',
    vary: [
      {
        when: { k: 'not', p: { k: 'met', who: 'tomas' } },
        prose:
          'The corridors office votes Friday on grounding every Hyperchute route during the investigation. Chute’s lobbyists are pushing their own system as a safer replacement right away. Since you have no retained lawyer on call, you can testify in person or accept a temporary pause.',
      },
    ],
    choices: [
      {
        label: 'Testify yourself and answer the committee’s questions.',
        requires: { k: 'stress', cmp: 'lt', v: 85 },
        effects: [
          { e: 'stress', d: 7 },
          { e: 'rep', d: 2 },
          { e: 'score', d: 1 },
          { e: 'rel', who: 'corr', resp: 2 },
        ],
        result: 'You testify for eleven minutes and give every commissioner a copy of your technical review. The board still votes 4–1 for a ninety-day suspension, though the dissenting commissioner praises your honesty on the record.',
      },
      {
        label: 'Send Tomás to argue the legal rules.',
        requires: { k: 'met', who: 'tomas' },
        effects: [
          { e: 'stress', d: 2 },
          { e: 'rep', d: -1 },
        ],
        result: 'Tomás wins the technical arguments while losing the room’s sympathy. The board suspends your routes indefinitely. “You needed to stand up there yourself,” Tomás tells you afterward.',
      },
      {
        label: 'Accept a ninety-day pause without fighting.',
        effects: [
          { e: 'revenue', d: -1600 },
          { e: 'stress', d: -4 },
          { e: 'rel', who: 'corr', aff: 1 },
        ],
        result: 'Your shuttles stay grounded for ninety days while Chute triples its prices on your old routes. People in the Flats remember who paused for safety and who raised prices.',
      },
    ],
  },
  {
    id: 'h_offer',
    ambience: 'garage',
    accent: 'night',
    mood: 'negotiate',
    stakes: 'reckoning',
    landmark: true,
    title: 'MARCUS MAKES AN OFFER',
    speaker: 'marcus',
    priority: true,
    fuseEpochs: 3,
    leadIn:
      'A month into the crisis, buyers start circling your company. Most send emails or make quick phone calls, while one competitor walks up your garage stairs on a Sunday afternoon carrying a thick contract folder.',
    vary: [
      {
        when: { k: 'all', of: [{ k: 'flag', scope: 'company', key: 'delgado_loan', cmp: 'eq', v: true }, SHARED_BOARD] },
        leadIn: 'Your independent director calls as Marcus climbs the garage stairs: she’ll hear his bid, and a separate job for you is off the table. Downstairs, Mrs. Delgado still holds her loan agreement, so if you sell she gets the first $20,000.',
      },
      {
        when: SHARED_BOARD,
        leadIn: 'Your independent director calls as Marcus climbs the garage stairs. She’ll hear his bid for the company. A separate job for you is off the table.',
      },
      {
        when: { k: 'flag', scope: 'company', key: 'delgado_loan', cmp: 'eq', v: true },
        leadIn:
          'On Sunday afternoon, Marcus climbs the stairs with a thick contract folder. Downstairs, Mrs. Delgado still has the loan agreement in her ledger. If you sell, she gets the first $20,000 of your proceeds.',
      },
    ],
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'act3_open', cmp: 'eq', v: true },
        { k: 'age', cmp: 'gte', v: 134 },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'offer_done', cmp: 'eq', v: true } },
      ],
    },
    prose:
      'Marcus Vale walks into your garage alone and hesitates for a second before speaking. “I am offering two hundred million dollars to buy Hyperchute,” he says. “Your team joins MERIDIAN, and your tubes switch to our network. Otherwise you keep losing money during an investigation while we lobby the city against you. Look at the math and take the deal.”',
    choices: [
      {
        label: 'Sell Hyperchute to MERIDIAN for $200 million.',
        effects: [
          { e: 'flag', scope: 'company', key: 'offer_done', v: true },
          { e: 'end', ending: 'acquired' },
        ],
      },
      {
        label: 'Join MERIDIAN yourself as an executive.',
        requires: {
          k: 'all',
          of: [
            { k: 'not', p: SHARED_BOARD },
            { k: 'rel', who: 'marcus', field: 'affinity', cmp: 'gte', v: 1 },
          ],
        },
        effects: [
          { e: 'flag', scope: 'company', key: 'offer_done', v: true },
          { e: 'end', ending: 'become_them' },
        ],
      },
      {
        label: 'Refuse the $200 million buyout and keep fighting.',
        effects: [
          { e: 'stress', d: 5 },
          { e: 'score', d: 2 },
          { e: 'flag', scope: 'company', key: 'offer_done', v: true },
          { e: 'flag', scope: 'company', key: 'refused', v: true },
        ],
        goto: 'h_war_room',
        result: 'You close the folder and slide it back across the workbench. Marcus stands up and fixes his jacket, looking almost relieved. “Then prove you can win,” he says, and heads downstairs.',
      },
    ],
  },
  {
    id: 'h_war_room',
    ambience: 'night',
    place: 'THE WAR ROOM',
    accent: 'garage',
    mood: 'endgame',
    landmark: true,
    art: 'world_war_room',
    title: 'THE WAR ROOM',
    priority: true,
    leadIn:
      'News of your refusal leaks by Monday morning. That night, everyone still working at Hyperchute shows up at the garage without being asked. You pull out a letter from the city. Routes can reopen once version ten passes inspection.',
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'refused', cmp: 'eq', v: true },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'endgame', cmp: 'eq', v: true } },
      ],
    },
    prose:
      'Your remaining team gathers around the whiteboards with takeout noodles to pick the final move. A public offering needs strong numbers and a good reputation. You could also release the technology for free or fight MERIDIAN for one more quarter. To fly again, the crew will have to get the new software cleared.',
    choices: [
      {
        label: 'File to take Hyperchute public.',
        requires: {
          k: 'all',
          of: [
            { k: 'score', cmp: 'gte', v: 12 },
            { k: 'rep', cmp: 'gte', v: 4 },
          ],
        },
        effects: [
          { e: 'flag', scope: 'company', key: 'endgame', v: true },
          { e: 'stress', d: -10 },
        ],
        goto: 'h_roadshow',
        result: 'Making the call gives the team fresh focus after weeks of doubt. You wipe the whiteboard clean and write one goal in the center: IPO.',
      },
      {
        label: 'Open-source all of Hyperchute’s technology.',
        effects: [
          { e: 'flag', scope: 'company', key: 'endgame', v: true },
          { e: 'end', ending: 'walkaway_opensource' },
        ],
      },
      {
        label: 'Fight MERIDIAN on the street for one quarter.',
        effects: [
          { e: 'flag', scope: 'company', key: 'endgame', v: true },
          { e: 'stress', d: 4 },
        ],
        goto: 'h_last_stand',
      },
    ],
  },
  {
    id: 'h_roadshow',
    ambience: 'roadshow',
    accent: 'corp',
    mood: 'endgame',
    art: 'world_roadshow',
    landmark: true,
    title: 'THE IPO ROAD SHOW',
    leadIn:
      'The investment bankers running your IPO start skeptical, and by the second meeting they ask serious questions and buy into the business. Soon a schedule lands in your inbox for eleven cities in nine days.',
    prose:
      'Investors in the first ten cities back your pitch. On the morning of the eleventh meeting, MERIDIAN announces free deliveries for a full quarter across every neighborhood you serve. The bankers cut your offer price to one third of its expected value. The senior banker explains calmly while cleaning his glasses. “Investors believe your story,” he says. “They just want proof that you can survive a direct attack from a giant. Survive one quarter, and we will still be here.”',
    choices: [
      {
        label: 'Accept the low price and sell to MERIDIAN’s syndicate.',
        effects: [
          { e: 'flag', scope: 'company', key: 'ipo_done', v: true },
          { e: 'end', ending: 'acquired' },
        ],
      },
      {
        label: 'Wait one more quarter and prove the business.',
        effects: [
          { e: 'flag', scope: 'company', key: 'market_refused', v: true },
          { e: 'stress', d: 4 },
        ],
        goto: 'h_last_stand',
        result:
          'None of the bankers laugh, which shows they take you seriously. On the flight home, you write one goal across the back of the term sheet and show it to your team: ANSWER THE QUESTION.',
      },
    ],
  },
  {
    id: 'h_ipo_road',
    ambience: 'roadshow',
    accent: 'corp',
    mood: 'endgame',
    stakes: 'reckoning',
    art: 'world_return_table',
    landmark: true,
    title: 'AT THE IPO TABLE',
    leadIn:
      'The bankers send the invitation. On the conference table is a copy of your customer list, printed on a stack of paper thicker than the prospectus.',
    prose:
      'The bankers have read the accident report. Now they want to hear about the quarter you just survived. You flew free routes for schools and the food bank, then sold forty thousand prepaid subscriptions. The senior banker slides over two offers. A public listing at a fair price depends on full disclosure, enough cash, and a strong record. MERIDIAN’s group of buyers is ready to sign today.',
    choices: [
      {
        label: 'Accept the fair price and take Hyperchute public.',
        requires: {
          k: 'all',
          of: [
            { k: 'flag', scope: 'company', key: 'transparent', cmp: 'eq', v: true },
            { k: 'score', cmp: 'gte', v: 14 },
            { k: 'rep', cmp: 'gte', v: 5 },
            { k: 'treasury', cmp: 'gte', v: 100000 },
            { k: 'stress', cmp: 'lt', v: 85 },
          ],
        },
        effects: [
          { e: 'flag', scope: 'company', key: 'ipo_done', v: true },
          { e: 'flag', scope: 'company', key: 'rang_bell', v: true },
          { e: 'flag', scope: 'world', key: 'rang_bell', v: true },
          { e: 'end', ending: 'triumph_ipo' },
        ],
      },
      {
        label: 'Cancel the IPO and sell to MERIDIAN’s syndicate.',
        effects: [
          { e: 'flag', scope: 'company', key: 'ipo_done', v: true },
          { e: 'end', ending: 'acquired' },
        ],
      },
    ],
  },
  {
    id: 'h_last_stand',
    ambience: 'night',
    place: 'THE FLATS',
    accent: 'garage',
    mood: 'endgame',
    art: 'world_last_stand',
    landmark: true,
    title: 'THE LAST QUARTER',
    priority: true,
    leadIn:
      'Everyone in the garage focuses on one clear target. You draw ninety boxes on the main whiteboard for the next ninety days, and you cross out box one right away.',
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'endgame', cmp: 'eq', v: true },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'last_done', cmp: 'eq', v: true } },
      ],
    },
    prose:
      'The city clears version ten for flight. Marcus has withdrawn his original offer, but a MERIDIAN-led group is willing to buy at a discount. You have ninety days to prove Hyperchute can survive on its own. Chute is outspending you ten to one, so you have to earn back the neighborhood’s trust fast.',
    choices: [
      {
        label: 'Run free routes for local schools and food banks.',
        requires: {
          k: 'all',
          of: [
            { k: 'rep', cmp: 'gte', v: 2 },
            { k: 'runway', cmp: 'gte', v: 12 },
          ],
        },
        effects: [
          { e: 'revenue', d: -600 },
          { e: 'treasury', d: 150000 },
          { e: 'rep', d: 2 },
          { e: 'score', d: 2 },
          { e: 'stress', d: -8 },
          { e: 'flag', scope: 'company', key: 'last_done', v: true },
        ],
        goto: 'h_ipo_road',
        result: 'After ninety days, residents across the Flats back you again, buying forty thousand prepaid plans to keep the service alive. Investment bankers start calling to set up a pricing meeting.',
      },
      {
        label: 'Sell the company to a MERIDIAN-led syndicate.',
        effects: [
          { e: 'flag', scope: 'company', key: 'last_done', v: true },
          { e: 'end', ending: 'acquired' },
        ],
      },
      {
        label: 'Keep fighting on every route until cash runs out.',
        effects: [
          { e: 'flag', scope: 'company', key: 'last_done', v: true },
          { e: 'end', ending: 'bankrupt' },
        ],
      },
    ],
  },
]
