import type { SceneDef } from '../schema'
import { ASKED_RASHID, NO_AURELIA, S_TRANSPARENT, SITE_KIRIBELA, SITE_OPEN_SEA, SITE_US, SNAP_BURIED, SNAP_QUIET, TERRITORY_CLAUSE, TERRITORY_STRUCK } from './preds'

/**
 * SKYLINE — Act Two: THE BUILD AND THE FLAG.
 * The money gets sovereign, the schedule fights the safety margin, the
 * cable takes its wound, and an investor becomes a country.
 */
export const ACT_TWO: readonly SceneDef[] = [
  {
    id: 's_anders_margin',
    ambience: 'wind',
    place: 'THE PLATFORM RAIL',
    landmark: true,
    art: 'world_s_margin',
    title: 'THE SAFETY MARGIN',
    speaker: 'anders',
    leadIn:
      'Anders asks you to fly out to the platform in person. He only calls you out to sea when a memo is too small for the problem.',
    prose:
      '“The board wants the cable done in three years,” Anders says by the derrick. “Safe engineering takes five.” He opens his tablet and shows you two schedules side by side. “I know how to finish in three years. You cut backup layers, run fewer tests, and rush the checklist. Engineers who build that way end up with accidents.” The fast plan frees up $100 million now and saves two years on paper. The five-year plan keeps his full safety margin circled in red at the bottom, giving the cable extra strength for bad storms. “My job is to set the safety margins. Pick the plan, and I will build it as well as I can. Only the five-year plan is truly safe.”',
    choices: [
      {
        label: 'Keep the five-year safety margin.',
        effects: [
          { e: 'rel', who: 'anders', aff: 3, resp: 3 },
          { e: 'burn', d: 40000 },
          { e: 'stress', d: 3 },
          { e: 'flag', scope: 'company', key: 'margin_kept', v: true },
          { e: 'score', d: 2 },
        ],
        result:
          'The board pushes back at first, until Anders walks them through the failure math in person and ends the debate. You lose two years on the schedule and keep the full safety reserve. On his way out, Anders claps your shoulder once and nods.',
      },
      {
        label: 'Rush the lower cable, keep margins up high.',
        effects: [
          { e: 'rel', who: 'anders', aff: -1, resp: 1 },
          { e: 'stress', d: 4 },
          { e: 'flag', scope: 'company', key: 'margin_split', v: true },
        ],
        result:
          'Anders accepts the compromise professionally and hands you a formal memo. The document lists every lower section with thinner margins and states clearly that he objects. “Put this in the permanent record,” he says, and you file it.',
      },
      {
        label: 'Take the fast three-year plan.',
        effects: [
          { e: 'rel', who: 'anders', aff: -3, resp: -2 },
          { e: 'treasury', d: 100000000 },
          { e: 'flag', scope: 'company', key: 'margin_cut', v: true },
          { e: 'stress', d: 3 },
        ],
        result:
          'The board applauds the $100 million boost to your budget and the faster delivery date. Anders keeps his word and works around the clock on the shorter schedule. He stops joking with the crew, and his meetings with you become strictly about numbers.',
      },
    ],
  },
  {
    id: 's_aurelia_b',
    ambience: 'boardroom',
    landmark: true,
    stakes: 'reckoning',
    priority: true,
    fuseEpochs: 4,
    when: { k: 'all', of: [{ k: 'age', cmp: 'gte', v: 58 }, { k: 'seen', scene: 's_anders_margin' }] },
    art: 'world_s_aurelia_b',
    title: 'SIX HUNDRED MILLION',
    speaker: 'rashid',
    leadIn:
      'You need $390 million up front for cable, anchors, and shipyards. You are raising $600 million so you can cover the build and still make payroll. Only governments, sovereign wealth funds, and giants like ALEPH write checks that large, and Sheikh Rashid arrives first with Katarina Volkov.',
    prose:
      'Rashid handles the vision while Volkov lays out the paperwork in neat rows. “Six hundred million dollars,” Volkov says. “Fourteen percent equity, generous timelines, and one board seat for the Sheikh with no board control.” The terms look cleaner than any venture deal you have seen. Then Mateo points to a short paragraph at the bottom of page nine: Aurelia gets first option to host your anchor operations inside any special economic zone it administers. Mateo writes one word on his notepad and angles it toward you: TERRITORY?',
    vary: [
      {
        when: { k: 'flag', scope: 'company', key: 'neg_s_aurelia_b', cmp: 'lte', v: -1 },
        prose:
          'Volkov caps her pen and slides the original agreement back across the table. “The territory clause stays non-negotiable,” she says evenly. “Sign the $600 million deal as written, or raise less money from ordinary funds.”',
      },
      {
        when: { k: 'flag', scope: 'company', key: 'neg_s_aurelia_b', cmp: 'gte', v: 2 },
        prose:
          'Sheikh Rashid laughs softly and picks up his fountain pen while Volkov watches closely. “You caught page nine and stood your ground,” Rashid says. “Tell me to strike the territory clause, and the $600 million still wires clean.”',
      },
    ],
    axis: {
      left: 'SOVEREIGN TERMS',
      right: 'CLEAN MONEY',
      start: 0,
      startMods: [
        { when: { k: 'flag', scope: 'company', key: 'asked_rashid', cmp: 'eq', v: true }, delta: 1, reason: 'ASKED RASHID' },
        { when: { k: 'flag', scope: 'company', key: 'marcus_alliance', cmp: 'eq', v: true }, delta: 1, reason: 'MARCUS ALLIANCE' },
      ],
    },
    confrontation: [
      {
        speaker: 'volkov',
        art: 'world_s_aurelia_b',
        place: 'BOARDROOM · PAGE NINE',
        pull: -1,
        prose:
          'Katarina Volkov taps page nine. “Our sovereign charter requires a host-port option on infrastructure deals above five hundred million. Why should we cut it?”',
        prompts: [
          {
            label: '“If one country controls our port, other nations block us.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'rashid', resp: 2 }, { e: 'rep', d: 1 }],
            reply: 'Rashid nods appreciatively while Volkov writes a crisp line in her notebook. “Neutral access protects our return too,” Rashid admits.',
            flash: 'Your geopolitical argument landed with Rashid.',
            flashTone: 'good',
          },
          {
            label: '“We need full freedom to pick the safest ocean site.”',
            swing: 1,
            effects: [{ e: 'rel', who: 'rashid', resp: 1 }, { e: 'stress', d: 1 }],
            reply: '“You still choose the engineering site,” Volkov replies smoothly. “Our clause only governs port administration.”',
            flash: 'Volkov defended the legal wording smoothly.',
            flashTone: 'neutral',
          },
          {
            label: '“Why does an investment fund need legal territory at all?”',
            swing: -1,
            effects: [{ e: 'rel', who: 'volkov', resp: -1 }, { e: 'stress', d: 2 }],
            reply: 'Volkov’s expression stays cool. “Because sovereign funds protect national interests, not just quarterly spreadsheets.”',
            flash: 'Volkov held firm on Aurelia’s terms.',
            flashTone: 'warn',
          },
          {
            label: '“MERIDIAN already runs our port network across forty countries.”',
            leverageTag: 'MARCUS',
            requires: { k: 'flag', scope: 'company', key: 'marcus_alliance', cmp: 'eq', v: true },
            swing: 2,
            effects: [{ e: 'rel', who: 'rashid', resp: 2 }, { e: 'stress', d: -2 }],
            reply: 'Volkov glances up sharply. “Existing global freight contracts reduce our leverage here,” she tells Rashid quietly.',
            flash: 'Your alliance with Marcus weakened Volkov’s hand.',
            flashTone: 'good',
          },
        ],
      },
      {
        speaker: 'rashid',
        art: 'world_s_aurelia_b',
        place: 'BOARDROOM · THE WIRE',
        pull: -1,
        prose:
          'Rashid sets down his pen. “Six hundred million clears in one wire today. Venture funds take four months for half that. Is page nine worth delaying the build?”',
        prompts: [
          {
            label: '“Yes. Cut the clause, or I raise the money slower.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'rashid', resp: 2 }, { e: 'rep', d: 1 }],
            reply: 'Rashid smiles genuinely. “A founder willing to walk away from six hundred million is rare.”',
            flash: 'Walking-away discipline earned Rashid’s respect.',
            flashTone: 'good',
          },
          {
            label: '“Limit the clause to port logistics, never legal control.”',
            swing: 0,
            effects: [{ e: 'rel', who: 'rashid', resp: 1 }, { e: 'stress', d: 1 }],
            reply: '“Our lawyers spent three months drafting that paragraph,” Volkov cuts in. “It stays whole or goes whole.”',
            flash: 'Volkov refused a partial rewrite.',
            flashTone: 'warn',
          },
          {
            label: '“We cannot afford a four-month construction delay right now.”',
            swing: -2,
            effects: [{ e: 'rel', who: 'rashid', aff: 1 }, { e: 'rel', who: 'volkov', resp: -1 }, { e: 'stress', d: 2 }],
            reply: 'Volkov slides the unedited agreement back to you. “Then we have a standard closing ready for your signature.”',
            flash: 'Admitting time pressure locked the territory clause.',
            flashTone: 'bad',
          },
        ],
      },
    ],
    choices: [
      {
        label: 'Take $600M and cut the territory clause.',
        requires: {
          k: 'any',
          of: [
            {
              k: 'all',
              of: [
                { k: 'flag', scope: 'company', key: 'asked_rashid', cmp: 'eq', v: true },
                { k: 'not', p: { k: 'flag', scope: 'company', key: 'neg_s_aurelia_b', cmp: 'lte', v: -1 } },
              ],
            },
            { k: 'flag', scope: 'company', key: 'neg_s_aurelia_b', cmp: 'gte', v: 2 },
          ],
        },
        foley: 'pen',
        effects: [
          { e: 'treasury', d: 600000000 },
          { e: 'meet', who: 'rashid' },
          { e: 'meet', who: 'volkov' },
          { e: 'stake', who: 'rashid', d: 14 },
          { e: 'burn', d: 200000 },
          { e: 'flag', scope: 'company', key: 'aurelia_b', v: true },
          { e: 'flag', scope: 'company', key: 'territory_struck', v: true },
          { e: 'score', d: 1 },
        ],
        goto: 's_b_sovereign',
        result:
          'You push the contract back across the table with page nine folded down. “You can own shares,” you say. “The port stays independent.” Rashid laughs and crosses out the clause in ink himself. Volkov pauses over her notebook, surprised by the pushback, before recording the change.',
      },
      {
        label: 'Sign the $600M deal as written.',
        foley: 'pen',
        effects: [
          { e: 'treasury', d: 600000000 },
          { e: 'meet', who: 'rashid' },
          { e: 'meet', who: 'volkov' },
          { e: 'stake', who: 'rashid', d: 14 },
          { e: 'burn', d: 200000 },
          { e: 'flag', scope: 'company', key: 'aurelia_b', v: true },
          { e: 'flag', scope: 'company', key: 'territory_clause', v: true },
        ],
        goto: 's_b_sovereign',
        result:
          'The $600 million wire lands in one transfer that briefly flags your bank’s fraud desk. Rashid celebrates with pomegranate juice. The territory clause on page nine goes straight into your signed closing binder, and Katarina Volkov starts a fresh notebook.',
      },
      {
        label: 'Refuse Aurelia and raise $350M. Spend $40M of your cash.',
        effects: [
          { e: 'treasury', d: 350000000 },
          { e: 'meet', who: 'rashid' },
          { e: 'meet', who: 'volkov' },
          { e: 'stake', who: 'june', d: 10 },
          { e: 'burn', d: 150000 },
          { e: 'stress', d: 5 },
          { e: 'flag', scope: 'company', key: 'no_aurelia', v: true },
        ],
        goto: 's_b_sovereign',
        result:
          'June’s group of venture funds pulls together $350 million after weeks of negotiations. You have less cash and a slower build, with no sovereign strings attached. Rashid stays warm when you decline and tells you his offer stays open. Volkov shuts her notebook without writing a single line.',
      },
    ],
  },
  {
    id: 's_b_sovereign',
    ambience: 'corp',
    kind: 'bridge',
    art: 'world_s_ports',
    title: 'THE BUYING SPREE',
    prose:
      'The shipyards send their first invoice and wait for your $390 million payment to start the build. Meanwhile, Aurelia keeps buying assets. Over the next six months the fund purchases a container port in Sri Lanka, a deep-sea mining fleet, and two undersea fiber operators. Then Mateo flags one more purchase in red ink: Aurelia quietly bought Kiribela’s entire national debt at a discount. Alone, each deal looks like normal infrastructure investing. Pinned on Mateo’s wall map, every single asset sits within nine hundred kilometers of your platform. “Normal funds spread their bets,” Mateo says. “Aurelia is surrounding us.”',
    choices: [{ label: 'Pay the $390M construction bill', effects: [{ e: 'treasury', d: -390000000 }], goto: 's_uproot' }],
  },
  {
    id: 's_uproot',
    ambience: 'night',
    place: 'SKYLINE HQ',
    landmark: true,
    fuseEpochs: 5,
    art: 'world_s_uproot',
    title: 'MOVING TO THE PLATFORM',
    leadIn:
      'Construction hits the stage where hard decisions pile up every day. Anders needs answers within hours, while you sit eleven time zones and a long helicopter flight away on shore.',
    prose:
      'Mateo lays out the choice plainly. “The next stage decides if this elevator gets finished. If you stay at headquarters, every tough call waits half a day for your time zone. You can move out to FIRST RUNG and run the build from the deck.” He lowers his voice. “Be honest with yourself before you pick. This is a permanent move, and you will live out at sea for years. June’s weekly calls will fade out. Your mother is seventy-eight, and she cannot fly six hundred miles out to sea. Founders who move onto the job site rarely come home on schedule.”',
    choices: [
      {
        label: 'Move onto FIRST RUNG full time.',
        effects: [
          { e: 'flag', scope: 'company', key: 'uprooted', v: true },
          { e: 'rel', who: 'anders', aff: 2, resp: 2 },
          { e: 'burn', d: -30000 },
          { e: 'stress', d: 5 },
          { e: 'score', d: 1 },
        ],
        goto: 's_b_platform_life',
        result:
          'You pack your home into eleven boxes and ship them out to sea. Decisions start moving in minutes instead of days, and the build picks up real speed. Four hundred workers start greeting you by name in the cafeteria, while your apartment back on land sits empty.',
      },
      {
        label: 'Stay on shore and run things remotely.',
        effects: [
          { e: 'flag', scope: 'company', key: 'stayed_ashore', v: true },
          { e: 'rel', who: 'anders', aff: -1 },
          { e: 'burn', d: 30000 },
          { e: 'stress', d: 3 },
        ],
        goto: 's_b_shore_life',
        result:
          'You build a high-end remote command room on shore and keep your family weekends. The build slows down, and Anders ends up carrying daily calls you should have made. You hear the strain in his voice during late-night check-ins.',
      },
    ],
  },
  {
    id: 's_b_platform_life',
    ambience: 'wind',
    place: 'FIRST RUNG',
    kind: 'bridge',
    art: 'world_s_platform_life',
    title: 'LIFE AT SEA',
    prose:
      'Living on FIRST RUNG changes your whole routine. You learn to read incoming storms from the mooring cables, eat breakfast with welders, and take investor calls at 3 a.m. to match shore time zones. June’s weekly Sunday call shrinks into a monthly email. Your mother learns video chat and holds the phone too close to her face, asking every week if you are eating properly. The cable keeps climbing higher, and on clear nights you can see the warning lights reach high into the dark sky.',
    choices: [{ label: 'Continue', effects: [], goto: 's_fork' }],
  },
  {
    id: 's_b_shore_life',
    ambience: 'office',
    kind: 'bridge',
    art: 'world_s_shore_life',
    title: 'RUNNING IT FROM SHORE',
    prose:
      'You manage the offshore build from a headquarters room packed with eleven live video screens. Remote management works about ninety percent as well as being there, and the missing ten percent costs extra time and money. Decisions wait overnight, and small operational delays stretch for hours. In exchange, you make your mother’s birthday dinner in person and spend the holidays with June. When Mateo asks if you regret staying on shore, you admit you feel torn almost every day.',
    choices: [{ label: 'Continue', effects: [], goto: 's_fork' }],
  },
  {
    id: 's_fork',
    ambience: 'boardroom',
    landmark: true,
    stakes: 'reckoning',
    fuseEpochs: 4,
    art: 'world_s_fork',
    title: 'CARGO OR PEOPLE',
    leadIn:
      'Design freeze arrives, which locks in the final engineering of the space elevator. One big question sits at the top of the agenda for the entire company.',
    prose:
      'Anders explains the choice at an all-hands meeting. “A cargo elevator and a passenger elevator are two completely different machines on the same cable.” Going cargo-only gives you simpler safety approvals, faster launch dates, and massive freight profits right away. Rating the line for human passengers means triple backup systems, escape pods every hundred kilometers, and years of extra work. It also changes who gets to use space: a schoolteacher could buy a ticket to orbit for the price of a regular car. Governments will fight you harder too, because moving people above national borders makes regulators nervous. The room waits for your call.',
    choices: [
      {
        label: 'Rate the elevator for human passengers.',
        effects: [
          { e: 'flag', scope: 'company', key: 'humans_rated', v: true },
          { e: 'rel', who: 'anders', resp: 2 },
          { e: 'burn', d: 120000 },
          { e: 'rep', d: 2 },
          { e: 'stress', d: 4 },
          { e: 'score', d: 2 },
        ],
        goto: 's_b_fork_set',
        result:
          'You announce that ordinary people will ride the cable. Engineering job applications triple in one week. At the same time, rival lobbying budgets jump, and Senator Calloway’s committee begins drafting stricter rules for orbital transport.',
      },
      {
        label: 'Launch cargo first and add passengers later.',
        effects: [
          { e: 'flag', scope: 'company', key: 'cargo_first', v: true },
          { e: 'revenue', d: 250000 },
          { e: 'stress', d: 2 },
        ],
        goto: 's_b_fork_set',
        result:
          'Manufacturers rush to sign freight deals once they see orbital shipping drop from $100 a kilogram to $1. Revenue starts flowing fast. Passenger service moves to an unfunded future phase with no target date.',
      },
    ],
  },
  {
    id: 's_b_fork_set',
    ambience: 'warehouse',
    kind: 'bridge',
    art: 'world_s_climbers',
    title: 'THE CLIMBERS',
    prose:
      'The robotic climber cars arrive from the factory, each one the size of a small house. They grip the strand and ride upward at three hundred kilometers an hour. Crews stencil names onto the hulls: PILGRIM, STEADY GIRL, and THE COMMUTE. Test climbs go higher every month, starting with sandbags, then sensor racks, and finally heavy cargo blocks. The cable carries every run without trouble. Back in coastal towns, families stay up after dark to watch the lit climbers move up into the night sky.',
    choices: [{ label: 'Continue', effects: [], goto: 's_pirates' }],
  },
  {
    id: 's_pirates',
    ambience: 'mission',
    landmark: true,
    stakes: 'crisis',
    when: { k: 'all', of: [{ k: 'age', cmp: 'gte', v: 74 }, { k: 'seen', scene: 's_fork' }] },
    priority: true,
    art: 'world_s_pirates',
    title: 'THE CONVOY RAID',
    leadIn:
      'Your supply convoy takes the same route from its home port every twelve days. At 2 a.m. the operations room wakes you with an emergency call: armed boats are boarding your ships.',
    prose:
      'Three fast boats pull alongside your freighters with trained, armed crews. They steal the fresh strand spools, hurt nobody, and speed off local radar. Your insurers call it piracy, except normal pirates sell stolen cargo and your strand never appears on any black market. Mateo finishes his review in one page: a rival ran this raid to test your defenses, slow your build, and see how you respond. Within a week, three foreign navies offer armed escorts. Admiral Reyes-Cain writes first with a polite, firm offer of US naval protection. Free protection comes with real obligations.',
    choices: [
      {
        label: 'Hire private security for the convoys.',
        effects: [
          { e: 'burn', d: 80000 },
          { e: 'stress', d: 3 },
          { e: 'flag', scope: 'company', key: 'private_security', v: true },
        ],
        result:
          'You hire your own armed escort fleet at steep weekly cost. The raids stop immediately because whoever paid for the test sees you will defend your own ships. Inside a government office abroad, an analyst adds a new note to your file: STUBBORN.',
      },
      {
        label: 'Accept Admiral Reyes-Cain’s naval escorts.',
        effects: [
          { e: 'meet', who: 'reyescain' },
          { e: 'rel', who: 'reyescain', aff: 2 },
          { e: 'flag', scope: 'company', key: 'navy_escort', v: true },
          { e: 'stress', d: 1 },
        ],
        result:
          'Gray naval ships guard your supply convoys within a week, and nobody bothers your boats again. Admiral Reyes-Cain visits FIRST RUNG to inspect the dock, stays for dinner, and calls the elevator “the most valuable strategic asset on Earth.”',
      },
      {
        label: 'Spend $20M to trace the raiders.',
        effects: [
          { e: 'treasury', d: -20000000 },
          { e: 'stress', d: 4 },
          { e: 'flag', scope: 'company', key: 'traced_raid', v: true },
          { e: 'score', d: 1 },
        ],
        result:
          'Private investigators trace the fast boats through four shell companies and one careless broker. The money trail ends at a Zurich law firm that represents only two maritime clients: a HALCYON subsidiary and a shipping line Aurelia bought last spring. You lock the evidence in your safe.',
      },
    ],
  },
  {
    id: 's_strand_snap',
    ambience: 'accident',
    place: 'FIRST RUNG',
    landmark: true,
    stakes: 'reckoning',
    priority: true,
    fuseEpochs: 2,
    when: { k: 'all', of: [{ k: 'age', cmp: 'gte', v: 84 }, { k: 'seen', scene: 's_fork' }] },
    art: 'world_s_snap',
    title: 'THE STORM AT KILOMETER 900',
    leadIn:
      'A major storm hits eleven percent harder than every weather forecast predicted. At 11:52 p.m., while a test climber sits nine hundred kilometers up, the whole cable begins to vibrate violently.',
    prose:
      'A deep metallic hum shakes the entire platform deck before the alarms go off. Nine hundred kilometers overhead, climber STEADY GIRL clings to the swaying line with two technicians trapped inside under extreme wind load. Anders reaches the ops room barefoot in ninety seconds. For four tense hours he slows the car, shifts the platform heading, and uses the main winches to steady the cable. By dawn the winds drop, and both technicians ride down shaken but unharmed. Inspection drones climb the line and find a partial tear on strand bundle nine at kilometer 921, held closed by emergency clamps. The elevator survived, and for the first time it took real damage.',
    choices: [
      {
        label: 'Publish the full tear report publicly.',
        effects: [
          { e: 'flag', scope: 'company', key: 's_transparent', v: true },
          { e: 'rep', d: 2 },
          { e: 'rel', who: 'anders', resp: 3 },
          { e: 'revenue', d: -80000 },
          { e: 'stress', d: 6 },
          { e: 'score', d: 2 },
        ],
        goto: 's_b_after_snap',
        result:
          'You release high-resolution photos of the tear and every step of the clamp repair. Several freight clients pause shipments for a season, and rivals attack you in the press. Meanwhile, engineering schools across the world teach your report as the right way to handle public safety.',
      },
      {
        label: 'Report the tear to regulators only.',
        effects: [
          { e: 'flag', scope: 'company', key: 'snap_quiet', v: true },
          { e: 'stress', d: 3 },
          { e: 'rel', who: 'anders', resp: -1 },
        ],
        goto: 's_b_after_snap',
        result:
          'Regulators receive the complete technical file while the public gets a short note about weather maintenance. Both statements are technically accurate, and you kept the real risk hidden. That full file now sits in three government offices, ready to leak whenever an enemy wants leverage.',
      },
      {
        label: 'Log the repair internally and stay quiet.',
        effects: [
          { e: 'flag', scope: 'company', key: 'snap_buried', v: true },
          { e: 'rel', who: 'anders', aff: -3, resp: -3 },
          { e: 'stress', d: 2 },
        ],
        goto: 's_b_after_snap',
        result:
          'The tear becomes incident 4471 inside a massive internal maintenance log. Anders signs the record because regulations require it, then stops at your office door without coming in. “A bridge never forgives a hidden crack twice,” he says, and walks back down the hall.',
      },
    ],
  },
  {
    id: 's_b_after_snap',
    ambience: 'wind',
    place: 'KILOMETER 921',
    kind: 'bridge',
    art: 'world_s_repair',
    title: 'THE REPAIR SEASON',
    prose:
      'Fixing the cable takes an entire season. Robotic climbers crawl up to kilometer 921 and weave fresh strand into the damaged bundle. Anders rewrites the storm manual from scratch and drills the ops crew until every emergency step is automatic. Your insurance bills jump sharply. Meanwhile, government ministries across the world start circulating reports about the storm and asking one question: should Earth’s only space elevator belong to one private owner?',
    vary: [
      {
        when: S_TRANSPARENT,
        prose:
          'Fixing the cable takes an entire season. Robotic climbers crawl up to kilometer 921 and weave fresh strand into the damaged bundle. Anders rewrites the storm manual from scratch and drills the ops crew until every emergency step is automatic. Your insurance bills jump sharply. Meanwhile, foreign ministries pass around the detailed tear photos from your public report and ask one question: should Earth’s only space elevator belong to one private owner?',
      },
      {
        when: SNAP_QUIET,
        prose:
          'Fixing the cable takes an entire season. Robotic climbers crawl up to kilometer 921 and weave fresh strand into the damaged bundle. Anders rewrites the storm manual from scratch and drills the ops crew until every emergency step is automatic. Your insurance bills jump sharply. Meanwhile, the private file you sent to regulators gets forwarded across foreign ministries, raising one loud question: should Earth’s only space elevator belong to one private owner?',
      },
      {
        when: SNAP_BURIED,
        prose:
          'Fixing the cable takes an entire season. Robotic climbers crawl up to kilometer 921 and weave fresh strand into the damaged bundle. Anders rewrites the storm manual from scratch and drills the ops crew until every emergency step is automatic. Your insurance bills jump sharply. Meanwhile, ministries hear rumors about a four-hour storm that your company brushed off as routine maintenance, raising one loud question: should Earth’s only space elevator belong to one private owner?',
      },
    ],
    choices: [{ label: 'Continue', effects: [], goto: 's_cut_flag' }],
  },
  {
    id: 's_cut_flag',
    kind: 'cutscene',
    mood: 'aurelia',
    title: 'THE FLAG',
    marker: 'THE FLAG',
    skipToWeek: 122,
    priority: true,
    when: { k: 'all', of: [{ k: 'age', cmp: 'gte', v: 96 }, { k: 'seen', scene: 's_strand_snap' }] },
    // Screen one remembers where you anchored; screen two pays off page nine
    // of the Series B (per-screen vary).
    art: 'cut_s_flag',
    screens: [
      {
        art: 'cut_s_charter',
        prose:
          'It happens in three careful announcements.\n\nFirst, Aurelia buys the ocean waters around your anchor zone from Kiribela, the same country whose national debt it bought earlier. In return, Aurelia forgives the debt and labels the waters a “special economic zone.”\n\nSecond, the new zone launches a charter, a court, a port authority, and a passport office. News outlets call it an experiment. Katarina Volkov, who wrote the charter, calls it a sovereign jurisdiction.',
        vary: [
          {
            when: SITE_KIRIBELA,
            prose:
              'It happens in three careful announcements.\n\nFirst, Aurelia buys the ocean waters around your anchor zone from Kiribela, the same country whose national debt it bought earlier. The sale includes your original lease, which a junior aide photographed during your signing ceremony. Aurelia forgives Kiribela’s debt and labels the waters a “special economic zone.”\n\nSecond, the new zone launches a charter, a court, a port authority, and a passport office. News outlets call it an experiment. Katarina Volkov, who wrote the charter, calls it a sovereign jurisdiction.',
          },
          {
            when: SITE_US,
            prose:
              'It happens in three careful announcements.\n\nFirst, Aurelia buys every kilometer of Kiribela’s ocean bordering the American zone Senator Calloway arranged for you, paying by forgiving Kiribela’s debt. The paperwork calls it a “special economic zone.” American protection now ends right at Aurelia’s new sea border.\n\nSecond, the new zone launches a charter, a court, a port authority, and a passport office. News outlets call it an experiment. Katarina Volkov, who wrote the charter, calls it a sovereign jurisdiction.',
          },
          {
            when: SITE_OPEN_SEA,
            prose:
              'It happens in three careful announcements.\n\nFirst, Aurelia buys all the Kiribela waters surrounding the international treaty zone you chose, paying by forgiving Kiribela’s debt. Nobody owns your exact patch of sea, yet Aurelia now owns every shipping lane leading to it as a “special economic zone.”\n\nSecond, the new zone launches a charter, a court, a port authority, and a passport office. News outlets call it an experiment. Katarina Volkov, who wrote the charter, calls it a sovereign jurisdiction.',
          },
        ],
      },
      {
        art: 'cut_s_flag',
        prose:
          'Third, on a sunny Tuesday in front of global cameras, Sheikh Rashid al-Mansour stands on a fresh sea wall and raises a new flag.\n\nAURELIA calls itself the first venture-state. Its constitution works like a shareholder agreement, its citizens hold equity, and an AI composed its anthem.\n\nIts borders form a wide ring of ocean. Right in the middle sits your platform. You are now the main landmark of a country you never joined.',
        vary: [
          {
            when: TERRITORY_CLAUSE,
            prose:
              'Third, on a sunny Tuesday in front of global cameras, Sheikh Rashid al-Mansour stands on a fresh sea wall and raises a new flag.\n\nAURELIA calls itself the first venture-state. Its constitution works like a shareholder agreement, its citizens hold equity, and an AI composed its anthem.\n\nIts borders form a wide ring of ocean right around your platform. Inside your Series B binder, Volkov’s territory clause on page nine just took effect, giving Aurelia first option to govern your base inside its zone. You are now the main landmark of a country you never joined.',
          },
          {
            when: TERRITORY_STRUCK,
            prose:
              'Third, on a sunny Tuesday in front of global cameras, Sheikh Rashid al-Mansour stands on a fresh sea wall and raises a new flag.\n\nAURELIA calls itself the first venture-state. Its constitution works like a shareholder agreement, its citizens hold equity, and an AI composed its anthem.\n\nIts borders form a wide ring of ocean right around your platform. Making Rashid cross out the territory clause only stopped the polite paperwork. He bought the ocean around you instead. You are now the main landmark of a country you never joined.',
          },
          {
            when: NO_AURELIA,
            prose:
              'Third, on a sunny Tuesday in front of global cameras, Sheikh Rashid al-Mansour stands on a fresh sea wall and raises a new flag.\n\nAURELIA calls itself the first venture-state. Its constitution works like a shareholder agreement, its citizens hold equity, and an AI composed its anthem.\n\nIts borders form a wide ring of ocean right around your platform. When you rejected his money, he warned you the offer did not expire. Today it showed up as a national border. You are now the main landmark of a country you never joined.',
          },
        ],
      },
    ],
    prose:
      'Aurelia declares itself the first venture-state, built as a startup on the ocean surrounding your platform. The fund now controls the shipping lanes leading to your platform.',
    choices: [{ label: 'Continue', effects: [{ e: 'meet', who: 'aurelia' }, { e: 'stress', d: 6 }], goto: 's_citizenship' }],
  },
  {
    id: 's_citizenship',
    ambience: 'corp',
    landmark: true,
    fuseEpochs: 3,
    art: 'world_s_citizenship',
    title: 'THE MINISTRY',
    speaker: 'rashid',
    leadIn:
      'Rashid invites you to his brand-new capital, made up of nine fresh buildings and a harbor. Katarina Volkov greets you at the dock with formal, chilly politeness.',
    prose:
      'He meets you on a terrace looking directly out toward your platform on the horizon. “I was tired of running a wallet, so I built Aurelia into a real place,” he says. He hands you a one-page offer. You get top citizenship, a custom cabinet role as Minister of Infrastructure, and full protection for the elevator as Aurelia’s national asset backed by its treaties and treasury. “Every major government is trying to take your cable,” Rashid says calmly. “I built the only country designed to protect it. Join us now, because old nations will never let one founder keep a road to space.”',
    vary: [
      {
        when: ASKED_RASHID,
        prose:
          'He meets you on a terrace looking directly out toward your platform on the horizon. “I told you years ago I wanted Aurelia to become a place, and now you are standing in it,” he says. He hands you a one-page offer. You get top citizenship, a custom cabinet role as Minister of Infrastructure, and full protection for the elevator as Aurelia’s national asset backed by its treaties and treasury. “Every major government is trying to take your cable,” Rashid says calmly. “I built the only country designed to protect it. Join us now, because old nations will never let one founder keep a road to space.”',
      },
    ],
    choices: [
      {
        label: 'Accept the ministry and join Aurelia.',
        effects: [{ e: 'end', ending: 'venture_state' }],
        result:
          'You take the oath in ninety seconds and receive passport number 000001. Your elevator becomes the flagship national asset of a rich new country. Everything you built is protected now, though it belongs to Aurelia’s flag instead of yours.',
      },
      {
        label: 'Refuse the ministry and stay independent.',
        effects: [
          { e: 'rel', who: 'rashid', resp: 2, aff: -1 },
          { e: 'flag', scope: 'company', key: 'refused_ministry', v: true },
          { e: 'stress', d: 4 },
          { e: 'score', d: 2 },
        ],
        goto: 's_b_cold_waters',
        result:
          'Rashid listens politely, nods, and pours your tea anyway. “Then we are neighbors, and neighbors follow rules,” he says. On the boat ride back, Mateo shows you his phone. Aurelia’s port authority just posted new transit fees, inspections, and permits taking effect in sixty days on every boat crossing their waters.',
      },
      {
        label: 'Propose a host treaty while keeping ownership.',
        requires: { k: 'flag', scope: 'company', key: 'territory_struck', cmp: 'eq', v: true },
        effects: [
          { e: 'rel', who: 'rashid', aff: 2, resp: 2 },
          { e: 'flag', scope: 'company', key: 'aurelia_treaty', v: true },
          { e: 'stress', d: 3 },
          { e: 'score', d: 1 },
        ],
        goto: 's_b_cold_waters',
        result:
          'You spend six hours on the terrace writing a host treaty while Volkov tightens every legal phrase. Aurelia gets prestige and transit fees, while the cable stays independent of any flag. Rashid signs and glances toward your platform. “A minister’s office will stay open if you change your mind,” he says.',
      },
    ],
  },
  {
    id: 's_b_cold_waters',
    ambience: 'wind',
    place: 'AURELIAN WATERS',
    kind: 'bridge',
    art: 'world_s_cold_waters',
    title: 'NEIGHBORS WITH RULES',
    prose:
      'Crossing Aurelia’s new sea border brings constant small delays. Supply boats wait an extra hour at inspection buoys. New invoices arrive billed in Aurelia’s custom currency. Twice, a routine customs check holds a strand delivery long enough to stall a work shift. Volkov’s emails stay polite while making one message clear: you operate here with Aurelia’s permission. Mateo keeps every notice inside a thick folder labeled THE SQUEEZE. World leaders watch closely and begin wondering how to exert their own control over you.',
    choices: [{ label: 'Continue', effects: [], goto: 's_cut_hulls' }],
  },
]
