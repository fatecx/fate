import type { SceneDef } from '../schema'
import { SITE_KIRIBELA, SITE_OPEN_SEA, SITE_US } from './preds'

/**
 * SKYLINE — Act One: THE PROOF.
 * A cable that should not exist, the engineer who trusts it, the first
 * money, and the choice of where on Earth to anchor a road to space.
 */
export const ACT_ONE: readonly SceneDef[] = [
  {
    id: 's_entry',
    ambience: 'warehouse',
    foley: 'door',
    landmark: true,
    art: 'world_s_strand',
    title: 'THE STRAND THAT WOULD NOT BREAK',
    speaker: 'anders',
    leadIn:
      'It started as a factory accident. Your old cable plant tried to make cheaper satellite tethers and produced a strand stronger than the test rig. The lab ordered a bigger testing machine, and the strand broke that one too.',
    prose:
      'Anders Voss has built bridges for thirty years. For the last three weeks he has stayed in your materials lab testing the new strand. He meets you at the test rig where a piece thinner than a shoelace holds a truck engine off the floor. “Every engineer has run the math on a space elevator,” he says. “We always lacked a material strong enough to reach orbit. Everyone thought it was thirty years away.” He hands you a sample, and it weighs almost nothing. “Your factory made it by accident. I checked the math nine times. We can build a cable from Earth to orbit.”',
    choices: [
      {
        label: 'Hire him as chief engineer with 4% equity.',
        foley: 'pen',
        effects: [
          { e: 'meet', who: 'anders' },
          { e: 'stake', who: 'anders', d: 4 },
          { e: 'rel', who: 'anders', aff: 2, resp: 2 },
          { e: 'burn', d: 20000 },
          { e: 'score', d: 1 },
        ],
        goto: 's_b_lab',
        result:
          'He reads the offer once and signs it on the test rig. “I have two rules,” he says. “I set the safety margins, and nobody cuts them to hit a deadline.” You shake hands on both terms.',
      },
      {
        label: 'Hire him on salary and keep all equity.',
        effects: [
          { e: 'meet', who: 'anders' },
          { e: 'rel', who: 'anders', resp: 1 },
          { e: 'burn', d: 35000 },
        ],
        goto: 's_b_lab',
        result:
          'He accepts the salary right away because he wants to build the cable. He stays polite and formal with you, treating the job as a strict contract and keeping his distance.',
      },
      {
        label: 'Test the strand at outside labs first.',
        effects: [
          { e: 'meet', who: 'anders' },
          { e: 'rel', who: 'anders', resp: 2 },
          { e: 'treasury', d: -2000000 },
          { e: 'stress', d: 2 },
          { e: 'flag', scope: 'company', key: 'verified_first', v: true },
        ],
        goto: 's_b_lab',
        result:
          'Three outside labs spend six weeks trying to snap the strand. Every test fails to break it, and one lab asks to invest. Anders nods at the reports. “Good call,” he says.',
      },
    ],
  },
  {
    id: 's_b_lab',
    ambience: 'warehouse',
    kind: 'bridge',
    art: 'world_s_lab',
    title: 'THE QUIET MONTHS',
    prose:
      'You build the new company around the strand in secret. Anders fills the old factory with test rigs and hires veteran materials engineers. You file patents under plain industrial names, buy custom winding machines, and keep the project out of the press. Every night the lab spools more length. The target on Anders’s whiteboard is 36,000 kilometers, the height needed to hold steady against Earth’s spin. Right now the spool in the lab holds four kilometers.',
    choices: [{ label: 'Continue', effects: [], goto: 's_mateo' }],
  },
  {
    id: 's_mateo',
    ambience: 'office',
    landmark: true,
    art: 'world_s_mateo',
    title: 'THE KID FROM THE FLATS',
    speaker: 'mateo',
    leadIn:
      'You now run three buildings, forty engineers, and a secret project, so you need a chief of staff. The strongest application in the stack opens with a story about your first company.',
    prose:
      'Mateo Reyes is twenty-nine. He ran operations for a governor and a major shipping line. His cover letter explains that he grew up in the Flats, where your delivery tubes served his street. In the interview he gets straight to the point. “I was nine when your tubes reached our block, and my grandmother stopped taking the bus for her medicine. I have wanted to work for you since then. That is why you should be careful about hiring me. Fans make bad advisors, so test me.” He hands you a one-page memo listing five operational problems inside your company. You only knew about three of them.',
    choices: [
      {
        label: 'Hire Mateo as chief of staff.',
        effects: [
          { e: 'meet', who: 'mateo' },
          { e: 'rel', who: 'mateo', aff: 2, resp: 2 },
          { e: 'burn', d: 8000 },
          { e: 'score', d: 1 },
        ],
        result:
          'He starts Monday and fixes the two problems you missed by Thursday. On his desk he keeps a framed photo of a porch with one of your old delivery tubes. He runs the office cleanly and asks sharp questions in every meeting.',
      },
      {
        label: 'Hire him, but keep the cable secret.',
        effects: [
          { e: 'meet', who: 'mateo' },
          { e: 'rel', who: 'mateo', aff: -1, resp: 1 },
          { e: 'burn', d: 8000 },
          { e: 'stress', d: 2 },
        ],
        result:
          'He runs the main office well and figures out the secret project in eleven days because your raw material orders leave a clear paper trail. You learn he knows when he drops a briefing on your desk titled THE PROJECT WE ARE NOT DISCUSSING.',
      },
    ],
  },
  {
    id: 's_marcus',
    ambience: 'cafe',
    landmark: true,
    priority: true,
    when: { k: 'all', of: [{ k: 'age', cmp: 'gte', v: 6 }, { k: 'met', who: 'marcus' }] },
    art: 'world_s_marcus',
    title: 'THE OLD RIVAL',
    speaker: 'marcus',
    leadIn:
      'Marcus Vale asks to meet for lunch at a diner near your old Flats corridor. His hair is grayer now, and he is close to retiring from MERIDIAN.',
    prose:
      'He gets straight to business before the coffee arrives. “My analysts flagged your factory power bills eight months ago. Nobody buys that much test gear for normal satellite tethers.” He smiles. “I told no one, and I want to partner with you this time. You already turned down my buyout once.” He flips his placemat over and draws two boxes. “A cable to orbit needs a ground freight network feeding it. I run the biggest network on Earth. In six years delivery drones will be a cheap commodity, and MERIDIAN will stall out. I need a new business, and you need freight contracts, port warehouses, and help with regulators.” He slides the placemat across the table. “Let us build this as partners.”',
    choices: [
      {
        label: 'Partner with MERIDIAN and take $60M.',
        foley: 'pen',
        effects: [
          { e: 'rel', who: 'marcus', aff: 3, resp: 2, standing: 'ally' },
          { e: 'treasury', d: 60000000 },
          { e: 'revenue', d: 120000 },
          { e: 'flag', scope: 'company', key: 'marcus_alliance', v: true },
          { e: 'score', d: 1 },
        ],
        goto: 's_b_alliance',
        result:
          'MERIDIAN wires $60 million as a strategic investment and signs freight contracts that pay as soon as cargo starts climbing. Your former rival shakes your hand across the diner booth. This time both of you want the same outcome.',
      },
      {
        label: 'Take the $60M without a freight partnership.',
        effects: [
          { e: 'rel', who: 'marcus', aff: -1, resp: 1 },
          { e: 'treasury', d: 60000000 },
          { e: 'flag', scope: 'company', key: 'marcus_money_only', v: true },
        ],
        goto: 's_b_alliance',
        result:
          '“Cash only, then,” Marcus says. He signs the check without arguing, though he looks disappointed. He wanted to help build one last major project, and you kept him as a passive investor.',
      },
      {
        label: 'Turn down Marcus and stay independent.',
        effects: [
          { e: 'rel', who: 'marcus', resp: 2 },
          { e: 'stress', d: 3 },
          { e: 'flag', scope: 'company', key: 'marcus_declined', v: true },
        ],
        goto: 's_b_alliance',
        result:
          'He nods, pays for both lunches, and leaves you with a warning. “I fought your first company and lost. Remember that the governments coming for this project will be much harder to fight than I was.”',
      },
    ],
  },
  {
    id: 's_b_alliance',
    ambience: 'night',
    place: 'THE FLATS',
    kind: 'bridge',
    art: 'world_s_alliance',
    title: 'AFTER THE DINER LUNCH',
    prose:
      'Word of your lunch with the MERIDIAN chairman spreads through the industry within a week. Nobody knows what you discussed, which gets everyone talking. Two venture funds that ignored your emails in the spring call to ask for meetings. A logistics reporter contacts Mateo and asks if rumors about a vertical transport project are true. That same night the lab spool passes forty kilometers of strand. Anders writes the next target on his whiteboard and goes back to work.',
    choices: [{ label: 'Continue', effects: [], goto: 's_proof' }],
  },
  {
    id: 's_proof',
    ambience: 'wind',
    place: 'THE TEST SITE',
    landmark: true,
    art: 'world_s_proof',
    title: 'ONE HUNDRED KILOMETERS UP',
    leadIn:
      'Anders sets up a clear field test. A high-altitude balloon lifts one end of the strand one hundred kilometers to the edge of space while a barge winches the bottom end. If the strand holds its own weight, the full space elevator is possible.',
    prose:
      'At dawn the balloon carries the strand straight up until cameras can no longer spot it. From there, sensors report every reading back to the barge. Tension holds steady, and sway stays inside safe limits. Anders stands at the winch console for six hours, muttering numbers in Norwegian. At 1:14 p.m. the strand reaches full test load and holds steady. The deck crew starts cheering, and Anders waves them quiet. He waits one full hour to make sure nothing slips. Then he wipes his eyes, turns to you, and says, “Now you can call the investors.”',
    choices: [
      {
        label: 'Publish the test footage to the world.',
        effects: [
          { e: 'rep', d: 2 },
          { e: 'flag', scope: 'company', key: 'proof_public', v: true },
          { e: 'stress', d: 4 },
          { e: 'score', d: 1 },
        ],
        goto: 's_b_famous',
        result:
          'The footage of the line climbing to space plays on news channels everywhere within twenty-four hours. Three governments call before dinner, along with dozens of funds. Mateo flags one message with a short note: “This investor runs a nation’s sovereign wealth fund. Be careful.”',
      },
      {
        label: 'Show the proof privately to select investors.',
        effects: [
          { e: 'flag', scope: 'company', key: 'proof_private', v: true },
          { e: 'stress', d: 2 },
        ],
        goto: 's_b_famous',
        result:
          'You play the test video in private rooms for selected investors, one meeting at a time. Every room goes quiet once they see the cable works. A project this big leaks eventually, and keeping it private buys you nine quiet weeks.',
      },
    ],
  },
  {
    id: 's_b_famous',
    ambience: 'street',
    kind: 'bridge',
    art: 'world_s_famous',
    title: 'THE WORD ELEVATOR',
    prose:
      'Even when you keep the video private, the word spreads fast. Space elevator shows up first in analyst notes and then in major headlines. HALCYON’s stock drops four percent on the rumor before recovering after a vague denial. June calls on Sunday and laughs for ten seconds before saying hello. Priya sends a short email that you print for your desk: SO IT WAS NEVER ABOUT DELIVERY TRUCKS. Government offices around the world open files on your company. Nobody underestimates you anymore.',
    choices: [{ label: 'Continue', effects: [], goto: 's_series_a' }],
  },
  {
    id: 's_series_a',
    ambience: 'boardroom',
    landmark: true,
    priority: true,
    fuseEpochs: 4,
    when: { k: 'all', of: [{ k: 'age', cmp: 'gte', v: 16 }, { k: 'seen', scene: 's_proof' }] },
    art: 'world_s_series_a',
    title: 'ONE HUNDRED FORTY MILLION',
    leadIn:
      'Raising Series A for a space elevator looks very different from past rounds. Diligence teams bring structural engineers, and every investor wants a board seat on the biggest infrastructure build of the century.',
    prose:
      'Mateo spreads three final offers across the conference table. First is a clean syndicate of major venture funds offering $140 million on standard terms with one board seat. Second is a strategic round from aerospace giants offering $180 million plus engineering teams, along with heavy corporate oversight and political strings. Third is a thick cream card delivered by courier with no term sheet attached: SHEIKH RASHID AL-MANSOUR, AURELIA SOVEREIGN FUND, with four handwritten words: WHENEVER YOU ARE READY. Mateo points at the card. “They manage $900 billion and invest for decades. They have never led an early round before, and they want to lead yours.”',
    choices: [
      {
        label: 'Take $140M from the venture syndicate.',
        foley: 'pen',
        effects: [
          { e: 'treasury', d: 140000000 },
          { e: 'stake', who: 'june', d: 12 },
          { e: 'burn', d: 300000 },
          { e: 'flag', scope: 'company', key: 'clean_a', v: true },
          { e: 'score', d: 1 },
        ],
        goto: 's_b_funded',
        result:
          'The syndicate closes in three weeks. June organized half the group from her kitchen and takes the lead board seat. You put the Aurelia card in your desk drawer, knowing Sheikh Rashid will reach out again.',
      },
      {
        label: 'Take $140M and meet Sheikh Rashid.',
        effects: [
          { e: 'meet', who: 'rashid' },
          { e: 'rel', who: 'rashid', aff: 1 },
          { e: 'treasury', d: 140000000 },
          { e: 'stake', who: 'june', d: 12 },
          { e: 'burn', d: 300000 },
          { e: 'flag', scope: 'company', key: 'met_rashid_early', v: true },
        ],
        goto: 's_rashid_tea',
        result:
          'You close the $140 million syndicate round and accept Sheikh Rashid’s invitation for tea. When a $900 billion sovereign fund asks to talk, you want to hear their plans directly.',
      },
      {
        label: 'Take $180M from the aerospace giants.',
        effects: [
          { e: 'treasury', d: 180000000 },
          { e: 'stake', who: 'june', d: 16 },
          { e: 'burn', d: 340000 },
          { e: 'stress', d: 3 },
          { e: 'flag', scope: 'company', key: 'strategic_a', v: true },
        ],
        goto: 's_b_funded',
        result:
          'The aerospace firms add $40 million and loan you engineers who cut months off the platform design. They also put observers in every meeting and include a clause giving them review rights over any change of control. Mateo highlights that page in yellow so you keep track of it.',
      },
    ],
  },
  {
    id: 's_rashid_tea',
    ambience: 'hotel',
    landmark: true,
    art: 'world_s_rashid',
    title: 'TEA WITH SHEIKH RASHID',
    speaker: 'rashid',
    leadIn:
      'Sheikh Rashid al-Mansour invites you to a quiet hotel suite with no aides or lawyers. He pours the tea himself beside a printed copy of an interview you gave eleven years ago, covered in his handwritten notes.',
    prose:
      'He reads back a line from your old interview about building in places where giant companies refuse to go. “My country got rich on oil, and oil is ending,” he says. “I manage a nation’s savings, and everyone tries to sell me old assets like refineries, football clubs, and office towers.” He sets the paper down. “You are building the only infrastructure that will matter a hundred years from now. I want to be clear that I am asking for nothing today. When your funding rounds get too big for regular venture funds, remember that my fund thinks in generations. Call me on the next round, or the one after that.”',
    choices: [
      {
        label: 'Thank him and keep the door open.',
        effects: [
          { e: 'rel', who: 'rashid', aff: 2 },
          { e: 'flag', scope: 'company', key: 'rashid_door_open', v: true },
        ],
        goto: 's_b_funded',
        result:
          'You shake hands with no formal commitment, and Rashid seems pleased with that. In the elevator down, Mateo checks his phone and frowns. “While you were upstairs, Aurelia bought two shipping ports and a satellite company. He is buying up global infrastructure piece by piece.”',
      },
      {
        label: 'Ask what Aurelia really wants to become.',
        effects: [
          { e: 'rel', who: 'rashid', resp: 2 },
          { e: 'flag', scope: 'company', key: 'rashid_door_open', v: true },
          { e: 'flag', scope: 'company', key: 'asked_rashid', v: true },
          { e: 'score', d: 1 },
        ],
        goto: 's_b_funded',
        result:
          'Rashid thinks briefly before giving a blunt answer. “Right now Aurelia is just a wallet,” he says. “I am tired of running a wallet. I want Aurelia to become a real place.” That sentence stays with you long after you leave the suite.',
      },
    ],
  },
  {
    id: 's_b_funded',
    ambience: 'warehouse',
    kind: 'bridge',
    art: 'world_s_scale',
    title: 'BUILDING AT SCALE',
    prose:
      'The new cash transforms the company fast. Headcount triples in one quarter, the old factory becomes one corner of a full campus, and weekly burn crosses $300,000. Anders runs strand production twenty-four hours a day. Mateo organizes the company into clear, tight departments. On the main headquarters wall, your team hangs a huge map of the equatorial oceans. Before you can build higher, you have to pick the exact spot on Earth where the elevator starts.',
    choices: [{ label: 'Continue', effects: [], goto: 's_site' }],
  },
  {
    id: 's_site',
    ambience: 'boardroom',
    landmark: true,
    stakes: 'reckoning',
    fuseEpochs: 4,
    art: 'world_s_site',
    title: 'CHOOSING THE ANCHOR SITE',
    leadIn:
      'The base platform must sit near the equator in deep ocean water, far from major storms and busy shipping lanes. Three spots make the shortlist, and each one changes who holds power over your project.',
    prose:
      'Anders covers the engineering, and Mateo lays out the politics. Option one is the waters of Kiribela, a small island nation deep in debt. They will lease you a site for $30 million because they urgently need cash, which makes the deal fast and cheap, though a cash-strapped landlord can be bought out later. Option two is international waters governed by old maritime treaties, costing $80 million to build without local ports. No country can sell your lease there, and no navy will guard you either. Option three is American waters for $40 million, backed by Senator Calloway’s committee. You get fast permits and US protection, along with American political control.',
    choices: [
      {
        label: 'Anchor in Kiribela for $30M.',
        effects: [
          { e: 'treasury', d: -30000000 },
          { e: 'burn', d: 60000 },
          { e: 'flag', scope: 'company', key: 'site_kiribela', v: true },
          { e: 'rep', d: 1 },
        ],
        goto: 's_b_site_set',
        result:
          'You sign the lease in a modest government hall where the finance minister shakes your hand twice. The money funds Kiribela’s schools and sea walls for ten years, and the platform will hire half the harbor. In the back row, a junior aide quietly photographs every page of the contract for an outside buyer.',
      },
      {
        label: 'Anchor in international waters for $80M.',
        effects: [
          { e: 'treasury', d: -80000000 },
          { e: 'burn', d: 90000 },
          { e: 'flag', scope: 'company', key: 'site_open_sea', v: true },
          { e: 'score', d: 1 },
        ],
        goto: 's_b_site_set',
        result:
          'Building outside national waters costs much more because you have no local landlord or port authority to help. In return, international treaty law governs the site, so no single country can claim ownership of your base. Anders approves. “A bridge to space belongs to everyone, and we are only its caretakers,” he says.',
      },
      {
        label: 'Anchor in US waters for $40M.',
        effects: [
          { e: 'meet', who: 'calloway' },
          { e: 'rel', who: 'calloway', aff: 2 },
          { e: 'treasury', d: -40000000 },
          { e: 'burn', d: 70000 },
          { e: 'flag', scope: 'company', key: 'site_us', v: true },
        ],
        goto: 's_b_site_set',
        result:
          'Senator Calloway announces the site with you on the Capitol steps, and federal permits clear in record time. In private, she holds your handshake firmly. “America protects what America keeps,” she says with a warm smile. On the flight home, you think hard about what that sentence means.',
      },
    ],
  },
  {
    id: 's_b_site_set',
    ambience: 'wind',
    place: 'THE ANCHOR SITE',
    kind: 'bridge',
    art: 'world_s_platform_build',
    title: 'STEEL ON THE WATER',
    prose:
      'Over the next year the anchor platform rises from the ocean floor. It starts with heavy pilings and grows into a floating harbor the size of forty football fields, surrounded by supply vessels and rough weather. Crews work two-week offshore shifts and talk proudly about the project back home. Your factory ships hundreds of strand spools out to sea. Anders moves his office into a shipping container on deck with a single window. Costs beat every budget forecast because offshore construction costs double and first-of-a-kind engineering costs triple.',
    choices: [{ label: 'Continue', effects: [], goto: 's_cut_year_two' }],
  },
  {
    id: 's_cut_year_two',
    kind: 'cutscene',
    mood: 'first_rung',
    title: 'YEAR TWO',
    marker: 'YEAR TWO',
    skipToWeek: 52,
    art: 'cut_s_year_two',
    screens: [
      {
        art: 'cut_s_year_two',
        prose:
          'The crews pick a name for the offshore platform themselves: FIRST RUNG.\n\nBy the end of year two it holds a cafeteria, a chapel, a gym, and four hundred workers living out at sea. The first true segment of the cable rises straight from the center derrick into the clouds, held tight by heavy test weights.',
        vary: [
          {
            when: SITE_KIRIBELA,
            prose:
              'The crews pick a name for the offshore platform themselves: FIRST RUNG.\n\nBy the end of year two it holds a cafeteria, a chapel, a gym, and four hundred workers living out at sea. Half of Kiribela’s harbor works on deck, and the ferry from the capital runs full twice a day. The first true segment of the cable rises straight from the center derrick into the clouds, held tight by heavy test weights.',
          },
          {
            when: SITE_US,
            prose:
              'The crews pick a name for the offshore platform themselves: FIRST RUNG.\n\nBy the end of year two it holds a cafeteria, a chapel, a gym, and four hundred workers living out at sea. An American flag flies from the derrick under your contract, and a Coast Guard cutter stays parked off the west rail as Senator Calloway promised. The first true segment of the cable rises straight from the center derrick into the clouds, held tight by heavy test weights.',
          },
          {
            when: SITE_OPEN_SEA,
            prose:
              'The crews pick a name for the offshore platform themselves: FIRST RUNG.\n\nBy the end of year two it holds a cafeteria, a chapel, a gym, and four hundred workers living out at sea. By design, no national flag flies from the derrick, and the top mast holds a weather station instead. The first true segment of the cable rises straight from the center derrick into the clouds, held tight by heavy test weights.',
          },
        ],
      },
      {
        art: 'cut_s_year_two_night',
        prose:
          'At night, from the edge of the deck, you can see red aircraft warning lights climbing the cable until they fade out into the dark.\n\nAlmost everyone on FIRST RUNG has stood at that railing looking up where the lights end. Most of them stay quiet and watch the line they are building.',
      },
    ],
    prose:
      'Year two ends with four hundred workers living on FIRST RUNG under a cable that climbs straight into the clouds. The full 36,000 kilometers come next.',
    choices: [{ label: 'Continue', effects: [{ e: 'stress', d: -6 }], goto: 's_anders_margin' }],
  },
]
