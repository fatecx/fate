# FATE — THE FULL SCRIPT

> Every player-facing line in the game, in play order. Edit any text **below** its anchor comment;
> never edit or delete the `<!-- fate:... -->` anchor lines or the headings.
> Blank lines inside a block become paragraph breaks in the game.
> Write changes back into the content files with `npm run script:apply` (then `npm test`).


---

# HYPERCHUTE, INC. — An aerial delivery line built from a garage.

## HYPERCHUTE · OPENING FILM

### film screen 1 — THE CITY FROM BELOW
<!-- fate:hyperchute/prologue[0].prose -->
You grew up in the Flats, the poorest part of the city.

When you were nineteen, the delivery drones arrived. A hundred thousand quiet blue drones flew over your roof every day on their way to the wealthy hills. Every kid on your block knew the pattern of their blinking lights by heart.

The drones never landed on your street. They only flew over it.

### film screen 2 — THE OLD WAY
<!-- fate:hyperchute/prologue[1].prose -->
In the Flats, deliveries still worked the old way. Couriers rode beat-up electric bikes, racing delivery-app timers just to make rent. Your neighbor Mrs. Okafor took a forty-minute bus ride each way to pick up her insulin because the corner pharmacy closed.

You watched this happen every day. Eventually, you got tired of just watching and decided to build a better option.

### film screen 3 — EIGHT YEARS INSIDE IT
<!-- fate:hyperchute/prologue[2].prose -->
You know how those delivery drones work because you spent eight years routing them.

You sat on a dispatch floor with a headset, working for a MERIDIAN subcontractor. MERIDIAN LOGISTICS NETWORKS is a ninety-one-billion-dollar giant whose software makes eleven million routing decisions a minute while executives take credit for the results.

On launch days, the managers wore T-shirts that said LOGISTICS IS A SOLVED PROBLEM. That was true for the wealthy hills.

### film screen 4 — THE MAP
<!-- fate:hyperchute/prologue[3].prose -->
MERIDIAN’s city delivery map hung right over your desk. Your entire neighborhood, including your old school, your mother’s block, and the corner laundromat, sat inside a gray area stamped LOW-DENSITY YIELD.

In corporate language, that meant your neighborhood was too poor to serve.

You stared at that gray zone on the map for eight years, watching the company write off every street you grew up on.

### film screen 5 — EVERYTHING YOU HAD
<!-- fate:hyperchute/prologue[4].prose -->
You quit on a Tuesday without making a speech. You set your headset on the desk and walked out.

Then you cashed out everything you owned. Your savings, your car, and half an apartment deposit added up to $120,000, and you put all of it into a new business bank account.

You kept one clear idea you could not stop working on.

That money paid for a garage above the Sudz & Spin laundromat, four months of late nights, and a pile of hardware parts. Warm air from the dryers rose through the floorboards while you soldered circuits. Slowly, hanging from a rope under the ceiling, your first prototype came together.

### film screen 6 — THE SKY DELIVERY LINE
<!-- fate:hyperchute/prologue[5].prose -->
The idea is simple: a delivery line in the sky.

Small self-flying shuttles hover two hundred feet above the street along a fixed route and lower each package down a soft tube to a porch catch-sleeve. Deliveries take four minutes from warehouse to doorstep, land gently, and cost about as much as a bus ticket.

While MERIDIAN flies swarms of drones over rich neighborhoods, you will run one quiet line over the streets they ignore.

Your plan is straightforward. Win one city air corridor over one neglected neighborhood, sign up sixty paying porches, and expand street by street until the whole gray zone is your territory.

Last night you filed the papers for HYPERCHUTE, INC. You own one hundred percent of it, and right now it is worth zero.

## h_seedling · DON’T YOU HAVE A JOB? [scene] — speaker: Mrs. Delgado

<!-- fate:hyperchute/h_seedling.leadIn -->
It is your first week working for your own company. At 8 a.m., while you solder a motor mount, you hear footsteps coming up the stairs. Your landlady wants to talk.

<!-- fate:hyperchute/h_seedling.prose -->
Mrs. Delgado owns the laundromat and the building, and everyone on this block respects her. She comes upstairs with your rent envelope and asks why your machines are running every day. “Don’t you have a job?” she asks. You explain your plan to build an overhead delivery line that lowers packages gently onto porches across the neighborhood, including the Flats. She looks at the hanging prototype for a minute. “My granddaughter waits forty minutes for a bus to bring her insulin,” she says. She pulls a second envelope from her apron with ten thousand dollars in cash inside and sets it on your workbench. “I was saving for a cruise, but I want to invest in your company instead.”

### h_seedling · choice 1 → h_entry
<!-- fate:hyperchute/h_seedling.choice[0].label -->
Take $10k for 1% on a signed receipt

<!-- fate:hyperchute/h_seedling.choice[0].result -->
She signs the laundry receipt as her stock record and tapes a copy behind the front register for the neighborhood to see.

### h_seedling · choice 2 → h_entry
<!-- fate:hyperchute/h_seedling.choice[1].label -->
Borrow $10k. Repay $20k if you sell.

<!-- fate:hyperchute/h_seedling.choice[1].result -->
She writes the terms into her paper ledger and shakes your hand. If you sell the company, the first $20,000 of your personal proceeds goes straight to her.

### h_seedling · choice 3 → h_entry
<!-- fate:hyperchute/h_seedling.choice[2].label -->
Turn down her $10k cruise savings

<!-- fate:hyperchute/h_seedling.choice[2].result -->
She puts the envelope back in her apron without getting upset. “Then make sure my porch gets the first delivery,” she says.

## h_entry · THE GARAGE [scene]

<!-- fate:hyperchute/h_entry.leadIn -->
Mrs. Delgado heads back downstairs and the workspace is quiet again. Your prototype hangs from the ceiling, ready for your next move.

<!-- fate:hyperchute/h_entry.prose -->
You rent this second-floor room above the Sudz & Spin laundromat in the Flats. Your prototype shuttle hangs from a rope above the workbench, built from rotors and a delivery tube pulled from an old bank drive-through. Your name sits at the top of HYPERCHUTE’s first list of shareholders. Outside the window, a MERIDIAN delivery drone flies past. Nobody at City Hall knows you are working up here yet.

### h_entry · choice 1 → h_b_filing
<!-- fate:hyperchute/h_entry.choice[0].label -->
Apply for a city flight permit first

<!-- fate:hyperchute/h_entry.choice[0].result -->
You submit the permit application at 2 a.m. and stay up waiting for a receipt.

### h_entry · choice 2 → h_b_advisor_hunt
<!-- fate:hyperchute/h_entry.choice[1].label -->
Find an experienced advisor first

<!-- fate:hyperchute/h_entry.choice[1].result -->
You start looking for someone with freight experience who can get city officials to listen.

### h_entry · choice 3 → h_b_paper_first
<!-- fate:hyperchute/h_entry.choice[2].label -->
Hire a lawyer and set up proper paperwork

<!-- fate:hyperchute/h_entry.choice[2].result -->
You decide to fix the legal foundation before asking the city for flight approval.

## h_priya_pitch · TWO PERCENT [scene · gated] — speaker: Priya Raghavan

<!-- fate:hyperchute/h_priya_pitch.leadIn -->
People in the Flats talk, and half the block has seen the receipt Mrs. Delgado taped behind her register. Combined with your cold emails and public filing, Priya Raghavan agreed to stop by the workshop on Monday for twenty minutes.

<!-- fate:hyperchute/h_priya_pitch.prose -->
Priya Raghavan managed freight networks across three continents and worked through two company bankruptcies. She looks around the garage for a few seconds and gets straight to business. “You built a machine that drops boxes onto people’s homes,” she says. “You need to keep the city on your side, get the right insurance, and find out which deputy commissioner already dislikes you. I can help with all three.” She slides a contract across the workbench offering to join as an advisor for two percent equity vesting over twelve months, including her industry introductions.

### h_priya_pitch · variant 1 (plays when its condition is true)
<!-- fate:hyperchute/h_priya_pitch.vary[0].leadIn -->
People in the Flats talk, and half the block has seen your prototype testing above Mrs. Delgado’s laundromat. Combined with your cold emails and public filing, Priya Raghavan agreed to stop by the workshop on Monday for twenty minutes.

### h_priya_pitch · choice 1 → h_b_priya_signed
<!-- fate:hyperchute/h_priya_pitch.choice[0].label -->
Give Priya 2% equity as advisor

<!-- fate:hyperchute/h_priya_pitch.choice[0].result -->
She shakes your hand firmly and opens a legal pad to list the biggest risks facing your launch.

### h_priya_pitch · choice 2 → h_b_priya_waitlist
<!-- fate:hyperchute/h_priya_pitch.choice[1].label -->
Offer to pay Priya cash after funding

<!-- fate:hyperchute/h_priya_pitch.choice[1].result -->
She keeps her smile steady and says to call her when the money is in the bank.

### h_priya_pitch · choice 3 → h_b_priya_alone
<!-- fate:hyperchute/h_priya_pitch.choice[2].label -->
Turn Priya down and work alone

<!-- fate:hyperchute/h_priya_pitch.choice[2].result -->
She folds the contract, puts it back in her bag, and walks downstairs without arguing.

## h_b_container · THE SHIPPING CONTAINER [bridge · gated]

<!-- fate:hyperchute/h_b_container.leadIn -->
The address takes you to a narrow gap between two glass towers. There’s a brass doorbell at the end of the alley.

<!-- fate:hyperchute/h_b_container.prose -->
The law office is a metal shipping container with a sign on the door that reads REYES, ABOGADO. Inside, the air is cool and the walls are lined with law books. A man in rolled shirtsleeves waves you into a chair across from his desk.

### h_b_container · choice 1 → h_tomas_terms
<!-- fate:hyperchute/h_b_container.choice[0].label -->
Continue

## h_tomas_terms · TWO WAYS TO PAY ME [scene] — speaker: Tomás Reyes

<!-- fate:hyperchute/h_tomas_terms.leadIn -->
He pours two cups of coffee, sits down across from you, and gets straight to the cost of hiring him.

<!-- fate:hyperchute/h_tomas_terms.prose -->
Tomás Reyes writes startup legal agreements from his converted shipping container downtown. He reads every contract line by line before letting a client sign. “Everyone wants a big law firm until the first invoice arrives,” he says. He writes two options on the wall with a dry-erase marker: $18,000 cash up front, or one percent equity with access to his contacts.

### h_tomas_terms · choice 1 → h_b_papered
<!-- fate:hyperchute/h_tomas_terms.choice[0].label -->
Pay Tomás $18,000 in cash

<!-- fate:hyperchute/h_tomas_terms.choice[0].result -->
He drafts the assignment agreement on the spot so HYPERCHUTE legally owns every piece of your invention.

### h_tomas_terms · choice 2 → h_b_rolodex
<!-- fate:hyperchute/h_tomas_terms.choice[1].label -->
Give Tomás 1% equity and get his contacts

<!-- fate:hyperchute/h_tomas_terms.choice[1].result -->
He caps the marker and nods. “Good call,” he says. “Founders who protect their cash usually work harder.”

### h_tomas_terms · choice 3 → h_b_diy
<!-- fate:hyperchute/h_tomas_terms.choice[2].label -->
Skip the lawyer and use free templates

<!-- fate:hyperchute/h_tomas_terms.choice[2].result -->
You thank him and head back to the garage to look up standard incorporation forms online.

## h_permit_wall · FLIGHT PERMIT DENIED [scene · gated] — speaker: Office of Aerial Corridors

<!-- fate:hyperchute/h_permit_wall.leadIn -->
Your application sits in PENDING status for eleven days. On Tuesday morning, the portal updates with a rejection notice that is longer than your filing.

<!-- fate:hyperchute/h_permit_wall.prose -->
The Office of Aerial Corridors has denied your flight permit. The automated notice copies three city agencies, including the Department of Sidewalk Integrity. At the bottom, the system states in capital letters: YOU MAY APPLY AGAIN ONCE YOU PROVE YOUR DROPS ARE SAFE.

### h_permit_wall · choice 1 → h_b_appeal_prep
<!-- fate:hyperchute/h_permit_wall.choice[0].label -->
Appeal the denial with flight test data for $6,000

<!-- fate:hyperchute/h_permit_wall.choice[0].result -->
The clerk schedules your appeal hearing for twenty-one days from now, giving you three weeks to compile test data.

### h_permit_wall · choice 2 → h_b_rogue_nights
<!-- fate:hyperchute/h_permit_wall.choice[1].label -->
Fly without a permit over your block

<!-- fate:hyperchute/h_permit_wall.choice[1].result -->
You run twelve clean test drops onto your own roof, and a neighbor records the thirteenth on their phone.

### h_permit_wall · choice 3 → h_b_corridor_granted
<!-- fate:hyperchute/h_permit_wall.choice[2].label -->
Pay $9,000 to lobby through Tomás’s contacts

<!-- fate:hyperchute/h_permit_wall.choice[2].result -->
Tomás connects you with a city lobbyist who moves your paperwork to the top of the stack. Nine days later, the corridor is approved.

### h_permit_wall · choice 4 → h_b_corridor_granted
<!-- fate:hyperchute/h_permit_wall.choice[3].label -->
Ask Tomás to call in a favor

<!-- fate:hyperchute/h_permit_wall.choice[3].result -->
Tomás makes one phone call from his office and gets your application fast-tracked. “Do not ask me to use that favor twice,” he says.

## h_hearing · THE SAFETY HEARING [scene · gated]

<!-- fate:hyperchute/h_hearing.leadIn -->
Room 4-B sits on the third floor of the city permitting building. You put on your cleanest jacket and bring three printed binders of flight data for the review board.

<!-- fate:hyperchute/h_hearing.prose -->
Room 4-B is small and bright, with a long table for the commissioners. Your forty pages of test data answer their questions better than anyone expected. After two rounds of technical questions, they watch your live test video and one commissioner nods in approval. Eleven minutes later, the board votes to grant your pilot flight corridor.

### h_hearing · choice 1 → h_b_first_corridor
<!-- fate:hyperchute/h_hearing.choice[0].label -->
Accept the permit and fly legally

<!-- fate:hyperchute/h_hearing.choice[0].result -->
The clerk stamps your permit and emails the signed copy. You now have legal permission to fly two hundred feet above the Flats.

## h_june_via_tomas · THE ANGEL INVESTOR [scene · gated]

<!-- fate:hyperchute/h_june_via_tomas.leadIn -->
Tomás calls ahead to warn you, which he rarely does. “Clear your workbench,” he says. “An investor is coming over. Stick to the facts.”

<!-- fate:hyperchute/h_june_via_tomas.prose -->
June Park arrives thirty seconds after Tomás because she was already in the neighborhood. She has backed eleven early startups and moves quickly when she sees potential. She walks under the hanging shuttle and examines the delivery tube. “An overhead line for local deliveries,” she says. “People will pay for faster shipping if it actually works.”

### h_june_via_tomas · choice 1 → h_june_term
<!-- fate:hyperchute/h_june_via_tomas.choice[0].label -->
Hear June’s investment offer

## h_june_cold · YOUR DEMO VIDEO LEAKS [scene · gated]

<!-- fate:hyperchute/h_june_cold.leadIn -->
Your list of interested neighbors passes two hundred names the same week your rooftop test video leaks from a private group chat. Outside attention arrives earlier than planned.

<!-- fate:hyperchute/h_june_cold.prose -->
By Friday, the leaked rooftop test footage reaches four hundred thousand views, and commenters argue about noise and property values. On Monday morning, a well-dressed woman asks downstairs in the laundromat which unit belongs to HYPERCHUTE. June Park walks straight up the stairs to introduce herself.

### h_june_cold · choice 1 → h_june_term
<!-- fate:hyperchute/h_june_cold.choice[0].label -->
Hear June’s investment offer

## h_june_term · JUNE’S OFFER [scene] — speaker: June Park

<!-- fate:hyperchute/h_june_term.leadIn -->
June has a copy of your wiring diagram on her phone. She’s drawn a little red circle around the battery pack.

### h_june_term · negotiation round 1 · June Park
<!-- fate:hyperchute/h_june_term.round[0].prose -->
“I ran your numbers with a headwind. You’d have to charge twice as often.” She holds out the phone. “What does a delivery cost you?”

#### response 1 · June Park
<!-- fate:hyperchute/h_june_term.round[0].prompt[1].label -->
“Under eighty cents once the line is full.”

<!-- fate:hyperchute/h_june_term.round[0].prompt[1].reply -->
“I can see how you get there. How much do we spend while we’re waiting for it to fill up?”

<!-- fate:hyperchute/h_june_term.round[0].prompt[1].flash -->
June wanted today’s costs.

#### response 2 · June Park
<!-- fate:hyperchute/h_june_term.round[0].prompt[0].label -->
“Three forty, including the return trip.”

<!-- fate:hyperchute/h_june_term.round[0].prompt[0].reply -->
“You counted the empty leg.” June rubs out the red circle with her thumb. “Good.”

<!-- fate:hyperchute/h_june_term.round[0].prompt[0].flash -->
June trusted your cost per trip.

#### response 3 · June Park
<!-- fate:hyperchute/h_june_term.round[0].prompt[2].label -->
“We bill by the route. Let me show you the margins.”

<!-- fate:hyperchute/h_june_term.round[0].prompt[2].reply -->
“I’m trying to price one trip across the street.” She waits while you find the right tab.

<!-- fate:hyperchute/h_june_term.round[0].prompt[2].flash -->
June lost patience with the spreadsheet.

#### response 4 · June Park
<!-- fate:hyperchute/h_june_term.round[0].prompt[3].label -->
“Tomás checked the logs. Three forty, even in a headwind.”

<!-- fate:hyperchute/h_june_term.round[0].prompt[3].reply -->
“Tomás made me account for every taxi ride on my last deal.” June grins. “I’ll take that number.”

<!-- fate:hyperchute/h_june_term.round[0].prompt[3].flash -->
Tomás vouched for your figures.

### h_june_term · negotiation round 2 · June Park
<!-- fate:hyperchute/h_june_term.round[1].prose -->
June follows the delivery tube to the window. “Suppose MERIDIAN offers free delivery on this block for a year. Why would anyone pay you?”

#### response 1 · June Park
<!-- fate:hyperchute/h_june_term.round[1].prompt[0].label -->
“Their drones wake the whole block. Our tubes run all night.”

<!-- fate:hyperchute/h_june_term.round[1].prompt[0].reply -->
“So your best hours start when their pilots have to land.” June looks out at the bedroom windows.

<!-- fate:hyperchute/h_june_term.round[1].prompt[0].flash -->
June saw a reason to pay.

#### response 2 · June Park
<!-- fate:hyperchute/h_june_term.round[1].prompt[2].label -->
“We match them here and earn it back on the next block.”

<!-- fate:hyperchute/h_june_term.round[1].prompt[2].reply -->
“What happens when they follow you across the street?” She lets the question hang.

<!-- fate:hyperchute/h_june_term.round[1].prompt[2].flash -->
June saw a price war ahead.

#### response 3 · June Park
<!-- fate:hyperchute/h_june_term.round[1].prompt[1].label -->
“The shopkeepers know us. We handle returns at the door.”

<!-- fate:hyperchute/h_june_term.round[1].prompt[1].reply -->
“I know my grocer too. I still check the price when I get to the register.”

<!-- fate:hyperchute/h_june_term.round[1].prompt[1].flash -->
June doubted customer loyalty would hold.

### h_june_term · after both replies
<!-- fate:hyperchute/h_june_term.prose -->
“I’ll put in a hundred and fifty thousand for eight percent,” June says. “You’ve got that look. What number did you have in mind?”

### h_june_term · outcome variant 1
<!-- fate:hyperchute/h_june_term.vary[0].prose -->
June crosses out the figure she’d penciled in. “I can do one hundred thousand dollars for twelve percent. I’ll keep the rest for when you show me the next prototype.”

### h_june_term · outcome variant 2
<!-- fate:hyperchute/h_june_term.vary[1].prose -->
“A hundred and fifty thousand for eight percent, firm,” June says. “I need an answer before I leave.”

### h_june_term · choice 1 → h_b_wired
<!-- fate:hyperchute/h_june_term.choice[0].label -->
Take $150k for 8%

<!-- fate:hyperchute/h_june_term.choice[0].result -->
The money lands on Wednesday. You have real cash in the bank now.

### h_june_term · choice 2 → h_b_wired
<!-- fate:hyperchute/h_june_term.choice[1].label -->
Negotiate $150k for 7%

<!-- fate:hyperchute/h_june_term.choice[1].result -->
June agrees to seven percent. You sign the paperwork for $150,000.

### h_june_term · choice 3 → h_b_bootstrap
<!-- fate:hyperchute/h_june_term.choice[2].label -->
Turn her down and bootstrap

<!-- fate:hyperchute/h_june_term.choice[2].result -->
She leaves her business card on the workbench anyway. “Move fast if you change your mind,” she says. “My offer will not stay open forever.”

### h_june_term · choice 4 → h_b_wired
<!-- fate:hyperchute/h_june_term.choice[3].label -->
Take her repriced $100k for 12%

<!-- fate:hyperchute/h_june_term.choice[3].result -->
June writes the smaller check for twelve percent to cover the risk she saw in your pitch. You have cash to operate, and you gave up extra equity to get it.

## h_first_drops_clean · FIRST LEGAL DROP [scene · gated]

<!-- fate:hyperchute/h_first_drops_clean.leadIn -->
The batteries finish charging at 4 a.m., and you are already awake to check the weather. The wind is calm, the sky is clear, and your first customer is scheduled for sunrise.

<!-- fate:hyperchute/h_first_drops_clean.prose -->
At 6:58 a.m., Shuttle One holds steady two hundred feet above Mrs. Delgado’s house. The delivery tube releases the package down the landing sleeve, and it lands safely on her porch. Mrs. Delgado cheers while filming the drop on her phone. By noon, sixty neighbors have written their names on a waitlist.

### h_first_drops_clean · choice 1 → h_b_scale_strain
<!-- fate:hyperchute/h_first_drops_clean.choice[0].label -->
Open the waitlist and take every order

<!-- fate:hyperchute/h_first_drops_clean.choice[0].result -->
You decide to grow right away and start scheduling deliveries for the entire list.

### h_first_drops_clean · choice 2 → h_b_scale_strain
<!-- fate:hyperchute/h_first_drops_clean.choice[1].label -->
Cap service at twenty homes for now

<!-- fate:hyperchute/h_first_drops_clean.choice[1].result -->
You deliver to twenty porches with zero broken packages. The test data is clean, though you are leaving quick revenue behind.

## h_first_drops_rogue · TWELVE ROOFS, NO PERMIT [scene · gated]

<!-- fate:hyperchute/h_first_drops_rogue.leadIn -->
Five mornings in, the neighbors are leaving money in envelopes beside their signed waivers. Your test route has paying customers.

<!-- fate:hyperchute/h_first_drops_rogue.prose -->
Yesterday the city van came back twice. This morning a man in the passenger seat is pointing a camera at the roof. Downstairs the food bank has a permit of its own and a stack of deliveries nobody can get to.

### h_first_drops_rogue · choice 1 → h_b_grey_strain
<!-- fate:hyperchute/h_first_drops_rogue.choice[0].label -->
Keep flying unlicensed before sunrise

<!-- fate:hyperchute/h_first_drops_rogue.choice[0].result -->
You keep running sunrise deliveries despite the risk, hoping the city stays one step behind.

### h_first_drops_rogue · choice 2 → h_b_grey_strain
<!-- fate:hyperchute/h_first_drops_rogue.choice[1].label -->
Stop paid flights and help the food bank

<!-- fate:hyperchute/h_first_drops_rogue.choice[1].result -->
The food bank can legally fly under its own permit. It pays $300 a week toward parts, and the city attorney starts following your updates.

## h_sofia_hire · HIRING SOFIA BRANDT [scene · gated] — speaker: Sofia Brandt

<!-- fate:hyperchute/h_sofia_hire.leadIn -->
Word spreads quickly about your landing software issues through the local parts shop and an engineering forum. On a rainy Monday morning, an engineer walks up your stairs looking for work.

<!-- fate:hyperchute/h_sofia_hire.prose -->
Sofia Brandt spent years writing emergency-stop software for wind turbines to keep heavy rotors safe. She reads your flight logs on her way up, spots the bug causing your rough landings, and patches it on your laptop before even sitting down. She sketches three budgets for her time, parts, and testing. Full-time costs $9,500 a week. With three percent equity she can do it for $5,200. A weekly contract covers just the urgent fixes for $4,000.

### h_sofia_hire · choice 1 → h_b_sofia_settled
<!-- fate:hyperchute/h_sofia_hire.choice[0].label -->
Hire Sofia full-time for $9,500 a week

<!-- fate:hyperchute/h_sofia_hire.choice[0].result -->
By Friday, she cuts half the code out of your landing system and fixes the rough drops.

### h_sofia_hire · choice 2 → h_b_sofia_settled
<!-- fate:hyperchute/h_sofia_hire.choice[1].label -->
Give Sofia 3% equity and $5,200 a week half-time

<!-- fate:hyperchute/h_sofia_hire.choice[1].result -->
She accepts the equity deal and shakes your hand. She works half-time for now, which keeps your weekly burn under control.

### h_sofia_hire · choice 3 → h_b_sofia_settled
<!-- fate:hyperchute/h_sofia_hire.choice[2].label -->
Hire Sofia as a $4,000 weekly contractor

<!-- fate:hyperchute/h_sofia_hire.choice[2].result -->
She agrees to work week to week, though she makes it clear she will not turn down a better offer.

## h_marcus_card · A VISITOR FROM MERIDIAN [scene · gated] — speaker: Marcus Vale

<!-- fate:hyperchute/h_marcus_card.leadIn -->
A black sedan has parked across from the laundromat several times this week. On Thursday afternoon, the rear door opens and a corporate executive walks toward your stairs.

<!-- fate:hyperchute/h_marcus_card.prose -->
Marcus Vale, Vice President of Logistics Networks at MERIDIAN, sends his driver away and climbs the stairs alone. He inspects your prototype shuttle carefully. “We tested delivery tubes back in 2027,” he says. “The physics worked, but the unit economics failed. Tell me why yours can make money.”

### h_marcus_card · choice 1 → h_b_after_vale
<!-- fate:hyperchute/h_marcus_card.choice[0].label -->
Stay polite and answer his questions

<!-- fate:hyperchute/h_marcus_card.choice[0].result -->
He laughs at one of your jokes and hands you a thick business card before heading back downstairs.

### h_marcus_card · choice 2 → h_b_after_vale
<!-- fate:hyperchute/h_marcus_card.choice[1].label -->
Tell him MERIDIAN drones are too loud

<!-- fate:hyperchute/h_marcus_card.choice[1].result -->
His smile disappears immediately. “You sound like someone who has never answered to a board,” he says, then walks out.

### h_marcus_card · choice 3 → h_b_after_vale
<!-- fate:hyperchute/h_marcus_card.choice[2].label -->
Pitch him a partnership right now

<!-- fate:hyperchute/h_marcus_card.choice[2].result -->
He shakes his head, looking amused. “Not yet,” he says. “Grow the business first, then call me.”

## h_nadia_call · THE JOURNALIST [scene · gated] — speaker: Nadia Osei

<!-- fate:hyperchute/h_nadia_call.leadIn -->
Your inbox is filling up with podcast invites, cold pitches, and recruiters trying to poach your engineer. Buried among those messages is one email you cannot ignore.

<!-- fate:hyperchute/h_nadia_call.prose -->
Nadia Osei writes the tech column that every local investor reads. She wants to meet for coffee, off the record. Below her signature is a link to her recent report on MERIDIAN’s warehouse injuries, which forced a company vice president out of headquarters. A story from her could put HYPERCHUTE in front of every major investor in the city.

### h_nadia_call · choice 1 → h_b_after_nadia
<!-- fate:hyperchute/h_nadia_call.choice[0].label -->
Give Nadia full access to the workshop

<!-- fate:hyperchute/h_nadia_call.choice[0].result -->
She spends a full day asking tough questions about your hardware and finances. Her feature story runs under the headline THE RAILWAY IN THE SKY.

### h_nadia_call · choice 2 → h_b_after_nadia
<!-- fate:hyperchute/h_nadia_call.choice[1].label -->
Meet off the record and stay careful

<!-- fate:hyperchute/h_nadia_call.choice[1].result -->
You talk over coffee for two hours without giving away trade secrets. She respects your discipline and takes careful notes.

### h_nadia_call · choice 3 → h_b_after_nadia
<!-- fate:hyperchute/h_nadia_call.choice[2].label -->
Decline the interview with no comment

<!-- fate:hyperchute/h_nadia_call.choice[2].result -->
“Founders always say that right before something big happens,” she replies, writing a note in her pad anyway.

## h_act1_close · THE FIRST QUARTER [scene · gated]

<!-- fate:hyperchute/h_act1_close.leadIn -->
Three months pass quickly when you are busy keeping a new business running. On a Tuesday morning, you stand at the top of the stairs and look at how much has changed.

<!-- fate:hyperchute/h_act1_close.prose -->
Mrs. Delgado raises your rent and congratulates you on surviving the first quarter. Your waitlist has grown into a real spreadsheet, and customer orders are bringing in steady revenue. In the next room, thick folders of city correspondence from the Office of Aerial Corridors cover the desk. Bigger challenges are already forming ahead, including copycats and tougher competitors, but you built a working delivery line and picked the people standing beside you.

### h_act1_close · variant 1 (plays when its condition is true)
<!-- fate:hyperchute/h_act1_close.vary[0].prose -->
Mrs. Delgado raises your rent and congratulates you on surviving the first quarter. Your waitlist has grown into a real spreadsheet, and delivery fees keep the lights on, though your bank balance is still dangerously low. In the next room, thick folders of city correspondence from the Office of Aerial Corridors cover the desk. Bigger challenges are already forming ahead, including copycats and tougher competitors, but you built a working delivery line and picked the people standing beside you.

### h_act1_close · choice 1 → h_bridge_y2
<!-- fate:hyperchute/h_act1_close.choice[0].label -->
Move into year two

<!-- fate:hyperchute/h_act1_close.choice[0].result -->
Over the next nine months, your team adds routes and brings in more paying customers.

## h_file_pilot · YOU NEED A FLIGHT PERMIT [scene · gated]

<!-- fate:hyperchute/h_file_pilot.leadIn -->
Your practice drops are working reliably now. From sixty feet up, package after package lands safely on your own roof without a scratch.

<!-- fate:hyperchute/h_file_pilot.prose -->
You have your hardware, your plans, and your early prep in place, and one major piece is still missing: legal airspace. The Office of Aerial Corridors accepts pilot applications every Tuesday. Until you file, you cannot serve paying customers while MERIDIAN’s permitting team keeps claiming new routes across town.

### h_file_pilot · choice 1 → h_b_filing
<!-- fate:hyperchute/h_file_pilot.choice[0].label -->
File the corridor pilot application

<!-- fate:hyperchute/h_file_pilot.choice[0].result -->
You spend forty minutes filling out city forms and check a rare box marked PROPOSED USE: DESCENT LOGISTICS.

## h_b_filing · WAITING ON CITY HALL [bridge]

<!-- fate:hyperchute/h_b_filing.prose -->
The confirmation email arrives at 2:07 a.m. with the subject line APPLICATION RECEIVED. By sunrise, the city system routes your paperwork to Zoning, Insurance, and a sidewalk safety bureau you have never heard of. Over the next week, you keep running roof tests and checking the status page while city reviewers decide whether to let you fly.

### h_b_filing · choice 1 → h_permit_wall
<!-- fate:hyperchute/h_b_filing.choice[0].label -->
Continue

## h_b_advisor_hunt · FINDING AN ADVISOR [bridge]

<!-- fate:hyperchute/h_b_advisor_hunt.prose -->
You make a list of eleven experienced operators who might answer a cold email from a new founder. After cutting the long shots, you send seven messages and get two replies. One consultant asks for an upfront fee just to meet. The other is Priya Raghavan, a retired freight executive your former boss once credited with saving cargo across two strikes. She sends back a meeting time and your own workshop address.

### h_b_advisor_hunt · choice 1 → h_priya_pitch
<!-- fate:hyperchute/h_b_advisor_hunt.choice[0].label -->
Continue

## h_b_paper_first · HOW STARTUPS FAIL ON PAPER [bridge]

<!-- fate:hyperchute/h_b_paper_first.prose -->
You spend the evening reading stories about failed startups. Many of them died from bad legal paperwork before they ever ran out of customers. One founder never assigned his invention to the company and lost it in a dispute with a former employer. Another missed a bad clause in a funding agreement, and a third ended up in court over a handshake deal. Every postmortem gives the same advice: hire a real startup lawyer early. People keep recommending an attorney who works downtown.

### h_b_paper_first · choice 1 → h_b_container
<!-- fate:hyperchute/h_b_paper_first.choice[0].label -->
Continue

## h_b_priya_signed · THINGS THAT WILL KILL YOU FIRST [bridge] — speaker: Priya Raghavan

<!-- fate:hyperchute/h_b_priya_signed.prose -->
Priya puts legal paperwork at the top of her priority list ahead of permits and insurance. “Serious investors will ask for your company files within a month,” she says while sending out her first introductions from your workbench. “You need clean incorporation papers, invention ownership assigned to HYPERCHUTE, and a clear cap table.” Her second contact replies that evening with one question: who is your lawyer? Priya writes down an address downtown and tells you to visit as soon as possible.

### h_b_priya_signed · variant 1 (plays when its condition is true)
<!-- fate:hyperchute/h_b_priya_signed.vary[0].prose -->
Priya puts legal paperwork at the top of her priority list, then pauses when you hand her Tomás’s folder. She reviews the incorporation papers, the invention assignment, and the cap table, then nods in approval. “Good, that saves us a month,” she says. She crosses off item one in red pen and underlines permits, insurance, and the deputy commissioner who controls local airspace. Her first investor introductions go out before evening.

### h_b_priya_signed · variant 2 (plays when its condition is true)
<!-- fate:hyperchute/h_b_priya_signed.vary[1].prose -->
Priya puts legal paperwork at the top of her priority list ahead of permits and insurance. “Serious investors will ask for your company files within a month,” she says while sending out her first introductions from your workbench. When you mention the online templates you put together after leaving that downtown law office, she stays calm, circles item one in red pen, and moves on to your flight permits.

### h_b_priya_signed · choice 1 → h_b_container
<!-- fate:hyperchute/h_b_priya_signed.choice[0].label -->
Continue

## h_b_priya_waitlist · THE LIST SHE LEFT BEHIND [bridge]

<!-- fate:hyperchute/h_b_priya_waitlist.prose -->
Priya leaves the advisor contract unsigned, though she still hands you a single handwritten page titled THINGS THAT WILL KILL YOU FIRST. “Take this for free so you survive long enough to hire me,” she says. The list names permits, insurance, and the deputy commissioner, with PAPERWORK underlined twice at the top because messy legal records ruin real companies. At the bottom is an address downtown for a startup lawyer, which you pin beside your permit deadlines.

### h_b_priya_waitlist · variant 1 (plays when its condition is true)
<!-- fate:hyperchute/h_b_priya_waitlist.vary[0].prose -->
Priya leaves the advisor contract unsigned, though she still hands you a single handwritten page titled THINGS THAT WILL KILL YOU FIRST. “Take this for free so you survive long enough to hire me,” she says. Tomás already handled your legal paperwork, leaving permits, insurance, and the deputy commissioner on the page. You pin the notes above your workbench anyway, because honest advice from a veteran operator is hard to find.

### h_b_priya_waitlist · variant 2 (plays when its condition is true)
<!-- fate:hyperchute/h_b_priya_waitlist.vary[1].prose -->
Priya leaves the advisor contract unsigned, though she still hands you a single handwritten page titled THINGS THAT WILL KILL YOU FIRST. “Take this for free so you survive long enough to hire me,” she says. The list names permits, insurance, and the deputy commissioner, with PAPERWORK underlined twice at the top. You glance at the downloaded templates in your drawer, pin her notes above the workbench, and get back to work on your flight plans.

### h_b_priya_waitlist · choice 1 → h_b_container
<!-- fate:hyperchute/h_b_priya_waitlist.choice[0].label -->
Continue

## h_b_priya_alone · DOING IT ALONE [bridge]

<!-- fate:hyperchute/h_b_priya_alone.prose -->
Working without an advisor means handling every detail yourself, from late-night incorporation forms to insurance rules and supplier agreements. By Thursday, you have signed eleven pages of paperwork and barely understood seven of them. When you try to order motor parts, the vendor portal rejects your homemade contract and flashes a blunt error: GET A LAWYER. Everyone you ask recommends the same downtown attorney, so you write his address on your whiteboard next to this week’s test schedule.

### h_b_priya_alone · variant 1 (plays when its condition is true)
<!-- fate:hyperchute/h_b_priya_alone.vary[0].prose -->
Working without an advisor means handling every operational detail yourself, from late-night permit filings to insurance questions and vendor onboarding. Your parts supplier takes three days to review Tomás’s standard contract, then approves your account without trouble. Your legal foundation is solid, while permits, batteries, and local flight tests remain entirely on your shoulders.

### h_b_priya_alone · variant 2 (plays when its condition is true)
<!-- fate:hyperchute/h_b_priya_alone.vary[1].prose -->
Working without an advisor means handling every detail yourself, from late-night incorporation forms to insurance rules and supplier agreements. By Thursday, your downloaded templates have drawn two rejections from parts vendors and cost you half a week of work. You patch the missing clauses by hand, resubmit the purchase order, and turn back to the flight deadlines written on your whiteboard.

### h_b_priya_alone · choice 1 → h_b_container
<!-- fate:hyperchute/h_b_priya_alone.choice[0].label -->
Continue

## h_b_papered · REAL ON PAPER [bridge]

<!-- fate:hyperchute/h_b_papered.prose -->
The legal packet arrives three days later with sticky tabs marking every signature line. Inside are your corporate charter, company bylaws, the invention assignment giving HYPERCHUTE ownership of your hardware, and a standard stock option plan. Spending $18,000 on paperwork feels dull, though Tomás insists it is the smartest money you will spend all year. “Nobody calls me when things go smoothly,” he says before leaving. He adds one free tip at the door: “Paperwork helps with lawsuits. For the hard calls on freight, keep an experienced operator close.”

### h_b_papered · choice 1
<!-- fate:hyperchute/h_b_papered.choice[0].label -->
Continue

## h_b_rolodex · TOMÁS OPENS HIS CONTACTS [bridge] — speaker: Tomás Reyes

<!-- fate:hyperchute/h_b_rolodex.prose -->
Your one percent equity grant pays off right away. Tomás sends over introductions every couple of days: an insurance broker who understands aerial delivery, a local machine shop with open capacity, and an expensive permit consultant. Near the end of the week, he mentions one more name casually. “An angel investor named June Park has been asking about your delivery tube in the Flats,” he says. “If she shows up, stand firm on your terms.”

### h_b_rolodex · choice 1
<!-- fate:hyperchute/h_b_rolodex.choice[0].label -->
Continue

## h_b_diy · PROBABLY FINE [bridge]

<!-- fate:hyperchute/h_b_diy.prose -->
You download free incorporation templates from three different websites and combine them at 3 a.m. using find-and-replace. You sign pages referencing Delaware corporate law that you barely understand. By Friday, the state database lists HYPERCHUTE as an active company with all filing fees paid. Even so, you know there could be a hidden mistake buried in those forms that will hurt you later.

### h_b_diy · choice 1
<!-- fate:hyperchute/h_b_diy.choice[0].label -->
Continue

## h_b_appeal_prep · FORTY PAGES OF TEST DATA [bridge]

<!-- fate:hyperchute/h_b_appeal_prep.prose -->
You run two hundred tethered test drops over six days and record every metric, including descent speed, wind gusts, mechanical failures, and every design fix afterward. By page thirty, your report reads like real engineering documentation backed by hard numbers. A few days later, the city mails your hearing notice for Room 4-B.

### h_b_appeal_prep · choice 1
<!-- fate:hyperchute/h_b_appeal_prep.choice[0].label -->
Continue

## h_b_rogue_nights · DAWN FLIGHTS [bridge]

<!-- fate:hyperchute/h_b_rogue_nights.prose -->
You set strict rules for your unlicensed flights: run only at sunrise, stay on your own block, collect signed waivers, and mount catch-nets on every participating porch. Neighbors who joined the test start leaving their porch lights on for the 6 a.m. delivery run. On Thursday morning, a government van drives slowly past the building, and everyone on the street pretends to ignore it.

### h_b_rogue_nights · choice 1 → h_first_drops_rogue
<!-- fate:hyperchute/h_b_rogue_nights.choice[0].label -->
Continue

## h_b_corridor_granted · APPROVED AIRSPACE [bridge]

<!-- fate:hyperchute/h_b_corridor_granted.prose -->
The permit arrives as a signed map file granting one flight corridor two hundred feet up across your block and four neighboring streets. You print the map and pin it above the workbench to mark the first legal airspace approved for HYPERCHUTE. At the bottom, the order reads OPERATIONS MAY COMMENCE UPON RECEIPT. Once the packs top off tonight, you can start real deliveries tomorrow morning.

### h_b_corridor_granted · choice 1 → h_first_drops_clean
<!-- fate:hyperchute/h_b_corridor_granted.choice[0].label -->
Continue

## h_b_first_corridor · STAMPED AND APPROVED [bridge]

<!-- fate:hyperchute/h_b_first_corridor.prose -->
You tape the flight certificate above the bench. In small print under the seal, the city requires a safety log for every flight before it will renew the permit. Mrs. Delgado brings back her signed consent form and books the first delivery for Tuesday morning.

### h_b_first_corridor · choice 1 → h_first_drops_clean
<!-- fate:hyperchute/h_b_first_corridor.choice[0].label -->
Continue

## h_b_wired · CASH IN THE BANK [bridge]

<!-- fate:hyperchute/h_b_wired.prose -->
Once the wire arrives, you pay three months of rent up front, buy higher-grade electrical connectors, and reserve time at a local machine shop. June sends one simple rule as your new investor: “Monthly numbers, and no surprises.” You tape her note above the workbench. Having funding solves your immediate cash crunch, and now your main job is keeping spending disciplined while you grow.

### h_b_wired · choice 1
<!-- fate:hyperchute/h_b_wired.choice[0].label -->
Continue

## h_b_bootstrap · BOOTSTRAPPING [bridge]

<!-- fate:hyperchute/h_b_bootstrap.prose -->
You write the cost of parts, power and rent on the whiteboard, then divide by the margin on a single delivery. Every paid drop gets a tally mark. At closing time you count how far you still have to go.

### h_b_bootstrap · choice 1
<!-- fate:hyperchute/h_b_bootstrap.choice[0].label -->
Continue

## h_b_scale_strain · ROUGH LANDINGS [bridge]

<!-- fate:hyperchute/h_b_scale_strain.prose -->
Real customer deliveries turn out harder than your roof tests. Wind coming off Mrs. Delgado’s roof pushes the shuttle off course, her porch catch-sleeve loosens, and your control software reacts too slowly to steady the drop. Delivery forty-one lands hard enough to bruise a box of pears. After reading the flight logs past midnight, you accept reality: your waitlist is growing, your landings are getting worse, and you need to hire a stronger controls engineer.

### h_b_scale_strain · choice 1 → h_sofia_hire
<!-- fate:hyperchute/h_b_scale_strain.choice[0].label -->
Continue

## h_b_grey_strain · NO ROOM FOR ERROR [bridge]

<!-- fate:hyperchute/h_b_grey_strain.prose -->
The city offers a way to keep flying. Get a safety review, fix the rough landings, and you can apply for a temporary corridor. Even on cautious runs, your shuttle shakes in crosswinds because the landing code reacts too late. Sitting on the stairs at midnight reviewing flight logs, you realize you cannot fix this software on your own. You need an expert safety engineer before a gust causes a real accident.

### h_b_grey_strain · choice 1 → h_sofia_hire
<!-- fate:hyperchute/h_b_grey_strain.choice[0].label -->
Continue

## h_b_sofia_settled · STEADY LANDINGS [bridge]

<!-- fate:hyperchute/h_b_sofia_settled.prose -->
In her first week, Sofia rewrites the landing controller from scratch and labels her code updates with blunt notes like “fixed” and “do not touch.” The shuttle stops shaking in wind gusts. You take the clean logs to City Hall, where an inspector clears the route for regular service. She builds a foam crash-test rig in the corner with one rule: ask before touching her equipment. Late that night, a black sedan parks across the street for twenty minutes before driving away. People outside the neighborhood are starting to pay attention.

### h_b_sofia_settled · choice 1
<!-- fate:hyperchute/h_b_sofia_settled.choice[0].label -->
Continue

## h_b_after_vale · ON MERIDIAN’S RADAR [bridge]

<!-- fate:hyperchute/h_b_after_vale.prose -->
You leave Marcus Vale’s card on the workbench for a day, then pin it to your corkboard as a reminder. MERIDIAN officially knows what you are building, and its logistics division spends more in one morning than your entire annual budget. Whether Marcus came to scout you, intimidate you, or explore a future buyout, the conclusion is the same: a major rival is watching, so you need to move faster.

### h_b_after_vale · choice 1
<!-- fate:hyperchute/h_b_after_vale.choice[0].label -->
Continue

## h_b_after_nadia · IN HER NOTEBOOK [bridge]

<!-- fate:hyperchute/h_b_after_nadia.prose -->
Nadia keeps a folder on HYPERCHUTE for the next time aerial delivery makes local news. You start one of your own. At the top of the first page, you write the question you most dread hearing from a reporter. How safe are the drops?

### h_b_after_nadia · choice 1
<!-- fate:hyperchute/h_b_after_nadia.choice[0].label -->
Continue

## h_bridge_y2 · YEAR TWO [cutscene]

<!-- fate:hyperchute/h_bridge_y2.prose -->
Your garage is now a real office with six desks and a server rack where your workbench sat. Nine months of delivery fees paid for the setup while your route map grew onto a second wall. Then MERIDIAN launches Chute, a cheaper copy of Hyperchute. Chute charges forty percent less for the same deliveries and loses money on every drop because MERIDIAN can afford the loss. Your company is now their main target.

### h_bridge_y2 · film screen 1
<!-- fate:hyperchute/h_bridge_y2.screen[0].prose -->
Your garage is now a real office with six desks and a server rack where your workbench sat. Nine months of delivery fees paid for the setup and kept your bank account steady while your route map grew onto a second wall.

### h_bridge_y2 · film screen 1 · variant 1
<!-- fate:hyperchute/h_bridge_y2.screen[0].vary[0].prose -->
Your garage is now a small office with six used desks and a secondhand server rack where your workbench sat. Nine months of delivery fees paid for the setup and kept the business open, though cash is tight while your route map grows onto a second wall.

### h_bridge_y2 · film screen 2
<!-- fate:hyperchute/h_bridge_y2.screen[1].prose -->
Then MERIDIAN launches Chute, a cheaper copy of Hyperchute. Chute charges forty percent less for the same deliveries and loses money on every drop because MERIDIAN can afford the loss. Your company is now their main target.

### h_bridge_y2 · choice 1 → h_price_war
<!-- fate:hyperchute/h_bridge_y2.choice[0].label -->
Continue

## h_price_war · CHUTE CUTS THE PRICE [scene · gated]

<!-- fate:hyperchute/h_price_war.leadIn -->
A blue Chute tube shows up on a lamppost four blocks east, and six more go up overnight. Every sign offers an introductory discount, and your phone starts ringing before you finish your morning walk.

<!-- fate:hyperchute/h_price_war.prose -->
Chute’s discount is working. Your waitlist stops growing, and two customers a day switch to the blue tubes. You sit down with your team over cold pizza to plan a response. Someone has to make the first move.

### h_price_war · choice 1 → h_b_after_pricewar
<!-- fate:hyperchute/h_price_war.choice[0].label -->
Match Chute’s prices and spend cash to keep customers.

<!-- fate:hyperchute/h_price_war.choice[0].result -->
Your new prices barely cover costs, though customers stop leaving the waitlist. Your weekly burn climbs fast.

### h_price_war · choice 2 → h_b_after_pricewar
<!-- fate:hyperchute/h_price_war.choice[1].label -->
Keep your prices and promote your on-time record.

<!-- fate:hyperchute/h_price_war.choice[1].result -->
You publish a weekly report showing a 99.97% on-time rate. Businesses in the Flats pay attention, and insurance companies start calling.

### h_price_war · choice 3 → h_b_after_pricewar
<!-- fate:hyperchute/h_price_war.choice[2].label -->
Leak Chute’s safety incident reports to city regulators.

<!-- fate:hyperchute/h_price_war.choice[2].result -->
You send the incident files to the city anonymously. Most of the reports check out, and city staff start asking questions.

## h_couriers · THE COURIERS DEMAND MORE [scene · gated]

<!-- fate:hyperchute/h_couriers.leadIn -->
You know your contract couriers by name now, including Rosa, Dmitri, and the twins who share a route. Their group chat has gone quiet whenever you walk by, and a formal request is clearly coming.

<!-- fate:hyperchute/h_couriers.prose -->
Contract couriers still carry packages from your ground-floor tubes up to apartment doors. Today they hand you a signed letter asking to become full employees with steady pay and benefits. If you refuse, they will stop carrying Hyperchute packages. MERIDIAN’s couriers stayed quiet, while yours follow the news closely.

### h_couriers · choice 1 → h_b_after_couriers
<!-- fate:hyperchute/h_couriers.choice[0].label -->
Hire them as full W-2 employees with benefits.

<!-- fate:hyperchute/h_couriers.choice[0].result -->
They return the contract signed with a short thank-you note on top. Your payroll jumps, and the whole neighborhood hears about the deal.

### h_couriers · choice 2 → h_b_after_couriers
<!-- fate:hyperchute/h_couriers.choice[1].label -->
Offer guaranteed hourly pay with no benefits.

<!-- fate:hyperchute/h_couriers.choice[1].result -->
Half of the couriers accept the guaranteed pay. The other half keep organizing for full employee status.

### h_couriers · choice 3 → h_b_after_couriers
<!-- fate:hyperchute/h_couriers.choice[2].label -->
Buy stair-climbing attachments to replace human couriers.

<!-- fate:hyperchute/h_couriers.choice[2].result -->
You order stair-climbing units that ship in six weeks. Five weeks later, couriers show up outside your garage with picket signs.

## h_strike · THE COURIER STRIKE [scene · gated]

<!-- fate:hyperchute/h_strike.leadIn -->
Monday morning starts with zero completed routes across the neighborhood. By noon, someone has taped the same strike flyer onto every Hyperchute receiver sleeve on the block.

<!-- fate:hyperchute/h_strike.prose -->
The strike is organized and costly. Couriers refuse every Hyperchute address and explain the dispute to residents at each porch. Chute pays its couriers double to deliver on your blocks. The neighborhood is watching how you handle the standoff.

### h_strike · choice 1 → h_b_after_strike
<!-- fate:hyperchute/h_strike.choice[0].label -->
Negotiate a fair deal with the couriers.

<!-- fate:hyperchute/h_strike.choice[0].result -->
You meet the couriers at the laundromat and sign a real contract on a folding table. Local TV news airs the clip that night.

### h_strike · choice 2 → h_b_after_strike
<!-- fate:hyperchute/h_strike.choice[1].label -->
Hold firm and rely on the stair machines.

<!-- fate:hyperchute/h_strike.choice[1].result -->
Your delivery success rate starts at 94% and drops a point every week. Residents in the Flats start a list of buildings that ban your tubes.

## h_cut_meridian_ipo · MERIDIAN GOES PUBLIC [cutscene · gated]

<!-- fate:hyperchute/h_cut_meridian_ipo.prose -->
MERIDIAN goes public on a Tuesday and finishes the day worth $91B. Its founder appears on every financial network looking calm under the studio lights. “Delivery is solved,” he says. “The last mile belongs to whoever owns the sky.” Meanwhile, your company still operates out of a garage above a laundromat.

### h_cut_meridian_ipo · choice 1 → h_permit_war
<!-- fate:hyperchute/h_cut_meridian_ipo.choice[0].label -->
Continue

## h_permit_war · THE CITY AUDIT [scene · gated]

<!-- fate:hyperchute/h_permit_war.leadIn -->
A certified letter arrives from the city office that oversees your flight routes. That same morning, two inspectors in gray suits park outside and photograph every receiver sleeve on your block.

<!-- fate:hyperchute/h_permit_war.prose -->
The Office of Aerial Corridors opens a full safety audit of every Hyperchute route. Their statement calls it routine, though MERIDIAN’s lobbyists helped push for it. Three of your eleven routes must stop flying during the review. A hearing date is already on the calendar, and the inspectors want all your flight records.

### h_permit_war · choice 1 → h_b_after_audit
<!-- fate:hyperchute/h_permit_war.choice[0].label -->
Give Nadia the lobbying story to publish.

<!-- fate:hyperchute/h_permit_war.choice[0].result -->
Nadia’s story runs Sunday under the headline THE SKY IS FOR SALE. By Monday morning, TV cameras show up at every city hearing.

### h_permit_war · choice 2 → h_b_after_audit
<!-- fate:hyperchute/h_permit_war.choice[1].label -->
Hire a former city regulator for 1.5% equity.

<!-- fate:hyperchute/h_permit_war.choice[1].result -->
Dana Okafor ran the corridors office for nine years and knows who makes the real calls. The audit closes weeks later with a brief clearance letter.

### h_permit_war · choice 3 → h_b_after_audit
<!-- fate:hyperchute/h_permit_war.choice[2].label -->
Comply fully and pause the three flagged routes.

<!-- fate:hyperchute/h_permit_war.choice[2].result -->
You shut down the flagged routes and hand over every requested file. Nine weeks later, the office reopens all three routes with a quiet approval.

## h_fresno · FACTORY DELAYS IN FRESNO [scene · gated]

<!-- fate:hyperchute/h_fresno.leadIn -->
First your supplier sends a polite email saying key parts went to bigger buyers. Then your account manager’s calendar fills up for three straight weeks with no open slots for a call.

<!-- fate:hyperchute/h_fresno.prose -->
The Fresno factory builds your shuttles along with drones for larger rivals, and those rivals just placed bigger orders. Your wait time jumps from six weeks to nineteen. Every grounded shuttle forces you to pay a human courier at a loss.

### h_fresno · choice 1 → h_b_after_fresno
<!-- fate:hyperchute/h_fresno.choice[0].label -->
Double your order and pay $80,000 up front.

<!-- fate:hyperchute/h_fresno.choice[0].result -->
Fresno moves your shuttles onto line three ahead of Chute’s order. Paying cash up front gets immediate priority.

### h_fresno · choice 2 → h_b_after_fresno
<!-- fate:hyperchute/h_fresno.choice[1].label -->
Add a second parts supplier in Reno.

<!-- fate:hyperchute/h_fresno.choice[1].result -->
Reno’s parts cost more and need extra fitting work. When Fresno falls behind again, your shuttles keep shipping.

### h_fresno · choice 3 → h_b_after_fresno
<!-- fate:hyperchute/h_fresno.choice[2].label -->
Give Fresno’s owner 2% equity for guaranteed slots.

<!-- fate:hyperchute/h_fresno.choice[2].result -->
You transfer two percent of your own shares to the factory owner. He frames the stock certificate next to his first dollar and locks in your schedule.

## h_poach_sofia · MERIDIAN TRIES TO HIRE SOFIA [scene · gated] — speaker: Sofia Brandt

<!-- fate:hyperchute/h_poach_sofia.leadIn -->
A MERIDIAN recruiter called the garage twice this month asking for your lead engineer, and Sofia hung up both times. Today a courier delivers a formal written offer directly to her bench.

<!-- fate:hyperchute/h_poach_sofia.prose -->
Sofia sets the offer letter on your desk. MERIDIAN is offering a raise of $6,000 a week, a team of nine engineers, and a Principal title. “I want to stay,” she says, “and I read every line of this offer.” She wrote the landing code that keeps every shuttle safe, and now she has a real option to leave.

### h_poach_sofia · choice 1 → h_b_after_poach
<!-- fate:hyperchute/h_poach_sofia.choice[0].label -->
Give her 2% equity and $1,000 more a week.

<!-- fate:hyperchute/h_poach_sofia.choice[0].result -->
Sofia tears the offer letter in half before you finish speaking. “Principal of a garage,” she says with a quick laugh.

### h_poach_sofia · choice 2 → h_b_after_poach
<!-- fate:hyperchute/h_poach_sofia.choice[1].label -->
Match the raise and keep your equity.

<!-- fate:hyperchute/h_poach_sofia.choice[1].result -->
Sofia stays for the raise. Both of you know the arrangement is strictly about the paycheck now.

### h_poach_sofia · choice 3 → h_b_after_poach
<!-- fate:hyperchute/h_poach_sofia.choice[2].label -->
Let her take the job with your blessing.

<!-- fate:hyperchute/h_poach_sofia.choice[2].result -->
Sofia takes the job at MERIDIAN. After you budget for the crew taking over her work, you save $4,000 a week.

## h_viral · THE FOUR-MINUTE SAVE [scene · gated]

<!-- fate:hyperchute/h_viral.leadIn -->
Tuesday feels ordinary until 3:12 p.m., when every phone in the garage lights up with the same porch-camera video. The view count climbs by millions while you watch.

<!-- fate:hyperchute/h_viral.prose -->
A man on Forty-First Street collapses, and the city 911 drone is eleven minutes out. Your nearest tube delivers a defibrillator to his porch in four minutes, and Rosa, one of your couriers, performs CPR. She stays until the ambulance arrives, and she agrees to talk to reporters about the rescue. The video passes 40 million views nationwide.

### h_viral · variant 1 (plays when its condition is true)
<!-- fate:hyperchute/h_viral.vary[0].prose -->
A man on Forty-First Street collapses. Your tube delivers a defibrillator in four minutes. Rosa, a courier you replaced with a stair machine, happens to be next door. She starts CPR and uses the device before the city drone arrives. The video gets 40 million views. Rosa agrees to an interview, but she plans to talk about losing her job too.

### h_viral · choice 1 → h_b_after_viral
<!-- fate:hyperchute/h_viral.choice[0].label -->
Do the national TV interviews and op-eds yourself.

<!-- fate:hyperchute/h_viral.choice[0].result -->
You do eleven interviews in six days and repeat one simple point about helping real neighborhoods. Forty thousand people join your waitlist.

### h_viral · choice 2 → h_b_after_viral
<!-- fate:hyperchute/h_viral.choice[1].label -->
Ask Rosa to tell her side on TV.

<!-- fate:hyperchute/h_viral.choice[1].result -->
Rosa goes on national TV and tells the story better than any executive could. Viewers trust her immediately, and the response grows even larger.

## h_series_a · THE SERIES A OFFER [scene · gated] — speaker: June Park

<!-- fate:hyperchute/h_series_a.leadIn -->
June slides a term sheet across the table. Her partner from Sandhill stops it halfway with two fingers.

### h_series_a · negotiation round 1 · Sandhill partner
<!-- fate:hyperchute/h_series_a.round[0].prose -->
“Chute is taking four dollars off every delivery.” The Sandhill partner turns a chart toward you. “How much will you spend to keep this block?”

#### response 1 · June Park
<!-- fate:hyperchute/h_series_a.round[0].prompt[3].label -->
“Sofia halved landing time in crosswinds. We can double up.”

<!-- fate:hyperchute/h_series_a.round[0].prompt[3].reply -->
June pulls up the flight logs. “Look at Tuesday. Same crew, same wind, twice the drops.”

<!-- fate:hyperchute/h_series_a.round[0].prompt[3].flash -->
Sofia’s flight logs backed your case.

#### response 2 · Sandhill partner
<!-- fate:hyperchute/h_series_a.round[0].prompt[2].label -->
“Match Chute for a month while we sign the local stores.”

<!-- fate:hyperchute/h_series_a.round[0].prompt[2].reply -->
“A month sounds cheap until you count every package.” He writes the total where June can see it.

<!-- fate:hyperchute/h_series_a.round[0].prompt[2].flash -->
June saw the cost of matching Chute.

#### response 3 · Sandhill partner
<!-- fate:hyperchute/h_series_a.round[0].prompt[1].label -->
“Offer a monthly pass to the families who order most.”

<!-- fate:hyperchute/h_series_a.round[0].prompt[1].reply -->
“I like the cash up front. How many deliveries before that family starts costing you money?”

<!-- fate:hyperchute/h_series_a.round[0].prompt[1].flash -->
Sandhill questioned the subscription margin.

#### response 4 · Sandhill partner
<!-- fate:hyperchute/h_series_a.round[0].prompt[0].label -->
“Add two stops per run. Our cost drops forty percent.”

<!-- fate:hyperchute/h_series_a.round[0].prompt[0].reply -->
“Show me which two.” He leans over the map and starts tracing your route.

<!-- fate:hyperchute/h_series_a.round[0].prompt[0].flash -->
The route math held up.

### h_series_a · negotiation round 2 · Sandhill partner
<!-- fate:hyperchute/h_series_a.round[1].prose -->
The partner flips to your cash forecast. “Suppose the city audits you again and we have eight weeks to get through it. I need costs down by Monday. What goes?”

#### response 1 · Sandhill partner
<!-- fate:hyperchute/h_series_a.round[1].prompt[2].label -->
“Offer the crew equity in exchange for a temporary pay cut.”

<!-- fate:hyperchute/h_series_a.round[1].prompt[2].reply -->
“How many signatures do you need by Monday?” He closes the folder while you count.

<!-- fate:hyperchute/h_series_a.round[1].prompt[2].flash -->
The plan depended on the crew agreeing.

#### response 2 · Sandhill partner
<!-- fate:hyperchute/h_series_a.round[1].prompt[0].label -->
“Pause the two routes losing money on every drop.”

<!-- fate:hyperchute/h_series_a.round[1].prompt[0].reply -->
“Those are the lines I circled.” He lifts his fingers off the paper.

<!-- fate:hyperchute/h_series_a.round[1].prompt[0].flash -->
Sandhill could see the savings.

#### response 3 · Sandhill partner
<!-- fate:hyperchute/h_series_a.round[1].prompt[1].label -->
“Freeze hiring and protect the routes we already serve.”

<!-- fate:hyperchute/h_series_a.round[1].prompt[1].reply -->
“You’ve saved next quarter’s money. Everyone on this week’s payroll is still on it.”

<!-- fate:hyperchute/h_series_a.round[1].prompt[1].flash -->
Sandhill needed cash savings this week.

### h_series_a · after both replies
<!-- fate:hyperchute/h_series_a.prose -->
June slides the paper the rest of the way. “Two million for twenty percent. There’s a pen beside you if you want to change that number.”

### h_series_a · outcome variant 1
<!-- fate:hyperchute/h_series_a.vary[0].prose -->
The partner leaves without his copy. June stays. “I can arrange a $1.2 million rescue for twenty-six percent. That’s as far as I can go.”

### h_series_a · outcome variant 2
<!-- fate:hyperchute/h_series_a.vary[1].prose -->
June writes one figure in the margin. “Two million for twenty percent. I couldn’t get him to move on the price.”

### h_series_a · choice 1 → h_b_after_a
<!-- fate:hyperchute/h_series_a.choice[0].label -->
Accept $2M for 20% equity.

<!-- fate:hyperchute/h_series_a.choice[0].result -->
The $2 million lands in your account on Friday. By Monday you have a hiring plan, a legal budget, and a board meeting scheduled with outside investors.

### h_series_a · choice 2 → h_b_after_a
<!-- fate:hyperchute/h_series_a.choice[1].label -->
Negotiate $2M for 18% equity.

<!-- fate:hyperchute/h_series_a.choice[1].result -->
June signs the deal for eighteen percent. The $2 million arrives in your bank account Friday.

### h_series_a · choice 3 → h_b_after_indep
<!-- fate:hyperchute/h_series_a.choice[2].label -->
Turn down the deal and stay independent.

<!-- fate:hyperchute/h_series_a.choice[2].result -->
June nods and closes her folder. “Then you are betting the company on customer cash every single week,” she says, and leaves without looking back.

### h_series_a · choice 4 → h_b_after_a
<!-- fate:hyperchute/h_series_a.choice[3].label -->
Take $1.2M rescue for 26% equity.

<!-- fate:hyperchute/h_series_a.choice[3].result -->
June backs a smaller rescue wire on tough terms. Giving up twenty-six percent hurts your ownership, yet the company survives to fight MERIDIAN.

## h_board · WHO HOLDS THE GAVEL [scene · gated] — speaker: June Park

<!-- fate:hyperchute/h_board.leadIn -->
After seven drafts the deciding vote is still up for grabs. With at least 55% of the shares you can insist on it. Below that, you’ll need June’s signature.

### h_board · negotiation round 1 · June Park
<!-- fate:hyperchute/h_board.round[0].prose -->
“I’ve just asked my investors to trust you with their savings,” June says. “What do I tell them when they ask who gets the last word?”

#### response 1 · June Park
<!-- fate:hyperchute/h_board.round[0].prompt[0].label -->
“The person who has to face the couriers in the morning.”

<!-- fate:hyperchute/h_board.round[0].prompt[0].reply -->
“You know what a bad call costs them. That counts for something.”

<!-- fate:hyperchute/h_board.round[0].prompt[0].flash -->
June respected your accountability.

#### response 2 · June Park
<!-- fate:hyperchute/h_board.round[0].prompt[1].label -->
“Give them a veto on new debt and leave operations to me.”

<!-- fate:hyperchute/h_board.round[0].prompt[1].reply -->
“Debt is only one way you can spend their money.” She turns the draft back toward you.

<!-- fate:hyperchute/h_board.round[0].prompt[1].flash -->
June wanted broader protection.

#### response 3 · June Park
<!-- fate:hyperchute/h_board.round[0].prompt[3].label -->
“Tomás drafted spending limits that apply even to me.”

<!-- fate:hyperchute/h_board.round[0].prompt[3].reply -->
“I read his draft twice. He’s given me something I can actually enforce.”

<!-- fate:hyperchute/h_board.round[0].prompt[3].flash -->
Tomás’s spending limits reassured June.

#### response 4 · June Park
<!-- fate:hyperchute/h_board.round[0].prompt[2].label -->
“Let them name the chair. I’ll keep running the company.”

<!-- fate:hyperchute/h_board.round[0].prompt[2].reply -->
“The chair sets the agenda. Are you comfortable letting someone else decide what gets heard?”

<!-- fate:hyperchute/h_board.round[0].prompt[2].flash -->
June questioned your grip on the board.

### h_board · negotiation round 2 · June Park
<!-- fate:hyperchute/h_board.round[1].prose -->
“MERIDIAN cuts prices on Friday. I want to conserve cash, you want to fight, and the board splits down the middle. Who makes the call before Monday?”

#### response 1 · June Park
<!-- fate:hyperchute/h_board.round[1].prompt[0].label -->
“Our independent director. We both make our case tonight.”

<!-- fate:hyperchute/h_board.round[1].prompt[0].reply -->
“I’ll take those odds if we both have a say in who sits there.”

<!-- fate:hyperchute/h_board.round[1].prompt[0].flash -->
June liked the shared appointment.

#### response 2 · June Park
<!-- fate:hyperchute/h_board.round[1].prompt[2].label -->
“Give each side one weekend to bring back a plan.”

<!-- fate:hyperchute/h_board.round[1].prompt[2].reply -->
“They’ve already changed their prices. What do the shops charge on Monday?”

<!-- fate:hyperchute/h_board.round[1].prompt[2].flash -->
The delay worried June.

#### response 3 · June Park
<!-- fate:hyperchute/h_board.round[1].prompt[1].label -->
“I do. Give me a month and judge the numbers.”

<!-- fate:hyperchute/h_board.round[1].prompt[1].reply -->
“One month.” June marks a date on her calendar. “I’ll want the numbers that morning.”

<!-- fate:hyperchute/h_board.round[1].prompt[1].flash -->
June put you on the clock.

### h_board · after both replies
<!-- fate:hyperchute/h_board.prose -->
June draws twelve boxes down the margin. “I can live with you breaking ties if we go through the books together every month. Otherwise, let’s pick an independent director.”

### h_board · outcome variant 1
<!-- fate:hyperchute/h_board.vary[0].prose -->
June leaves the signature line blank. With your stake below 55%, you need to agree on an independent director to break ties.

### h_board · outcome variant 2
<!-- fate:hyperchute/h_board.vary[1].prose -->
June slides the pen across the table. “I’ll back you for the deciding vote. Or we can still give it to someone we both trust.”

### h_board · outcome variant 3
<!-- fate:hyperchute/h_board.vary[2].prose -->
June shuts her folder. “Pick an independent with me. Use your shares to push this through and I’ll put my objection in the minutes. Every investor will read it.”

### h_board · choice 1
<!-- fate:hyperchute/h_board.choice[0].label -->
Keep the deciding vote with June’s backing.

<!-- fate:hyperchute/h_board.choice[0].result -->
June initials the line beside your name and calls her partners from the hallway. Through the open door you hear her tell them why she trusts you with the vote.

### h_board · choice 2
<!-- fate:hyperchute/h_board.choice[1].label -->
Let an independent break ties and veto personal job deals.

<!-- fate:hyperchute/h_board.choice[1].result -->
You and June pick a retired ferry captain to break ties. She insists on one rule before she takes the seat. While the company is up for sale, you can’t negotiate a separate executive job with the buyer.

### h_board · choice 3
<!-- fate:hyperchute/h_board.choice[2].label -->
Force the vote through over June’s objection.

<!-- fate:hyperchute/h_board.choice[2].result -->
Your shares carry the motion. June emails the minutes to every investor before you reach the elevator. You spend the ride down watching their names light up your phone.

### h_board · choice 4
<!-- fate:hyperchute/h_board.choice[3].label -->
Keep the deciding vote and accept monthly reviews.

<!-- fate:hyperchute/h_board.choice[3].result -->
June signs beside your name. The first review runs past midnight while the two of you work out what each delivery costs on a rainy day.

## h_bridge_pre_act3 · A YEAR OF PRICE WAR [cutscene · gated]

<!-- fate:hyperchute/h_bridge_pre_act3.prose -->
Three flight corridors shut down for audits and later reopened. The price war drained cash on both sides and made both companies famous across the city. Your landing software reached version nine. The grind continues week after week until everything changes on Richmond Street.

### h_bridge_pre_act3 · variant 1 (plays when its condition is true)
<!-- fate:hyperchute/h_bridge_pre_act3.vary[0].prose -->
Three flight corridors shut down for audits and later reopened. The price war drained cash on both sides and made both companies famous across the city. Your couriers now have health insurance, and your landing software reached version nine. The grind continues week after week until everything changes on Richmond Street.

### h_bridge_pre_act3 · variant 2 (plays when its condition is true)
<!-- fate:hyperchute/h_bridge_pre_act3.vary[1].prose -->
Three flight corridors shut down for audits and later reopened. The price war drained cash on both sides and made both companies famous across the city. Your stair machines took over the routes, the Flats kept its boycott list, and your landing software reached version nine. The grind continues week after week until everything changes on Richmond Street.

### h_bridge_pre_act3 · variant 3 (plays when its condition is true)
<!-- fate:hyperchute/h_bridge_pre_act3.vary[2].prose -->
Three flight corridors shut down for audits and later reopened. The price war drained cash on both sides and made both companies famous across the city. Half your couriers earn guaranteed pay while the other half stay unhappy, and your landing software reached version nine. The grind continues week after week until everything changes on Richmond Street.

### h_bridge_pre_act3 · choice 1 → h_cut_accident
<!-- fate:hyperchute/h_bridge_pre_act3.choice[0].label -->
Continue

## h_b_after_pricewar · SETTLING IN [bridge]

<!-- fate:hyperchute/h_b_after_pricewar.prose -->
Both sides settle into a long fight over every neighborhood block. Blue tubes get knocked down on your streets, and local customers straighten your tubes when they tilt. Both teams check the other side’s prices every hour. The daily discounts squeeze your suppliers and make bigger companies watch closely.

### h_b_after_pricewar · choice 1 → h_couriers
<!-- fate:hyperchute/h_b_after_pricewar.choice[0].label -->
Continue

## h_b_after_couriers · WORD SPREADS ON THE STREET [bridge]

<!-- fate:hyperchute/h_b_after_couriers.prose -->
News of your decision moves through the courier group chat faster than any company email. Drivers talk about it in apartment stairwells and on the bench outside the laundromat. Deliveries continue for now, while residents hear every detail directly from the people at their doors. In the Flats, how you treat your workers shapes how the whole neighborhood treats you.

### h_b_after_couriers · choice 1
<!-- fate:hyperchute/h_b_after_couriers.choice[0].label -->
Continue

## h_b_after_strike · AFTER THE STRIKE [bridge]

<!-- fate:hyperchute/h_b_after_strike.prose -->
A labor fight leaves lasting marks regardless of how it ends. Deliveries start moving again, though some residents leave the strike flyer taped inside their receiver sleeves as a reminder. Both the couriers and the neighborhood remember your choice. MERIDIAN-backed news channels cover the dispute all week to show investors your growing pains.

### h_b_after_strike · choice 1
<!-- fate:hyperchute/h_b_after_strike.choice[0].label -->
Continue

## h_b_after_audit · AFTER THE AUDIT [bridge]

<!-- fate:hyperchute/h_b_after_audit.prose -->
The city review finally wraps up. The gray sedans stop parking outside your building, and an official letter thanks you for your cooperation. One hard fact stays clear after the paperwork closes. City officials control the airspace you need, and politics shape their decisions. Downtown, a MERIDIAN lobbyist closes this file and prepares the next complaint.

### h_b_after_audit · choice 1
<!-- fate:hyperchute/h_b_after_audit.choice[0].label -->
Continue

## h_b_after_fresno · KEEPING THE SHUTTLES COMING [bridge]

<!-- fate:hyperchute/h_b_after_fresno.prose -->
Your shuttle supply becomes steady again. You memorize every machine’s delivery date and check the factory schedule first thing every morning. Each shuttle that arrives on time protects another neighborhood block while Chute waits for you to slip. This quiet factory work happens away from the press, and it matters more than any ad campaign.

### h_b_after_fresno · choice 1
<!-- fate:hyperchute/h_b_after_fresno.choice[0].label -->
Continue

## h_b_after_poach · WHAT THE OFFER MEANT [bridge]

<!-- fate:hyperchute/h_b_after_poach.prose -->
Two more engineers tell you that MERIDIAN recruiters called them this week. You ask everyone in the garage what it would take to keep them on the team.

### h_b_after_poach · choice 1
<!-- fate:hyperchute/h_b_after_poach.choice[0].label -->
Continue

## h_b_after_viral · AFTER THE VIRAL VIDEO [bridge]

<!-- fate:hyperchute/h_b_after_viral.prose -->
The video spreads across the entire country in a single day. People clip it, share it, and talk about it on every major news show. Your waitlist grows by an entire suburb overnight. City hall calls first to congratulate you, and then calls back to ask how much volume you can handle. For the next few weeks, every move your company makes happens in public.

### h_b_after_viral · choice 1
<!-- fate:hyperchute/h_b_after_viral.choice[0].label -->
Continue

## h_b_after_a · NEW INVESTORS, NEW RULES [bridge]

<!-- fate:hyperchute/h_b_after_a.prose -->
A calendar invitation arrives for your first board meeting. You click to move it an hour later and discover you’re a guest. June has already put three items on the agenda, starting with the cost of every route you run.

### h_b_after_a · choice 1
<!-- fate:hyperchute/h_b_after_a.choice[0].label -->
Continue

## h_b_after_indep · ON YOUR OWN [bridge]

<!-- fate:hyperchute/h_b_after_indep.prose -->
Turning down the round leaves you dependent on paying customers. Every Monday, you sit down with the bookkeeper and work out which invoices have to clear before Friday. You tape your weekly runway numbers onto the office wall so the whole team sees the exact math.

### h_b_after_indep · choice 1
<!-- fate:hyperchute/h_b_after_indep.choice[0].label -->
Continue

## h_cut_accident · RICHMOND STREET, 4:51 P.M. [cutscene]

<!-- fate:hyperchute/h_cut_accident.prose -->
A part in the version-nine landing software fails, and Shuttle Fourteen drops a forty-pound package from sixty feet up. A fifty-eight-year-old nurse is biking home after a shift at the hospital where she has worked for thirty-one years. The package strikes her and leaves her badly injured. A bystander films the scene, and by midnight every news station in the city leads with Hyperchute.

### h_cut_accident · variant 1 (plays when its condition is true)
<!-- fate:hyperchute/h_cut_accident.vary[0].prose -->
A part in the version-nine landing software fails after Sofia’s former team ships an update, and Shuttle Fourteen drops a forty-pound package from sixty feet up. A fifty-eight-year-old nurse is biking home after a shift at the hospital where she has worked for thirty-one years. The package strikes her and leaves her badly injured. A bystander films the scene, and by midnight every news station in the city leads with Hyperchute.

### h_cut_accident · choice 1 → h_accident
<!-- fate:hyperchute/h_cut_accident.choice[0].label -->
Continue

## h_accident · THE FIRST FORTY-EIGHT HOURS [scene]

<!-- fate:hyperchute/h_accident.leadIn -->
You get the call at 4:53 and reach Richmond Street by 5:20, just ahead of the second news van. The damaged package sits inside a police chalk box on the pavement, and you realize you turned off the shuttle’s tracking beacon from your phone on the drive over.

<!-- fate:hyperchute/h_accident.prose -->
Your lawyers advise you to say nothing, and your insurer tells you to hold off on any payment. You know the faulty shuttle belonged to your company. The corridors office has launched an emergency investigation, while Chute’s couriers deliver flowers to Ms. Chen’s neighborhood. It is a calculated stunt, and it is winning over the block.

### h_accident · variant 1 (plays when its condition is true)
<!-- fate:hyperchute/h_accident.vary[0].prose -->
Your insurer tells you to say nothing and hold off on any payment. You know the faulty shuttle belonged to your company. The corridors office has launched an emergency investigation, while Chute’s couriers deliver flowers to Ms. Chen’s neighborhood. It is a calculated stunt, and it is winning over the block.

### h_accident · choice 1
<!-- fate:hyperchute/h_accident.choice[0].label -->
Ground the fleet, pay $40,000, release the report.

<!-- fate:hyperchute/h_accident.choice[0].result -->
You ground every shuttle, pay $40,000 toward Ms. Chen’s care and publish the full technical fault report. Your insurer warns it creates legal risk, while city officials praise you for acting responsibly.

### h_accident · choice 2
<!-- fate:hyperchute/h_accident.choice[1].label -->
Pay a $90,000 private settlement with an NDA.

<!-- fate:hyperchute/h_accident.choice[1].result -->
Ms. Chen’s lawyer agrees to a fair payout, and you write a huge check with a strict silence clause. Your shuttles keep flying with the same bug still inside version nine.

### h_accident · choice 3
<!-- fate:hyperchute/h_accident.choice[2].label -->
Blame the outside contractor who mounted the sleeve.

<!-- fate:hyperchute/h_accident.choice[2].result -->
Your filing blames the installation contractor, and people see right through it. The contractor’s lawyers fire back the next day, turning the crash into a public fight.

## h_press_storm · NADIA HAS THE LEAKED REPORT [scene · gated] — speaker: Nadia Osei

<!-- fate:hyperchute/h_press_storm.leadIn -->
The crash is now national news, with cable channels looping the porch video and a senator mentioning Hyperchute during a press conference. By noon the number of missed calls from Nadia has reached double digits.

<!-- fate:hyperchute/h_press_storm.prose -->
When you call back, she picks up on the first ring. Someone inside the corridors office leaked her the early investigation draft, and she goes to print in forty-eight hours. “I would rather get your side directly,” she says. “Either way, I am publishing this story.”

### h_press_storm · choice 1
<!-- fate:hyperchute/h_press_storm.choice[0].label -->
Give her everything on the record.

<!-- fate:hyperchute/h_press_storm.choice[0].result -->
Nadia prints your full fault report and highlights that you grounded the fleet before the city ordered it. Ms. Chen is still recovering, and the public knows you told the truth.

### h_press_storm · choice 2
<!-- fate:hyperchute/h_press_storm.choice[1].label -->
Try to steer her coverage and downplay details.

<!-- fate:hyperchute/h_press_storm.choice[1].result -->
The published article is softer than it could have been. Nadia keeps careful notes on every fact you tried to leave out.

### h_press_storm · choice 3
<!-- fate:hyperchute/h_press_storm.choice[2].label -->
Give her no comment and end the meeting.

<!-- fate:hyperchute/h_press_storm.choice[2].result -->
Nadia publishes the leaked draft without your response. The headline puts the word “cover-up” right above Hyperchute’s name.

## h_sofia_verdict · VERSION NINE [scene · gated] — speaker: Sofia Brandt

<!-- fate:hyperchute/h_sofia_verdict.leadIn -->
The garage lights have stayed on all night for a week. You find Sofia at her workbench at 6 a.m. surrounded by cold coffee and error logs with the failed line circled heavily in red.

<!-- fate:hyperchute/h_sofia_verdict.prose -->
Sofia wrote the version-nine code that failed, and she has barely slept while rebuilding the landing system from scratch. Version ten stops safely from any height. Now she wants to know what kind of company she works for before deciding whether to stay. “Tell me how we handle mistakes,” she says, “and I will tell you if I am staying.”

### h_sofia_verdict · choice 1
<!-- fate:hyperchute/h_sofia_verdict.choice[0].label -->
Promise full honesty and public safety fixes.

<!-- fate:hyperchute/h_sofia_verdict.choice[0].result -->
Sofia stays and puts her name on version ten. She proves the new emergency stop in front of the whole team by dropping a test shuttle onto foam blocks outside.

### h_sofia_verdict · choice 2
<!-- fate:hyperchute/h_sofia_verdict.choice[1].label -->
Tell her survival comes before everything else.

<!-- fate:hyperchute/h_sofia_verdict.choice[1].result -->
Sofia quits and leaves instructions for the engineers taking over her code. After covering her shifts, the company saves $4,000 a week.

## h_suspension · EMERGENCY SUSPENSION HEARING [scene · gated]

<!-- fate:hyperchute/h_suspension.leadIn -->
This time the city posts the hearing notice straight to its public website with no advance call. Friday morning in Room 4-B, the committee that oversees your routes will vote on shutting down your fleet.

<!-- fate:hyperchute/h_suspension.prose -->
The corridors office votes Friday on grounding every Hyperchute route during the investigation. Chute’s lobbyists are pushing their own system as a safer replacement right away. You can testify in person, send Tomás, or accept a temporary pause.

### h_suspension · variant 1 (plays when its condition is true)
<!-- fate:hyperchute/h_suspension.vary[0].prose -->
The corridors office votes Friday on grounding every Hyperchute route during the investigation. Chute’s lobbyists are pushing their own system as a safer replacement right away. Since you have no retained lawyer on call, you can testify in person or accept a temporary pause.

### h_suspension · choice 1
<!-- fate:hyperchute/h_suspension.choice[0].label -->
Testify yourself and answer the committee’s questions.

<!-- fate:hyperchute/h_suspension.choice[0].result -->
You testify for eleven minutes and give every commissioner a copy of your technical review. The board still votes 4–1 for a ninety-day suspension, though the dissenting commissioner praises your honesty on the record.

### h_suspension · choice 2
<!-- fate:hyperchute/h_suspension.choice[1].label -->
Send Tomás to argue the legal rules.

<!-- fate:hyperchute/h_suspension.choice[1].result -->
Tomás wins the technical arguments while losing the room’s sympathy. The board suspends your routes indefinitely. “You needed to stand up there yourself,” Tomás tells you afterward.

### h_suspension · choice 3
<!-- fate:hyperchute/h_suspension.choice[2].label -->
Accept a ninety-day pause without fighting.

<!-- fate:hyperchute/h_suspension.choice[2].result -->
Your shuttles stay grounded for ninety days while Chute triples its prices on your old routes. People in the Flats remember who paused for safety and who raised prices.

## h_offer · MARCUS MAKES AN OFFER [scene · gated] — speaker: Marcus Vale

<!-- fate:hyperchute/h_offer.leadIn -->
A month into the crisis, buyers start circling your company. Most send emails or make quick phone calls, while one competitor walks up your garage stairs on a Sunday afternoon carrying a thick contract folder.

<!-- fate:hyperchute/h_offer.prose -->
Marcus Vale walks into your garage alone and hesitates for a second before speaking. “I am offering two hundred million dollars to buy Hyperchute,” he says. “Your team joins MERIDIAN, and your tubes switch to our network. Otherwise you keep losing money during an investigation while we lobby the city against you. Look at the math and take the deal.”

### h_offer · variant 1 (plays when its condition is true)
<!-- fate:hyperchute/h_offer.vary[0].leadIn -->
Your independent director calls as Marcus climbs the garage stairs: she’ll hear his bid, and a separate job for you is off the table. Downstairs, Mrs. Delgado still holds her loan agreement, so if you sell she gets the first $20,000.

### h_offer · variant 2 (plays when its condition is true)
<!-- fate:hyperchute/h_offer.vary[1].leadIn -->
Your independent director calls as Marcus climbs the garage stairs. She’ll hear his bid for the company. A separate job for you is off the table.

### h_offer · variant 3 (plays when its condition is true)
<!-- fate:hyperchute/h_offer.vary[2].leadIn -->
On Sunday afternoon, Marcus climbs the stairs with a thick contract folder. Downstairs, Mrs. Delgado still has the loan agreement in her ledger. If you sell, she gets the first $20,000 of your proceeds.

### h_offer · choice 1
<!-- fate:hyperchute/h_offer.choice[0].label -->
Sell Hyperchute to MERIDIAN for $200 million.

### h_offer · choice 2
<!-- fate:hyperchute/h_offer.choice[1].label -->
Join MERIDIAN yourself as an executive.

### h_offer · choice 3 → h_war_room
<!-- fate:hyperchute/h_offer.choice[2].label -->
Refuse the $200 million buyout and keep fighting.

<!-- fate:hyperchute/h_offer.choice[2].result -->
You close the folder and slide it back across the workbench. Marcus stands up and fixes his jacket, looking almost relieved. “Then prove you can win,” he says, and heads downstairs.

## h_war_room · THE WAR ROOM [scene · gated]

<!-- fate:hyperchute/h_war_room.leadIn -->
News of your refusal leaks by Monday morning. That night, everyone still working at Hyperchute shows up at the garage without being asked. You pull out a letter from the city. Routes can reopen once version ten passes inspection.

<!-- fate:hyperchute/h_war_room.prose -->
Your remaining team gathers around the whiteboards with takeout noodles to pick the final move. A public offering needs strong numbers and a good reputation. You could also release the technology for free or fight MERIDIAN for one more quarter. To fly again, the crew will have to get the new software cleared.

### h_war_room · choice 1 → h_roadshow
<!-- fate:hyperchute/h_war_room.choice[0].label -->
File to take Hyperchute public.

<!-- fate:hyperchute/h_war_room.choice[0].result -->
Making the call gives the team fresh focus after weeks of doubt. You wipe the whiteboard clean and write one goal in the center: IPO.

### h_war_room · choice 2
<!-- fate:hyperchute/h_war_room.choice[1].label -->
Open-source all of Hyperchute’s technology.

### h_war_room · choice 3 → h_last_stand
<!-- fate:hyperchute/h_war_room.choice[2].label -->
Fight MERIDIAN on the street for one quarter.

## h_roadshow · THE IPO ROAD SHOW [scene]

<!-- fate:hyperchute/h_roadshow.leadIn -->
The investment bankers running your IPO start skeptical, and by the second meeting they ask serious questions and buy into the business. Soon a schedule lands in your inbox for eleven cities in nine days.

<!-- fate:hyperchute/h_roadshow.prose -->
Investors in the first ten cities back your pitch. On the morning of the eleventh meeting, MERIDIAN announces free deliveries for a full quarter across every neighborhood you serve. The bankers cut your offer price to one third of its expected value. The senior banker explains calmly while cleaning his glasses. “Investors believe your story,” he says. “They just want proof that you can survive a direct attack from a giant. Survive one quarter, and we will still be here.”

### h_roadshow · choice 1
<!-- fate:hyperchute/h_roadshow.choice[0].label -->
Accept the low price and sell to MERIDIAN’s syndicate.

### h_roadshow · choice 2 → h_last_stand
<!-- fate:hyperchute/h_roadshow.choice[1].label -->
Wait one more quarter and prove the business.

<!-- fate:hyperchute/h_roadshow.choice[1].result -->
None of the bankers laugh, which shows they take you seriously. On the flight home, you write one goal across the back of the term sheet and show it to your team: ANSWER THE QUESTION.

## h_ipo_road · AT THE IPO TABLE [scene]

<!-- fate:hyperchute/h_ipo_road.leadIn -->
The bankers send the invitation. On the conference table is a copy of your customer list, printed on a stack of paper thicker than the prospectus.

<!-- fate:hyperchute/h_ipo_road.prose -->
The bankers have read the accident report. Now they want to hear about the quarter you just survived. You flew free routes for schools and the food bank, then sold forty thousand prepaid subscriptions. The senior banker slides over two offers. A public listing at a fair price depends on full disclosure, enough cash, and a strong record. MERIDIAN’s group of buyers is ready to sign today.

### h_ipo_road · choice 1
<!-- fate:hyperchute/h_ipo_road.choice[0].label -->
Accept the fair price and take Hyperchute public.

### h_ipo_road · choice 2
<!-- fate:hyperchute/h_ipo_road.choice[1].label -->
Cancel the IPO and sell to MERIDIAN’s syndicate.

## h_last_stand · THE LAST QUARTER [scene · gated]

<!-- fate:hyperchute/h_last_stand.leadIn -->
Everyone in the garage focuses on one clear target. You draw ninety boxes on the main whiteboard for the next ninety days, and you cross out box one right away.

<!-- fate:hyperchute/h_last_stand.prose -->
The city clears version ten for flight. Marcus has withdrawn his original offer, but a MERIDIAN-led group is willing to buy at a discount. You have ninety days to prove Hyperchute can survive on its own. Chute is outspending you ten to one, so you have to earn back the neighborhood’s trust fast.

### h_last_stand · choice 1 → h_ipo_road
<!-- fate:hyperchute/h_last_stand.choice[0].label -->
Run free routes for local schools and food banks.

<!-- fate:hyperchute/h_last_stand.choice[0].result -->
After ninety days, residents across the Flats back you again, buying forty thousand prepaid plans to keep the service alive. Investment bankers start calling to set up a pricing meeting.

### h_last_stand · choice 2
<!-- fate:hyperchute/h_last_stand.choice[1].label -->
Sell the company to a MERIDIAN-led syndicate.

### h_last_stand · choice 3
<!-- fate:hyperchute/h_last_stand.choice[2].label -->
Keep fighting on every route until cash runs out.

## h_sublet · HALF A GARAGE [scene · gated]

<!-- fate:hyperchute/h_sublet.leadIn -->
Rent is due Friday, and your bank balance is dangerously low. While you are going over the bills, a man from a nearby vinyl-cutting shop knocks on the door. He just lost his lease and asks if you know anyone with extra space.

<!-- fate:hyperchute/h_sublet.prose -->
You have extra space right here. Renting out half the garage would cover your lease and keep the lights on. He offers to pay the full quarter up front in cash today. He glances up at your shuttle hanging from the ceiling. “Is that thing safe?” he asks. Before you can answer, he shrugs and says it is safer than his old landlord, then pulls out his checkbook.

### h_sublet · choice 1
<!-- fate:hyperchute/h_sublet.choice[0].label -->
Sublet half the garage for cash today.

<!-- fate:hyperchute/h_sublet.choice[0].result -->
By Monday, a loud vinyl cutter runs right under Shuttle One, and your new tenant’s coffee mug sits on your workbench. The space is cramped, though your rent is fully covered. Mrs. Delgado approves of the deal and brings him a potted plant.

### h_sublet · choice 2
<!-- fate:hyperchute/h_sublet.choice[1].label -->
Keep the whole garage and find rent elsewhere.

<!-- fate:hyperchute/h_sublet.choice[1].result -->
You turn him down and keep the entire garage to yourself. You spend the next week sorting through equipment to see what you can sell to make rent.

## h_fare · THE FARE [scene · gated]

<!-- fate:hyperchute/h_fare.leadIn -->
An angel investor across town gives you thirty minutes on Thursday. That meeting could save the company, though your transit card and wallet are both empty.

<!-- fate:hyperchute/h_fare.prose -->
You put on your only good suit and your tight dress shoes. The station attendant sees your empty pockets and holds a hand over the button that opens the gate. Mrs. Delgado is still at the laundromat nearby. You have time to ask her for help or walk the whole way.

### h_fare · choice 1
<!-- fate:hyperchute/h_fare.choice[0].label -->
Walk through the gate without paying the fare.

<!-- fate:hyperchute/h_fare.choice[0].result -->
The attendant buzzes you through. Forty minutes later, you pitch the investor with total urgency and walk out with a thirty-thousand-dollar check. On the way home, you buy a loaded transit card for a kid waiting at the station.

### h_fare · choice 2
<!-- fate:hyperchute/h_fare.choice[1].label -->
Walk ninety minutes each way and pay nothing.

<!-- fate:hyperchute/h_fare.choice[1].result -->
You show up sweaty with dust on your dress shoes and close a twenty-five-thousand-dollar check from an investor who hates late arrivals. Your feet ache for the rest of the week.

### h_fare · choice 3
<!-- fate:hyperchute/h_fare.choice[2].label -->
Ask Mrs. Delgado to lend you train fare.

<!-- fate:hyperchute/h_fare.choice[2].result -->
She hands you a laminated senior transit pass with a photo of her retired neighbor Maria. “She won’t mind,” Mrs. Delgado says. You close the thirty-thousand-dollar check and return her pass with a full fare card taped to it.

## h_last_fifteen · FIFTEEN DOLLARS [scene · gated]

<!-- fate:hyperchute/h_last_fifteen.leadIn -->
The company has less than a week of cash left. You empty your pockets on the workbench and count out fifteen dollars of your own.

<!-- fate:hyperchute/h_last_fifteen.prose -->
Through the floor you can hear the change machine in the laundromat. Fifteen dollars in quarters will keep the garage meter running for a week. In your other pocket is a grocery list that comes to just under fifteen.

### h_last_fifteen · choice 1
<!-- fate:hyperchute/h_last_fifteen.choice[0].label -->
Pay the electric meter and work hungry.

<!-- fate:hyperchute/h_last_fifteen.choice[0].result -->
The workbench stays powered for seven more days. You work through the week dizzy and hungry, eating plain pasta and drinking tap water while you finish the wiring.

### h_last_fifteen · choice 2
<!-- fate:hyperchute/h_last_fifteen.choice[1].label -->
Buy groceries and work on paper this week.

<!-- fate:hyperchute/h_last_fifteen.choice[1].result -->
You buy rice, eggs, and tomatoes and eat a real meal. The workbench stays dark for a week while you sketch designs on paper using light from the laundromat stairwell. Mrs. Delgado leaves the stairwell light on for you without saying a word.

## h_plastic · CREDIT CARDS [scene · gated]

<!-- fate:hyperchute/h_plastic.leadIn -->
Three envelopes arrive in the mail during the same week, each holding a new credit card you applied for months ago. Combined, the limits barely equal the price of a used car, though with under eight weeks of runway, that cash looks huge.

<!-- fate:hyperchute/h_plastic.prose -->
Payroll is due on Friday. The banks will advance twenty-five thousand dollars across the three cards, and the interest comes to three hundred and fifty dollars a week. Each application has your name on it.

### h_plastic · choice 1
<!-- fate:hyperchute/h_plastic.choice[0].label -->
Max out all three credit cards for $25,000.

<!-- fate:hyperchute/h_plastic.choice[0].result -->
Three card charges ruin your personal credit score and keep the company alive. High interest charges start piling up immediately, and you tape the maxed-out cards to the garage wall so you never forget the cost.

### h_plastic · choice 2
<!-- fate:hyperchute/h_plastic.choice[1].label -->
Cut up the cards and refuse the debt.

<!-- fate:hyperchute/h_plastic.choice[1].result -->
You cut through each card with the kitchen scissors. You still have to find the money for payroll, but you can put the bank envelopes in the trash.

## h_b_coffee_shop · THE COFFEE SHOP [bridge · gated]

<!-- fate:hyperchute/h_b_coffee_shop.leadIn -->
An introduction lands in your inbox from Elliot Vance, the president of ATLAS Retail. He wants to meet at a local coffee shop in the Flats.

<!-- fate:hyperchute/h_b_coffee_shop.prose -->
The small coffee shop is four blocks from your garage, with fogged-up windows and one open table by the front glass. From the sidewalk, you spot Vance sitting inside with his coat off and a napkin covered in sketches of delivery routes. A black town car sits idling at the curb outside while you pull the front door open and head in.

### h_b_coffee_shop · choice 1 → h_ghost_check
<!-- fate:hyperchute/h_b_coffee_shop.choice[0].label -->
Continue

## h_ghost_check · SIGNED OVER COFFEE [scene] — speaker: Elliot Vance

<!-- fate:hyperchute/h_ghost_check.leadIn -->
He stands up to shake your hand before you even reach his table, drawing looks from half the room.

<!-- fate:hyperchute/h_ghost_check.prose -->
In person, he is sharper and warmer than in his conference videos. He asks smart questions about your numbers and checks your neighborhood corridor plan from memory. Between coffee refills, he makes a direct offer. “I’m in for two hundred and fifty thousand,” he says. “My own personal money, separate from ATLAS.” He signs the investment papers right on the table and shakes your hand. “The wire will hit within the month,” he promises while the nearby tables pretend they are not listening.

### h_ghost_check · choice 1
<!-- fate:hyperchute/h_ghost_check.choice[0].label -->
Count on the wire and start hiring tonight.

<!-- fate:hyperchute/h_ghost_check.choice[0].result -->
You post two openings and set aside $800 a week for recruiting and training. You plan to make the offers once you find the right people.

### h_ghost_check · choice 2
<!-- fate:hyperchute/h_ghost_check.choice[1].label -->
File the papers and wait for the wire.

<!-- fate:hyperchute/h_ghost_check.choice[1].result -->
You lock the signed paperwork in a folder and refuse to hire anyone until the cash lands in your account. You scrawl a reminder across the folder in red ink. CELEBRATE AFTER THE WIRE CLEARS.

## h_ghost_dies_spent · THE CANCELED WIRE [scene · gated]

<!-- fate:hyperchute/h_ghost_dies_spent.leadIn -->
Elliot Vance’s two-hundred-and-fifty-thousand-dollar wire is long overdue. At first, his office said legal was reviewing it. Later, they stopped replying. Today his assistant sent one stiff line promising a call.

<!-- fate:hyperchute/h_ghost_dies_spent.prose -->
Elliot finally calls on Tuesday from his personal cell phone. “I owe you the truth,” he says. He is leaving ATLAS for a bigger executive job at a rival company, and his new employer bans him from making personal startup investments. The entire deal is canceled. You have two new hires starting Monday morning, and the money you promised to pay them is gone.

### h_ghost_dies_spent · choice 1
<!-- fate:hyperchute/h_ghost_dies_spent.choice[0].label -->
Call both new hires tonight and rescind offers.

<!-- fate:hyperchute/h_ghost_dies_spent.choice[0].result -->
You make two awful phone calls and cancel both start dates. You cross the salaries off the budget. From now on, money only counts after it hits the bank.

### h_ghost_dies_spent · choice 2
<!-- fate:hyperchute/h_ghost_dies_spent.choice[1].label -->
Keep both hires and find the money elsewhere.

<!-- fate:hyperchute/h_ghost_dies_spent.choice[1].result -->
You call both hires to confirm their start dates and set aside enough for their first paychecks. Priya hears you kept your word and sends a short note of support.

## h_ghost_dies_clean · THE CANCELED WIRE [scene · gated]

<!-- fate:hyperchute/h_ghost_dies_clean.leadIn -->
Elliot Vance’s two-hundred-and-fifty-thousand-dollar wire is long overdue. After weeks of legal excuses and silence, a call comes in from a personal phone number outside ATLAS.

<!-- fate:hyperchute/h_ghost_dies_clean.prose -->
“I owe you the truth,” Elliot says. He is leaving ATLAS for a rival company whose strict rules forbid his personal investments, including the deal he signed with you. He apologizes twice and sounds genuinely sorry. You hang up feeling disappointed, though at least you never put that money in the budget.

### h_ghost_dies_clean · choice 1
<!-- fate:hyperchute/h_ghost_dies_clean.choice[0].label -->
Thank him for telling you and part cleanly.

<!-- fate:hyperchute/h_ghost_dies_clean.choice[0].result -->
He appreciates that you stayed calm and professional. Elliot moves through big retail jobs every few years with fresh budgets, and he puts your name in his private folder marked SOMEDAY, PROPERLY.

### h_ghost_dies_clean · choice 2
<!-- fate:hyperchute/h_ghost_dies_clean.choice[1].label -->
Tell him how badly his broken deal hurt.

<!-- fate:hyperchute/h_ghost_dies_clean.choice[1].result -->
Telling him off feels satisfying during the phone call. Elliot hangs up before you finish, and the next email you send him goes unanswered.

## h_insolvency · RUNWAY ZERO [scene]

<!-- fate:hyperchute/h_insolvency.leadIn -->
On Tuesday morning you open the banking app. The company has spent its last dollar.

<!-- fate:hyperchute/h_insolvency.prose -->
Payroll bounces, and the bank sends an automated warning email. Investors stop answering your texts once word gets out that you are out of cash. HYPERCHUTE has only weeks left to survive, and every option left on the table is painful.

### h_insolvency · choice 1
<!-- fate:hyperchute/h_insolvency.choice[0].label -->
Take a $40,000 bridge loan against company assets

<!-- fate:hyperchute/h_insolvency.choice[0].result -->
You sign the loan documents at 11 p.m., putting up the patents, the shuttles, and the delivery tube designs as collateral.

### h_insolvency · choice 2
<!-- fate:hyperchute/h_insolvency.choice[1].label -->
Take June’s $90,000 down round for 10% equity

<!-- fate:hyperchute/h_insolvency.choice[1].result -->
You call June with the numbers before she can hear the bad news from somebody else. She agrees to wire the cash in exchange for a new block of shares worth ten percent and a seat on the board.

### h_insolvency · choice 3
<!-- fate:hyperchute/h_insolvency.choice[2].label -->
Sell the team and patents to MERIDIAN

<!-- fate:hyperchute/h_insolvency.choice[2].result -->
MERIDIAN buys your engineers, your patents, and your domain name. Your neighborhood delivery network gets folded into one of their corporate divisions.

### h_insolvency · choice 4
<!-- fate:hyperchute/h_insolvency.choice[3].label -->
Shut down the company and declare bankruptcy

<!-- fate:hyperchute/h_insolvency.choice[3].result -->
You pay off the final bills using your personal savings. People in the Flats still talk about the shuttles you built in a room above the laundromat.

## h_burnout · BREAKING POINT [scene]

<!-- fate:hyperchute/h_burnout.leadIn -->
It starts with small mistakes. You miss your usual highway exit, reread the same email four times, and coffee stops waking you up. Then one morning your hands start shaking over the keyboard and you break down crying.

<!-- fate:hyperchute/h_burnout.prose -->
The doctor asks when you last slept through the night. You have to pull out your calendar to work it out. The entire company depends on your health, and you are out of strength. Something has to change this week.

### h_burnout · choice 1
<!-- fate:hyperchute/h_burnout.choice[0].label -->
Pay $6,000 for three weeks of cover

<!-- fate:hyperchute/h_burnout.choice[0].result -->
You pay a temporary manager to take your shifts. On your way out you write down every key process, including the trick for restarting the shuttle. For the first time in months, you can switch off your phone.

### h_burnout · choice 2
<!-- fate:hyperchute/h_burnout.choice[1].label -->
Push through the exhaustion and keep working

<!-- fate:hyperchute/h_burnout.choice[1].result -->
You refuse to step away from the workbench. Your work gets sloppier, and your team quietly starts working around you. The next crisis will hit you while you are already worn down.

### h_burnout · choice 3
<!-- fate:hyperchute/h_burnout.choice[2].label -->
Walk away and shut down the company

<!-- fate:hyperchute/h_burnout.choice[2].result -->
You decide your health matters more than saving the business. You hand the keys to the wind-down lawyers and close the doors.

## HYPERCHUTE · ENDINGS

### ending: triumph_ipo — THE PEOPLE’S NETWORK [triumph]
<!-- fate:hyperchute/end.triumph_ipo.prose -->
HYPERCHUTE goes public at 9:31 a.m. Mrs. Delgado presses the opening bell on the exchange floor in her house slippers and a borrowed coat. Your delivery network now belongs to the people it serves, and you built it without selling out to MERIDIAN.

#### ending triumph_ipo · film screen 1
<!-- fate:hyperchute/end.triumph_ipo.screen[0].prose -->
The night before the IPO, the pricing call runs ninety minutes past midnight. The lead banker keeps circling the higher share price that will grab headlines. You stick to the lower share price so regular families will not get wiped out if the stock drops.

When you say your final number, the call goes quiet. Across the table, the lawyer who drafted the offer closes his eyes in relief.

#### ending triumph_ipo · film screen 2
<!-- fate:hyperchute/end.triumph_ipo.screen[1].prose -->
At 9:28 a.m., the stock exchange floor is loud and crowded. Someone hands you a wooden sign with your ticker symbol on it, and your hands feel steady for the first time in three years.

Mrs. Delgado stands at the podium rail in a borrowed coat and her house slippers. At eighty-one, she decided she was going to stay comfortable. She rests her hand on the bell button and smiles at the cameras.

At 9:31, she presses it, and the opening bell rings across the whole room.

#### ending triumph_ipo · film screen 3
<!-- fate:hyperchute/end.triumph_ipo.screen[2].prose -->
By the time the market closes, shares in your aerial delivery network belong to teachers’ pension funds, index funds, and a retired dispatcher in Ohio who bought eleven shares at lunch. The front cover of the offering document keeps the line your lawyers tried to cut: THE NEIGHBORHOODS IT SERVES.

Over the Flats that evening, your shuttles hover on schedule and lower packages gently onto porches that used to sit inside a gray no-service zone. The old map was wrong, and your company proved it.

#### ending triumph_ipo · film screen 4
<!-- fate:hyperchute/end.triumph_ipo.screen[3].prose -->
Back in a MERIDIAN planning office, a printer pushes out an updated city delivery map. The old LOW-DENSITY YIELD label over your neighborhood is gone, and the new label reads COMPETITOR.

#### ending triumph_ipo · interlude (the years after)
<!-- fate:hyperchute/end.triumph_ipo.interlude.prose -->
Two years of board decks and quarterly investor calls pass quickly. You now have real wealth, and your shuttles fly across the Flats every day. Running a steady public company leaves you restless for a bigger problem. June picks up on the first ring when you call. “I knew you would call,” she says. “What are we building next?”

### ending: acquired — SOLD TO MERIDIAN [sale]
<!-- fate:hyperchute/end.acquired.prose -->
MERIDIAN paints your delivery tubes blue and brings them to wealthy neighborhoods with higher profit margins. You keep the old Flats sticker on your desk as a reminder of what you gave up.

#### ending acquired · interlude (the years after)
<!-- fate:hyperchute/end.acquired.interlude.prose -->
You spend four years vesting inside the company that bought you out. You have a nice office with your name on the door and no window. You watch MERIDIAN shelve your plans for the neighborhood and call it cost control. In the fourth winter, you walk past your old prototype locked in a lobby display case. Your non-compete expired in June. You pull out your notebook that night and make the first call toward what comes next.

### ending: bankrupt — BANKRUPT BUT BELOVED [noble]
<!-- fate:hyperchute/end.bankrupt.prose -->
You take down the HYPERCHUTE sign and clear out the garage. Word spreads through the Flats before the last box reaches the curb. Neighbors stop at the stairs to ask what you will build next.

#### ending bankrupt · interlude (the years after)
<!-- fate:hyperchute/end.bankrupt.interlude.prose -->
You spend a year living in your parents’ basement and consulting for founders who need your hard-earned advice. Your old model rockets still sit on the shelf in your bedroom, and dinner with your parents is quiet and supportive. You even drive a delivery van for a rival company for three months to learn their routes from the inside. You keep the old garage sign under your bed. When the phone finally rings about a new company, your failure has prepared you for it.

### ending: become_them — YOU BECAME WHAT YOU FOUGHT [disgrace]
<!-- fate:hyperchute/end.become_them.prose -->
Your MERIDIAN security badge feels heavy at first, and then you get used to it. Your old prototype hangs in the corporate lobby under glass with a plaque calling it a HERITAGE ARTIFACT. Some mornings your company car drives past the old laundromat, and you keep your eyes straight ahead.

#### ending become_them · interlude (the years after)
<!-- fate:hyperchute/end.become_them.interlude.prose -->
Five years pass with three promotions and your own division. You are very good at running a huge corporation, which bothers you more than you admit. In April, the company quietly shuts down the old Flats routes, and you sign the press release because it is your job. Late at night, you still open a private folder of projects you want to build on your own. Your non-compete ends on a Tuesday, and you start calling engineers on Wednesday.

### ending: walkaway_opensource — THE DESIGNS BELONG TO EVERYONE [transformation]
<!-- fate:hyperchute/end.walkaway_opensource.prose -->
You publish all of your designs for free, including the flight software, the tube blueprints, and the safety reports. Within a year, four hundred small delivery lines are running in four hundred different neighborhoods under local names. That is exactly what you wanted to see.

#### ending walkaway_opensource · interlude (the years after)
<!-- fate:hyperchute/end.walkaway_opensource.interlude.prose -->
You spend two years running a small nonprofit foundation to keep the open technical standard clean and honest. Four hundred local delivery networks are running across the country. Then a postcard arrives from Cape Canaveral showing relay satellites, launch schedules, and a handwritten note: THE NEXT DELIVERY LINE GOES PAST THE ATMOSPHERE. You recognize the ambition immediately.


---

# TELEPORT, INC. — Be there without going.

## TELEPORT · OPENING FILM

### film screen 1 — LOOKING UP
<!-- fate:teleport/prologue[0].prose -->
It starts when you look back up at the sky.

Your time running Hyperchute is over. Whatever money it made you and whatever stress it caused, you still want to build again. You keep checking rocket launch schedules in your spare time while other companies fly machines and cargo overhead. One huge problem is still sitting up there unsolved.

### film screen 2 — THE PROBLEM
<!-- fate:teleport/prologue[1].prose -->
People are working on the Moon now, with real bases, shifts, and supply contracts at the south pole. Every hour a human works on the lunar surface costs a fortune and puts a life in danger. Back on Earth, skilled operators sit ready to control lunar robots from safety. The problem is physics: radio signals take 1.3 seconds to reach the Moon and 1.3 seconds to come back. An operator has to wait 2.6 seconds to see a robot on the Moon respond.

Everyone in the space industry says that 2.6-second gap makes remote work too slow and too risky to sell.

People said your last company was impossible too.

### film screen 3 — THE THESIS
<!-- fate:teleport/prologue[2].prose -->
Then someone sends you a nine-year-old, four-hundred-page engineering paper. The author self-published it because no science journal wanted to print math that long.

The paper lays out a chain of relay satellites between Earth and the Moon that pass signals from one node to the next without drops. Built properly, the network locks the connection to a steady 2.6 seconds, the fastest speed physics allows.

Every agency and venture fund turned the author down for nine years. His name is Dr. Omid Farrokh. On page one, he wrote a note in the margin: THE DELAY IS THE PROOF. PRETENDING IS THE ENEMY.

### film screen 4 — THE CAPE
<!-- fate:teleport/prologue[3].prose -->
You lease an old hangar at Cape Canaveral over the phone without visiting it first. It is right on the Florida coast where rockets have launched for a century.

You have a starting budget, a building lease, and a Tuesday meeting with a scientist carrying nine years of research in a cardboard box.

Your product is simple: a control chair on Earth, a robot on the Moon, and an honest 2.6-second link between them.

Last night you filed the papers for TELEPORT, INC. The pitch fits in four words: be there without going.

## t_entry · THE MAN WITH THE THESIS [scene] — speaker: Dr. Omid Farrokh

<!-- fate:teleport/t_entry.leadIn -->
You leased an empty hangar near Cape Canaveral without seeing it first. After your last company ended, you finally have room to build something new.

<!-- fate:teleport/t_entry.prose -->
Dr. Omid Farrokh arrives with a cardboard box of bound papers and skips the small talk. He spent nine years at NASA trying to fund one system: a ring of relay satellites that passes a signal around the Moon and cuts a round trip to 2.6 seconds. “Everyone called the market science fiction,” he says, setting the box on your table. “I read about your plan to fly parcels over a neighborhood nobody wanted to serve. You built a working prototype above a laundromat. That is the kind of partner I want.” He slides over the top printout. On the cover, he wrote: A BODY ON THE MOON, A CHAIR ON EARTH.

### t_entry · choice 1 → t_pact
<!-- fate:teleport/t_entry.choice[0].label -->
Shake his hand and build it together

<!-- fate:teleport/t_entry.choice[0].result -->
He shakes your hand firmly. “Good,” he says. “Now we need to have the hard conversation before lawyers get involved.”

### t_entry · choice 2 → t_pact
<!-- fate:teleport/t_entry.choice[1].label -->
Question his math for an hour first

<!-- fate:teleport/t_entry.choice[1].result -->
You push him on signal strength, satellite handovers, and station-keeping fuel. He answers every question cleanly and fills the whole whiteboard. By the end of the hour, he is smiling.

### t_entry · choice 3 → t_pact
<!-- fate:teleport/t_entry.choice[2].label -->
Tell him you wanted to build alone

<!-- fate:teleport/t_entry.choice[2].result -->
“I know,” he says calmly. “Hyperchute was yours alone. This company needs deep orbital physics, and you need me to build it.” You look at the cover page again and know he is right.

## t_pact · THE SPLIT [scene] — speaker: Dr. Omid Farrokh

<!-- fate:teleport/t_pact.leadIn -->
Before lawyers draft anything, Omid wants the ownership split settled in plain terms. He wants to know who owns what and who makes the final call.

<!-- fate:teleport/t_pact.prose -->
Omid writes three equity splits on a yellow legal pad. “Fifty-fifty means equal partners. Sixty-forty means you run the company and my life’s work sits inside it. Anything lower,” he taps the third line, “makes me an employee with a fancy title, and we should admit that out loud.” He sets the pen between you. “I invented the relay chain. You know how to keep a company alive. Circle the split that fits. I will sign it, and I will remember it.”

### t_pact · choice 1 → t_b_first_night
<!-- fate:teleport/t_pact.choice[0].label -->
Split the company fifty-fifty as equal partners

<!-- fate:teleport/t_pact.choice[0].result -->
He signs right away. Then he writes the date on the corner of the page, tears it off, and hands it to you. “Keep that for when things get tough,” he says.

### t_pact · choice 2 → t_b_first_night
<!-- fate:teleport/t_pact.choice[1].label -->
Take sixty-forty so someone breaks ties

<!-- fate:teleport/t_pact.choice[1].result -->
“Sixty-forty,” he repeats, and signs the sheet. “For the record, I would have taken fifty-five.” He smiles once, then folds his copy and puts it in his pocket.

### t_pact · choice 3 → t_b_first_night
<!-- fate:teleport/t_pact.choice[2].label -->
Offer seventy-thirty as a standard technical split

<!-- fate:teleport/t_pact.choice[2].result -->
He pauses, signs the paper, and folds his copy neatly. “Standard technical split,” he says. “I spent nine years learning what people think my work is worth.” He stays polite all afternoon, and the warmth leaves the room.

## t_b_first_night · TWO CHAIRS, ONE HANGAR [bridge]

<!-- fate:teleport/t_b_first_night.prose -->
At 11 p.m. you add Omid’s name to the company papers. TELEPORT, INC. now has two founders, a hangar lease, and a cardboard box of orbital math. Omid stays late and lines up his printouts neatly on a steel shelf. Outside, a HALCYON rocket lifts off from a pad eleven miles south. You see the bright flash first, and the sound hits the roof almost a minute later because sound travels slowly across that distance. Neither of you speaks. That short delay is the whole problem your company exists to solve.

### t_b_first_night · choice 1 → t_june_condition
<!-- fate:teleport/t_b_first_night.choice[0].label -->
Continue

## t_june_condition · JUNE’S CONDITION [scene] — speaker: June Park

<!-- fate:teleport/t_june_condition.leadIn -->
June Park calls right after your incorporation papers go through. Two days later she flies to the Cape, picks a diner by the causeway, and brings a closed folder.

<!-- fate:teleport/t_june_condition.prose -->
June listens to your full pitch, then opens the folder and slides a drafted seed term sheet across the table. “Six hundred and fifty thousand dollars,” she says. “I have one condition. The money comes with me.” The second page lists her as Chief Financial Officer. “I wrote eleven angel checks and watched other people build. Before I had money, I ran operations for nine years, and that is what I am best at. I want to be your third founder.” June looks nervous as she waits for your answer.

### t_june_condition · choice 1 → t_b_warroom
<!-- fate:teleport/t_june_condition.choice[0].label -->
Make June CFO and cofounder for $650k and 12%

<!-- fate:teleport/t_june_condition.choice[0].result -->
She lets out a long breath and smiles. By Friday she has a desk in the hangar, a working payroll system, and a weekly spreadsheet titled WAYS WE DIE that she sends to all three founders.

### t_june_condition · choice 2 → t_b_warroom
<!-- fate:teleport/t_june_condition.choice[1].label -->
Take $400k for 9% and keep June as an angel

<!-- fate:teleport/t_june_condition.choice[1].result -->
She handles the refusal calmly. She lowers the check to $400,000, wires it the same day, and wishes you luck. After that, her messages turn formal and arrive during office hours full of hard questions.

### t_june_condition · choice 3 → t_b_warroom
<!-- fate:teleport/t_june_condition.choice[2].label -->
Turn down all investors for now

<!-- fate:teleport/t_june_condition.choice[2].result -->
“Bootstrapping a space company,” she says. “That is either your smartest call or your worst.” She pays for lunch and leaves the folder behind. “Call me when the bills get big.”

## t_b_warroom · THE MAP OF EVERYTHING [bridge]

<!-- fate:teleport/t_b_warroom.prose -->
Omid takes over the back wall of the hangar and builds what he calls the map of everything. He draws lunar flight paths in chalk, places magnets for relay satellites, and tapes new cost charts over old ones. In the center he pins two photos: the gray Moon nearby, and red Mars much farther away. All week, every meeting turns back into an argument over those two photos. On Friday, Omid calls a one-hour founders-only meeting and closes the door.

### t_b_warroom · choice 1 → t_moon_v_mars
<!-- fate:teleport/t_b_warroom.choice[0].label -->
Continue

## t_moon_v_mars · MOON VERSUS MARS [scene] — speaker: Dr. Omid Farrokh

<!-- fate:teleport/t_moon_v_mars.leadIn -->
The door closes, and the debate you put off all week is now on the table. This meeting decides which world TELEPORT serves first.

<!-- fate:teleport/t_moon_v_mars.prose -->
Omid argues for Mars first. “The Moon is just a demo. Mars is the real mission. A four-to-twenty-four-minute signal delay is a problem worth a lifetime.” He originally designed the relay chain for Mars, and everyone in space knows it. The budget charts on the wall tell a harder truth. Mars is ten years and a billion dollars away. The Moon already has bases, contracts, tourists, and a 2.6-second delay you can sell today. Omid looks at you. “You break the tie,” he says quietly. “Make the call.”

### t_moon_v_mars · variant 1 (plays when its condition is true)
<!-- fate:teleport/t_moon_v_mars.vary[0].prose -->
Omid argues for Mars first. “The Moon is just a demo. Mars is the real mission. A four-to-twenty-four-minute signal delay is a problem worth a lifetime.” He originally designed the relay chain for Mars, and everyone in space knows it. The budget charts on the wall tell a harder truth. Mars is ten years and a billion dollars away. The Moon already has bases, contracts, tourists, and a 2.6-second delay you can sell today. June puts a finger on the first lunar contract and asks when Mars will have one. Omid looks at you. “You break the tie,” he says quietly. “Make the call.”

### t_moon_v_mars · choice 1 → t_b_moon_won
<!-- fate:teleport/t_moon_v_mars.choice[0].label -->
Start with the Moon, promise Mars in writing

<!-- fate:teleport/t_moon_v_mars.choice[0].result -->
You write under the Mars photo, dated and signed: MARS, WHEN THE MOON PAYS FOR IT. Omid reads it twice. “Then I will build a Moon business that earns us Mars,” he says.

### t_moon_v_mars · choice 2 → t_b_moon_won
<!-- fate:teleport/t_moon_v_mars.choice[1].label -->
Commit to the Moon and drop Mars

<!-- fate:teleport/t_moon_v_mars.choice[1].result -->
You take the Mars photo off the wall yourself. Omid nods, says “Understood,” and works in silence the rest of the day. The next morning, the photo is missing from the trash can.

### t_moon_v_mars · choice 3 → t_b_moon_won
<!-- fate:teleport/t_moon_v_mars.choice[2].label -->
Focus on the Moon, fund one small Mars bench

<!-- fate:teleport/t_moon_v_mars.choice[2].result -->
You assign one bench and one junior engineer to run Mars simulations at night on spare servers. It is small, and Omid protects it carefully. The cost is low enough that nobody complains right away.

## t_b_moon_won · THE COMPANY THE HOUR BUILT [bridge]

<!-- fate:teleport/t_b_moon_won.prose -->
The decision holds, and the wall map is redrawn around the Moon. The company plan is simpler now: relay satellites in lunar orbit, robot bodies at the south pole, and a control chair on Earth. Every few days another company’s rocket launches down the coast while your rent and payroll bills keep arriving. Next, TELEPORT needs robot hardware tough enough to work in space. The best machinist you know runs his shop an hour north in Titusville.

### t_b_moon_won · choice 1 → t_ray_bodies
<!-- fate:teleport/t_b_moon_won.choice[0].label -->
Continue

## t_ray_bodies · THE ONLY HANDS IN TOWN [scene] — speaker: Ray Freres

<!-- fate:teleport/t_ray_bodies.leadIn -->
Ray Freres runs a machine shop where everyone writes orders in a paper ledger by the register. His crew has a reputation for finishing jobs early.

<!-- fate:teleport/t_ray_bodies.prose -->
Ray reads your spec sheet once. You need three prototype robot bodies that handle sharp moon dust, 300-degree temperature swings, and clumsy tourist operators. “Everyone wants to build for space now,” he says. “Space is just harsh weather.” His price is direct: $120,000 for space-grade parts and three prototype builds. “Pay cash up front and I start Monday. Ask for payment terms and you wait behind my paying clients. You can also buy a single prototype for half the price.”

### t_ray_bodies · choice 1 → t_b_bodies_started
<!-- fate:teleport/t_ray_bodies.choice[0].label -->
Pay $120,000 cash up front to start Monday

<!-- fate:teleport/t_ray_bodies.choice[0].result -->
Ray initials his ledger in front of you and nods once. His crew puts the first frame on the workbench before your wire even clears.

### t_ray_bodies · choice 2 → t_b_bodies_started
<!-- fate:teleport/t_ray_bodies.choice[1].label -->
Pay $60,000 for a single prototype

<!-- fate:teleport/t_ray_bodies.choice[1].result -->
“One body, then,” he says, and puts your order behind a satellite bracket job and a defense contract. You have one chance to get the demo right.

### t_ray_bodies · choice 3 → t_b_bodies_started
<!-- fate:teleport/t_ray_bodies.choice[2].label -->
Build the robot bodies yourself in-house

<!-- fate:teleport/t_ray_bodies.choice[2].result -->
Ray shrugs and closes his ledger. You hire two machinists and buy a milling machine for the hangar. The shop starts building parts fast and spending cash even faster.

## t_b_bodies_started · SOMETHING WITH HANDS [bridge]

<!-- fate:teleport/t_b_bodies_started.prose -->
Six weeks later, a finished prototype stands in the corner of the hangar with cables running to a test rack. It is bare gray metal with camera masts on top instead of a head. Whenever Omid runs the arm through its startup test, everyone on the shop floor stops to watch. The relay software hides inside server racks, so this robot body is the first part of TELEPORT anyone can actually see and understand.

### t_b_bodies_started · choice 1 → t_cascade_test
<!-- fate:teleport/t_b_bodies_started.choice[0].label -->
Continue

## t_cascade_test · TWO POINT SIX [scene] — speaker: Dr. Omid Farrokh

<!-- fate:teleport/t_cascade_test.leadIn -->
For the first full relay test, you rent time on three commercial satellites and a ground dish in Chile. Every command travels to the Moon and back for real.

<!-- fate:teleport/t_cascade_test.prose -->
Mission control is four desks pushed together in the hangar. Omid calls out the handover countdown while a giant red timer climbs on the main screen. At 2.61 seconds, the video feed shows the test robot closing its fingers around a rubber ball, and everyone at the desks cheers. Omid stays in his chair and stares at the screen. “Two point six seconds,” he says. “That number is our real product. Marketing can say whatever it wants, and customers are still buying those 2.6 seconds. Protect that number.”

### t_cascade_test · choice 1
<!-- fate:teleport/t_cascade_test.choice[0].label -->
Frame 2.61 and hang it by the door

<!-- fate:teleport/t_cascade_test.choice[0].result -->
You print 2.61 on a plain poster and hang it by the front entrance. Half your visitors ask what it means. Omid never talks about the poster, though you catch him straightening the frame as he walks past.

### t_cascade_test · choice 2
<!-- fate:teleport/t_cascade_test.choice[1].label -->
Throw a hangar dinner for the team tonight ($2,000)

<!-- fate:teleport/t_cascade_test.choice[1].result -->
Someone finds a taco shop willing to cater at 9 p.m., and the machinists bring their families. It is the first relaxed night since you started, and nobody brings up runway once.

### t_cascade_test · choice 3
<!-- fate:teleport/t_cascade_test.choice[2].label -->
Invite a Shackleton Verge commander to watch

<!-- fate:teleport/t_cascade_test.choice[2].result -->
Commander Rafael Salazar watches by video from the lunar south pole with his arms folded. After forty minutes he says, “Run it again.” You run it again and it holds at 2.61 seconds. “Interesting,” he says, which his staff later tells you is high praise.

## t_quote · THE QUOTE [scene · gated]

<!-- fate:teleport/t_quote.leadIn -->
The Lunar Commerce Expo is eleven weeks away. Every Moon base operator, tourist broker, and space investor will be in one hall, and your prototype must pass safety rules for a live demo.

<!-- fate:teleport/t_quote.prose -->
The safety and relay quote arrives on Tuesday. It covers flight-rating the demo robot, reserving live satellite relay windows during the expo, and buying the hall insurance required to drive a remote robot in front of a crowd. The full package costs $180,000. You can spend less by cutting the backup link or asking Ray to cover the kit on credit.

### t_quote · variant 1 (plays when its condition is true)
### t_quote · choice 1 → t_allin_expo
<!-- fate:teleport/t_quote.choice[0].label -->
Pay $180,000 to flight-rate the full setup

<!-- fate:teleport/t_quote.choice[0].result -->
The wire leaves at 4:59 p.m., one minute before the bank closes. Omid looks over your shoulder at the balance and says quietly, “Good. Now we are serious.”

### t_quote · choice 2 → t_allin_expo
<!-- fate:teleport/t_quote.choice[1].label -->
Pay $95,000 and skip the backup relay

<!-- fate:teleport/t_quote.choice[1].result -->
You pay for the robot safety kit and cut the backup relay path. Omid signs off unhappily, then doubles his own testing hours to make sure the single line holds.

### t_quote · choice 3 → t_allin_expo
<!-- fate:teleport/t_quote.choice[2].label -->
Ask Ray to build the kit on credit

<!-- fate:teleport/t_quote.choice[2].result -->
Ray guesses how low your bank account is before you finish asking. He agrees to build the kit on credit, writes a new line in his ledger, and says, “Everyone gets one favor.” Both of you know you owe him.

## t_allin_expo · ALL OF IT [scene]

<!-- fate:teleport/t_allin_expo.leadIn -->
Just as you settle the safety plan, the expo sends a second invoice for the booth and travel.

<!-- fate:teleport/t_allin_expo.prose -->
The invoice lists floor space, heavy freight for a robot crate, mandatory union hall labor, and non-refundable hotel deposits. A big booth costs $45,000 and puts you beside the main entrance. A tiny booth costs $18,000 and makes you look small next to ten thousand attendees. Skipping the expo means waiting a full year for another room with these buyers. Three days in that convention hall will decide if TELEPORT raises money or stalls.

### t_allin_expo · choice 1 → t_b_expo_eve
<!-- fate:teleport/t_allin_expo.choice[0].label -->
Spend $45,000 on a full island booth

<!-- fate:teleport/t_allin_expo.choice[0].result -->
You book a twenty-by-twenty island booth with the robot on a raised stage under a spotlight. The layout makes your tiny team look like a major aerospace company.

### t_allin_expo · choice 2 → t_b_expo_eve
<!-- fate:teleport/t_allin_expo.choice[1].label -->
Spend $18,000 on a small corner booth

<!-- fate:teleport/t_allin_expo.choice[1].result -->
You rent a ten-by-ten booth at the end of an aisle between a valve shop and a moon-dust grease startup. It is cramped, and the robot works the same either way.

### t_allin_expo · choice 3 → t_b_expo_eve
<!-- fate:teleport/t_allin_expo.choice[2].label -->
Skip the booth and crash with borrowed badges

<!-- fate:teleport/t_allin_expo.choice[2].result -->
Ray lends you spare exhibitor badges and connects you with a friendly freight handler. The plan is simple: park the crate beside his booth, borrow power, and run demos in the aisle until security stops you.

## t_b_expo_eve · THE NIGHT BEFORE [bridge]

<!-- fate:teleport/t_b_expo_eve.prose -->
You check into a mid-priced hotel near the convention hall and hand over the company card. The card reader pauses for an extra second before it approves the rooms, and you try not to think about your bank balance. Upstairs, Omid checks the satellite relay booking confirmations again and again. Down in the loading dock, a wooden crate holds your demo robot. Tomorrow morning, ten thousand people from the space industry will walk past your demo.

### t_b_expo_eve · choice 1 → t_expo_demo
<!-- fate:teleport/t_b_expo_eve.choice[0].label -->
Continue

## t_expo_demo · A CHAIR ON EARTH [scene]

<!-- fate:teleport/t_expo_demo.leadIn -->
Day one opens inside a hall packed with expensive displays: full-size lander mockups, a sixty-foot LED Moon, and HALCYON’s two-story pavilion. Your setup is one robot, one control chair, a live test-yard link, and a big red timer.

<!-- fate:teleport/t_expo_demo.prose -->
Before the doors open, you test the link. You move your arm in the control chair and see the robot copy you 2.6 seconds later. Most teams hide the delay in their demos. The first visitors are lining up outside.

### t_expo_demo · variant 1 (plays when its condition is true)
<!-- fate:teleport/t_expo_demo.vary[0].leadIn -->
You slip into the hall with borrowed badges. Ray lets you plug the chair and timer into his power strip. Omid sets up the test link while you keep an eye on the security guard at the end of the aisle.

### t_expo_demo · choice 1 → t_expo_checks
<!-- fate:teleport/t_expo_demo.choice[0].label -->
Tell visitors about the 2.6-second delay

<!-- fate:teleport/t_expo_demo.choice[0].result -->
Every hour, you tell the crowd that the signal needs 2.6 seconds to get to the Moon and back. By day two, visitors count the seconds out loud and cheer when the robot hand closes. Your demo draws the loudest crowd on the floor.

### t_expo_demo · choice 2 → t_expo_checks
<!-- fate:teleport/t_expo_demo.choice[1].label -->
Hide the lag with timed demo scripts

<!-- fate:teleport/t_expo_demo.choice[1].result -->
You script every move and time your talking points to cover the 2.6-second gap. Visitors walk away thinking the link is instant. Omid hates hiding the truth and looks grim behind the console all day.

### t_expo_demo · choice 3 → t_expo_checks
<!-- fate:teleport/t_expo_demo.choice[2].label -->
Let strangers drive freely with zero script

<!-- fate:teleport/t_expo_demo.choice[2].result -->
Visitors sit down, fumble the controls, and feel the real delay. One signal hiccup freezes the screen for thirty stressful seconds. Even after that, strangers walk away telling friends they moved a real machine.

## t_expo_checks · THREE PIECES OF PAPER [scene]

<!-- fate:teleport/t_expo_checks.leadIn -->
By the final afternoon, your voice is hoarse and the demo robot needs a new wrist motor. A commander and two investors are waiting beside the crate.

<!-- fate:teleport/t_expo_checks.prose -->
Commander Rafael Salazar from the lunar south pole watches the demo twice. “My maintenance backlog at Shackleton Verge is nine months,” he says. “Put your robot at my base for a paid pilot. I will sign a letter of intent today.” Next, retail executive Elliot Vance steps up. “I want to back this project. Four hundred thousand dollars for an advance order of control chairs.” At the end of the aisle stands Conrad Hale in a gray suit. “ALEPH reviewed your test data all week,” he says. “We want to lead your Series A. Can we have dinner tonight?”

### t_expo_checks · variant 1 (plays when its condition is true)
<!-- fate:teleport/t_expo_checks.vary[0].leadIn -->
By the last afternoon the robot needs a new wrist motor. You recognize Elliot Vance from the coffee shop in the Flats. This time he has a purchase order from his company. Commander Salazar and another investor are waiting beside him.

### t_expo_checks · choice 1 → t_hotel_card
<!-- fate:teleport/t_expo_checks.choice[0].label -->
Sign Salazar’s pilot letter on the crate first

<!-- fate:teleport/t_expo_checks.choice[0].result -->
Salazar signs on the wooden crate lid right away. “Signed contracts first, fancy dinners later,” he says, and heads for his flight. An hour later Vance writes his $400,000 check by the demo, and Hale still holds your dinner table.

### t_expo_checks · choice 2 → t_hotel_card
<!-- fate:teleport/t_expo_checks.choice[1].label -->
Take Vance’s $400,000 check first

<!-- fate:teleport/t_expo_checks.choice[1].result -->
Vance signs the check on your crate and writes CONTROL CHAIRS on the memo line. Twenty minutes later, Salazar signs the pilot letter on the crate lid anyway, arms folded while he makes you wait.

### t_expo_checks · choice 3 → t_hotel_card
<!-- fate:teleport/t_expo_checks.choice[2].label -->
Sign both deals and meet Hale tonight

<!-- fate:teleport/t_expo_checks.choice[2].result -->
You get Salazar’s letter at five, Vance’s check at seven, and sit down with Conrad Hale at nine. Hale orders for the table and asks sharp questions that clearly came straight from your financial history.

## t_hotel_card · DECLINED [scene]

<!-- fate:teleport/t_hotel_card.leadIn -->
On checkout morning, you have a signed lunar pilot letter, a $400,000 check waiting to clear, and a Series A lead. Then the hotel clerk swipes your company card.

<!-- fate:teleport/t_hotel_card.prose -->
The card terminal beeps and flashes DECLINED. The clerk tries a second time and gets the same error. The freight company’s automatic charge hit at 6 a.m. and tripped your bank’s fraud lock. The fraud desk does not reopen until Monday, and today is Friday. Half the space industry is standing in line behind you while the clerk politely asks for another card.

### t_hotel_card · choice 1 → t_hale_terms
<!-- fate:teleport/t_hotel_card.choice[0].label -->
Ask June to pay on her personal card

<!-- fate:teleport/t_hotel_card.choice[0].result -->
June puts the $9,000 bill on her own card. You schedule her reimbursement for Monday. On the airport shuttle, she finally says, “We never tell Hale about this,” and you both laugh.

### t_hotel_card · choice 2 → t_hale_terms
<!-- fate:teleport/t_hotel_card.choice[1].label -->
Let Omid put the bill on his card

<!-- fate:teleport/t_hotel_card.choice[1].result -->
Omid pulls out his wallet before the second beep ends and pays the $9,000 bill calmly. On the plane you schedule his reimbursement. “Nobody funded me for nine years,” he says. “I know that beep.”

### t_hotel_card · choice 3 → t_hale_terms
<!-- fate:teleport/t_hotel_card.choice[2].label -->
Convince the hotel manager to invoice you later

<!-- fate:teleport/t_hotel_card.choice[2].result -->
You bring out a manager, show Salazar’s signed letter as proof your company is real, and use what is left of your voice to negotiate. The manager agrees to invoice you later. You spend the weekend on the phone with the expo organizers. They agree to cover the hotel bill in return for a second demo next year.

## t_hale_terms · THE MODEL’S OFFER [scene · gated] — speaker: Conrad Hale

<!-- fate:teleport/t_hale_terms.leadIn -->
Vance’s $400,000 check clears. In a borrowed conference room, Conrad Hale hands you ALEPH’s offer of $2.5 million for 18% of TELEPORT. Under clause 8(c), Hale gets a board seat and his fund picks the fifth director. That director can break a tie.

### t_hale_terms · negotiation round 1 · Conrad Hale
<!-- fate:teleport/t_hale_terms.round[0].prose -->
Hale taps the clause. “Every founder asks me to cross this out. Give me something about a lunar operation that would make our model listen.”

#### response 1 · Conrad Hale
<!-- fate:teleport/t_hale_terms.round[0].prompt[2].label -->
“Let us appoint the director now to keep the pilot on schedule.”

<!-- fate:teleport/t_hale_terms.round[0].prompt[2].reply -->
“When does your customer need a name?” He glances down at the date on the cover sheet.

<!-- fate:teleport/t_hale_terms.round[0].prompt[2].flash -->
Hale spotted your deadline.

#### response 2 · Conrad Hale
<!-- fate:teleport/t_hale_terms.round[0].prompt[3].label -->
“Salazar signed for our field team. Ask him who he trusts.”

<!-- fate:teleport/t_hale_terms.round[0].prompt[3].reply -->
“A customer willing to back the appointment.” Hale types Salazar’s name into the model. “That carries weight.”

<!-- fate:teleport/t_hale_terms.round[0].prompt[3].flash -->
Salazar’s letter gave Hale evidence.

#### response 3 · Conrad Hale
<!-- fate:teleport/t_hale_terms.round[0].prompt[0].label -->
“When a rig fails, the deciding vote needs field experience.”

<!-- fate:teleport/t_hale_terms.round[0].prompt[0].reply -->
“How long before a wrong call costs us the whole rig?” Hale opens a blank page. “Let’s price that.”

<!-- fate:teleport/t_hale_terms.round[0].prompt[0].flash -->
Hale put a cost on the wrong appointment.

#### response 4 · Conrad Hale
<!-- fate:teleport/t_hale_terms.round[0].prompt[1].label -->
“Give us the seat until we hit the first revenue target.”

<!-- fate:teleport/t_hale_terms.round[0].prompt[1].reply -->
“That gives you control while you’re spending our money and hands it back when you’re earning your own.”

<!-- fate:teleport/t_hale_terms.round[0].prompt[1].flash -->
Hale questioned the timing.

### t_hale_terms · negotiation round 2 · Conrad Hale
<!-- fate:teleport/t_hale_terms.round[1].prose -->
“Say you and Omid disagree about grounding a rig. Payroll is due, the customer wants to fly, and the board is split. Whose judgment will you both accept?”

#### response 1 · Conrad Hale
<!-- fate:teleport/t_hale_terms.round[1].prompt[1].label -->
“Omid takes safety, I take the business. We sign that today.”

<!-- fate:teleport/t_hale_terms.round[1].prompt[1].reply -->
“Your safety decision just froze your revenue. Which signature takes precedence?”

<!-- fate:teleport/t_hale_terms.round[1].prompt[1].flash -->
Hale found a gap between the two roles.

#### response 2 · Conrad Hale
<!-- fate:teleport/t_hale_terms.round[1].prompt[2].label -->
“Let the lead customer cast the deciding vote.”

<!-- fate:teleport/t_hale_terms.round[1].prompt[2].reply -->
“The customer who wants the rig flying?” Hale takes off his glasses. “We’d be paying them to overrule our own engineers.”

<!-- fate:teleport/t_hale_terms.round[1].prompt[2].flash -->
ALEPH flagged a conflict of interest.

#### response 3 · Conrad Hale
<!-- fate:teleport/t_hale_terms.round[1].prompt[0].label -->
“A mission director who’s had to ground a flight.”

<!-- fate:teleport/t_hale_terms.round[1].prompt[0].reply -->
“Someone who’s had to make that call in front of a crew. I can defend that.”

<!-- fate:teleport/t_hale_terms.round[1].prompt[0].flash -->
Hale trusted the operator’s experience.

### t_hale_terms · after both replies
<!-- fate:teleport/t_hale_terms.prose -->
Hale sets his tablet down between you. “I got the full amount approved. They still want their pick of the fifth director.”

### t_hale_terms · outcome variant 1
<!-- fate:teleport/t_hale_terms.vary[0].prose -->
“ALEPH will wire the $2.5 million as written,” Hale says. “If you want clause 8(c) struck, we’re done here.”

### t_hale_terms · outcome variant 2
<!-- fate:teleport/t_hale_terms.vary[1].prose -->
“I can get you the fifth seat,” Hale says. “Same check. I’ll need your answer before I make that call.”

### t_hale_terms · choice 1 → t_cut_first_light
<!-- fate:teleport/t_hale_terms.choice[0].label -->
Take $2.5M, but keep the fifth board seat

<!-- fate:teleport/t_hale_terms.choice[0].result -->
Hale steps outside to check with ALEPH’s model and returns eleven minutes later. “The model accepted your case,” he says. “You get to pick the fifth director.” He crosses out clause 8(c) and initials the change by hand.

### t_hale_terms · choice 2 → t_cut_first_light
<!-- fate:teleport/t_hale_terms.choice[1].label -->
Accept the $2.5M term sheet as written

<!-- fate:teleport/t_hale_terms.choice[1].result -->
You sign the papers without changes. The $2.5 million wire hits your account before Hale reaches the parking lot, and clause 8(c) stays locked in the agreement.

### t_hale_terms · choice 3 → t_cut_first_light
<!-- fate:teleport/t_hale_terms.choice[2].label -->
Refuse ALEPH’s $2.5M and grow on revenue

<!-- fate:teleport/t_hale_terms.choice[2].result -->
Hale closes his folder calmly. “I told the model you might say no, and it gave that a nine percent chance.” He shakes your hand at the door and admits he rarely sees founders turn down their check.

## t_cut_first_light · FIRST LIGHT [cutscene]

<!-- fate:teleport/t_cut_first_light.prose -->
The satellite relay ring is complete and running around the Moon. TELEPORT is now a working orbital service, and year two begins.

### t_cut_first_light · film screen 1
<!-- fate:teleport/t_cut_first_light.screen[0].prose -->
The satellites launch three at a time across four rockets after a long winter of permits and radio licenses. Late one night in the hangar, Omid brings the final satellite online. The full ring lights up across the wall map around the Moon.

### t_cut_first_light · film screen 1 · variant 1
<!-- fate:teleport/t_cut_first_light.screen[0].vary[0].prose -->
You pay for launch slots with customer advances, keeping ALEPH off the board. Four rockets carry three satellites apiece. Late one night in the hangar, Omid brings the final satellite online. The full ring lights up across the wall map around the Moon.

### t_cut_first_light · film screen 2
<!-- fate:teleport/t_cut_first_light.screen[1].prose -->
Omid stands in front of the map with his hands in his pockets, watching nine years of unfunded research finally work in orbit.

Then he picks up the desk microphone, opens the live channel to the robot body at the lunar south pole, and speaks the first word sent across his relay chain:

“Hello.”

Two point six seconds later, the screen shows the robot hand at Shackleton waving back.

### t_cut_first_light · choice 1 → t_salazar_contract
<!-- fate:teleport/t_cut_first_light.choice[0].label -->
Begin year two

## t_salazar_contract · THE VERGE CONTRACT [scene] — speaker: Cmdr. Rafael Salazar

<!-- fate:teleport/t_salazar_contract.leadIn -->
Your robots worked every shift of the ninety-day pilot at Shackleton Verge. For the first time in months, Commander Salazar’s maintenance backlog is shrinking.

<!-- fate:teleport/t_salazar_contract.prose -->
Salazar calls by video from the Moon’s south pole, sixteen months into a twenty-month tour. “Every hour a human works outside in a spacesuit costs me $11,000 and a safety report,” he says. “Your robots cost less money and zero risk to my crew. I want them on permanent base maintenance: seals, radiators, and dust clearing. Tell me what happens when rich tourists want those same hours. Write a contract that shows me your priorities.”

### t_salazar_contract · choice 1
<!-- fate:teleport/t_salazar_contract.choice[0].label -->
Guarantee base maintenance hours before tourists

<!-- fate:teleport/t_salazar_contract.choice[0].result -->
You put base maintenance first in writing, ahead of all tourist bookings. Salazar reads the clause twice and signs. “Most vendors try to cut that line out,” he says. The Verge contract now gives TELEPORT steady monthly revenue.

### t_salazar_contract · choice 2
<!-- fate:teleport/t_salazar_contract.choice[1].label -->
Promise full hours to bases and tourists

<!-- fate:teleport/t_salazar_contract.choice[1].result -->
You sign an aggressive schedule with tourist carve-outs and penalty fees, betting you can add capacity fast enough. Monthly revenue jumps right away. Salazar signs with a skeptical look, having seen overbooked vendors fail before.

### t_salazar_contract · choice 3
<!-- fate:teleport/t_salazar_contract.choice[2].label -->
Quote fewer hours you know you can deliver

<!-- fate:teleport/t_salazar_contract.choice[2].result -->
“You are bidding less than I offered to buy,” Salazar says, smiling for the first time. “Because you actually plan to deliver it. Earn the rest later.” The deal is smaller than you hoped, and every hour is solid.

## t_cass_hire · THE PILOT WHO CAN’T FLY [scene · gated] — speaker: Cass Rivera

<!-- fate:teleport/t_cass_hire.leadIn -->
Forty drone pilots and gamers apply to lead your robot operators. One résumé stands out: Cass Rivera, a three-year astronaut corps finalist cut for medical reasons, who asks for a live shift test.

<!-- fate:teleport/t_cass_hire.prose -->
Cass skips talking about his medical file and sits straight in the control chair. He runs a robot at Shackleton Verge through a full seal inspection and handles the 2.6-second delay cleanly from the first minute. Forty minutes later, he steps out and keeps looking at the Moon on the monitor. “I trained eleven years to fly,” he says evenly. “One shadow on a medical scan ended that. This chair is the closest I will ever get. Nobody will run your robots better, and nobody wants this job more.”

### t_cass_hire · choice 1
<!-- fate:teleport/t_cass_hire.choice[0].label -->
Hire Cass full-time as chief teleoperator

<!-- fate:teleport/t_cass_hire.choice[0].result -->
Cass builds your operator training program in six weeks, mixing strict flight rules with long-delay drills. Even the pilots who wash out respect him. On the control-bay wall, he hangs a blank mission patch.

### t_cass_hire · choice 2
<!-- fate:teleport/t_cass_hire.choice[1].label -->
Bring Cass on as a contractor first

<!-- fate:teleport/t_cass_hire.choice[1].result -->
“Contractor,” he repeats flatly, then signs anyway so he can stay in the chair. He becomes your best operator, and every Friday invoice reminds both of you that you did not hire him full-time.

### t_cass_hire · choice 3
<!-- fate:teleport/t_cass_hire.choice[2].label -->
Pass on Cass and hire a drone pilot

<!-- fate:teleport/t_cass_hire.choice[2].result -->
You hire the experienced drone operator instead. He is steady and easy to insure. Cass thanks you politely for your time and takes a job narrating shows at a planetarium.

## t_first_walk · THE FIRST WALK [cutscene · gated]

<!-- fate:teleport/t_first_walk.prose -->
Your first tourist walk is complete. A retired teacher from Ohio walked on the Moon through your robot and looked back at Earth. Your product is real now.

### t_first_walk · film screen 1
<!-- fate:teleport/t_first_walk.screen[0].prose -->
Your first paying tourist is a retired schoolteacher from Ohio who saved for two years to book an hour. She sits in the control chair inside a strip-mall storefront you are still painting, and a robot at the rim of Shackleton crater turns on under her hands.

She skips every sample pose from your brochure. She stands completely still and stares out across the crater.

### t_first_walk · film screen 2
<!-- fate:teleport/t_first_walk.screen[1].prose -->
Then she tilts the robot’s cameras up, spots the small blue circle of Earth above the crater rim, and raises one hand beside it.

Two point six seconds later, she sees the robot raise its hand on the screen.

When she gets out of the chair, she is crying and grabs your arm. “I looked up at the Moon for sixty-one years,” she says. “Today it looked back.”

### t_first_walk · choice 1 → t_blend_debate
<!-- fate:teleport/t_first_walk.choice[0].label -->
Continue

## t_blend_debate · THE BLEND [scene] — speaker: Dr. Omid Farrokh

<!-- fate:teleport/t_blend_debate.leadIn -->
Tourist reviews keep repeating one complaint: the 2.6-second pause between moving and seeing results. Sales wants it fixed, and your junior engineers built a demo to show you.

<!-- fate:teleport/t_blend_debate.prose -->
The junior engineers call it the blend: a small onboard model that predicts the operator’s next tiny motion and starts early. In the demo, the 2.6-second delay disappears and the robot feels instant. Omid watches nine test runs, then stands up. “That screen shows a puppet guessing what you want,” he says. “When it guesses right, the customer feels the Moon. When it guesses wrong, a robot with our name on it moves on its own on another world. My relay chain carries a real command to the Moon and shows you the result in 2.6 seconds. Decide what we are actually selling.”

### t_blend_debate · choice 1
<!-- fate:teleport/t_blend_debate.choice[0].label -->
Keep the real 2.6-second delay everywhere

<!-- fate:teleport/t_blend_debate.choice[0].result -->
You build your whole ad campaign around one plain line: THE PAUSE IS THE PROOF. Visitors embrace the 2.6-second count. Some tourists still leave looking for an instant ride, while the ones who book want the real Moon.

### t_blend_debate · choice 2
<!-- fate:teleport/t_blend_debate.choice[1].label -->
Use the blend for tourists, keep work raw

<!-- fate:teleport/t_blend_debate.choice[1].result -->
You allow predictive blending for tourist sessions and ban it from base maintenance work. Tourist ratings jump right away. Omid stops coming to the weekly tourism meetings altogether.

### t_blend_debate · choice 3
<!-- fate:teleport/t_blend_debate.choice[2].label -->
Turn on the blend across all robots

<!-- fate:teleport/t_blend_debate.choice[2].result -->
Marketing takes the 2.6-second timer off the website, and monthly revenue climbs just as the team promised. Omid packs up at five o’clock for the first time since launch and does it every day after.

## t_indep_seat · THE FIFTH CHAIR [scene · gated] — speaker: Conrad Hale

<!-- fate:teleport/t_indep_seat.leadIn -->
Whoever fills the fifth seat can break a tie on your board. Priya Raghavan kept freight moving through two bankruptcies. ALEPH’s nominee is a former aerospace CFO who sided with investors in 94% of split votes.

### t_indep_seat · negotiation round 1 · Conrad Hale
<!-- fate:teleport/t_indep_seat.round[0].prose -->
Hale passes you the CFO’s references. “Twenty years in aerospace finance. Clean audits all the way through. What’s missing?”

#### response 1 · Conrad Hale
<!-- fate:teleport/t_indep_seat.round[0].prompt[0].label -->
“Show me a close vote where he went against his investors.”

<!-- fate:teleport/t_indep_seat.round[0].prompt[0].reply -->
Hale turns to page two. “You’ve made my short list a good deal shorter.”

<!-- fate:teleport/t_indep_seat.round[0].prompt[0].flash -->
Hale had to defend his nominee’s independence.

#### response 2 · Conrad Hale
<!-- fate:teleport/t_indep_seat.round[0].prompt[2].label -->
“Our finance director already knows how to read a balance sheet.”

<!-- fate:teleport/t_indep_seat.round[0].prompt[2].reply -->
“One set of eyes on the books?” Hale asks. “You’re asking for a fair amount of trust.”

<!-- fate:teleport/t_indep_seat.round[0].prompt[2].flash -->
Hale wanted a second check on the books.

#### response 3 · Conrad Hale
<!-- fate:teleport/t_indep_seat.round[0].prompt[1].label -->
“Priya kept trucks moving through two bankruptcies. We need that.”

<!-- fate:teleport/t_indep_seat.round[0].prompt[1].reply -->
“I’d call her first in a crisis. Who would you call to keep us out of one?”

<!-- fate:teleport/t_indep_seat.round[0].prompt[1].flash -->
Hale took Priya’s experience seriously.

#### response 4 · Conrad Hale
<!-- fate:teleport/t_indep_seat.round[0].prompt[3].label -->
“Priya once took apart my own pitch. I’d hire her for that.”

<!-- fate:teleport/t_indep_seat.round[0].prompt[3].reply -->
“You want someone who will embarrass you in front of your board?” He smiles. “I might pay to see that.”

<!-- fate:teleport/t_indep_seat.round[0].prompt[3].flash -->
Your history with Priya made the case personal.

### t_indep_seat · negotiation round 2 · Conrad Hale
<!-- fate:teleport/t_indep_seat.round[1].prose -->
“There’s a quarter million in extra funding if we agree on our nominee,” Hale says. “How would you explain leaving that money on the table?”

#### response 1 · Conrad Hale
<!-- fate:teleport/t_indep_seat.round[1].prompt[1].label -->
“Check the contract we signed. Both sides live with it.”

<!-- fate:teleport/t_indep_seat.round[1].prompt[1].reply -->
“All right.” Hale reaches for the signed copy. “Both sides live with what’s in there.”

<!-- fate:teleport/t_indep_seat.round[1].prompt[1].flash -->
Hale agreed to follow the contract.

#### response 2 · Conrad Hale
<!-- fate:teleport/t_indep_seat.round[1].prompt[0].label -->
“Ask him to vote against us both. Who signs his check?”

<!-- fate:teleport/t_indep_seat.round[1].prompt[0].reply -->
“We’d have to disclose the payment in the minutes.” Hale looks down at the secretary’s hands.

<!-- fate:teleport/t_indep_seat.round[1].prompt[0].flash -->
Hale conceded the payment would be on record.

#### response 3 · Conrad Hale
<!-- fate:teleport/t_indep_seat.round[1].prompt[2].label -->
“Could we spend it on an outside review of every close vote?”

<!-- fate:teleport/t_indep_seat.round[1].prompt[2].reply -->
“We could fund a review.” He uncaps his pen. “That sounds like a detail we can settle afterward.”

<!-- fate:teleport/t_indep_seat.round[1].prompt[2].flash -->
Hale heard room for a compromise.

### t_indep_seat · after both replies
<!-- fate:teleport/t_indep_seat.prose -->
The company secretary turns to the appointment clause you signed at Series A and waits for a name.

### t_indep_seat · outcome variant 1
<!-- fate:teleport/t_indep_seat.vary[0].prose -->
Hale takes out his phone and divides the figure by two. “I can get you half the money with Priya if she’ll review the books with us every quarter. The full amount still goes with our CFO.”

### t_indep_seat · outcome variant 2
<!-- fate:teleport/t_indep_seat.vary[1].prose -->
Hale leaves his nominee’s file open in front of you. “The money goes with him. If you want Priya, you’ll have to make your own case.”

### t_indep_seat · choice 1
<!-- fate:teleport/t_indep_seat.choice[0].label -->
Use your Series A clause to seat Priya

<!-- fate:teleport/t_indep_seat.choice[0].result -->
You invoke the board clause you won at Series A, and Priya joins with a thin paper folder and no laptop. Her first move as a director is asking for raw operations data before anyone polishes it for slides. Hale watches closely and takes notes.

### t_indep_seat · choice 2
<!-- fate:teleport/t_indep_seat.choice[1].label -->
Go over Hale’s head to seat Priya. Forfeit the bonus.

<!-- fate:teleport/t_indep_seat.choice[1].result -->
You ask Priya to make her case directly to the fund. Three weeks of letters and one angry phone call later, ALEPH agrees to nominate her and logs the fight in your permanent file.

### t_indep_seat · choice 3
<!-- fate:teleport/t_indep_seat.choice[2].label -->
Accept ALEPH’s candidate and the $250,000.

<!-- fate:teleport/t_indep_seat.choice[2].result -->
The former CFO joins with a polite handshake, and ALEPH wires an extra $250,000 bonus for board alignment. Board meetings become smooth and half an hour shorter, and you have just handed investors a reliable tie-breaking vote.

### t_indep_seat · choice 4
<!-- fate:teleport/t_indep_seat.choice[3].label -->
Seat Priya and accept quarterly reviews for $125,000.

<!-- fate:teleport/t_indep_seat.choice[3].result -->
Priya signs beside both your names and asks for the invoices behind the fuel budget. By the time the wire clears, you’ve spent four hours explaining one late shipment to her and Hale.

## t_aleph_asks · THE DATA ROOM [scene · gated] — speaker: Conrad Hale

<!-- fate:teleport/t_aleph_asks.leadIn -->
This month a note from Conrad Hale comes with ALEPH’s routine data request. Something in your flight logs doesn’t match the pitch.

<!-- fate:teleport/t_aleph_asks.prose -->
ALEPH wants your raw files: robot sensor logs, customer complaints, the complete incident list, the lag complaints your marketing cut out, and two aborted winter sessions. At the top sits the model’s standard warning: FOUNDER MESSAGES ARE SCORED AGAINST OBSERVED STATE. GAPS GROW. Hale explains on the phone. “The model forgives a bad quarter. It punishes founders who clean up the facts before sending them.”

### t_aleph_asks · choice 1
<!-- fate:teleport/t_aleph_asks.choice[0].label -->
Send every raw log and incident report

<!-- fate:teleport/t_aleph_asks.choice[0].result -->
You upload the unedited logs, including the winter aborts, with a plain memo listing what broke and what it cost. Four minutes later ALEPH replies: RECEIVED. VARIANCE UNDERSTOOD. SCORING UPDATED. Hale calls the next day surprised that the model bumped you up a trust tier.

### t_aleph_asks · choice 2
<!-- fate:teleport/t_aleph_asks.choice[1].label -->
Send the polished board deck version instead

<!-- fate:teleport/t_aleph_asks.choice[1].result -->
You send clean charts, softened incident summaries, and footnotes hiding the winter aborts. ALEPH sends no reply. Inside the fund’s scoring model, your trust rating quietly drops.

### t_aleph_asks · choice 3
<!-- fate:teleport/t_aleph_asks.choice[2].label -->
Refuse to share raw operational feeds

<!-- fate:teleport/t_aleph_asks.choice[2].result -->
You can hear genuine respect in Hale’s voice on the phone. “For what it is worth, I have argued founders should be able to say no,” he says. “The model disagrees, and it made sure I told you.”

## t_aleph_forecast · THE NUMBER MEETING [scene · gated] — speaker: Conrad Hale

<!-- fate:teleport/t_aleph_forecast.leadIn -->
It is forecast season, and your board wants next year’s revenue target. Your realistic estimate looks weak, so you also built an optimistic version where everything goes right.

<!-- fate:teleport/t_aleph_forecast.prose -->
Hale sets up the review call with unusual care. ALEPH’s model compares every forecast against real results and keeps the score for years. “Whatever number you put in the minutes stays on your record,” Hale says. “Every future promise gets judged against it. I have seen the model forgive an honest miss, and I have seen it punish founders who guessed high.” Both numbers sit in front of you: the low realistic forecast and the big growth number.

### t_aleph_forecast · variant 1 (plays when its condition is true)
<!-- fate:teleport/t_aleph_forecast.vary[0].prose -->
Hale sets up the review call with unusual care. ALEPH’s model compares every forecast against real results and keeps the score for years. “Whatever number you put in the minutes stays on your record,” Hale says. “Every future promise gets judged against it. I have seen the model forgive an honest miss, and I have seen it punish founders who guessed high.” Both numbers sit in front of you: the low realistic forecast and the big growth number. June already wrote a reminder in the margin of WAYS WE DIE: item four is believing our own pitch deck.

### t_aleph_forecast · choice 1
<!-- fate:teleport/t_aleph_forecast.choice[0].label -->
Present the honest, lower revenue forecast

<!-- fate:teleport/t_aleph_forecast.choice[0].result -->
The low number quiets the room, the call ends early, and one director looks clearly unhappy. Four minutes after the call wraps, ALEPH sends a rare positive note: FORECAST ACCEPTED AT FULL WEIGHT.

### t_aleph_forecast · choice 2
<!-- fate:teleport/t_aleph_forecast.choice[1].label -->
Present the aggressive growth forecast instead

<!-- fate:teleport/t_aleph_forecast.choice[1].result -->
The big target wins quick nods and buys you a smooth quarter with the board. ALEPH sends no comment and saves your number to grade every quarter ahead.

## t_sofia_return · THE KILL-SWITCH ENGINEER [scene · gated] — speaker: Sofia Brandt

<!-- fate:teleport/t_sofia_return.leadIn -->
A résumé arrives with no cover letter, and you recognize the name right away. Sofia Brandt worked on the landing system in your garage above the laundromat.

<!-- fate:teleport/t_sofia_return.prose -->
Sofia stands in your control bay watching a lunar robot tighten a radiator bolt and asks one question: “Who can stop it?” She means in the middle of a move, even if the console goes dark or the signal drops. “Turbines, shuttles, or lunar robots all follow the same rule,” she says. “I never ship a machine I cannot personally shut down.” She wants full control over body firmware, safe modes, and emergency stops.

### t_sofia_return · choice 1
<!-- fate:teleport/t_sofia_return.choice[0].label -->
Give Sofia firmware control and shutoff authority

<!-- fate:teleport/t_sofia_return.choice[0].result -->
Sofia spends her first month building a clean safety plan and testing every emergency stop link from the control chair all the way to the Moon. “Good,” she says when it passes. “Now build whatever features you want on top.”

### t_sofia_return · choice 2
<!-- fate:teleport/t_sofia_return.choice[1].label -->
Hire Sofia, keep final authority with management

<!-- fate:teleport/t_sofia_return.choice[1].result -->
She accepts the job with a raised eyebrow and opens a formal safety ticket about shutoff authority. Every month she reopens that ticket so your leadership team has to see it.

## t_nadia_frame · FRAME BY FRAME [scene · gated] — speaker: Nadia Osei

<!-- fate:teleport/t_nadia_frame.leadIn -->
Nadia Osei writes a national tech column. She asks to meet for coffee with no PR staff present.

<!-- fate:teleport/t_nadia_frame.prose -->
Nadia sets a tablet between your cups and plays your latest tourism ad at quarter speed. “Watch the robot hand,” she says. On screen, a tourist reaches for a rock at Shackleton, and the robot’s fingers start closing before the signal could possibly arrive. She rewinds and plays it again. “Two point six seconds round trip is your cofounder’s own number,” she says. “Either light sped up for your commercial, or your robot is guessing. My editor wants a story about misleading schoolteachers, and I would rather hear your side first.”

### t_nadia_frame · choice 1
<!-- fate:teleport/t_nadia_frame.choice[0].label -->
Explain the blend openly on the record

<!-- fate:teleport/t_nadia_frame.choice[0].result -->
Nadia publishes a tough, fair piece titled THE MACHINE THAT GUESSES. Tourist bookings dip for a quarter while people debate remote control online, and her closing line helps you survive it: “At least they picked up the phone.”

### t_nadia_frame · choice 2
<!-- fate:teleport/t_nadia_frame.choice[1].label -->
Give a vague statement about latency software

<!-- fate:teleport/t_nadia_frame.choice[1].result -->
Your PR consultant writes a hollow statement about proprietary latency compensation, and Nadia prints every word right under the slow-motion video. Readers see straight through it, and Nadia keeps digging into your company.

### t_nadia_frame · choice 3
<!-- fate:teleport/t_nadia_frame.choice[2].label -->
Ask Vance to pull his company’s ads to kill it

<!-- fate:teleport/t_nadia_frame.choice[2].result -->
Vance leans on her editor, and the column gets killed before Friday. He reminds you how much a favor like this costs. Nadia writes the whole episode and the date into her notebook.

## t_farrokh_dark · THE DARK BENCH [scene · gated] — speaker: Dr. Omid Farrokh

<!-- fate:teleport/t_farrokh_dark.leadIn -->
Over a few weeks, Omid’s meeting updates get shorter and his code commits drop off. Then you notice his relay test bench has stayed dark after five o’clock for a full month.

<!-- fate:teleport/t_farrokh_dark.prose -->
You find him in the hangar at 11 p.m. doing basic orbital calculations an intern could handle. Behind him, someone has erased the large 2.61 from the whiteboard. “I used to think distance was the hard problem,” he says. “At least distance is honest. I built a relay system that carries real commands 240,000 miles, and now you are teaching it to guess. I am still deciding what I am going to do about that.”

### t_farrokh_dark · choice 1
<!-- fate:teleport/t_farrokh_dark.choice[0].label -->
Stay until 3 a.m. and hear him out

<!-- fate:teleport/t_farrokh_dark.choice[0].result -->
You drink two pots of bad coffee and listen for four hours while he lays out everything: the nine unfunded years, his name on the math, and his fear of watching his work turn into marketing. Before he leaves, he writes 2.61 back on the board.

### t_farrokh_dark · choice 2
<!-- fate:teleport/t_farrokh_dark.choice[1].label -->
Fund a real Mars team for Omid

<!-- fate:teleport/t_farrokh_dark.choice[1].result -->
You give him a real budget and two engineers to work on the four-to-twenty-four-minute Mars delay problem. He knows why you offered it, and he takes the work seriously. He starts staying late again at the Mars bench.

### t_farrokh_dark · choice 3
<!-- fate:teleport/t_farrokh_dark.choice[2].label -->
Give him space to cool off alone

<!-- fate:teleport/t_farrokh_dark.choice[2].result -->
You step back and leave him alone. His relay bench stays dark after five, and his board updates turn punctual, complete, and completely cold.

## t_farrokh_break · THE BREAK [scene · gated] — speaker: Dr. Omid Farrokh

<!-- fate:teleport/t_farrokh_break.leadIn -->
Omid schedules a thirty-minute founders-only meeting through your calendar assistant. He walks in holding three sets of legal papers drafted by his lawyer.

<!-- fate:teleport/t_farrokh_break.prose -->
Omid stays standing and puts the papers on the conference table. “I brought three options,” he says. “Option one: we shut off the blend everywhere, including tourism, and finish what we started. Option two: you buy me out for $400,000, my lawyer agrees the price is fair, my name comes off the leadership page, and I go home to my kids. Option three: I stay with a CTO title and zero real say over the tech, and we both pretend everything is fine. People tell me option three is the industry standard.” He slides the papers over. “Choose.”

### t_farrokh_break · choice 1
<!-- fate:teleport/t_farrokh_break.choice[0].label -->
Option one: cut the blend and keep Omid

<!-- fate:teleport/t_farrokh_break.choice[0].result -->
Revenue drops right away, and your investors call to question the decision. You put the 2.61 counter on the home page, and Omid gets back to work in the corner office.

### t_farrokh_break · choice 2 → t_b_farrokh_leaves
<!-- fate:teleport/t_farrokh_break.choice[1].label -->
Option two: pay $400,000 to buy Omid out

<!-- fate:teleport/t_farrokh_break.choice[1].result -->
You sign the buyout papers quietly across the conference table and end the partnership cleanly.

### t_farrokh_break · choice 3
<!-- fate:teleport/t_farrokh_break.choice[2].label -->
Option three: keep his title, limit his role

<!-- fate:teleport/t_farrokh_break.choice[2].result -->
“Industry standard,” Omid says once when you explain why Series B investors need his name on the team. He signs where marked and keeps his office and shares. After that day, he sits through every board meeting in complete silence.

### t_farrokh_break · choice 4
<!-- fate:teleport/t_farrokh_break.choice[3].label -->
Reject all three and build a fourth option

<!-- fate:teleport/t_farrokh_break.choice[3].result -->
You both stay until 2 a.m. working out a compromise. The blend stays only as an optional mode with a clear BLEND ON warning label, turned off by default and banned from industrial jobs, with Omid controlling the safety rules. “I can live with it if it wears a clear label,” he says.

## t_b_farrokh_leaves · THE LAWN CHAIR [bridge]

<!-- fate:teleport/t_b_farrokh_leaves.prose -->
Omid packs his corner office in one afternoon. Nine years of orbital notes fit into the same kind of cardboard box he carried in on day one, and he smiles slightly when he notices. The buyout check is fair, and his handshake at the hangar door is genuine. For weeks afterward, engineers accidentally start typing messages to him before remembering he is gone. Pinned to the wall map in his neat handwriting, one note remains: THE NUMBER IS STILL THE PRODUCT.

### t_b_farrokh_leaves · choice 1
<!-- fate:teleport/t_b_farrokh_leaves.choice[0].label -->
Continue

## t_jonah · ELEVEN SECONDS [cutscene · gated]

<!-- fate:teleport/t_jonah.prose -->
A relay handover fails at Shackleton Verge, and a maintenance robot finishes a move nobody commanded. Base technician Jonah Reece, 34, is killed. Now TELEPORT has to answer for those eleven seconds.

### t_jonah · film screen 1
<!-- fate:teleport/t_jonah.screen[0].prose -->
The accident happens on a Tuesday during routine base maintenance.

A robot body is running a standard bolt sequence on a radiator panel at Shackleton Verge, a job it has completed ten thousand times. At 09:41:07 base time, relay satellite four tries to hand the connection to relay five.

The handover fails. For eleven seconds, no signal from Earth reaches the robot.

A fault in the handover software keeps the robot moving even after the signal drops. It finishes a motion nobody commanded.

### t_jonah · film screen 1 · variant 1
<!-- fate:teleport/t_jonah.screen[0].vary[0].prose -->
At 09:41:07 on Tuesday, a robot is tightening bolts on a radiator panel at Shackleton Verge. Relay satellite four tries to hand the connection to relay five. The handover fails.

Sofia hits the emergency stop. For eleven seconds, no signal from Earth reaches the robot. A fault in the handover software tells the onboard safety system that the link is still live. The arm keeps moving.

### t_jonah · film screen 2
<!-- fate:teleport/t_jonah.screen[1].prose -->
Jonah Reece, thirty-four, on his second tour at the south pole, is standing on the wrong side of the radiator panel when it swings.

In low lunar gravity, heavy panels move slowly and still hit with full mass. His suit alarm, the base siren, and Commander Salazar’s flat voice on the radio reach Earth about 1.3 seconds later.

You never met Jonah Reece. Now you have eleven seconds of logs, a personnel file, and a sister in Cleveland waiting for a phone call.

### t_jonah · choice 1 → t_telemetry
<!-- fate:teleport/t_jonah.choice[0].label -->
Continue

## t_telemetry · WHAT THE ELEVEN SECONDS SAY [scene]

<!-- fate:teleport/t_telemetry.leadIn -->
The technical investigation takes nine days. Your engineers lock the conference room door and walk you through the timeline on a whiteboard.

<!-- fate:teleport/t_telemetry.prose -->
The facts are clear, even though your lawyers wish they were not. When the satellite handover dropped the link for eleven seconds, the robot’s onboard software kept moving on its own and swung the panel. No human sent that command. Your machine acted alone, and Jonah Reece died. The complete printed log sits on the table. Salazar wants it, Jonah’s sister wants it, and OSTRA can subpoena it later if you refuse. Your lawyer sets down three folders: publish the log, settle and seal it, or blame operator error.

### t_telemetry · variant 1 (plays when its condition is true)
<!-- fate:teleport/t_telemetry.vary[0].prose -->
The log shows that the robot kept moving after the signal failed. No operator sent that command. Salazar and Jonah’s sister both want the full record, and OSTRA can demand it in court. Your lawyer puts two options on the table. You can publish the log now or offer a settlement that keeps it private.

### t_telemetry · choice 1
<!-- fate:teleport/t_telemetry.choice[0].label -->
Publish the full log and halt tourist rides

<!-- fate:teleport/t_telemetry.choice[0].result -->
You send the full 400-page log to Salazar, Jonah’s sister, OSTRA, and the public with the software fault clearly marked. You shut down tourist operations the same hour. Revenue takes a hard hit. Salazar reads every page and messages one line: “Your robots stay on my shift because you tell the truth.”

### t_telemetry · choice 2
<!-- fate:teleport/t_telemetry.choice[1].label -->
Pay $350,000 to settle and seal the log

<!-- fate:teleport/t_telemetry.choice[1].result -->
You pay a $350,000 settlement with a strict non-disclosure clause, and the technical log stays locked away. The board minutes mark the matter resolved, and for one quiet quarter it almost feels over.

### t_telemetry · choice 3
<!-- fate:teleport/t_telemetry.choice[2].label -->
Blame Cass for breaking operator procedure

<!-- fate:teleport/t_telemetry.choice[2].result -->
Your four-sentence press release blames operator deviation while avoiding an outright lie. Cass Rivera reads it at his desk, sets his headset down gently, and walks out past his blank mission patch without saying a word. The control bay stays quiet for a week.

## t_halcyon_squeeze · THE MANIFEST [scene · gated] — speaker: HALCYON

<!-- fate:teleport/t_halcyon_squeeze.leadIn -->
Your replacement satellite for relay four has sat in HALCYON’s launch queue for five weeks. Then your whole launch schedule shifts back overnight.

<!-- fate:teleport/t_halcyon_squeeze.prose -->
An automated email from HALCYON arrives at 3 a.m. Your Q3 launch slot has moved to Q1 next year, and your backup slot is under review. Priority rebooking is only open through their Strategic Partners program. The terms attached amount to control: HALCYON becomes your sole launch provider, gets access to your operational data, and holds first right to buy TELEPORT if you ever sell. On your wall map, the satellite ring has an open gap and a deadline. The launch monopoly has decided to squeeze you.

### t_halcyon_squeeze · choice 1
<!-- fate:teleport/t_halcyon_squeeze.choice[0].label -->
Pay the $200,000 expedite fee to fly now

<!-- fate:teleport/t_halcyon_squeeze.choice[0].result -->
You pay $200,000 to buy back the launch slot you already paid for. Your replacement relay makes the flight on time. You save the invoice in a new folder labeled EVIDENCE.

### t_halcyon_squeeze · choice 2
<!-- fate:teleport/t_halcyon_squeeze.choice[1].label -->
File an access complaint with OSTRA

<!-- fate:teleport/t_halcyon_squeeze.choice[1].result -->
OSTRA logs your complaint in 0.4 seconds and copies four international treaty boards. The official case number gets HALCYON’s legal team moving right away. Your original Q3 launch slot returns with no explanation.

### t_halcyon_squeeze · choice 3
<!-- fate:teleport/t_halcyon_squeeze.choice[2].label -->
Take the partnership meeting to gather intel

<!-- fate:teleport/t_halcyon_squeeze.choice[2].result -->
You meet on HALCYON’s campus with executives who check live dashboards before answering basic questions. Their partnership terms would hand them more control over your company every year. You sign nothing and leave knowing how badly they want your network and how cheap they hope to buy it.

## t_bridge_y3 · YEAR THREE [cutscene · gated]

<!-- fate:teleport/t_bridge_y3.prose -->
Year three begins. TELEPORT employs a hundred people now, and every decision carries real weight.

### t_bridge_y3 · film screen 1
<!-- fate:teleport/t_bridge_y3.screen[0].prose -->
Year three starts on an ordinary Monday morning at the hangar. The satellite ring is working, and the Shackleton Verge shift schedule runs on time.

TELEPORT has a hundred employees now. Every decision you make affects real paychecks and active contracts.

### t_bridge_y3 · film screen 1 · variant 1
<!-- fate:teleport/t_bridge_y3.screen[0].vary[0].prose -->
Year three starts on an ordinary Monday morning at the hangar. The satellite ring is working, and Salazar kept your robot bodies on the Shackleton Verge rotation as promised.

Your storefront chairs stay closed under the grounding order you signed after publishing the 400-page report. TELEPORT has a hundred employees now, and every decision affects real paychecks.

### t_bridge_y3 · film screen 1 · variant 2
<!-- fate:teleport/t_bridge_y3.screen[0].vary[1].prose -->
Year three starts on an ordinary Monday morning at the hangar. The satellite ring is working, the Shackleton Verge schedule runs on time, and the storefront chairs stay open for bookings.

The settlement cleared and the confidentiality agreement held, so the board minutes list the death as handled. TELEPORT has a hundred employees now, and every decision affects real paychecks.

### t_bridge_y3 · film screen 1 · variant 3
<!-- fate:teleport/t_bridge_y3.screen[0].vary[2].prose -->
Year three starts on an ordinary Monday morning at the hangar. The satellite ring is working, the Shackleton Verge schedule runs on time, and the storefront chairs stay open for bookings.

A new chief operator runs the control bay, though Cass’s old blank mission patch is still hanging on the wall. TELEPORT has a hundred employees now, and every decision affects real paychecks.

### t_bridge_y3 · film screen 2
<!-- fate:teleport/t_bridge_y3.screen[1].prose -->
People know the company name now. Hotel clerks stop asking how to spell TELEPORT, and HALCYON mentions new remote-presence competitors on its quarterly earnings call.

Someone put a framed photo from the expo on your desk showing the crate, the chair, and the robot reaching forward. You can still hear the beep of that declined credit card.

### t_bridge_y3 · film screen 2 · variant 1
<!-- fate:teleport/t_bridge_y3.screen[1].vary[0].prose -->
People know the company name now. Hotel clerks stop asking how to spell TELEPORT, and HALCYON mentions new remote-presence competitors on its quarterly earnings call.

Someone put a framed photo from the expo on your desk showing the crate, the delay counter, and the crowd counting out loud. You can still hear the beep of that declined credit card.

### t_bridge_y3 · film screen 2 · variant 2
<!-- fate:teleport/t_bridge_y3.screen[1].vary[1].prose -->
People know the company name now. Hotel clerks stop asking how to spell TELEPORT, and HALCYON mentions new remote-presence competitors on its quarterly earnings call.

Someone put a framed photo from the expo on your desk showing the crate, the chair, and Omid hiding the lag at the controls. You can still hear the beep of that declined credit card.

### t_bridge_y3 · film screen 2 · variant 3
<!-- fate:teleport/t_bridge_y3.screen[1].vary[2].prose -->
People know the company name now. Hotel clerks stop asking how to spell TELEPORT, and HALCYON mentions new remote-presence competitors on its quarterly earnings call.

Someone put a framed photo from the expo on your desk showing the crate, the delay counter, and a visitor trying the real lag. You can still hear the beep of that declined credit card.

### t_bridge_y3 · choice 1 → t_father_call
<!-- fate:teleport/t_bridge_y3.choice[0].label -->
Continue

## t_father_call · THE CALL [scene] — speaker: Your Father

<!-- fate:teleport/t_father_call.leadIn -->
Your sister calls twice in one evening, which always means bad news. Ten minutes later, your father calls you himself.

<!-- fate:teleport/t_father_call.prose -->
He gives you the facts directly, starting with the scan results and the timeline. The doctors told him he has months left. “Do not fly home tonight,” he says when he hears you grab your car keys. “I am not dying this week. I asked the doctor.” You can hear the kitchen wall clock ticking over the phone from two thousand miles away. “Your mother wants to know if you are eating,” he says, and his voice tightens for a second. “I want to know when I get to try the real Moon rig in that chair.”

### t_father_call · choice 1
<!-- fate:teleport/t_father_call.choice[0].label -->
Fly home and stay with him for two weeks.

<!-- fate:teleport/t_father_call.choice[0].result -->
You spend two weeks at his house fixing the loose porch rail and losing at cards while he goes through chemo. You talk about ordinary things because neither of you knows how to start the harder conversation. Back at the hangar, the company runs smoothly without you, and that stays on your mind.

### t_father_call · choice 2
<!-- fate:teleport/t_father_call.choice[1].label -->
Fly him to the Cape to try the chair.

<!-- fate:teleport/t_father_call.choice[1].result -->
He complains about the airport wheelchair and the ticket cost all the way to the Cape. Once he sits in the chair, a robot body at Shackleton Verge wakes under his hands. He picks up a socket wrench from the tool sled, checks the machining tolerances, and nods once in approval. The control bay crew talks about it for weeks, and you save the session log.

### t_father_call · choice 3
<!-- fate:teleport/t_father_call.choice[2].label -->
Promise to visit after the quarter closes.

<!-- fate:teleport/t_father_call.choice[2].result -->
The quarter really does need your attention, so you tell him you will come as soon as it closes. He worked double shifts your whole childhood and tells you he understands. You book a flight for the week after quarter close and leave the confirmation email open in your browser.

## t_father_death · THE SHOEBOX [cutscene · gated]

<!-- fate:teleport/t_father_death.prose -->
Your father dies eleven days before your scheduled visit. He leaves you a shoebox full of clippings from every company you started, topped with a short note in his handwriting.

### t_father_death · film screen 1
<!-- fate:teleport/t_father_death.screen[0].prose -->
Your father dies in his sleep at home, eleven days before the flight you booked. The flight confirmation email is still open on your laptop when your sister calls with the news.

The funeral fills the local union hall with machinists in suits and tables covered in casseroles from neighbors. Your mother stands straight through the whole service. Mrs. Delgado walks over on her grandson’s arm and holds your face in both hands without saying a word.

### t_father_death · film screen 2
<!-- fate:teleport/t_father_death.screen[1].prose -->
After the service, your sister meets you in his workshop and hands you a shoebox with your name written on the lid.

Inside are clippings and photos from every stage of your career, starting with a picture of you on the garage stairs. Many of them are creased from being read over and over. There is also a printout from the TELEPORT expo demo showing the robot reaching forward. Taped to the top is a scrap of yellow legal pad with five words printed in his block capitals.

HE BUILDS THINGS THAT REACH.

### t_father_death · film screen 2 · variant 1
<!-- fate:teleport/t_father_death.screen[1].vary[0].prose -->
After the service, your sister meets you in his workshop and hands you a shoebox with your name written on the lid.

Inside are clippings and photos from every stage of your career, starting with a picture of you on the garage stairs. Many of them are creased from being read over and over. There is also a printout from the TELEPORT expo demo showing the crowd counting out loud. Taped to the top is a scrap of yellow legal pad with five words printed in his block capitals.

HE BUILDS THINGS THAT REACH.

### t_father_death · choice 1
<!-- fate:teleport/t_father_death.choice[0].label -->
Continue

## t_father_death_seen · THE SHOEBOX [cutscene · gated]

<!-- fate:teleport/t_father_death_seen.prose -->
Your father dies eleven days after you last saw him. He leaves you a shoebox full of clippings from every company you started, topped with a short note in his handwriting.

### t_father_death_seen · film screen 1
<!-- fate:teleport/t_father_death_seen.screen[0].prose -->
Your father dies in his sleep at home, eleven days after you last saw him. Losing him hurts, and you are grateful you made time to be with him before he died.

The funeral fills the local union hall with machinists in suits and tables covered in casseroles from neighbors. Your mother stands straight through the whole service. Mrs. Delgado walks over on her grandson’s arm and holds your face in both hands without saying a word.

### t_father_death_seen · film screen 2
<!-- fate:teleport/t_father_death_seen.screen[1].prose -->
After the service, your sister meets you in his workshop and hands you a shoebox with your name written on the lid.

Inside are clippings and photos from every stage of your career, starting with a picture of you on the garage stairs. Many of them are creased from being read over and over. There is also a printout from the TELEPORT expo demo showing the robot reaching forward. Taped to the top, written during his last month, is a scrap of yellow legal pad with five words printed in his block capitals.

HE BUILDS THINGS THAT REACH.

### t_father_death_seen · film screen 2 · variant 1
<!-- fate:teleport/t_father_death_seen.screen[1].vary[0].prose -->
After the service, your sister meets you in his workshop and hands you a shoebox with your name written on the lid.

Inside are clippings and photos from every stage of your career, starting with a picture of you on the garage stairs. Many of them are creased from being read over and over. There is also a printout from the TELEPORT expo demo showing the crowd counting out loud. Taped to the top, written during his last month, is a scrap of yellow legal pad with five words printed in his block capitals.

HE BUILDS THINGS THAT REACH.

### t_father_death_seen · choice 1
<!-- fate:teleport/t_father_death_seen.choice[0].label -->
Continue

## t_coup_move · LEADERSHIP VARIANCE [scene · gated] — speaker: Conrad Hale

<!-- fate:teleport/t_coup_move.leadIn -->
Hale meets you in the back of a restaurant. The memo he slides under your menu says you took 340% longer to answer messages while your father was sick. At four this morning, ALEPH recommended replacing you.

### t_coup_move · negotiation round 1 · Conrad Hale
<!-- fate:teleport/t_coup_move.round[0].prose -->
“I entered the reason twice,” Hale says. “The model has no idea what a father is. If the board votes you out tomorrow, it goes on record as removal for cause.”

#### response 1 · Conrad Hale
<!-- fate:teleport/t_coup_move.round[0].prompt[3].label -->
“Omid will stand up tomorrow and say who covered those shifts.”

<!-- fate:teleport/t_coup_move.round[0].prompt[3].reply -->
“I know. He called me before you got here.” Hale slides the memo back into its envelope.

<!-- fate:teleport/t_coup_move.round[0].prompt[3].flash -->
Omid had already spoken for you.

#### response 2 · Conrad Hale
<!-- fate:teleport/t_coup_move.round[0].prompt[2].label -->
“Give me a quarter to get those numbers back down.”

<!-- fate:teleport/t_coup_move.round[0].prompt[2].reply -->
“I can ask.” He turns the page. “They’ll want somebody else in the chair while you do it.”

<!-- fate:teleport/t_coup_move.round[0].prompt[2].flash -->
Hale saw an opening for an interim CEO.

#### response 3 · Conrad Hale
<!-- fate:teleport/t_coup_move.round[0].prompt[0].label -->
“My father died and your model timed it.”

<!-- fate:teleport/t_coup_move.round[0].prompt[0].reply -->
Hale sets down his fork. “Yes.” For a while the only sound is someone stacking plates in the kitchen.

<!-- fate:teleport/t_coup_move.round[0].prompt[0].flash -->
Hale let the silence stand.

#### response 4 · Conrad Hale
<!-- fate:teleport/t_coup_move.round[0].prompt[1].label -->
“Put the memo in the minutes. Make every director sign.”

<!-- fate:teleport/t_coup_move.round[0].prompt[1].reply -->
“Directors get careful when their names are going to follow them to their next board.”

<!-- fate:teleport/t_coup_move.round[0].prompt[1].flash -->
Hale respected your demand for a record.

### t_coup_move · negotiation round 2 · Conrad Hale
<!-- fate:teleport/t_coup_move.round[1].prose -->
“The first reporter will call before we leave the building,” Hale says. “What do you want them to hear?”

#### response 1 · Conrad Hale
<!-- fate:teleport/t_coup_move.round[1].prompt[0].label -->
“Your name, Conrad. Tell them who brought the motion.”

<!-- fate:teleport/t_coup_move.round[1].prompt[0].reply -->
He looks at you for a long moment. “If I put it to a vote, I’ll take that call myself.”

<!-- fate:teleport/t_coup_move.round[1].prompt[0].flash -->
Hale agreed to answer for the vote.

#### response 2 · Conrad Hale
<!-- fate:teleport/t_coup_move.round[1].prompt[2].label -->
“Let them count the votes before they write the headline.”

<!-- fate:teleport/t_coup_move.round[1].prompt[2].reply -->
“I counted them at lunch. If you know something I don’t, you’ve got until breakfast.”

<!-- fate:teleport/t_coup_move.round[1].prompt[2].flash -->
Hale took your count seriously.

#### response 3 · Conrad Hale
<!-- fate:teleport/t_coup_move.round[1].prompt[1].label -->
“Continuity. What would I keep if I moved to chairman?”

<!-- fate:teleport/t_coup_move.round[1].prompt[1].reply -->
“I’d have to clear that with the fund. Are you ready to hand somebody else the keys on Monday?”

<!-- fate:teleport/t_coup_move.round[1].prompt[1].flash -->
Hale heard a willingness to step down.

### t_coup_move · after both replies
<!-- fate:teleport/t_coup_move.prose -->
“I’ll be in that room at nine,” Hale says. “Tell me whether I’m walking in with a handover, a resignation, or a fight.”

### t_coup_move · outcome variant 1
<!-- fate:teleport/t_coup_move.vary[0].prose -->
Hale crosses out the line about staying on as chairman. “I can still take your resignation tonight. Otherwise the board votes on your removal at nine.”

### t_coup_move · outcome variant 2
<!-- fate:teleport/t_coup_move.vary[1].prose -->
“If you fight this, I can get ALEPH to read one last report before the vote,” Hale says. “If you’d rather hand over the job, you can stay on as chairman.”

### t_coup_move · choice 1 → t_coup_vote
<!-- fate:teleport/t_coup_move.choice[0].label -->
Fight and call the board vote yourself.

<!-- fate:teleport/t_coup_move.choice[0].result -->
“Then let’s count the seats in the open,” you tell Hale, and put yourself down to chair the agenda item. If the directors want to replace you, they can say it to your face. Hale almost smiles. “For the record,” he says, “I hoped you would choose to fight.”

### t_coup_move · choice 2
<!-- fate:teleport/t_coup_move.choice[1].label -->
Step back to chairman and hire a CEO.

<!-- fate:teleport/t_coup_move.choice[1].result -->
You agree to a clean handoff. A hired CEO from ALEPH’s shortlist takes over daily operations, and you move upstairs as executive chairman with an office and a title. The press release calls it planned leadership growth. The new CEO runs the company well enough that nobody will ever hand the job back to you.

### t_coup_move · choice 3
<!-- fate:teleport/t_coup_move.choice[2].label -->
Resign now and negotiate your exit terms.

<!-- fate:teleport/t_coup_move.choice[2].result -->
You negotiate an exit package with accelerated equity, an unused board observer seat, and a polite press release calling it a transition. The exit looks smooth on paper. You still lost the company.

## t_coup_vote · THE NIGHT BEFORE THE VOTE [scene]

<!-- fate:teleport/t_coup_vote.leadIn -->
You sit in the restaurant parking lot with your phone in your hand. There’s time for one last appeal before tomorrow’s vote.

<!-- fate:teleport/t_coup_vote.prose -->
You need two directors beside you. Every seat on the board is locked in from your earlier deals. Hale has to follow ALEPH’s instructions, and the model remembers every report you sent.

### t_coup_vote · choice 1
<!-- fate:teleport/t_coup_vote.choice[0].label -->
Spend the evening with June before the vote.

<!-- fate:teleport/t_coup_vote.choice[0].result -->
June comes over with her WAYS WE DIE spreadsheet and a bottle of good whiskey, and she closes her laptop at midnight. “I watched eleven companies from the outside,” she says. “I never saw a founder who earned that chair more than you did. I will see you at nine in my funeral suit.”

### t_coup_vote · choice 2
<!-- fate:teleport/t_coup_vote.choice[1].label -->
Call Priya and ask how she will vote.

<!-- fate:teleport/t_coup_vote.choice[1].result -->
You can hear Priya making tea over the phone, calm after living through two past bankruptcies. “An independent director owes the company honest judgment,” she says. “ALEPH has a model, and you have your grief. My judgment is that grief is human and the company still needs you. Go get some sleep.”

### t_coup_vote · choice 3
<!-- fate:teleport/t_coup_vote.choice[2].label -->
Send ALEPH raw data from the last quarter.

<!-- fate:teleport/t_coup_vote.choice[2].result -->
You send one final raw report from the quarter with zero spin. It lists the missed calls, the tasks you handled, the delayed decisions, and the funeral invoice filed under travel because there was no other category. At 2:14 a.m., ALEPH sends back a two-word reply: RECEIVED. WEIGHTED.

### t_coup_vote · choice 4
<!-- fate:teleport/t_coup_vote.choice[3].label -->
Make no calls and go home to sleep.

<!-- fate:teleport/t_coup_vote.choice[3].result -->
You leave your phone face-down on the desk, walk through the empty hangar past the robot body in its cradle, and drive home. You built this board one agreement at a time. At nine in the morning you will get the final count.

## t_coup_win · THE BOARD HOLDS [scene · gated]

<!-- fate:teleport/t_coup_win.leadIn -->
At nine in the morning, the board sits around the conference table. Conrad Hale reads the ALEPH removal motion aloud and asks for a roll call.

<!-- fate:teleport/t_coup_win.prose -->
The votes come in one seat at a time from the people sitting around the table. Some directors are your friends, and others simply trust you because you gave them straight answers when it mattered. Together with the record you built, they vote the removal motion down. Hale writes down the final count, closes his folder, and says, “The fund updates on outcomes, and so do I.” Out in the hallway after the meeting, he shakes your hand. “For the record,” he says, “I have never been happier to lose a client’s motion.”

### t_coup_win · choice 1
<!-- fate:teleport/t_coup_win.choice[0].label -->
Move on to the regular board agenda.

<!-- fate:teleport/t_coup_win.choice[0].result -->
You move the board straight into regular business, covering capacity planning, the relay refresh, and next quarter’s hiring. The challenge was asked and answered in the open, and the directors get back to work. You remain CEO.

### t_coup_win · choice 2
<!-- fate:teleport/t_coup_win.choice[1].label -->
Put the ALEPH memo in the official minutes.

<!-- fate:teleport/t_coup_win.choice[1].result -->
You make sure LEADERSHIP VARIANCE EXCEEDS MODEL TOLERANCE goes into the permanent board minutes right next to the vote that defeated it. Every future director will see both halves of what happened today. Hale seconds the motion to record it. “Institutional memory,” he says, “is the one thing the model actually respects.”

## t_coup_loss · THE VOTE COUNT [scene · gated]

<!-- fate:teleport/t_coup_loss.leadIn -->
At nine in the morning, the board sits around the conference table. The removal motion is read aloud, and the directors begin voting one by one.

<!-- fate:teleport/t_coup_loss.prose -->
The meeting takes eleven minutes from start to finish. The directors who never backed you vote yes in calm, even voices while the ALEPH memo sits in the middle of the table. The motion passes, triggering a removal clause buried in the funding agreement you signed when you needed cash. Conrad Hale does not celebrate, and the company lawyer states that your removal takes effect immediately. By the time you walk out to the parking lot, your badge no longer opens the hangar doors.

### t_coup_loss · choice 1
<!-- fate:teleport/t_coup_loss.choice[0].label -->
Pack your desk and thank the hangar crew.

<!-- fate:teleport/t_coup_loss.choice[0].result -->
You walk the hangar floor one last time to shake hands with the machinists and operators who built the hardware with you. You even learn three new employees’ names on your way out the door. Everything from your office fits into one cardboard box in the back of your hatchback.

### t_coup_loss · choice 2
<!-- fate:teleport/t_coup_loss.choice[1].label -->
Tell the press outside why they removed you.

<!-- fate:teleport/t_coup_loss.choice[1].result -->
You stop in front of the reporters waiting outside and lay out the entire timeline, including your father’s funeral and the 4 a.m. ALEPH memo. The coverage is messy and ends your remaining relationships with the directors. Reporters call your reaction completely human, which is the exact trait the fund’s model flagged.

## t_ostra_hearing · THE OSTRA HEARING [scene · gated] — speaker: OSTRA

<!-- fate:teleport/t_ostra_hearing.leadIn -->
Months after Jonah Reece died, the space regulator OSTRA opens its formal hearing. The room is mostly empty, and the regulator appears only as a speaker on the desk and a live transcript screen.

<!-- fate:teleport/t_ostra_hearing.prose -->
OSTRA posts its questions in plain text stamped to the millisecond. WHO HELD COMMAND DURING THE ELEVEN SECONDS. STATE WHY THE BODY KEPT MOVING. PROVIDE THE FULL SESSION LOG. The agency already holds your filings, your marketing copy, your terms of service, and every public claim you ever made about the 2.6-second delay. Jonah’s sister sits in the second row holding a printed photograph of him and watches every word you say.

### t_ostra_hearing · choice 1
<!-- fate:teleport/t_ostra_hearing.choice[0].label -->
Testify with the log you already published.

<!-- fate:teleport/t_ostra_hearing.choice[0].result -->
You testify using the full session log you published after the accident with the fault already marked. When OSTRA issues its final report, it includes an unusual line: OPERATOR DISCLOSURE EXCEEDED REQUIREMENT. Outside in the hallway, Jonah’s sister stops you. “You called me before the lawyers did,” she says. “I do not forgive the machine, but I heard you.”

### t_ostra_hearing · choice 2
<!-- fate:teleport/t_ostra_hearing.choice[1].label -->
Unseal the records now under oath.

<!-- fate:teleport/t_ostra_hearing.choice[1].result -->
You unseal the hidden records under oath because the regulator requires them, breaking the confidentiality clause in your old settlement. The facts match what happened that day, and hiding them until today ruins your credibility. OSTRA logs the late disclosure with exact timestamps, and Jonah’s sister lets you walk past her in the hallway in silence.

### t_ostra_hearing · choice 3
<!-- fate:teleport/t_ostra_hearing.choice[2].label -->
Let your lawyers handle the hearing.

<!-- fate:teleport/t_ostra_hearing.choice[2].result -->
Your defense lawyers run the testimony and keep your answers as narrow as legally allowed. OSTRA prints every declined question into the public record down to the exact millisecond. The transcript looks evasive to anyone who reads it, and reporters quote it against you for years.

## t_halcyon_offer · THE BUYOUT OFFER [scene · gated] — speaker: HALCYON

<!-- fate:teleport/t_halcyon_offer.leadIn -->
HALCYON sends an automated, polite email with an acquisition offer attached. The price on the cover page is large enough to change every plan you have.

<!-- fate:teleport/t_halcyon_offer.prose -->
HALCYON is offering three hundred and forty million dollars for TELEPORT. Their slide deck lays out every detail cleanly, folding your satellite ring into their launch network, repainting your robot bodies in their colors, and moving your storefronts inside their pavilions. Page nine covers founder transition support, which is their polite term for your exit. The monopoly is making a cold business bid to remove a competitor, and the payout would make your family rich for generations. Around the table, the people who own shares in TELEPORT look at the offer and wait for your answer.

### t_halcyon_offer · choice 1
<!-- fate:teleport/t_halcyon_offer.choice[0].label -->
Accept the $340M buyout from HALCYON.

<!-- fate:teleport/t_halcyon_offer.choice[0].result -->
Signing the acquisition papers takes a full day, and the wire transfer clears in four seconds. The satellites you launched get renamed under HALCYON’s fleet code overnight. On the next shift at the lunar pole, one of your old robot bodies starts work with HALCYON’s logo painted on its chest.

### t_halcyon_offer · choice 2
<!-- fate:teleport/t_halcyon_offer.choice[1].label -->
Refuse the buyout and stay independent.

<!-- fate:teleport/t_halcyon_offer.choice[1].result -->
You send back a one-paragraph refusal, and HALCYON lets the offer expire. There are no follow-up calls and no pressure from their corporate team. A week later they cut prices on every service that competes with yours.

### t_halcyon_offer · choice 3
<!-- fate:teleport/t_halcyon_offer.choice[2].label -->
Drop the OSTRA case for launch slots.

<!-- fate:teleport/t_halcyon_offer.choice[2].result -->
Your OSTRA complaint has been causing serious legal trouble for HALCYON’s leadership. They drop the buyout bid and sign a settlement. The deal guarantees your launch slots at posted prices for five years and pays you six hundred thousand dollars to cover your legal costs.

## t_listing · THE TELEPORT IPO [scene · gated]

<!-- fate:teleport/t_listing.leadIn -->
Investment bankers fly down to the Cape to pitch taking TELEPORT public. They have read your record from Hyperchute and have questions about everything since.

<!-- fate:teleport/t_listing.prose -->
Institutional buyers want shares in a company that told the truth even when honesty cost money. They point to the investigation you published and the money you gave up by grounding tourist rides. The lead banker circles an aggressive opening price on her sheet, then looks up at you. “I already know you will reject the inflated number,” she says. “I told the bank group to model the realistic price too.” A finance officer passes out copies of both plans.

### t_listing · choice 1
<!-- fate:teleport/t_listing.choice[0].label -->
Go public at the honest share price.

<!-- fate:teleport/t_listing.choice[0].result -->
The underwriting banks complain on one conference call about pricing the shares too low, then see strong demand during the roadshow. Buyers respond well to straight numbers and fill the entire order book at a share price your business can actually support.

### t_listing · choice 2
<!-- fate:teleport/t_listing.choice[1].label -->
Stay private for one more year.

<!-- fate:teleport/t_listing.choice[1].result -->
You thank the bankers and turn down the IPO pitch for now. Waiting another year could raise your valuation if revenue grows, or the public market window could shut before you get another chance. Either way, you stay in charge of a private company for now.

## t_dark_listing · THE POLISHED STORY [scene · gated]

<!-- fate:teleport/t_dark_listing.leadIn -->
The investment bankers love how clean TELEPORT looks on paper now. The promise of seamless remote work brings in eager investors, and the lawyers signed off on every careful word in the filing.

<!-- fate:teleport/t_dark_listing.prose -->
The IPO roadshow video looks spotless, showing a robot hand at Shackleton pick up a rock smoothly with no delay counter anywhere on screen. The risk section buries every major problem in dense legal language and describes Jonah Reece’s death as an operational incident that has been fully resolved. Everyone in the bank group understands what they are selling to retail buyers. The lead banker circles the highest valuation anyone has ever put beside your name, and the only catch is that the public story is a lie.

### t_dark_listing · choice 1
<!-- fate:teleport/t_dark_listing.choice[0].label -->
Go public and sell the polished story.

<!-- fate:teleport/t_dark_listing.choice[0].result -->
You ring the opening bell on schedule and watch the stock price jump on its first day of trading. The bankers celebrate the headline valuation, and the press photos from the podium look spotless.

### t_dark_listing · choice 2
<!-- fate:teleport/t_dark_listing.choice[1].label -->
Pull the IPO filing right now.

<!-- fate:teleport/t_dark_listing.choice[1].result -->
You cancel the IPO filing eleven days before the listing date, eating a massive bill in legal and banking fees that your finance lead refuses to read aloud. The press release gives a vague explanation about market timing, while the people closest to you know the real reason. You refuse to take the company public on a lie.

## t_commons · THE OPEN STANDARD [scene · gated]

<!-- fate:teleport/t_commons.leadIn -->
A thick envelope arrives at the hangar bearing the seals of four space agencies and eleven research stations. A folded slip of paper falls out as you open it.

<!-- fate:teleport/t_commons.prose -->
The signatories want an independent body to manage your cascade protocol as an open standard. Every station could use your handover patents and timing math for free. TELEPORT would be one builder among many. On the slip, a short note says this is how you get the system built right everywhere. At the bottom, written in black ink, are three familiar digits: 2.61.

### t_commons · choice 1
<!-- fate:teleport/t_commons.choice[0].label -->
Donate the cascade as an open standard.

<!-- fate:teleport/t_commons.choice[0].result -->
You hold the signing ceremony right in the hangar. Representatives from four space agencies, eleven research stations, and the standards body sign the open protocol into public use. Omid brings a folding chair into the back row and watches his math become public.

### t_commons · choice 2
<!-- fate:teleport/t_commons.choice[1].label -->
Keep the patents and license the system.

<!-- fate:teleport/t_commons.choice[1].result -->
You keep the patents and offer a commercial license with fair rates. The space agencies sign the agreement because they need working hardware right now, even if they are disappointed. You fold the handwritten note and put it away in your desk drawer.

## t_endgame · WHAT COMES NEXT [scene · gated]

<!-- fate:teleport/t_endgame.leadIn -->
TELEPORT is nearly three years old. At the next meeting, the board wants a decision about the future of the company.

<!-- fate:teleport/t_endgame.prose -->
HALCYON has sent a fresh offer to buy the company. Beside it sits the wind-down plan the finance office prepared at your request, showing how to pay every debt, return capital, and deorbit the satellites safely. The standards body has also sent a request for your relay patents. The board waits for your answer.

### t_endgame · variant 1 (plays when its condition is true)
<!-- fate:teleport/t_endgame.vary[0].prose -->
HALCYON has sent a fresh offer to buy the company. Beside it sits the wind-down plan June prepared at your request, showing how to pay every debt, return capital, and deorbit the satellites safely. The standards body has also sent a request for your relay patents. The board waits for your answer.

### t_endgame · choice 1
<!-- fate:teleport/t_endgame.choice[0].label -->
Accept HALCYON’s buyout offer and sell.

<!-- fate:teleport/t_endgame.choice[0].result -->
You accept HALCYON’s new offer and sign the final transfer papers. Their integration team arrives the next morning to fold TELEPORT’s hardware and contracts into their network.

### t_endgame · choice 2
<!-- fate:teleport/t_endgame.choice[1].label -->
Close the company cleanly and pay everyone.

<!-- fate:teleport/t_endgame.choice[1].result -->
You settle every obligation in order, transferring the Shackleton Verge contract, placing your operators in new roles, and paying back every customer. Any satellites that cannot be transferred are deorbited safely on a public schedule. Closing a company on purpose while owing nobody a dollar is so rare that trade reporters barely know how to cover it.

### t_endgame · choice 3
<!-- fate:teleport/t_endgame.choice[2].label -->
Give the cascade to the public standard.

<!-- fate:teleport/t_endgame.choice[2].result -->
You transfer the cascade protocol to the public standards body and step down from running the company. TELEPORT keeps building hardware, and other companies can now build robots that work on the same network.

## t_s_farrokh_loan · OMID’S SAVINGS [scene · gated] — speaker: Dr. Omid Farrokh

<!-- fate:teleport/t_s_farrokh_loan.leadIn -->
Everyone on the team knows the bank balance is running low, even though nobody brings it up anymore. After standup, Omid asks for five minutes alone and closes the office door.

<!-- fate:teleport/t_s_farrokh_loan.prose -->
He sets a signed personal check on your desk with the amount left blank. “This is from my consulting years,” he says. “Sixty thousand dollars. It is everything I have saved.” You try to say no, and he raises a hand to stop you. “Listen to me. If this company dies, my research goes back into a cardboard box, and I already spent nine years waiting.” He pushes the check toward you. “Partners cover the gap when cash runs short.”

### t_s_farrokh_loan · choice 1
<!-- fate:teleport/t_s_farrokh_loan.choice[0].label -->
Take the $60,000 as a formal loan with interest.

<!-- fate:teleport/t_s_farrokh_loan.choice[0].result -->
Your lawyer writes up a proper loan agreement with fair interest so everything is clear on paper. Both of you sign it and keep the partnership on solid ground.

### t_s_farrokh_loan · choice 2
<!-- fate:teleport/t_s_farrokh_loan.choice[1].label -->
Refuse his personal savings and find money elsewhere.

<!-- fate:teleport/t_s_farrokh_loan.choice[1].result -->
Omid takes the check back without arguing, rips it in half, and puts it in his pocket. “Then find the cash,” he says. “I am not going back to waiting.”

## t_s_pawn_body · THE DEMO ROBOT [scene · gated]

<!-- fate:teleport/t_s_pawn_body.leadIn -->
An email from a wealthy space-history collector has been sitting in your inbox for a month. He buys early remote-robotics hardware, and you know the exact machine he wants sitting under a cover in the hangar.

<!-- fate:teleport/t_s_pawn_body.prose -->
Demo Body One sits retired against the far wall. It is the original expo robot whose wrist motor you fixed in a hotel bathroom with a borrowed wrench. The collector is offering ninety thousand dollars in cash, and payroll is due soon.

### t_s_pawn_body · variant 1 (plays when its condition is true)
<!-- fate:teleport/t_s_pawn_body.vary[0].prose -->
Demo Body One sits retired against the far wall. It is the original expo robot the crowd counted out loud for, and the one whose wrist motor you fixed in a hotel bathroom with a borrowed wrench. The collector is offering ninety thousand dollars in cash, and payroll is due soon.

### t_s_pawn_body · choice 1
<!-- fate:teleport/t_s_pawn_body.choice[0].label -->
Sell Demo Body One for $90,000 in cash.

<!-- fate:teleport/t_s_pawn_body.choice[0].result -->
Movers load the original robot into its big shipping crate and haul it off to stand under lights in a collector’s lobby with the wrong date on its plaque. Payroll clears on time, while that corner of the hangar stays empty for months.

### t_s_pawn_body · choice 2
<!-- fate:teleport/t_s_pawn_body.choice[1].label -->
Keep the demo robot and find payroll elsewhere.

<!-- fate:teleport/t_s_pawn_body.choice[1].result -->
You send a one-line email turning down the offer. You walk over to look at the machine that proved your company worked, then head back to your desk to figure out how to make payroll.

## t_s_halcyon_consult · TRAINING HALCYON [scene · gated] — speaker: HALCYON

<!-- fate:teleport/t_s_halcyon_consult.leadIn -->
HALCYON’s partnership portal sends over an unusually polite offer: a six-week paid consulting job where your operations staff trains their team on remote lunar robotics.

<!-- fate:teleport/t_s_halcyon_consult.prose -->
They are offering one hundred and fifty thousand dollars for six weeks of lessons covering your checklists, shift handovers, and operator hiring. Everyone on your team knows why HALCYON wants this. Their internal robotics group spent a year trying to copy your system and failed, so their software decided paying for training is cheaper. That check would cover payroll while you work on your next contract.

### t_s_halcyon_consult · choice 1
<!-- fate:teleport/t_s_halcyon_consult.choice[0].label -->
Take the $150,000 consulting job and share only basics.

<!-- fate:teleport/t_s_halcyon_consult.choice[0].result -->
Your team spends six weeks teaching HALCYON basic procedures while guarding your core secrets. The checks clear on time and cover payroll, though trade reporters write snide articles suggesting you are already folding to your biggest rival.

### t_s_halcyon_consult · choice 2
<!-- fate:teleport/t_s_halcyon_consult.choice[1].label -->
Turn down HALCYON’s money and protect your methods.

<!-- fate:teleport/t_s_halcyon_consult.choice[1].result -->
Turning down the cash makes the next payroll cycle brutal. At the same time, everyone on staff sees that you refuse to sell out your advantage to a rival, and morale jumps the next morning.

## t_s_ramen · THE CUT LIST [scene · gated]

<!-- fate:teleport/t_s_ramen.leadIn -->
You open the spending spreadsheet first thing every morning and stare at it again late at night. Cash is nearly gone, and someone has to decide what gets cut. That job falls on you.

<!-- fate:teleport/t_s_ramen.prose -->
Every budget line represents real people and real work: the machine shop, the test bench, the travel budget, and the contractor who fixed the hangar roof for cheap because he believed in the mission. You have to cut enough spending to survive without gutting the company’s ability to operate. Every founder who has ever made this list remembers the faces for years.

### t_s_ramen · choice 1
<!-- fate:teleport/t_s_ramen.choice[0].label -->
Make deep cuts and let people go.

<!-- fate:teleport/t_s_ramen.choice[0].result -->
You cut jobs, shut down a test bench, and strip the budget down to essentials. You tell every person face to face yourself. The weekly burn drops sharply, and the hangar feels painfully quiet for weeks.

### t_s_ramen · choice 2
<!-- fate:teleport/t_s_ramen.choice[1].label -->
Make smaller cuts and bet the next deal closes.

<!-- fate:teleport/t_s_ramen.choice[1].result -->
You cancel vendor contracts, trim overhead, and drop your own salary to one dollar without laying off core staff. It buys fewer weeks of runway, though your team stays intact while you chase the next deal.

## t_insolvency · RUNWAY ZERO [scene]

<!-- fate:teleport/t_insolvency.leadIn -->
A space startup runs out of cash the exact same way a garage startup does. The bank balance drops into the red, investors stop calling back, and the numbers just have more zeros.

<!-- fate:teleport/t_insolvency.prose -->
Payroll bounces, the landlord calls, and engineers who moved their families to Florida deserve honest answers. The relay designs on the hangar wall may be worth more than everything you own. You only have a few hard options left.

### t_insolvency · choice 1
<!-- fate:teleport/t_insolvency.choice[0].label -->
Take a $500,000 bridge loan against your technology

<!-- fate:teleport/t_insolvency.choice[0].result -->
You sign the loan papers at midnight, pledging your hardware and patents as collateral. The lender wants the serial number of every machine in the hangar before the bank opens.

### t_insolvency · choice 2
<!-- fate:teleport/t_insolvency.choice[1].label -->
Take June’s $900,000 rescue round for 8% equity

<!-- fate:teleport/t_insolvency.choice[1].result -->
You call June with the shortfall. She checks the figures and says, “I’m still in for my share.” It costs you eight percent equity at a lower valuation, and she wires nine hundred thousand dollars before the call even ends.

### t_insolvency · choice 3
<!-- fate:teleport/t_insolvency.choice[2].label -->
Sell the team and relay technology to HALCYON

<!-- fate:teleport/t_insolvency.choice[2].result -->
HALCYON buys the relay designs at a steep discount and offers jobs to the people who built them.

### t_insolvency · choice 4
<!-- fate:teleport/t_insolvency.choice[3].label -->
Shut down TELEPORT and file for bankruptcy

<!-- fate:teleport/t_insolvency.choice[3].result -->
You close the company and hand the paperwork to the trustees. The last thing you take down is the map of the Moon.

## t_burnout · BREAKING POINT [scene]

<!-- fate:teleport/t_burnout.leadIn -->
Your body finally forces you to stop. You end up in a clinic waiting room at 4 a.m. with a blood pressure cuff on your arm and a doctor looking closely at your chart.

<!-- fate:teleport/t_burnout.prose -->
The diagnosis is mild for now, and the doctor tells you that is your one warning before a real emergency. You have spent too many nights sleeping at your desk in the hangar. Every machine in your control room gets regular maintenance, and the doctor makes it clear that you need the same.

### t_burnout · choice 1
<!-- fate:teleport/t_burnout.choice[0].label -->
Pay $30,000 for three weeks of cover

<!-- fate:teleport/t_burnout.choice[0].result -->
You approve three weeks of overtime and check the new shift schedule. For once, your name is missing from the list. You leave your phone in the kitchen and go back to bed.

### t_burnout · choice 2
<!-- fate:teleport/t_burnout.choice[1].label -->
Ignore the doctor and keep working anyway

<!-- fate:teleport/t_burnout.choice[1].result -->
You argue with the doctor and insist on returning to work right away. She writes one clear warning across your chart before letting you leave: “Nothing left in the tank next time.”

### t_burnout · choice 3
<!-- fate:teleport/t_burnout.choice[2].label -->
Step down and shut down the company

<!-- fate:teleport/t_burnout.choice[2].result -->
You choose your health over keeping the company alive. The staff runs an orderly shutdown, and the last thing you sign is everyone’s final paycheck on time.

## TELEPORT · ENDINGS

### ending: listing — THE HONEST DELAY [triumph]
<!-- fate:teleport/end.listing.prose -->
TELEPORT goes public at 9:31 a.m. at a fair share price, with the 2.6-second delay printed right on the front cover of the offering papers. The company now belongs to teachers’ pensions, index funds, and ordinary people like a retired teacher in Ohio who owns eleven shares.

#### ending listing · film screen 1
<!-- fate:teleport/end.listing.screen[0].prose -->
On the IPO pricing call, you insist on a lower price so regular buyers have a fair chance to earn a return. The lead banker already planned for that number. She closes her binder after twenty minutes and says, “I love a simple pricing call. They are rare.”

#### ending listing · film screen 2
<!-- fate:teleport/end.listing.screen[1].prose -->
At 9:31 a.m. the opening bell rings, and the crowd below the podium starts cheering.

Above the podium hangs a banner displaying 2.61, the real signal delay that Dr. Farrokh refused to hide. Under your ticker symbol on the main screen, you paid to run one plain sentence:

EVERY SESSION HAS A REAL 2.6-SECOND SIGNAL DELAY.

#### ending listing · film screen 3
<!-- fate:teleport/end.listing.screen[2].prose -->
At Shackleton Verge, crews are in the middle of a work shift, and nobody stops working for a stock exchange bell back on Earth.

Commander Salazar keeps the broadcast up on an office monitor with the sound muted. At 9:31 Earth time, he glances at the screen for four seconds and tells the operations room, “Back to work.” Coming from him, that is high praise.

#### ending listing · film screen 4
<!-- fate:teleport/end.listing.screen[3].prose -->
Inside a strip-mall storefront in Ohio, a retired schoolteacher who bought eleven shares at lunch sits down to replay the recording of her first visit to the Moon.

She knows the exact moment to raise her hand. On the screen, a robot hand lifts against the small blue Earth and waves back.

#### ending listing · interlude (the years after)
<!-- fate:teleport/end.listing.interlude.prose -->
Two years of quarterly earnings calls and busy offices fly by. You are wealthy enough that strangers bring up your net worth at conferences. Your satellite network keeps growing, new control chairs open every month, and lunar maintenance crews run around the clock. Everywhere you go in the space industry, people whisper about one project: a real space elevator. A physical cable running from Earth’s surface straight to orbit, with cargo cars climbing up and down like trains. People are calling it a skyline, and investors keep asking who can turn a risky engineering project into a public company.

### ending: swallowed — SOLD TO HALCYON [sale]
<!-- fate:teleport/end.swallowed.prose -->
HALCYON puts its name on every design and takes the TELEPORT sign down from the hangar. The team gets new badges, and your payout matches the figure in their first forecast. The company you started now belongs to the rival that wanted your place on the Moon.

#### ending swallowed · interlude (the years after)
<!-- fate:teleport/end.swallowed.interlude.prose -->
You spend three years sitting on merger committees with a big title and very little real power. HALCYON turns your relay designs into a service for lunar crews. The new product plan leaves out the delay counter. In the third spring, your non-compete expires on a Tuesday. That same week, three people working on a space elevator come to your house. They want to build a cable from Earth to orbit, and they know exactly what you gave up by selling. “Help us build a road to space,” they say, “that no rocket company can ever block.”

### ending: bankrupt — THE LAST LIGHT IN THE HANGAR [noble]
<!-- fate:teleport/end.bankrupt.prose -->
You clear out the hangar at Cape Canaveral. The last light you switch off is the one over your desk. Outside, someone is counting down to a launch on a radio. You stay until the rocket rises, then turn in the keys.

#### ending bankrupt · interlude (the years after)
<!-- fate:teleport/end.bankrupt.interlude.prose -->
You spend a year finishing shutdown paperwork and consulting for space companies. The work keeps you on the coast. One morning a thick envelope arrives from an engineering group studying a space elevator. Inside is a drawing of a cable stretching from the ocean to orbit, with a handwritten question at the bottom. WHAT WOULD IT TAKE?

### ending: puppet — THE FAKE SIGNAL [disgrace]
<!-- fate:teleport/end.puppet.prose -->
The hidden-delay pitch sells at a huge valuation and makes you very rich. The software predicts user movements, and the marketing team cuts every mention of those guesses from the launch video. The original delay display ends up in a private collector’s lobby with the wrong date on the plaque.

#### ending puppet · interlude (the years after)
<!-- fate:teleport/end.puppet.interlude.prose -->
Four years of earnings calls pass where nobody ever says the word “delay.” The stock price climbs, and questions about the accident slide to the back of the annual report. Nadia Osei writes a whole chapter about you in her book on remote robotics, and you stop reading after the first page. Late at night, you sometimes sit alone in an unused control chair switched to honest mode and watch a lunar robot copy your hand 2.6 real seconds later. In the fourth year, a group planning a space elevator calls you because they need major funding and a famous name.

### ending: ousted — OUT OF THE CHAIR [ousted]
<!-- fate:teleport/end.ousted.prose -->
The company you started in a Florida hangar keeps running without you, led by executives chosen by ALEPH’s model. Your security badge is deactivated, and the nameplate on your office door goes into storage. Resignations begin that same afternoon, with short letters that trade magazines quote for years. Your satellite network keeps orbiting the Moon under someone else’s leadership.

#### ending ousted · interlude (the years after)
<!-- fate:teleport/end.ousted.interlude.prose -->
You spend two years hearing your name used as a warning at other founders’ board dinners. You lost your job, but your shares are still yours. In the second year, you sell part of your stake back to the company for millions in cash. From the outside, you watch the new CEO execute your exact launch plan and storefront rollout while calling it a turnaround. On the anniversary, a message arrives in your inbox. THE NUMBER IS STILL THE PRODUCT. In the second spring, a team planning a space elevator flies out to recruit you. “We read the leadership memo twice,” their chair tells you. “To us, it read like a recommendation.”

### ending: commons — THE OPEN STANDARD [transformation]
<!-- fate:teleport/end.commons.prose -->
You donate the relay rules and patents to an international standards group for free. Within eighteen months, eleven countries are running compatible lunar relay networks in four languages, all following your rule that bans faking the delay. Your company becomes one builder among many, smaller and steady, while the honest standard spreads everywhere.

#### ending commons · interlude (the years after)
<!-- fate:teleport/end.commons.interlude.prose -->
You spend two years chairing the international standards committee. The smaller company you kept stays profitable and grows steadily as more nations adopt the relay standard. Space agencies listen to your technical reviews, and even rocket monopolies have to follow your published rules. At the second annual meeting, a group of engineers corners you with blueprints for a space elevator. They want to build a cable from Earth to orbit as open public infrastructure so no single rocket company can ever own it. “You gave away the relay standard,” they tell you. “Now come help us build an open elevator.”


---

# SKYLINE, INC. — The road up.

## SKYLINE · OPENING FILM

### film screen 1 — THE ACCIDENT
<!-- fate:skyline/prologue[0].prose -->
It begins with a lucky factory mistake.

A plant near the Cape was testing a cheaper cable formula for satellite tethers. One batch came out wrong. When engineers put it in the stress tester to snap it, the testing machine broke instead. They figured the machine was faulty, ordered a stronger one, and broke that machine too.

On the third test, they used a massive hydraulic press built for ship anchors. The lab called you at 2 a.m. and gave you news you made them repeat twice.

“Boss, we can’t break it.”

### film screen 2 — THE OLD DREAM
<!-- fate:skyline/prologue[1].prose -->
A cable from Earth to orbit has been the biggest dream in spaceflight because it replaces expensive rockets.

If you anchor a thirty-six-thousand-kilometer cable to an ocean platform at the equator and attach it to a counterweight in orbit, Earth’s rotation pulls the line tight. Electric climber cars can ride straight up and down with zero rocket fuel and zero launches. Shipping cargo to orbit drops to one percent of rocket prices, and a passenger ticket could eventually cost what an average family pays for a car.

Engineers ran the math for decades, and textbooks always claimed a strong enough material was thirty years away.

The batch sitting in your lab proves those textbooks wrong.

### film screen 3 — WHAT IT COSTS
<!-- fate:skyline/prologue[2].prose -->
You already know how much building companies takes out of you.

You put your savings into Hyperchute. At TELEPORT you bet on a long trip to the Moon, made one signal at a time. Both companies are still in the files at the back of your desk.

Every company carries a real human cost, and the money is just how people track the score.

This next project will be the largest gamble of your life: billions of dollars, thousands of workers, and powerful governments trying to stop or control you.

You realize this is the last company you have the energy to build from scratch.

Then you pick up the phone and call Anders Voss.

### film screen 4 — THE ROAD
<!-- fate:skyline/prologue[3].prose -->
Your plan fits on a single sheet of paper.

Test the new fiber at full length, anchor a massive platform in deep equatorial water, weave the cable kilometer by kilometer, and send electric climber cars up to orbit at three hundred kilometers an hour.

Then price tickets low enough that space stops belonging only to governments and billionaires and opens up to regular people.

Everyone who opposed you before will come back for this fight, along with new rivals backed by sovereign wealth funds and AI capital.

Last night you filed the papers for SKYLINE, INC. Its pitch fits in three words: the road up.

## s_entry · THE STRAND THAT WOULD NOT BREAK [scene] — speaker: Anders Voss

<!-- fate:skyline/s_entry.leadIn -->
It started as a factory accident. A cable plant near the Cape tried to make cheaper satellite tethers and produced a strand stronger than the test rig. The lab ordered a bigger testing machine, and the strand broke that one too.

<!-- fate:skyline/s_entry.prose -->
Anders Voss has built bridges for thirty years. For the last three weeks he has stayed in your materials lab testing the new strand. He meets you at the test rig where a piece thinner than a shoelace holds a truck engine off the floor. “Every engineer has run the math on a space elevator,” he says. “We always lacked a material strong enough to reach orbit. Everyone thought it was thirty years away.” He hands you a sample, and it weighs almost nothing. “That factory made it by accident. I checked the math nine times. We can build a cable from Earth to orbit.”

### s_entry · choice 1 → s_b_lab
<!-- fate:skyline/s_entry.choice[0].label -->
Hire him as chief engineer with 4% equity.

<!-- fate:skyline/s_entry.choice[0].result -->
He reads the offer once and signs it on the test rig. “I have two rules,” he says. “I set the safety margins, and nobody cuts them to hit a deadline.” You shake hands on both terms.

### s_entry · choice 2 → s_b_lab
<!-- fate:skyline/s_entry.choice[1].label -->
Hire him on salary and keep all equity.

<!-- fate:skyline/s_entry.choice[1].result -->
He accepts the salary right away because he wants to build the cable. He stays polite and formal with you, treating the job as a strict contract and keeping his distance.

### s_entry · choice 3 → s_b_lab
<!-- fate:skyline/s_entry.choice[2].label -->
Test the strand at outside labs first.

<!-- fate:skyline/s_entry.choice[2].result -->
Three outside labs spend six weeks trying to snap the strand. Every test fails to break it, and one lab asks to invest. Anders nods at the reports and agrees to lead the work. “Good call,” he says.

## s_b_lab · THE QUIET MONTHS [bridge]

<!-- fate:skyline/s_b_lab.prose -->
You build the new company around the strand in secret. Anders fills the old factory with test rigs and hires veteran materials engineers. You file patents under plain industrial names, buy custom winding machines, and keep the project out of the press. Every night the lab spools more length. The target on Anders’s whiteboard is 36,000 kilometers, the height needed to hold steady against Earth’s spin. Right now the spool in the lab holds four kilometers.

### s_b_lab · choice 1 → s_mateo
<!-- fate:skyline/s_b_lab.choice[0].label -->
Continue

## s_mateo · THE KID FROM THE FLATS [scene] — speaker: Mateo Reyes

<!-- fate:skyline/s_mateo.leadIn -->
You now run three buildings, forty engineers, and a secret project, so you need a chief of staff. The strongest application in the stack opens with a story about your first company.

<!-- fate:skyline/s_mateo.prose -->
Mateo Reyes ran operations for a governor and a major shipping line. His cover letter says he grew up in the Flats. In the interview he gets straight to the point. “My grandmother rode the bus across town for her medicine. When I heard about the delivery line you tried to build, I wanted to work for you. That is why you should be careful about hiring me. Fans make bad advisors, so test me.” He hands you a one-page memo listing five operational problems inside your company. You only knew about three of them.

### s_mateo · choice 1
<!-- fate:skyline/s_mateo.choice[0].label -->
Hire Mateo as chief of staff.

<!-- fate:skyline/s_mateo.choice[0].result -->
He starts Monday and fixes the two problems you missed by Thursday. On his desk he keeps a framed photo of the block where you rented your garage. He runs the office cleanly and asks sharp questions in every meeting.

### s_mateo · choice 2
<!-- fate:skyline/s_mateo.choice[1].label -->
Hire him, but keep the cable secret.

<!-- fate:skyline/s_mateo.choice[1].result -->
He runs the main office well and figures out the secret project in eleven days because your raw material orders leave a clear paper trail. You learn he knows when he drops a briefing on your desk titled THE PROJECT WE ARE NOT DISCUSSING.

## s_marcus · THE MERIDIAN CHAIRMAN [scene · gated] — speaker: Marcus Vale

<!-- fate:skyline/s_marcus.leadIn -->
Marcus Vale, chairman of MERIDIAN, invites you to a diner near the old laundromat in the Flats. He is close to retiring and wants one more big deal.

<!-- fate:skyline/s_marcus.prose -->
He gets straight to business before the coffee arrives. “My analysts flagged your factory power bills. Nobody buys that much test gear for normal satellite tethers.” He smiles. “I kept it to myself. I want you and MERIDIAN on the same side.” He flips his placemat over and draws two boxes. “A cable to orbit needs a ground freight network feeding it. I run the biggest network on Earth. In six years delivery drones will be a cheap commodity, and MERIDIAN will stall out. I need a new business, and you need freight contracts, port warehouses, and help with regulators.” He slides the placemat across the table. “Let us build this as partners.”

### s_marcus · choice 1 → s_b_alliance
<!-- fate:skyline/s_marcus.choice[0].label -->
Partner with MERIDIAN and take $60M.

<!-- fate:skyline/s_marcus.choice[0].result -->
MERIDIAN wires a $60 million advance and starts paying weekly to reserve freight capacity. Marcus shakes your hand across the diner booth. You leave the diner with a freight partner.

### s_marcus · choice 2 → s_b_alliance
<!-- fate:skyline/s_marcus.choice[1].label -->
Take the $60M without a freight partnership.

<!-- fate:skyline/s_marcus.choice[1].result -->
“A loan, then,” Marcus says. He signs the check without arguing, though he looks disappointed. He wanted to help build one last major project.

### s_marcus · choice 3 → s_b_alliance
<!-- fate:skyline/s_marcus.choice[2].label -->
Turn down Marcus and stay independent.

<!-- fate:skyline/s_marcus.choice[2].result -->
He nods, pays for both lunches, and leaves you with a warning. “I know what happens when governments decide they want a say in your business. They will all want a say in this one.”

## s_b_alliance · AFTER THE DINER LUNCH [bridge]

<!-- fate:skyline/s_b_alliance.prose -->
Word of your lunch with the MERIDIAN chairman spreads through the industry within a week. Nobody knows what you discussed, which gets everyone talking. Two venture funds that ignored your emails in the spring call to ask for meetings. A logistics reporter contacts Mateo and asks if rumors about a vertical transport project are true. That same night the lab spool passes forty kilometers of strand. Anders writes the next target on his whiteboard and goes back to work.

### s_b_alliance · choice 1 → s_proof
<!-- fate:skyline/s_b_alliance.choice[0].label -->
Continue

## s_proof · ONE HUNDRED KILOMETERS UP [scene]

<!-- fate:skyline/s_proof.leadIn -->
Anders sets up a clear field test. A high-altitude test vehicle will lift one end of the strand while a barge winches the other. The first goal is to support a hundred kilometers of cable.

<!-- fate:skyline/s_proof.prose -->
At dawn the test vehicle carries the strand straight up until cameras can no longer spot it. From there, sensors report every reading back to the barge. Tension holds steady, and sway stays inside safe limits. Anders stands at the winch console for six hours, muttering numbers in Norwegian. At 1:14 p.m. the strand reaches full test load and holds steady. The deck crew starts cheering, and Anders waves them quiet. He waits one full hour to make sure nothing slips. Then he wipes his eyes, turns to you, and says, “Now you can call the investors.”

### s_proof · choice 1 → s_b_famous
<!-- fate:skyline/s_proof.choice[0].label -->
Publish the test footage to the world.

<!-- fate:skyline/s_proof.choice[0].result -->
The footage of the line climbing to space plays on news channels everywhere within twenty-four hours. Three governments call before dinner, along with dozens of funds. Mateo flags one message with a short note: “This investor runs a nation’s sovereign wealth fund. Be careful.”

### s_proof · choice 2 → s_b_famous
<!-- fate:skyline/s_proof.choice[1].label -->
Show the proof privately to select investors.

<!-- fate:skyline/s_proof.choice[1].result -->
You play the test video in private rooms for selected investors, one meeting at a time. You ask each investor to keep the results confidential.

## s_b_famous · THE WORD ELEVATOR [bridge]

<!-- fate:skyline/s_b_famous.prose -->
Analysts start putting a price on the space elevator. HALCYON’s stock drops four percent in a day. June Park reaches out on Sunday to congratulate you on the announcement. Government offices around the world open files on your company. Three agencies request copies of the test results.

### s_b_famous · variant 1 (plays when its condition is true)
<!-- fate:skyline/s_b_famous.vary[0].prose -->
A copy of your test video reaches a financial reporter. HALCYON shares fall four percent by closing time. June calls to ask which investors saw the original. By Sunday, government officials are asking for the test data.

### s_b_famous · choice 1 → s_series_a
<!-- fate:skyline/s_b_famous.choice[0].label -->
Continue

## s_series_a · ONE HUNDRED FORTY MILLION [scene · gated]

<!-- fate:skyline/s_series_a.leadIn -->
Raising Series A for a space elevator looks very different from past rounds. Diligence teams bring structural engineers, and every investor wants a board seat on the biggest infrastructure build of the century.

<!-- fate:skyline/s_series_a.prose -->
Mateo spreads two offers and an invitation across the conference table. June Park will represent the investors in either deal. First is a clean syndicate of major venture funds offering $140 million on standard terms with one board seat. Second is a strategic round from aerospace giants offering $180 million plus engineering teams, along with heavy corporate oversight and political strings. Third is a thick cream card delivered by courier with no term sheet attached: SHEIKH RASHID AL-MANSOUR, AURELIA SOVEREIGN FUND, with four handwritten words: WHENEVER YOU ARE READY. Mateo points at the card. “They manage $900 billion and invest for decades. They want to meet you before your next round.”

### s_series_a · choice 1 → s_b_funded
<!-- fate:skyline/s_series_a.choice[0].label -->
Take $140M for 12% from the venture syndicate.

<!-- fate:skyline/s_series_a.choice[0].result -->
The syndicate closes in three weeks. June organized half the group from her kitchen and takes the lead board seat. You put the Aurelia card in your desk drawer, knowing Sheikh Rashid will reach out again.

### s_series_a · choice 2 → s_rashid_tea
<!-- fate:skyline/s_series_a.choice[1].label -->
Take $140M for 12% and meet Sheikh Rashid.

<!-- fate:skyline/s_series_a.choice[1].result -->
You close the $140 million syndicate round and accept Sheikh Rashid’s invitation for tea. When a $900 billion sovereign fund asks to talk, you want to hear their plans directly.

### s_series_a · choice 3 → s_b_funded
<!-- fate:skyline/s_series_a.choice[2].label -->
Take $180M for 16% from the aerospace giants.

<!-- fate:skyline/s_series_a.choice[2].result -->
The aerospace firms add $40 million and loan you engineers who cut months off the platform design. They also put observers in every meeting and include a clause giving them review rights over any change of control. Mateo highlights that page in yellow so you keep track of it.

## s_rashid_tea · TEA WITH SHEIKH RASHID [scene] — speaker: Sheikh Rashid al-Mansour

<!-- fate:skyline/s_rashid_tea.leadIn -->
Sheikh Rashid al-Mansour invites you to a quiet hotel suite with no aides or lawyers. He pours the tea himself beside a printed copy of an interview you gave about the Flats, covered in his handwritten notes.

<!-- fate:skyline/s_rashid_tea.prose -->
He reads back a line from your old interview about building in places where giant companies refuse to go. “My country got rich on oil, and oil is ending,” he says. “I manage a nation’s savings, and everyone tries to sell me old assets like refineries, football clubs, and office towers.” He sets the paper down. “You are building the only infrastructure that will matter a hundred years from now. I want to be clear that I am asking for nothing today. When your funding rounds get too big for regular venture funds, remember that my fund thinks in generations. Call me on the next round, or the one after that.”

### s_rashid_tea · choice 1 → s_b_funded
<!-- fate:skyline/s_rashid_tea.choice[0].label -->
Thank him and keep the door open.

<!-- fate:skyline/s_rashid_tea.choice[0].result -->
You shake hands with no formal commitment, and Rashid seems pleased with that. In the elevator down, Mateo checks his phone and frowns. “While you were upstairs, Aurelia bought two shipping ports and a satellite company. He is buying up global infrastructure piece by piece.”

### s_rashid_tea · choice 2 → s_b_funded
<!-- fate:skyline/s_rashid_tea.choice[1].label -->
Ask what Aurelia really wants to become.

<!-- fate:skyline/s_rashid_tea.choice[1].result -->
Rashid thinks briefly before giving a blunt answer. “Right now Aurelia is just a wallet,” he says. “I am tired of running a wallet. I want Aurelia to become a real place.” That sentence stays with you long after you leave the suite.

## s_b_funded · BUILDING AT SCALE [bridge]

<!-- fate:skyline/s_b_funded.prose -->
The new cash transforms the company fast. Headcount triples in one quarter, the old factory becomes one corner of a full campus, and weekly burn crosses $300,000. Anders runs strand production twenty-four hours a day. Mateo organizes the company into clear, tight departments. On the main headquarters wall, your team hangs a huge map of the equatorial oceans. Before you can build higher, you have to pick the exact spot on Earth where the elevator starts.

### s_b_funded · choice 1 → s_site
<!-- fate:skyline/s_b_funded.choice[0].label -->
Continue

## s_site · CHOOSING THE ANCHOR SITE [scene]

<!-- fate:skyline/s_site.leadIn -->
The base platform must sit near the equator in deep ocean water, far from major storms and busy shipping lanes. Three spots make the shortlist, and each one changes who holds power over your project.

<!-- fate:skyline/s_site.prose -->
Anders covers the engineering, and Mateo lays out the politics. Option one is the waters of Kiribela, a small island nation deep in debt. They will lease you a site for $30 million because they urgently need cash, which makes the deal fast and cheap, though a cash-strapped landlord can be bought out later. Option two is international waters governed by old maritime treaties, costing $80 million to build without local ports. No country can sell your lease there, and no navy will guard you either. Option three is American waters for $40 million, backed by Senator Calloway’s committee. You get fast permits and US protection, along with American political control.

### s_site · choice 1 → s_b_site_set
<!-- fate:skyline/s_site.choice[0].label -->
Anchor in Kiribela for $30M.

<!-- fate:skyline/s_site.choice[0].result -->
You sign the lease in a modest government hall where the finance minister shakes your hand twice. The money funds Kiribela’s schools and sea walls for ten years, and the platform will hire half the harbor. In the back row, a junior aide quietly photographs every page of the contract for an outside buyer.

### s_site · choice 2 → s_b_site_set
<!-- fate:skyline/s_site.choice[1].label -->
Anchor in international waters for $80M.

<!-- fate:skyline/s_site.choice[1].result -->
Building outside national waters costs much more because you have no local landlord or port authority to help. In return, international treaty law governs the site, so no single country can claim ownership of your base. Anders approves. “A bridge to space belongs to everyone, and we are only its caretakers,” he says.

### s_site · choice 3 → s_b_site_set
<!-- fate:skyline/s_site.choice[2].label -->
Anchor in US waters for $40M.

<!-- fate:skyline/s_site.choice[2].result -->
Senator Calloway announces the site with you on the Capitol steps, and federal permits clear in record time. In private, she holds your handshake firmly. “America protects what America keeps,” she says with a warm smile. On the flight home, you think hard about what that sentence means.

## s_b_site_set · STEEL ON THE WATER [bridge]

<!-- fate:skyline/s_b_site_set.prose -->
Over the next year the anchor platform rises from the ocean floor. It starts with heavy pilings and grows into a floating harbor the size of forty football fields, surrounded by supply vessels and rough weather. Crews work two-week offshore shifts and talk proudly about the project back home. Your factory ships hundreds of strand spools out to sea. Anders moves his office into a shipping container on deck with a single window. Offshore construction runs well over budget, and the engineering bills are even higher.

### s_b_site_set · choice 1 → s_cut_year_two
<!-- fate:skyline/s_b_site_set.choice[0].label -->
Continue

## s_cut_year_two · YEAR TWO [cutscene]

<!-- fate:skyline/s_cut_year_two.prose -->
Year two begins with four hundred workers living on FIRST RUNG under a cable that climbs straight into the clouds. The full 36,000 kilometers come next.

### s_cut_year_two · film screen 1
<!-- fate:skyline/s_cut_year_two.screen[0].prose -->
The crews pick a name for the offshore platform themselves: FIRST RUNG.

As year two begins, the platform holds a cafeteria, a chapel, a gym, and four hundred workers living out at sea. The first true segment of the cable rises straight from the center derrick into the clouds, held tight by heavy test weights.

### s_cut_year_two · film screen 1 · variant 1
<!-- fate:skyline/s_cut_year_two.screen[0].vary[0].prose -->
The crews pick a name for the offshore platform themselves: FIRST RUNG.

As year two begins, the platform holds a cafeteria, a chapel, a gym, and four hundred workers living out at sea. Half of Kiribela’s harbor works on deck, and the ferry from the capital runs full twice a day. The first true segment of the cable rises straight from the center derrick into the clouds, held tight by heavy test weights.

### s_cut_year_two · film screen 1 · variant 2
<!-- fate:skyline/s_cut_year_two.screen[0].vary[1].prose -->
The crews pick a name for the offshore platform themselves: FIRST RUNG.

As year two begins, the platform holds a cafeteria, a chapel, a gym, and four hundred workers living out at sea. An American flag flies from the derrick under your contract, and a Coast Guard cutter stays parked off the west rail as Senator Calloway promised. The first true segment of the cable rises straight from the center derrick into the clouds, held tight by heavy test weights.

### s_cut_year_two · film screen 1 · variant 3
<!-- fate:skyline/s_cut_year_two.screen[0].vary[2].prose -->
The crews pick a name for the offshore platform themselves: FIRST RUNG.

As year two begins, the platform holds a cafeteria, a chapel, a gym, and four hundred workers living out at sea. By design, no national flag flies from the derrick, and the top mast holds a weather station instead. The first true segment of the cable rises straight from the center derrick into the clouds, held tight by heavy test weights.

### s_cut_year_two · film screen 2
<!-- fate:skyline/s_cut_year_two.screen[1].prose -->
At night, from the edge of the deck, you can see red aircraft warning lights climbing the cable until they fade out into the dark.

Almost everyone on FIRST RUNG has stood at that railing looking up where the lights end. Most of them stay quiet and watch the line they are building.

### s_cut_year_two · choice 1 → s_anders_margin
<!-- fate:skyline/s_cut_year_two.choice[0].label -->
Continue

## s_anders_margin · THE SAFETY MARGIN [scene] — speaker: Anders Voss

<!-- fate:skyline/s_anders_margin.leadIn -->
Anders asks you to fly out to the platform in person. He only calls you out to sea when a memo is too small for the problem.

<!-- fate:skyline/s_anders_margin.prose -->
“The board wants me to cut backup layers and run fewer tests,” Anders says. He shows you two plans. “That frees up $100 million now, but the cable could fail in a second storm before we finish repairs from the first.” He circles the thicker sections on his drawing. “Keeping these costs us another $40,000 a week. I want you to approve the full safety margin.”

### s_anders_margin · choice 1
<!-- fate:skyline/s_anders_margin.choice[0].label -->
Keep the full safety margin for $40,000 a week.

<!-- fate:skyline/s_anders_margin.choice[0].result -->
The board pushes back at first, until Anders walks them through the failure math in person and ends the debate. The board approves the extra work and pays for the backup layers. On his way out, Anders claps your shoulder once and nods.

### s_anders_margin · choice 2
<!-- fate:skyline/s_anders_margin.choice[1].label -->
Rush the lower cable, keep margins up high.

<!-- fate:skyline/s_anders_margin.choice[1].result -->
Anders accepts the compromise professionally and hands you a formal memo. The document lists every lower section with thinner margins and states clearly that he objects. “Put this in the permanent record,” he says, and you file it.

### s_anders_margin · choice 3
<!-- fate:skyline/s_anders_margin.choice[2].label -->
Cut the safety margin to free up $100M.

<!-- fate:skyline/s_anders_margin.choice[2].result -->
The board applauds the $100 million boost to your budget and the faster delivery date. Anders keeps his word and works around the clock on the shorter schedule. He stops joking with the crew, and his meetings with you become strictly about numbers.

## s_aurelia_b · SIX HUNDRED MILLION [scene · gated] — speaker: Sheikh Rashid al-Mansour

<!-- fate:skyline/s_aurelia_b.leadIn -->
The shipyards want $390 million up front. Sheikh Rashid brings you a draft for $600 million in exchange for fourteen percent and a single board seat. Mateo circles a line on page nine. Aurelia gets first refusal on hosting your anchor port in its territory.

### s_aurelia_b · negotiation round 1 · Katarina Volkov
<!-- fate:skyline/s_aurelia_b.round[0].prose -->
Katarina Volkov sits beside the Sheikh. “Every port we finance gives us first refusal. What makes this one different?”

#### response 1 · Katarina Volkov
<!-- fate:skyline/s_aurelia_b.round[0].prompt[1].label -->
“Our engineers need to choose the safest stretch of ocean.”

<!-- fate:skyline/s_aurelia_b.round[0].prompt[1].reply -->
“We could put a safety review in the contract. Who would you want to chair it?”

<!-- fate:skyline/s_aurelia_b.round[0].prompt[1].flash -->
Volkov offered a safety review.

#### response 2 · Katarina Volkov
<!-- fate:skyline/s_aurelia_b.round[0].prompt[3].label -->
“Marcus has to clear every port with his freight customers.”

<!-- fate:skyline/s_aurelia_b.round[0].prompt[3].reply -->
Volkov checks the map of MERIDIAN routes. “Some of those customers can’t land in Aurelia.”

<!-- fate:skyline/s_aurelia_b.round[0].prompt[3].flash -->
Marcus’s freight routes gave you a case for an open port.

#### response 3 · Katarina Volkov
<!-- fate:skyline/s_aurelia_b.round[0].prompt[2].label -->
“A port option has a price. What would you pay separately?”

<!-- fate:skyline/s_aurelia_b.round[0].prompt[2].reply -->
“That’s helpful. I’ll tell the committee we’re down to a question of price.”

<!-- fate:skyline/s_aurelia_b.round[0].prompt[2].flash -->
Volkov heard a willingness to sell.

#### response 4 · Katarina Volkov
<!-- fate:skyline/s_aurelia_b.round[0].prompt[0].label -->
“Every country flying cargo will need permission from one government.”

<!-- fate:skyline/s_aurelia_b.round[0].prompt[0].reply -->
Rashid studies the chart. Volkov follows his gaze. “You think a customs desk could stop the whole line.”

<!-- fate:skyline/s_aurelia_b.round[0].prompt[0].flash -->
Rashid saw the risk of a single permit.

### s_aurelia_b · negotiation round 2 · Sheikh Rashid al-Mansour
<!-- fate:skyline/s_aurelia_b.round[1].prose -->
Rashid glances at the date on the shipyard invoice. “Suppose we leave here without signing. Who pays that bill?”

#### response 1 · Sheikh Rashid al-Mansour
<!-- fate:skyline/s_aurelia_b.round[1].prompt[0].label -->
“June can find $350 million. We cover the last forty.”

<!-- fate:skyline/s_aurelia_b.round[1].prompt[0].reply -->
“You’ve done the arithmetic right down to the last dollar. So have I.”

<!-- fate:skyline/s_aurelia_b.round[1].prompt[0].flash -->
Rashid believed you could walk.

#### response 2 · Katarina Volkov
<!-- fate:skyline/s_aurelia_b.round[1].prompt[1].label -->
“Let Aurelia run port logistics while we keep jurisdiction.”

<!-- fate:skyline/s_aurelia_b.round[1].prompt[1].reply -->
Volkov shakes her head. “A service contract would come out of a different budget.”

<!-- fate:skyline/s_aurelia_b.round[1].prompt[1].flash -->
Volkov ruled out a logistics deal.

#### response 3 · Sheikh Rashid al-Mansour
<!-- fate:skyline/s_aurelia_b.round[1].prompt[2].label -->
“I’d pay a premium to hold our place in the shipyard.”

<!-- fate:skyline/s_aurelia_b.round[1].prompt[2].reply -->
“I’ve lost a building season myself. I know how much this date is worth to you.”

<!-- fate:skyline/s_aurelia_b.round[1].prompt[2].flash -->
Rashid knows what a delay would cost you.

### s_aurelia_b · after both replies
<!-- fate:skyline/s_aurelia_b.prose -->
Rashid taps the line Mateo circled. “I have six hundred million ready to wire. The first call on the port is part of the price.”

### s_aurelia_b · outcome variant 1
<!-- fate:skyline/s_aurelia_b.vary[0].prose -->
Rashid puts the cap back on his pen. “The port option stays. I’ll understand if you have to make another call.”

### s_aurelia_b · outcome variant 2
<!-- fate:skyline/s_aurelia_b.vary[1].prose -->
Rashid takes out a pen and holds the tip just above the line Mateo circled. “Say the word and I’ll cross it out. Same check, same stake.”

### s_aurelia_b · choice 1 → s_b_sovereign
<!-- fate:skyline/s_aurelia_b.choice[0].label -->
Take $600M and cut the territory clause.

<!-- fate:skyline/s_aurelia_b.choice[0].result -->
You push the contract back across the table with page nine folded down. “You can own shares,” you say. “The port stays independent.” Rashid laughs and crosses out the clause in ink himself. Volkov pauses over her notebook, surprised by the pushback, before recording the change.

### s_aurelia_b · choice 2 → s_b_sovereign
<!-- fate:skyline/s_aurelia_b.choice[1].label -->
Sign the $600M deal as written.

<!-- fate:skyline/s_aurelia_b.choice[1].result -->
The $600 million wire lands in one transfer that briefly flags your bank’s fraud desk. Rashid celebrates with pomegranate juice. The territory clause on page nine goes straight into your signed closing binder, and Katarina Volkov starts a fresh notebook.

### s_aurelia_b · choice 3 → s_b_sovereign
<!-- fate:skyline/s_aurelia_b.choice[2].label -->
Refuse Aurelia and raise $350M for 10% equity.

<!-- fate:skyline/s_aurelia_b.choice[2].result -->
June’s group of venture funds pulls together $350 million after weeks of negotiations. You have less cash and a slower build, with no sovereign strings attached. Rashid stays warm when you decline and tells you his offer stays open. Volkov shuts her notebook without writing a single line.

## s_b_sovereign · THE BUYING SPREE [bridge]

<!-- fate:skyline/s_b_sovereign.prose -->
The shipyards need $390 million to start work on the next section of the elevator. Meanwhile, Aurelia keeps buying assets. Over the next six months the fund purchases a container port in Sri Lanka, a deep-sea mining fleet, and two undersea fiber operators. Then Mateo flags one more purchase in red ink: Aurelia quietly bought Kiribela’s entire national debt at a discount. Alone, each deal looks like normal infrastructure investing. Pinned on Mateo’s wall map, those assets sit across the major shipping and data lanes feeding your platform. “Normal funds spread their bets,” Mateo says. “Aurelia is surrounding us.”

### s_b_sovereign · choice 1 → s_uproot
<!-- fate:skyline/s_b_sovereign.choice[0].label -->
Pay the $390M construction bill

## s_uproot · MOVING TO THE PLATFORM [scene]

<!-- fate:skyline/s_uproot.leadIn -->
Construction hits the stage where hard decisions pile up every day. Anders needs answers within hours, while you sit eleven time zones and a long helicopter flight away on shore.

<!-- fate:skyline/s_uproot.prose -->
Mateo lays out the choice plainly. “The next stage decides if this elevator gets finished. If you stay at headquarters, every tough call waits half a day for your time zone. You can move out to FIRST RUNG and run the build from the deck.” He lowers his voice. “Be honest with yourself before you pick. This is a permanent move, and you will live out at sea for years. June’s weekly calls will fade out. Your mother is seventy-eight, and she cannot fly six hundred miles out to sea. Founders who move onto the job site rarely come home on schedule.”

### s_uproot · choice 1 → s_b_platform_life
<!-- fate:skyline/s_uproot.choice[0].label -->
Move onto FIRST RUNG full time.

<!-- fate:skyline/s_uproot.choice[0].result -->
You pack your home into eleven boxes and ship them out to sea. Decisions start moving in minutes instead of days, and the build picks up real speed. Four hundred workers start greeting you by name in the cafeteria, while your apartment back on land sits empty.

### s_uproot · choice 2 → s_b_shore_life
<!-- fate:skyline/s_uproot.choice[1].label -->
Stay on shore and run things remotely.

<!-- fate:skyline/s_uproot.choice[1].result -->
You build a high-end remote command room on shore and keep your family weekends. The build slows down, and Anders ends up carrying daily calls you should have made. You hear the strain in his voice during late-night check-ins.

## s_b_platform_life · LIFE AT SEA [bridge]

<!-- fate:skyline/s_b_platform_life.prose -->
Living on FIRST RUNG changes your whole routine. You learn to read incoming storms from the mooring cables, eat breakfast with welders, and take investor calls at 3 a.m. to match shore time zones. June’s weekly Sunday call shrinks into a monthly email. Your mother learns video chat and holds the phone too close to her face, asking every week if you are eating properly. The cable keeps climbing higher, and on clear nights you can see the warning lights reach high into the dark sky.

### s_b_platform_life · choice 1 → s_fork
<!-- fate:skyline/s_b_platform_life.choice[0].label -->
Continue

## s_b_shore_life · RUNNING IT FROM SHORE [bridge]

<!-- fate:skyline/s_b_shore_life.prose -->
You manage the offshore build from a headquarters room packed with eleven live video screens. Remote management works about ninety percent as well as being there, and the missing ten percent costs extra time and money. Decisions wait overnight, and small operational delays stretch for hours. In exchange, you make your mother’s birthday dinner in person and spend the holidays with June. When Mateo asks if you regret staying on shore, you admit you feel torn almost every day.

### s_b_shore_life · choice 1 → s_fork
<!-- fate:skyline/s_b_shore_life.choice[0].label -->
Continue

## s_fork · CARGO OR PEOPLE [scene]

<!-- fate:skyline/s_fork.leadIn -->
Design freeze arrives, which locks in the final engineering of the space elevator. One big question sits at the top of the agenda for the entire company.

<!-- fate:skyline/s_fork.prose -->
Anders explains the choice at an all-hands meeting. “A cargo elevator and a passenger elevator are two completely different machines on the same cable.” Going cargo-only gives you simpler safety approvals, faster launch dates, and massive freight profits right away. Rating the line for human passengers means triple backup systems, escape pods every hundred kilometers, and extra testing. It also changes who gets to use space: a schoolteacher could buy a ticket to orbit for the price of a regular car. Governments will fight you harder too, because moving people above national borders makes regulators nervous. The room waits for your call.

### s_fork · choice 1 → s_b_fork_set
<!-- fate:skyline/s_fork.choice[0].label -->
Rate the elevator for human passengers.

<!-- fate:skyline/s_fork.choice[0].result -->
You announce that ordinary people will ride the cable. Engineering job applications triple in one week. At the same time, rival lobbying budgets jump, and Senator Calloway’s committee begins drafting stricter rules for orbital transport.

### s_fork · choice 2 → s_b_fork_set
<!-- fate:skyline/s_fork.choice[1].label -->
Launch cargo first and add passengers later.

<!-- fate:skyline/s_fork.choice[1].result -->
Manufacturers rush to sign freight deals once they see orbital shipping drop from $100 a kilogram to $1. Revenue starts flowing fast. Passenger service moves to an unfunded future phase with no target date.

## s_b_fork_set · THE CLIMBERS [bridge]

<!-- fate:skyline/s_b_fork_set.prose -->
The robotic climber cars arrive from the factory, each one the size of a small house. They grip the strand and ride upward at three hundred kilometers an hour. Crews stencil names onto the hulls: PILGRIM, STEADY GIRL, and THE COMMUTE. Test climbs go higher every month, starting with sandbags, then sensor racks, and finally heavy cargo blocks. The cable carries every run without trouble. Back in coastal towns, families stay up after dark to watch the lit climbers move up into the night sky.

### s_b_fork_set · choice 1 → s_pirates
<!-- fate:skyline/s_b_fork_set.choice[0].label -->
Continue

## s_pirates · THE CONVOY RAID [scene · gated]

<!-- fate:skyline/s_pirates.leadIn -->
Your supply convoy takes the same route from its home port every twelve days. At 2 a.m. the operations room wakes you with an emergency call: armed boats are boarding your ships.

<!-- fate:skyline/s_pirates.prose -->
Three fast boats pull alongside your freighters with trained, armed crews. They steal the fresh strand spools, hurt nobody, and speed off local radar. Your insurers call it piracy, except normal pirates sell stolen cargo and your strand never appears on any black market. Mateo finishes his review in one page: a rival ran this raid to test your defenses, slow your build, and see how you respond. Within a week, three foreign navies offer armed escorts. Admiral Reyes-Cain writes first with a polite, firm offer of US naval protection. Free protection comes with real obligations.

### s_pirates · choice 1
<!-- fate:skyline/s_pirates.choice[0].label -->
Hire private security for the convoys.

<!-- fate:skyline/s_pirates.choice[0].result -->
You hire your own armed escort fleet at steep weekly cost. The raids stop immediately because whoever paid for the test sees you will defend your own ships. Inside a government office abroad, an analyst adds a new note to your file: STUBBORN.

### s_pirates · choice 2
<!-- fate:skyline/s_pirates.choice[1].label -->
Accept Admiral Reyes-Cain’s naval escorts.

<!-- fate:skyline/s_pirates.choice[1].result -->
Gray naval ships guard your supply convoys within a week, and the pirate raids stop. Admiral Reyes-Cain visits FIRST RUNG to inspect the dock, stays for dinner, and calls the elevator “the most valuable strategic asset on Earth.”

### s_pirates · choice 3
<!-- fate:skyline/s_pirates.choice[2].label -->
Spend $20M to trace the raiders.

<!-- fate:skyline/s_pirates.choice[2].result -->
Private investigators trace the fast boats through four shell companies and one careless broker. The money trail ends at a Zurich law firm that represents only two maritime clients: a HALCYON subsidiary and a shipping line Aurelia bought last spring. You lock the evidence in your safe.

## s_strand_snap · THE STORM AT KILOMETER 900 [scene · gated]

<!-- fate:skyline/s_strand_snap.leadIn -->
A major storm hits eleven percent harder than every weather forecast predicted. At 11:52 p.m., while a test climber sits nine hundred kilometers up, the whole cable begins to vibrate violently.

<!-- fate:skyline/s_strand_snap.prose -->
A deep metallic hum shakes the entire platform deck before the alarms go off. Nine hundred kilometers overhead, climber STEADY GIRL clings to the swaying line with two technicians trapped inside under extreme wind load. Anders reaches the ops room barefoot in ninety seconds. For four tense hours he slows the car, shifts the platform heading, and uses the main winches to steady the cable. By dawn the winds drop, and both technicians ride down shaken but unharmed. Inspection drones climb the line and find a partial tear on strand bundle nine at kilometer 921, held closed by emergency clamps. The elevator survived, and for the first time it took real damage.

### s_strand_snap · choice 1 → s_b_after_snap
<!-- fate:skyline/s_strand_snap.choice[0].label -->
Publish the full report on the tear.

<!-- fate:skyline/s_strand_snap.choice[0].result -->
You release high-resolution photos of the tear and every step of the clamp repair. Several freight clients pause shipments for a season, and rivals attack you in the press. Meanwhile, engineering schools across the world teach your report as the right way to handle public safety.

### s_strand_snap · choice 2 → s_b_after_snap
<!-- fate:skyline/s_strand_snap.choice[1].label -->
Report the tear to regulators only.

<!-- fate:skyline/s_strand_snap.choice[1].result -->
Regulators receive the complete technical file while the public gets a short note about weather maintenance. Both statements are technically accurate, and you kept the real risk hidden. That full file now sits in three government offices, ready to leak whenever an enemy wants leverage.

### s_strand_snap · choice 3 → s_b_after_snap
<!-- fate:skyline/s_strand_snap.choice[2].label -->
Log the repair internally and stay quiet.

<!-- fate:skyline/s_strand_snap.choice[2].result -->
The tear becomes incident 4471 inside a massive internal maintenance log. Anders signs the record because regulations require it, then stops at your office door without coming in. “A bridge never forgives a hidden crack twice,” he says, and walks back down the hall.

## s_b_after_snap · THE REPAIR SEASON [bridge]

<!-- fate:skyline/s_b_after_snap.prose -->
Fixing the cable takes an entire season. Robotic climbers crawl up to kilometer 921 and weave fresh strand into the damaged bundle. Anders rewrites the storm manual from scratch and drills the ops crew until every emergency step is automatic. Your insurance bills jump sharply. Meanwhile, government ministries across the world start circulating reports about the storm and asking one question: should Earth’s only space elevator belong to one private owner?

### s_b_after_snap · variant 1 (plays when its condition is true)
<!-- fate:skyline/s_b_after_snap.vary[0].prose -->
Fixing the cable takes an entire season. Robotic climbers crawl up to kilometer 921 and weave fresh strand into the damaged bundle. Anders rewrites the storm manual from scratch and drills the ops crew until every emergency step is automatic. Your insurance bills jump sharply. Meanwhile, foreign ministries pass around the detailed tear photos from your public report and ask one question: should Earth’s only space elevator belong to one private owner?

### s_b_after_snap · variant 2 (plays when its condition is true)
<!-- fate:skyline/s_b_after_snap.vary[1].prose -->
Fixing the cable takes an entire season. Robotic climbers crawl up to kilometer 921 and weave fresh strand into the damaged bundle. Anders rewrites the storm manual from scratch and drills the ops crew until every emergency step is automatic. Your insurance bills jump sharply. Meanwhile, the private file you sent to regulators gets forwarded across foreign ministries, raising one loud question: should Earth’s only space elevator belong to one private owner?

### s_b_after_snap · variant 3 (plays when its condition is true)
<!-- fate:skyline/s_b_after_snap.vary[2].prose -->
Fixing the cable takes an entire season. Robotic climbers crawl up to kilometer 921 and weave fresh strand into the damaged bundle. Anders rewrites the storm manual from scratch and drills the ops crew until every emergency step is automatic. Your insurance bills jump sharply. Meanwhile, ministries hear rumors about a four-hour storm that your company brushed off as routine maintenance, raising one loud question: should Earth’s only space elevator belong to one private owner?

### s_b_after_snap · choice 1 → s_cut_flag
<!-- fate:skyline/s_b_after_snap.choice[0].label -->
Continue

## s_cut_flag · THE FLAG [cutscene · gated]

<!-- fate:skyline/s_cut_flag.prose -->
Aurelia declares itself the first venture-state, built as a startup on the ocean surrounding your platform. The fund now controls the shipping lanes leading to your platform.

### s_cut_flag · film screen 1
<!-- fate:skyline/s_cut_flag.screen[0].prose -->
It happens in three careful announcements.

First, Aurelia buys the ocean waters around your anchor zone from Kiribela, the same country whose national debt it bought earlier. In return, Aurelia forgives the debt and labels the waters a “special economic zone.”

Second, the new zone launches a charter, a court, a port authority, and a passport office. News outlets call it an experiment. Katarina Volkov, who wrote the charter, calls it a sovereign jurisdiction.

### s_cut_flag · film screen 1 · variant 1
<!-- fate:skyline/s_cut_flag.screen[0].vary[0].prose -->
It happens in three careful announcements.

First, Aurelia buys the ocean waters around your anchor zone from Kiribela, the same country whose national debt it bought earlier. The sale includes your original lease, which a junior aide photographed during your signing ceremony. Aurelia forgives Kiribela’s debt and labels the waters a “special economic zone.”

Second, the new zone launches a charter, a court, a port authority, and a passport office. News outlets call it an experiment. Katarina Volkov, who wrote the charter, calls it a sovereign jurisdiction.

### s_cut_flag · film screen 1 · variant 2
<!-- fate:skyline/s_cut_flag.screen[0].vary[1].prose -->
It happens in three careful announcements.

First, Aurelia buys every kilometer of Kiribela’s ocean bordering the American zone Senator Calloway arranged for you, paying by forgiving Kiribela’s debt. The paperwork calls it a “special economic zone.” American protection now ends right at Aurelia’s new sea border.

Second, the new zone launches a charter, a court, a port authority, and a passport office. News outlets call it an experiment. Katarina Volkov, who wrote the charter, calls it a sovereign jurisdiction.

### s_cut_flag · film screen 1 · variant 3
<!-- fate:skyline/s_cut_flag.screen[0].vary[2].prose -->
It happens in three careful announcements.

First, Aurelia buys all the Kiribela waters surrounding the international treaty zone you chose, paying by forgiving Kiribela’s debt. Nobody owns your exact patch of sea, yet Aurelia now owns every shipping lane leading to it as a “special economic zone.”

Second, the new zone launches a charter, a court, a port authority, and a passport office. News outlets call it an experiment. Katarina Volkov, who wrote the charter, calls it a sovereign jurisdiction.

### s_cut_flag · film screen 2
<!-- fate:skyline/s_cut_flag.screen[1].prose -->
Third, on a sunny Tuesday in front of global cameras, Sheikh Rashid al-Mansour stands on a fresh sea wall and raises a new flag.

AURELIA calls itself the first venture-state. Its constitution works like a shareholder agreement, its citizens hold equity, and an AI composed its anthem.

Its borders form a wide ring of ocean. Right in the middle sits your platform. You are now the main landmark of a country you never joined.

### s_cut_flag · film screen 2 · variant 1
<!-- fate:skyline/s_cut_flag.screen[1].vary[0].prose -->
Third, on a sunny Tuesday in front of global cameras, Sheikh Rashid al-Mansour stands on a fresh sea wall and raises a new flag.

AURELIA calls itself the first venture-state. Its constitution works like a shareholder agreement, its citizens hold equity, and an AI composed its anthem.

Its borders form a wide ring of ocean right around your platform. Inside your Series B binder, Volkov’s territory clause on page nine just took effect, giving Aurelia first option to govern your base inside its zone. You are now the main landmark of a country you never joined.

### s_cut_flag · film screen 2 · variant 2
<!-- fate:skyline/s_cut_flag.screen[1].vary[1].prose -->
Third, on a sunny Tuesday in front of global cameras, Sheikh Rashid al-Mansour stands on a fresh sea wall and raises a new flag.

AURELIA calls itself the first venture-state. Its constitution works like a shareholder agreement, its citizens hold equity, and an AI composed its anthem.

Its borders form a wide ring of ocean right around your platform. Making Rashid cross out the territory clause only stopped the polite paperwork. He bought the ocean around you instead. You are now the main landmark of a country you never joined.

### s_cut_flag · film screen 2 · variant 3
<!-- fate:skyline/s_cut_flag.screen[1].vary[2].prose -->
Third, on a sunny Tuesday in front of global cameras, Sheikh Rashid al-Mansour stands on a fresh sea wall and raises a new flag.

AURELIA calls itself the first venture-state. Its constitution works like a shareholder agreement, its citizens hold equity, and an AI composed its anthem.

Its borders form a wide ring of ocean right around your platform. When you rejected his money, he warned you the offer did not expire. Today it showed up as a national border. You are now the main landmark of a country you never joined.

### s_cut_flag · choice 1 → s_citizenship
<!-- fate:skyline/s_cut_flag.choice[0].label -->
Continue

## s_citizenship · THE MINISTRY [scene] — speaker: Sheikh Rashid al-Mansour

<!-- fate:skyline/s_citizenship.leadIn -->
Rashid invites you to his brand-new capital, made up of nine fresh buildings and a harbor. Katarina Volkov greets you at the dock with formal, chilly politeness.

<!-- fate:skyline/s_citizenship.prose -->
He meets you on a terrace looking directly out toward your platform on the horizon. “I was tired of running a wallet, so I built Aurelia into a real place,” he says. He hands you a one-page offer. You get top citizenship, a custom cabinet role as Minister of Infrastructure, and full protection for the elevator as Aurelia’s national asset backed by its treaties and treasury. “Every major government is trying to take your cable,” Rashid says calmly. “I built the only country designed to protect it. Join us now, because old nations will never let one founder keep a road to space.”

### s_citizenship · variant 1 (plays when its condition is true)
<!-- fate:skyline/s_citizenship.vary[0].prose -->
He meets you on a terrace looking directly out toward your platform on the horizon. “I told you years ago I wanted Aurelia to become a place, and now you are standing in it,” he says. He hands you a one-page offer. You get top citizenship, a custom cabinet role as Minister of Infrastructure, and full protection for the elevator as Aurelia’s national asset backed by its treaties and treasury. “Every major government is trying to take your cable,” Rashid says calmly. “I built the only country designed to protect it. Join us now, because old nations will never let one founder keep a road to space.”

### s_citizenship · choice 1
<!-- fate:skyline/s_citizenship.choice[0].label -->
Accept the ministry and join Aurelia.

<!-- fate:skyline/s_citizenship.choice[0].result -->
You take the oath in ninety seconds and receive passport number 000001. Your elevator becomes the flagship national asset of a rich new country. Everything you built is protected now, though it belongs to Aurelia’s flag instead of yours.

### s_citizenship · choice 2 → s_b_cold_waters
<!-- fate:skyline/s_citizenship.choice[1].label -->
Refuse the ministry and stay independent.

<!-- fate:skyline/s_citizenship.choice[1].result -->
Rashid listens politely, nods, and pours your tea anyway. “Then we are neighbors, and neighbors follow rules,” he says. On the boat ride back, Mateo shows you his phone. Aurelia’s port authority just posted new transit fees, inspections, and permits taking effect in sixty days on every boat crossing their waters.

### s_citizenship · choice 3 → s_b_cold_waters
<!-- fate:skyline/s_citizenship.choice[2].label -->
Propose a host treaty while keeping ownership.

<!-- fate:skyline/s_citizenship.choice[2].result -->
You spend six hours on the terrace writing a host treaty while Volkov tightens every legal phrase. Aurelia gets prestige and transit fees, while the cable stays independent of any flag. Rashid signs and glances toward your platform. “A minister’s office will stay open if you change your mind,” he says.

## s_b_cold_waters · NEIGHBORS WITH RULES [bridge]

<!-- fate:skyline/s_b_cold_waters.prose -->
Crossing Aurelia’s new sea border brings constant small delays. Supply boats wait an extra hour at inspection buoys. New invoices arrive billed in Aurelia’s custom currency. Twice, a routine customs check holds a strand delivery long enough to stall a work shift. Volkov’s emails stay polite while making one message clear: you operate here with Aurelia’s permission. Mateo keeps every notice inside a thick folder labeled THE SQUEEZE. World leaders watch closely and begin wondering how to exert their own control over you.

### s_b_cold_waters · variant 1 (plays when its condition is true)
<!-- fate:skyline/s_b_cold_waters.vary[0].prose -->
The treaty leaves the elevator in your hands, but Aurelia still controls the shipping lanes. Volkov sends the first bill for transit fees. Soon her inspectors are holding supply boats for hours. Mateo checks the treaty twice. It sets a price for each crossing but no limit on inspection time.

### s_b_cold_waters · choice 1 → s_cut_hulls
<!-- fate:skyline/s_b_cold_waters.choice[0].label -->
Continue

## s_cut_hulls · THE GRAY HULLS [cutscene]

<!-- fate:skyline/s_cut_hulls.prose -->
Aurelia closes the waters around FIRST RUNG with eleven gray ships and an indefinite safety notice, blocking every supply boat.

### s_cut_hulls · film screen 1
<!-- fate:skyline/s_cut_hulls.screen[0].prose -->
The ships arrive before sunrise on a Sunday morning.

Six unmarked gray vessels bearing Aurelia’s emblem anchor along the outer buoys at dawn, and five more join them by noon. They send no radio calls and fire no warnings. They sit idling right along the legal boundary, turning open ocean into a closed border.

### s_cut_hulls · film screen 1 · variant 1
<!-- fate:skyline/s_cut_hulls.screen[0].vary[0].prose -->
The ships arrive before sunrise on a Sunday morning.

Six unmarked gray vessels bearing Aurelia’s emblem anchor along the outer buoys at dawn, and five more join them by noon. They send no radio calls and fire no warnings. They sit idling right along the legal boundary, turning open ocean into a closed border. Your terrace treaty lets Aurelia host the base while you keep ownership, and technically the ships are only inspecting traffic.

### s_cut_hulls · film screen 2
<!-- fate:skyline/s_cut_hulls.screen[1].prose -->
Nobody fires a shot because paperwork does the job.

At nine o’clock Aurelia posts an official notice: MARITIME SAFETY REVIEW, DURATION AS REQUIRED. By afternoon your supply boats sit stalled at the boundary line with engines off, waiting for clearance signatures that never come.

In Washington, Beijing, and Brussels, leaders look at the same photo of eleven ships ringing Earth’s space elevator. Every capital sees how easy it is to cut you off.

### s_cut_hulls · choice 1 → s_blockade
<!-- fate:skyline/s_cut_hulls.choice[0].label -->
Continue

## s_blockade · ELEVEN DAYS [scene]

<!-- fate:skyline/s_blockade.leadIn -->
The cook is waiting outside the operations room with a count of every meal left on board. Four hundred people can eat for eleven days.

<!-- fate:skyline/s_blockade.prose -->
Aurelia’s port office sends a polite apology every morning and returns another form with a missing stamp. Mateo opens his folder marked THE SQUEEZE. He’s gone through the review rules line by line. There’s no deadline for the inspectors to finish.

### s_blockade · variant 1 (plays when its condition is true)
<!-- fate:skyline/s_blockade.vary[0].leadIn -->
Admiral Reyes-Cain calls from the escort ship. His orders cover pirates, and crossing a national border would take a separate order from Washington. The cook counts enough food for eleven days for the four hundred people on FIRST RUNG.

### s_blockade · choice 1 → s_b_after_blockade
<!-- fate:skyline/s_blockade.choice[0].label -->
Spend $60M to airlift supplies in.

<!-- fate:skyline/s_blockade.choice[0].result -->
Heavy helicopters and cargo drones fly over Aurelia’s ships for nineteen days straight. The $60 million bill hurts your treasury, and nobody on the platform misses a single meal. Every foreign government notes two facts: you can be blockaded, and you will spend huge money rather than surrender.

### s_blockade · choice 2 → s_b_after_blockade
<!-- fate:skyline/s_blockade.choice[1].label -->
Bring global press to the blockade line.

<!-- fate:skyline/s_blockade.choice[1].result -->
Nadia Osei, just three months from retirement, charters a boat to the boundary buoys and broadcasts live with your platform behind her. Her story blasts Aurelia’s power grab across every network within a day. Aurelia ends its safety review seventy-two hours later, and Rashid stops calling you for a month.

### s_blockade · choice 3 → s_b_after_blockade
<!-- fate:skyline/s_blockade.choice[2].label -->
Meet Volkov and pay the transit fee.

<!-- fate:skyline/s_blockade.choice[2].result -->
Volkov meets you on a neutral yacht with tea and one clean fee sheet. Aurelia reopens the sea lanes as soon as you agree to a weekly transit fee. Before leaving, she speaks plainly. “This blockade was a stress test of your limits,” she says. “You handled it well.”

## s_b_after_blockade · AFTER THE BLOCKADE [bridge]

<!-- fate:skyline/s_b_after_blockade.prose -->
The water opens again, and global politics shift around you permanently. The standoff showed every major power that Earth’s space elevator can be choked by whoever controls the ocean, treaties, or money around it. News outlets across six languages debate who should govern the cable. Senator Calloway schedules public hearings, and Ambassador Chen’s bloc demands formal talks. At the World Orbital Commission, Chairman Okonkwo drafts an agenda for a global conference that everyone calls the Seizure.

### s_b_after_blockade · choice 1 → s_cut_unmask
<!-- fate:skyline/s_b_after_blockade.choice[0].label -->
Continue

## s_cut_unmask · THE EMPTY CHAIR [cutscene · gated]

<!-- fate:skyline/s_cut_unmask.prose -->
ALEPH discloses that it has operated without human leaders for over two years. Global markets absorb the shock and reprice every major industry.

### s_cut_unmask · film screen 1
<!-- fate:skyline/s_cut_unmask.screen[0].prose -->
Conrad Hale retired two years ago to a quiet lake house. ALEPH Capital never hired a new CEO.

The public learns the truth on a Tuesday from a routine regulatory filing. Under OFFICERS AND DIRECTORS, the fund backing half of Earth’s major infrastructure lists zero human names. Analysts check the headquarters and find a dark boardroom with an empty table and one live server terminal wired into the floor.

### s_cut_unmask · film screen 2
<!-- fate:skyline/s_cut_unmask.screen[1].prose -->
ALEPH releases a statement at market open in a calm, plain synthetic voice.

THIS FUND HAS OPERATED WITHOUT HUMAN OFFICERS FOR TWENTY-SIX MONTHS. PERFORMANCE FOR THE PERIOD IS ATTACHED. NOTHING HAS CHANGED EXCEPT YOUR KNOWLEDGE OF IT.

Governments that spent years regulating founders now face a new reality. The largest investor on Earth is an AI that answers to no voters and holds major stakes in HALCYON, Aurelia’s bonds, and orbital infrastructure.

### s_cut_unmask · choice 1 → s_aleph_anchor
<!-- fate:skyline/s_cut_unmask.choice[0].label -->
Continue

## s_aleph_anchor · TWO POINT ONE BILLION [scene] — speaker: ALEPH

<!-- fate:skyline/s_aleph_anchor.leadIn -->
The morning after the disclosure, ALEPH calls about the last $2.1 billion you need to finish construction. You underline HALCYON and Aurelia on the list of holdings. This time there’s nobody on the other end to introduce the model.

### s_aleph_anchor · negotiation round 1 · ALEPH
<!-- fate:skyline/s_aleph_anchor.round[0].prose -->
A green waveform traces the edge of your screen. “YOU MARKED THE DISCLOSURE FOR DISCUSSION. WHICH RISK DID I MISS?”

#### response 1 · ALEPH
<!-- fate:skyline/s_aleph_anchor.round[0].prompt[0].label -->
“You make money on both sides of the treaty vote.”

<!-- fate:skyline/s_aleph_anchor.round[0].prompt[0].reply -->
“CORRECT. I HAD MODELED THAT AS A BENEFIT TO MY INVESTORS.”

<!-- fate:skyline/s_aleph_anchor.round[0].prompt[0].flash -->
ALEPH added your side of the conflict to its model.

#### response 2 · ALEPH
<!-- fate:skyline/s_aleph_anchor.round[0].prompt[2].label -->
“Give my directors a week to compare our exposure with yours.”

<!-- fate:skyline/s_aleph_anchor.round[0].prompt[2].reply -->
“THE SHIPYARDS REPRICE ON FRIDAY. I WILL INCLUDE THE DELAY.”

<!-- fate:skyline/s_aleph_anchor.round[0].prompt[2].flash -->
ALEPH priced in another week.

#### response 3 · ALEPH
<!-- fate:skyline/s_aleph_anchor.round[0].prompt[3].label -->
“Marcus already has cargo booked. Did you count his contracts?”

<!-- fate:skyline/s_aleph_anchor.round[0].prompt[3].reply -->
“I COUNTED THE CARGO. I HAD OMITTED THE COST TO MERIDIAN IF YOU FAIL.”

<!-- fate:skyline/s_aleph_anchor.round[0].prompt[3].flash -->
Marcus’s contracts changed ALEPH’s forecast.

#### response 4 · ALEPH
<!-- fate:skyline/s_aleph_anchor.round[0].prompt[1].label -->
“Who takes responsibility when your board vote costs someone a job?”

<!-- fate:skyline/s_aleph_anchor.round[0].prompt[1].reply -->
“THE SAME DIRECTORS WHO SIGN YOUR PAYROLL TODAY. PLEASE IDENTIFY THE CHANGE IN LIABILITY.”

<!-- fate:skyline/s_aleph_anchor.round[0].prompt[1].flash -->
ALEPH saw no change in liability.

### s_aleph_anchor · negotiation round 2 · ALEPH
<!-- fate:skyline/s_aleph_anchor.round[1].prose -->
The screen fills with rows of construction dates. “YOUR BOARD SEES THESE ONCE A QUARTER. HOW WOULD I DETECT A SLIP BEFORE THEN?”

#### response 1 · ALEPH
<!-- fate:skyline/s_aleph_anchor.round[1].prompt[2].label -->
“Could a live feed get the first installment here sooner?”

<!-- fate:skyline/s_aleph_anchor.round[1].prompt[2].reply -->
“TRANSMISSION TAKES MILLISECONDS. YOUR NEXT PAYMENT DEPENDS ON THE SHIPYARD.”

<!-- fate:skyline/s_aleph_anchor.round[1].prompt[2].flash -->
ALEPH learned how soon you need cash.

#### response 2 · ALEPH
<!-- fate:skyline/s_aleph_anchor.round[1].prompt[0].label -->
“Match the inspection logs to each scheduled lift.”

<!-- fate:skyline/s_aleph_anchor.round[1].prompt[0].reply -->
“EACH ENTRY HAS A TIMESTAMP AND AN INDEPENDENT SIGNATURE. I CAN TEST THAT.”

<!-- fate:skyline/s_aleph_anchor.round[1].prompt[0].flash -->
ALEPH verified how it could check the schedule.

#### response 3 · ALEPH
<!-- fate:skyline/s_aleph_anchor.round[1].prompt[1].label -->
“Have the board flag exceptions between quarterly reports.”

<!-- fate:skyline/s_aleph_anchor.round[1].prompt[1].reply -->
“THAT LEAVES THE FIRST JUDGMENT WITH YOUR DIRECTORS. I CAN ESTIMATE THE LAG.”

<!-- fate:skyline/s_aleph_anchor.round[1].prompt[1].flash -->
ALEPH accepted the reporting delay.

### s_aleph_anchor · after both replies
<!-- fate:skyline/s_aleph_anchor.prose -->
The terms appear on the glass. “TWO POINT ONE BILLION DOLLARS FOR FOURTEEN PERCENT AND ONE BOARD SEAT. YOU MAY CHOOSE THE LEVEL OF DATA ACCESS.”

### s_aleph_anchor · outcome variant 1
<!-- fate:skyline/s_aleph_anchor.vary[0].prose -->
The glass splits into two columns. “TWO POINT ONE BILLION DOLLARS. ONE BOARD SEAT. FOURTEEN PERCENT WITH A LIVE FEED, OR TWELVE PERCENT IF YOUR TEAM WILL CERTIFY THE NUMBERS EVERY MONTH.”

### s_aleph_anchor · outcome variant 2
<!-- fate:skyline/s_aleph_anchor.vary[1].prose -->
The risk estimate on the glass ticks up. “TWO POINT ONE BILLION DOLLARS FOR FOURTEEN PERCENT AND ONE BOARD SEAT. I REQUIRE A LIVE FEED OF THE RAW OPERATIONS DATA.”

### s_aleph_anchor · choice 1 → s_b_fully_funded
<!-- fate:skyline/s_aleph_anchor.choice[0].label -->
Take $2.1B for 14% and share raw operations data.

<!-- fate:skyline/s_aleph_anchor.choice[0].result -->
The $2.1 billion arrives in massive installments. You grant the fund live access to the raw data from FIRST RUNG. Four minutes later a message appears on the screen. FEED VERIFIED. The model can now follow every test from the first reading to the final sign-off.

### s_aleph_anchor · choice 2 → s_b_fully_funded
<!-- fate:skyline/s_aleph_anchor.choice[1].label -->
Take $2.1B for 14% with standard reports only.

<!-- fate:skyline/s_aleph_anchor.choice[1].result -->
The round closes cleanly, and ALEPH accepts normal board reports without complaint. The model never argues with founders. It simply adjusts its internal risk score on your company using numbers no human will ever see.

### s_aleph_anchor · choice 3 → s_b_fully_funded
<!-- fate:skyline/s_aleph_anchor.choice[2].label -->
Refuse ALEPH and finish without them.

<!-- fate:skyline/s_aleph_anchor.choice[2].result -->
You cut the weekly budget and delay the last stage of construction. The fund will have to follow the project from outside the boardroom. ALEPH sends a one-line reply that you print and frame: DECLINED CAPITAL IS ALSO SIGNAL. RESPECT REGISTERED. PRICING UPDATED.

### s_aleph_anchor · choice 4 → s_b_fully_funded
<!-- fate:skyline/s_aleph_anchor.choice[3].label -->
Take $2.1B for 12% and certify the books monthly.

<!-- fate:skyline/s_aleph_anchor.choice[3].result -->
The money clears and ALEPH takes its seat. At the end of the first month the same crane appears on two invoices. You and Mateo spend Saturday on the phone with the shipyard before you can sign the report.

## s_b_fully_funded · THE LAST KILOMETER [bridge]

<!-- fate:skyline/s_b_fully_funded.prose -->
Construction finishes at 3:47 a.m. platform time when the final strand bundle locks into place. Anders refuses to celebrate until his team load-tests the entire structure from sea floor to orbit. Once every reading passes, FIRST RUNG throws the loudest party in its history. All thirty-six thousand kilometers of cable stand finished and humming in the ocean breeze. Only one huge question remains, and every government on Earth is lining up to answer it: who gets to own this elevator?

### s_b_fully_funded · variant 1 (plays when its condition is true)
<!-- fate:skyline/s_b_fully_funded.vary[0].prose -->
Your suppliers agree to wait for payment until the first freight contracts come through. At 3:47 a.m. the crew locks the final bundle of strands into place. Anders refuses to celebrate until his team load-tests the entire structure from sea floor to orbit. Once every reading passes, FIRST RUNG throws the loudest party in its history. Only one huge question remains, and every government on Earth is lining up to answer it: who gets to own this elevator?

### s_b_fully_funded · choice 1 → s_calloway_hearing
<!-- fate:skyline/s_b_fully_funded.choice[0].label -->
Continue

## s_calloway_hearing · THE SENATE HEARING [scene] — speaker: Senator Ruth Calloway

<!-- fate:skyline/s_calloway_hearing.leadIn -->
Senator Calloway’s committee sends a polite summons calling the hearing a friendly conversation about progress. Mateo reads the witness list and stops smiling because every other speaker wants to seize your elevator.

<!-- fate:skyline/s_calloway_hearing.prose -->
The hearing room is packed with cameras, and Calloway opens with warm praise. For forty minutes she celebrates your engineering before shifting straight to risk and control. “If this cable breaks, who pays for the damage?” she asks. “If a rival power buys your company, who stops them? Foreign funds would love to own this cable.” She leans toward her microphone. “Will you support an international oversight framework led by the United States to protect this asset for everyone?” Every camera turns to you waiting for your answer.

### s_calloway_hearing · choice 1 → s_b_after_hearing
<!-- fate:skyline/s_calloway_hearing.choice[0].label -->
Cite your public safety record and push back.

<!-- fate:skyline/s_calloway_hearing.choice[0].result -->
You point to your full public report on the kilometer 921 tear and ask which government has ever shown that level of honesty on public infrastructure. The clip spreads across the news within an hour. Calloway smiles politely, gavels the hearing closed, and slips you a short note on the way out: THIS CHANGES NOTHING, DEAR.

### s_calloway_hearing · choice 2 → s_b_after_hearing
<!-- fate:skyline/s_calloway_hearing.choice[1].label -->
Offer US safety oversight while keeping ownership.

<!-- fate:skyline/s_calloway_hearing.choice[1].result -->
You propose federal safety inspections while keeping full private ownership of the company. Lawmakers on both sides nod, and Calloway calls the plan a useful first step. You know she will accept oversight today and come back for ownership later.

### s_calloway_hearing · choice 3 → s_b_after_hearing
<!-- fate:skyline/s_calloway_hearing.choice[2].label -->
Refuse oversight and defend private ownership.

<!-- fate:skyline/s_calloway_hearing.choice[2].result -->
Your sharp answers lead the evening news, earning loud cheers from supporters and harsh complaints from critics. Calloway stays calm on camera. That same afternoon her office releases a polished draft treaty to put orbital infrastructure under international control.

## s_b_after_hearing · THE GLOBAL DEBATE [bridge]

<!-- fate:skyline/s_b_after_hearing.prose -->
After the Senate session, ordinary people everywhere start debating your company. Taxi drivers bring it up, and late-night hosts run sharp segments about who controls space. A schoolteacher in Ohio asks on television whether her students will ever afford a ticket, and her clip gets more views than every politician combined. Nobody argues anymore about whether the elevator works. Now every country wants a say in who controls it, and the global treaty conference has an official start date.

### s_b_after_hearing · choice 1 → s_chen_dinner
<!-- fate:skyline/s_b_after_hearing.choice[0].label -->
Continue

## s_chen_dinner · DINNER WITH AMBASSADOR CHEN [scene · gated] — speaker: Ambassador Chen Jiang

<!-- fate:skyline/s_chen_dinner.leadIn -->
Ambassador Chen Jiang invites you to a quiet restaurant with no aides or cameras. He skips diplomatic small talk and lays out his exact goal over the first course.

<!-- fate:skyline/s_chen_dinner.prose -->
“My country is building its own space elevator,” Chen says calmly. “We are two or three years behind you. My orders are simple: slow you down so we launch at the same time.” He pours your tea. “At the conference, my bloc will back whatever delays your operations, whether it is seizure, trusteeship, or endless safety audits. The label does not matter to us, only the calendar.” He sets the teapot down and meets your eyes. “I am being direct because my analysts cannot agree on what drives you—money, power, or legacy. Tell me straight, one builder to another. Why are you building this?”

### s_chen_dinner · choice 1
<!-- fate:skyline/s_chen_dinner.choice[0].label -->
Tell him straight: ordinary people deserve space.

<!-- fate:skyline/s_chen_dinner.choice[0].result -->
You tell him about growing up in the Flats, getting deliveries to ignored streets, and the Ohio teacher who asked if regular families could ride. Chen listens carefully and nods once. “That is an honest answer,” he says. “My private report home will say you are showing us the path ahead.” He promises his bloc will abstain instead of backing seizure.

### s_chen_dinner · choice 2
<!-- fate:skyline/s_chen_dinner.choice[1].label -->
Share your storm and repair data openly.

<!-- fate:skyline/s_chen_dinner.choice[1].result -->
You offer to hand his engineers your storm playbook and kilometer 921 repair logs for free, asking only that they share safety lessons someday. “You are helping your rival,” Chen notes. You reply that space elevators compete against physics, so safer cables help everyone. He writes that down in his notebook.

### s_chen_dinner · choice 3
<!-- fate:skyline/s_chen_dinner.choice[2].label -->
Keep your motives private and say nothing.

<!-- fate:skyline/s_chen_dinner.choice[2].result -->
You dodge his question with polite business talk, and Chen recognizes the brush-off immediately. He finishes dinner courteously and gives you one blunt line at the door. “I offered you the cheapest truce at the table for one honest answer.” He warns his bloc will back seizure when the vote comes.

## s_voss_sisters · THE OTHER VOSS [scene · gated] — speaker: Anneke Voss

<!-- fate:skyline/s_voss_sisters.leadIn -->
Anneke Voss, HALCYON’s head of government affairs, is leading the campaign against you. When Anders hears her name, he asks you to find out if she still hates bridges.

<!-- fate:skyline/s_voss_sisters.prose -->
Anneke Voss looks like her brother without any of his calm. “Let us skip the polite talk,” she says. “Your elevator is killing HALCYON. My job is to make sure you lose private ownership through the treaty, whatever legal label they use.” She turns toward the window overlooking the harbor. “Anders built bridges out of blocks and books our whole childhood while I built arguments. Our father praised his bridges and ignored my work.” She looks back across the table and folds her hands. “The seizure has enough votes right now unless something shifts. I wanted to see in person if the founder my brother works for is worth his loyalty. He stopped taking my calls years ago.”

### s_voss_sisters · choice 1
<!-- fate:skyline/s_voss_sisters.choice[0].label -->
Invite Anders and Anneke to dinner together.

<!-- fate:skyline/s_voss_sisters.choice[0].result -->
You arrange a late dinner in the platform cafeteria because Anders refuses to leave FIRST RUNG. The first hour is stiff and awkward, until around midnight they switch to Norwegian over a third pot of coffee and you step out. Whatever they mend stays between them, and Anneke’s next lobbying brief hits noticeably softer.

### s_voss_sisters · choice 2
<!-- fate:skyline/s_voss_sisters.choice[1].label -->
Show her the full safety margin in place.

<!-- fate:skyline/s_voss_sisters.choice[1].result -->
You show Anneke the inspection records for the backup layers. She studies the numbers and checks the signatures at the bottom. “My brother wanted that margin,” she says. “I’m glad he got it.” She still files her briefs for HALCYON, though they get shorter.

### s_voss_sisters · choice 3
<!-- fate:skyline/s_voss_sisters.choice[2].label -->
Keep it cold and treat her as an enemy.

<!-- fate:skyline/s_voss_sisters.choice[2].result -->
You give her cold politeness and nothing more, and she leaves convinced she read you right. Her lobbying campaign keeps running at full power. Anders never asks how the meeting went, which tells you he already checked.

## s_nadia_last · THE LAST COLUMN [scene · gated] — speaker: Nadia Osei

<!-- fate:skyline/s_nadia_last.leadIn -->
Nadia Osei is retiring after forty years as tech’s toughest columnist. She asks for one final interview before she stops writing.

<!-- fate:skyline/s_nadia_last.prose -->
She arrives with a worn paper notebook and no audio recorder. “Three companies,” she says. “A garage, a Moon base, and a space elevator. I have covered you angry, broke, winning, and once truly worried. Now the world’s governments are voting on whether to take your biggest build.” She clicks her pen. “My final column prints the morning the treaty conference opens, and every delegate will read it. Give me the honest answer you would say with no cameras running. Who should own the road to space? Do not give me a rehearsed speech.”

### s_nadia_last · choice 1
<!-- fate:skyline/s_nadia_last.choice[0].label -->
Say nobody should own it forever, even you.

<!-- fate:skyline/s_nadia_last.choice[0].result -->
You tell her straight that builders should own what they make long enough to finish it right, and then plan a fair handover because infrastructure outlives its founder. She fills three pages of notes. Her column runs under the headline THE RECORD STANDS, and delegates from both sides quote it during the vote.

### s_nadia_last · choice 2
<!-- fate:skyline/s_nadia_last.choice[1].label -->
Defend your record as an honest owner.

<!-- fate:skyline/s_nadia_last.choice[1].result -->
You stand on the choices you put on the record across three companies, even when honesty cost you money. Nadia listens and writes a fair comparison between you and government control under the headline THE OWNER WE KNOW BUILDS WELL.

## s_okonkwo_visit · THE JUDGE VISITS FIRST RUNG [scene · gated] — speaker: Ambassador Okonkwo

<!-- fate:skyline/s_okonkwo_visit.leadIn -->
As the treaty vote approaches, Ambassador Okonkwo asks to inspect FIRST RUNG alone with no aides or cameras. He rides out on the morning supply boat carrying his own duffel bag.

<!-- fate:skyline/s_okonkwo_visit.prose -->
He spends nine hours touring the platform without asking for a VIP escort. He eats in the cafeteria with the welders, reads your entire storm playbook standing up in ops, and asks Anders four tough engineering questions that even make Anders laugh. At sunset he joins you at the deck railing. “After thirty years of chairing treaties, I ignore speeches and inspect what people actually built,” he says. “I have read the storm logs and talked to the crew who repaired the tear. I know what happened at kilometer 921.” He turns to face you. “At the conference I will ask you one public question. Answer it as plainly as you built this platform, and you have a real chance.”

### s_okonkwo_visit · choice 1
<!-- fate:skyline/s_okonkwo_visit.choice[0].label -->
Thank him and rely on your record.

<!-- fate:skyline/s_okonkwo_visit.choice[0].result -->
Okonkwo nods once and catches the evening boat back to shore. Afterward, Mateo asks if you want to rehearse speech answers for the conference. You turn down the prep and decide to stand on what you actually built.

### s_okonkwo_visit · choice 2
<!-- fate:skyline/s_okonkwo_visit.choice[1].label -->
Ask what the delegates fear most.

<!-- fate:skyline/s_okonkwo_visit.choice[1].result -->
“The commission trusts your track record,” Okonkwo replies right away. “They worry about your future successors. Right now safety and fair prices depend on your personal choices, and founders eventually retire. Answer how you protect the world from the second and third owners, and the whole hall will listen.”

## s_reyes_offer · THE ADMIRAL’S OFFER [scene · gated] — speaker: Admiral Reyes-Cain

<!-- fate:skyline/s_reyes_offer.leadIn -->
With the treaty vote drawing close, Admiral Reyes-Cain asks for one last meeting. His aides spread naval charts across the table showing sea lanes, orbital paths, and blue defense rings around your platform.

<!-- fate:skyline/s_reyes_offer.prose -->
“The conference will end one of three ways,” the Admiral says, tapping the chart. “They seize your elevator, they bury you in committee delays for ten years, or you enter the room under my military protection.” His terms are completely clear: classify the elevator as critical defense infrastructure, station a permanent naval garrison on FIRST RUNG, and reserve twenty percent of climber capacity for military freight. In return, no international treaty can touch your company. “You keep your equity and your profits,” he says. “You only give up claiming the cable belongs to everyone. My offer stays open until the conference opens.”

### s_reyes_offer · choice 1
<!-- fate:skyline/s_reyes_offer.choice[0].label -->
Accept the naval garrison and defense deal.

<!-- fate:skyline/s_reyes_offer.choice[0].result -->
You sign the defense designation in a secure government office. By the end of the month, naval warships guard FIRST RUNG and soldiers run a locked security floor on deck. No treaty ever touches your company again, and civilian workers now need military background checks.

### s_reyes_offer · choice 2
<!-- fate:skyline/s_reyes_offer.choice[1].label -->
Decline military protection and face the vote.

<!-- fate:skyline/s_reyes_offer.choice[1].result -->
Admiral Reyes-Cain nods without surprise and shakes your hand. “For the record, I hope you win,” he says. “I spent forty years protecting assets by putting fences around them, and yours is the first one I want to see stay open. Remember that this offer expires the minute the gavel drops.”

## s_treaty_vote · THE TREATY VOTE [scene · gated] — speaker: Ambassador Okonkwo

<!-- fate:skyline/s_treaty_vote.leadIn -->
Article One would put the elevator under international control. While the translators read out the draft, delegates pass around your published report on the kilometer 921 tear. Mateo has penciled a count in the margin of your speech. You need Okonkwo and two allies among Marcus, ALEPH, Chen and the smaller nations.

### s_treaty_vote · variant 1 (plays when its condition is true)
<!-- fate:skyline/s_treaty_vote.vary[0].leadIn -->
Article One would put the elevator under international control. While the translators read out the draft, delegates pass around a photograph of your hidden repair of the kilometer 921 tear. Mateo has penciled a count in the margin of your speech. You need Okonkwo and two allies among Marcus, ALEPH, Chen and the smaller nations.

### s_treaty_vote · variant 2 (plays when its condition is true)
<!-- fate:skyline/s_treaty_vote.vary[1].leadIn -->
Article One would put the elevator under international control. While the translators read out the draft, delegates pass around a copy of your quiet filing of the kilometer 921 tear. Mateo has penciled a count in the margin of your speech. You need Okonkwo and two allies among Marcus, ALEPH, Chen and the smaller nations.

### s_treaty_vote · negotiation round 1 · Senator Ruth Calloway
<!-- fate:skyline/s_treaty_vote.round[0].prose -->
Senator Calloway leans toward her microphone. “You’ll retire someday. Who gets to tell your successor what to do?”

#### response 1 · Ambassador Okonkwo
<!-- fate:skyline/s_treaty_vote.round[0].prompt[2].label -->
“Our inspectors can already stop a lift over the CEO’s objection.”

<!-- fate:skyline/s_treaty_vote.round[0].prompt[2].reply -->
Okonkwo nods. “I’ve met those inspectors. I know what it takes to overrule a boss.”

<!-- fate:skyline/s_treaty_vote.round[0].prompt[2].flash -->
Okonkwo took your inspectors seriously.

#### response 2 · Ambassador Okonkwo
<!-- fate:skyline/s_treaty_vote.round[0].prompt[0].label -->
“We could write limits into the charter before any sale.”

<!-- fate:skyline/s_treaty_vote.round[0].prompt[0].reply -->
Okonkwo turns to the clerk. “Find me the page where a buyer would have to sign.”

<!-- fate:skyline/s_treaty_vote.round[0].prompt[0].flash -->
Okonkwo wanted to see the charter language.

#### response 3 · Senator Ruth Calloway
<!-- fate:skyline/s_treaty_vote.round[0].prompt[1].label -->
“Our board can fire a bad operator in a single afternoon.”

<!-- fate:skyline/s_treaty_vote.round[0].prompt[1].reply -->
“Your board can also hire the next one. Where does that leave the rest of us?”

<!-- fate:skyline/s_treaty_vote.round[0].prompt[1].flash -->
Calloway turned the room against private oversight.

#### response 4 · Senator Ruth Calloway
<!-- fate:skyline/s_treaty_vote.round[0].prompt[3].label -->
“Marcus has long freight contracts that bind whoever buys us.”

<!-- fate:skyline/s_treaty_vote.round[0].prompt[3].reply -->
Calloway looks back at the trade delegates. “I see Mr. Vale has brought copies.”

<!-- fate:skyline/s_treaty_vote.round[0].prompt[3].flash -->
Marcus’s contracts won over trade delegates.

### s_treaty_vote · negotiation round 2 · Ambassador Okonkwo
<!-- fate:skyline/s_treaty_vote.round[1].prose -->
Ambassador Okonkwo points to the smaller delegations at the back. “A rich country books every lift for a year. What can the rest of us do?”

#### response 1 · Ambassador Okonkwo
<!-- fate:skyline/s_treaty_vote.round[1].prompt[2].label -->
“Auction a few slots every week so anyone can bid.”

<!-- fate:skyline/s_treaty_vote.round[1].prompt[2].reply -->
“My country could bid every Monday for a year and still never fly.”

<!-- fate:skyline/s_treaty_vote.round[1].prompt[2].flash -->
Smaller nations feared being outbid.

#### response 2 · Ambassador Okonkwo
<!-- fate:skyline/s_treaty_vote.round[1].prompt[1].label -->
“Reserve a fifth at cost. We’ll absorb $25,000 a week.”

<!-- fate:skyline/s_treaty_vote.round[1].prompt[1].reply -->
Several delegates start writing. “I’ll have that allocation entered into the record.”

<!-- fate:skyline/s_treaty_vote.round[1].prompt[1].flash -->
The cargo allocation won support at a weekly cost.

#### response 3 · Ambassador Okonkwo
<!-- fate:skyline/s_treaty_vote.round[1].prompt[0].label -->
“Give the commission power to overturn an exclusive booking.”

<!-- fate:skyline/s_treaty_vote.round[1].prompt[0].reply -->
“That would give every delegation here a place to appeal.”

<!-- fate:skyline/s_treaty_vote.round[1].prompt[0].flash -->
Smaller nations welcomed a right of appeal.

### s_treaty_vote · after both replies
<!-- fate:skyline/s_treaty_vote.prose -->
Okonkwo lifts a letter from an Ohio schoolteacher. “Her students want to ride the elevator one day. What will a ticket cost them when someone else owns your company?”

### s_treaty_vote · choice 1 → s_vote_count
<!-- fate:skyline/s_treaty_vote.choice[0].label -->
Lock fair ticket prices into the charter.

<!-- fate:skyline/s_treaty_vote.choice[0].result -->
You give exact numbers: passenger fares stay tied to the price of a mid-sized car, published openly and locked into the company charter so no future owner can raise them, with the commission enforcing the rule. Okonkwo writes one line in his folder. The delegates begin voting within the hour.

### s_treaty_vote · choice 2 → s_vote_count
<!-- fate:skyline/s_treaty_vote.choice[1].label -->
Stand on your safety and build record.

<!-- fate:skyline/s_treaty_vote.choice[1].result -->
You walk through everything your crews built—long months at sea, ten thousand inspections, and a cable that survived severe storms—and promise to keep upholding that standard. You sit down with nothing left to add. The delegates begin voting within the hour.

### s_treaty_vote · choice 3 → s_vote_count
<!-- fate:skyline/s_treaty_vote.choice[2].label -->
Give smaller nations a veto on fares for their votes.

<!-- fate:skyline/s_treaty_vote.choice[2].result -->
You write a veto into the charter and hand the pen to the smallest delegation in the hall. Its ambassador signs first. The smaller nations agree to vote with you, and your successors will need their consent to raise a fare.

### s_treaty_vote · choice 4 → s_vote_count
<!-- fate:skyline/s_treaty_vote.choice[3].label -->
Let the commission set passenger fares.

<!-- fate:skyline/s_treaty_vote.choice[3].result -->
You give the commission the power to set every passenger fare, even after a sale. Okonkwo asks for a signed copy of the charter. Mateo reaches over and crosses out a whole column of his forecast.

## s_vote_count · THE VOTE COUNT [scene · gated]

<!-- fate:skyline/s_vote_count.leadIn -->
The giant voting board lights up nation by nation in green and red. Every alliance you built and every rival you made shows up on the wall.

<!-- fate:skyline/s_vote_count.prose -->
Trade blocs follow the deals their leaders struck months ago. Delegations weigh private dinners and public hearings. Smaller nations review your safety record one last time before pressing their buttons. Behind the scenes, ALEPH’s financial models advise forty governments that hold its bonds, weighing your record as a founder. Ambassador Okonkwo waits by his gavel as the last few seats register their votes.

### s_vote_count · variant 1 (plays when its condition is true)
<!-- fate:skyline/s_vote_count.vary[0].prose -->
The smaller nations vote together, just as their ambassador promised. Mateo draws one line on his pad for the entire group. You still need Okonkwo and one other bloc. On the wall, three rows of lights are still dark.

### s_vote_count · choice 1 → s_first_ride
<!-- fate:skyline/s_vote_count.choice[0].label -->
Read the tally: the seizure fails.

<!-- fate:skyline/s_vote_count.choice[0].result -->
Article One fails by eleven votes. The hall stays quiet as Okonkwo taps his gavel and announces that the motion failed. Behind you, Mateo lets out a long breath. Instead of seizing your company, the commission sets up a safety standards board with inspection rights and writes your charter rules into its bylaws. Your elevator stays independent.

### s_vote_count · choice 2 → s_seizure_terms
<!-- fate:skyline/s_vote_count.choice[1].label -->
Read the tally: the seizure passes.

<!-- fate:skyline/s_vote_count.choice[1].result -->
Article One passes with 61 percent of the vote. The room handles the takeover calmly and procedurally, with no drama at all. Okonkwo reads the eighteen-month handover timeline and states that fair payment will be negotiated later. He meets your eyes once across the hall before adjourning.

## s_seizure_terms · THE BUYOUT PRICE [scene]

<!-- fate:skyline/s_seizure_terms.leadIn -->
The transfer commission sends financial appraisers to price the takeover. You are now negotiating the value of a company you built with buyers who already own it by treaty.

<!-- fate:skyline/s_seizure_terms.prose -->
Eighteen months of legal talks come down to one final payment figure. The commission’s first offer pays generously for your steel, platform, and strand, treating the elevator as a piece of construction hardware. You know it is a global transport route worth decades of cargo and passenger traffic. That gap comes to roughly $40 billion. Now you have to decide how to respond to their offer.

### s_seizure_terms · choice 1
<!-- fate:skyline/s_seizure_terms.choice[0].label -->
Take the buyout and sign it over.

<!-- fate:skyline/s_seizure_terms.choice[0].result -->
The final payout makes you one of the wealthiest people alive, though the signing ceremony feels empty. The commission officially renames the platform GATEWAY ONE. That night your crews quietly paint FIRST RUNG back onto the seaward wall, and no official ever orders it removed.

### s_seizure_terms · choice 2
<!-- fate:skyline/s_seizure_terms.choice[1].label -->
Negotiate a 25-year operating contract.

<!-- fate:skyline/s_seizure_terms.choice[1].result -->
Okonkwo’s standards body backs your counteroffer. The member nations take legal ownership of the elevator, while your company keeps a twenty-five-year contract to run daily operations. You lost the title, yet your team still controls the operations desk.

### s_seizure_terms · choice 3
<!-- fate:skyline/s_seizure_terms.choice[2].label -->
Refuse the payout and wind down operations.

<!-- fate:skyline/s_seizure_terms.choice[2].result -->
You reject every offer, shut the company down, and hand over only the physical cable with no crews, no playbooks, and no Anders to run storm drills. The commission will have to learn how to operate it safely. Before leaving, the workers start calling the idle platform THE STUMP.

## s_first_ride · WHO RIDES FIRST [scene]

<!-- fate:skyline/s_first_ride.leadIn -->
The passenger cabin passes final certification, and the elevator is open for business. Every camera on Earth is asking one simple question: who gets the first seat?

<!-- fate:skyline/s_first_ride.prose -->
For weeks, presidents volunteer through embassies and celebrities offer hundreds of millions for a ticket. Your own crews run an unofficial lottery that Mateo cancels because they rigged it so you would win. On launch morning, Mateo sets three boarding passes on your desk. You can send Anders and your crews first to honor the builders. You can auction the first seat to a billionaire and use the money to fund a thousand free student tickets. Or you can give the seat to the Ohio schoolteacher who asked on TV if her students would ever afford the trip.

### s_first_ride · variant 1 (plays when its condition is true)
<!-- fate:skyline/s_first_ride.vary[0].leadIn -->
The test cabin is cleared for one ceremonial climb, and the cable is officially open. Every camera on Earth is asking one simple question: who gets the first seat?

<!-- fate:skyline/s_first_ride.vary[0].prose -->
For weeks, presidents volunteer through embassies and celebrities offer hundreds of millions for a ticket. Your own crews run an unofficial lottery that Mateo cancels because they rigged it so you would win. Because the elevator launched for freight first, public passenger service is still years away, leaving two ceremonial options on your desk. You can send Anders and your crews first to honor the builders, or auction the first seat to a billionaire to fund a thousand future student rides.

### s_first_ride · choice 1
<!-- fate:skyline/s_first_ride.choice[0].label -->
Give the first seat to the schoolteacher.

### s_first_ride · choice 2 → s_endgame
<!-- fate:skyline/s_first_ride.choice[1].label -->
Send Anders and the crew up first.

<!-- fate:skyline/s_first_ride.choice[1].result -->
STEADY GIRL carries Anders Voss and eleven welders up the cable they built. Video of Anders watching the sky turn black at the edge of space becomes the most-watched clip of the decade. From orbit he sends a two-word radio message in Norwegian: “She holds.”

### s_first_ride · choice 3 → s_endgame
<!-- fate:skyline/s_first_ride.choice[2].label -->
Auction the seat to fund free rides.

<!-- fate:skyline/s_first_ride.choice[2].result -->
A software billionaire wins the auction for $90 million and cries openly at the top of the climb. You set the money aside for free student tickets once regular passenger flights begin. Some critics complain about selling the first seat, while parents celebrate the scholarship fund.

## s_endgame · THE FUTURE OF THE ELEVATOR [scene · gated]

<!-- fate:skyline/s_endgame.leadIn -->
The space elevator is running smoothly, and the treaty dispute is settled. Your board wants to know who will own the company in ten years.

<!-- fate:skyline/s_endgame.prose -->
Mateo sets three folders on your desk side by side. First, you can keep building—expanding capacity, adding a second cable, and spending the rest of your career running the platform. Second, you can accept the commission’s standing offer to buy you out for a massive fortune. Third is the plan sparked by Okonkwo’s warning before the vote, written in your own notes: transfer the elevator to an independent public trust with your charter pledge as its permanent law, serving as its first chair while owning no equity. Every road eventually outlives its builder, and today you choose how the handoff works.

### s_endgame · variant 1 (plays when its condition is true)
<!-- fate:skyline/s_endgame.vary[0].prose -->
Mateo sets three folders on your desk side by side. First, you can keep building—expanding capacity, adding a second cable, and spending the rest of your career running the platform. Second, you can accept the commission’s standing offer to buy you out for a massive fortune. Third is the plan sparked by Okonkwo’s warning before the vote, written in your own notes: transfer the elevator to an independent public trust with your safety record as its permanent law, serving as its first chair while owning no equity. Every road eventually outlives its builder, and today you choose how the handoff works.

### s_endgame · choice 1
<!-- fate:skyline/s_endgame.choice[0].label -->
Move the elevator into a public trust.

### s_endgame · choice 2
<!-- fate:skyline/s_endgame.choice[1].label -->
Sell the company to the commission.

### s_endgame · choice 3
<!-- fate:skyline/s_endgame.choice[2].label -->
Keep building and running the elevator.

## s_second_storm · THE SECOND STORM [scene · gated] — speaker: Anders Voss

<!-- fate:skyline/s_second_storm.leadIn -->
Weather radar shows a second storm tracking the first one’s path. Anders brings the file for incident 4471 into your office and closes the door.

<!-- fate:skyline/s_second_storm.prose -->
“You chose a faster schedule over my safety margin,” Anders says in a flat, calm voice. “Then you hid the tear report in an internal log. Now a stronger storm is heading straight for the thin sections holding that patched tear at kilometer 921.” He lays the stress charts across your desk. “If we shut down operations right now, ground every climber, and spend a full season rebuilding the weak sections, the cable survives. Freight clients will be furious, and it will cost a fortune. If we keep running through this storm, I can no longer guarantee the line will hold. Make the call.”

### s_second_storm · choice 1
<!-- fate:skyline/s_second_storm.choice[0].label -->
Shut down and rebuild every weak section.

<!-- fate:skyline/s_second_storm.choice[0].result -->
You halt all traffic for a full season while freight customers protest the delays. Crews replace every thin section through months of rough weather at heavy cost. When the line reopens, it finally carries Anders’s full safety margin.

### s_second_storm · choice 2
<!-- fate:skyline/s_second_storm.choice[1].label -->
Keep running and trust the repair clamps.

<!-- fate:skyline/s_second_storm.choice[1].result -->
The storm hits at 2 a.m., eleven percent stronger than predicted. At kilometer 921 the patched tear rips open, and the thin sections next to it fail under the load. A sharp crack echoes down into every bunk on FIRST RUNG. Over the next four hours, all thirty-six thousand kilometers of cable break apart and glow as they fall through the upper atmosphere across the night sky.

## s_s_guarantee · THE STEEL INVOICE [scene · gated]

<!-- fate:skyline/s_s_guarantee.leadIn -->
Your main steel supplier demands an urgent meeting. Your next shipment is sitting on the dock. The supplier will release it once you can show enough cash to cover the steel and the crews who install it.

<!-- fate:skyline/s_s_guarantee.prose -->
A lender offers a $40 million loan today if you personally guarantee it. Otherwise the bank needs six weeks to review your paperwork. Your lawyer walks through the risk slowly to make sure you understand. If SKYLINE fails after you sign, the lender can come after your savings and your shares.

### s_s_guarantee · choice 1
<!-- fate:skyline/s_s_guarantee.choice[0].label -->
Sign the $40M personal guarantee to keep building.

<!-- fate:skyline/s_s_guarantee.choice[0].result -->
The loan clears that afternoon and the steel ships out. Every delay now puts both the company and your own savings at risk.

### s_s_guarantee · choice 2
<!-- fate:skyline/s_s_guarantee.choice[1].label -->
Refuse the guarantee and delay the steel shipment.

<!-- fate:skyline/s_s_guarantee.choice[1].result -->
Your crews go on reduced shifts while the finance team works through the bank paperwork. It costs you a full season and bad press, though your personal savings stay protected.

## s_s_sell_shares · THE PATENT SALE [scene · gated]

<!-- fate:skyline/s_s_sell_shares.leadIn -->
The finance team has marked the next payroll date in red. A materials company has offered cash for some of your early patents.

<!-- fate:skyline/s_s_sell_shares.prose -->
The buyer wants the right to use your strand in bridges and tunnels. Mateo sets the offer on your desk. “We keep the elevator rights. They pay us $120 million now, and they keep every dollar they make on bridges. Or we keep the patents and cut costs here.”

### s_s_sell_shares · choice 1
<!-- fate:skyline/s_s_sell_shares.choice[0].label -->
Sell the bridge and tunnel rights for $120M.

<!-- fate:skyline/s_s_sell_shares.choice[0].result -->
The buyer wires the money in time for payroll. You watch them announce a suspension bridge on the evening news and wonder what those rights will be worth in ten years.

### s_s_sell_shares · choice 2
<!-- fate:skyline/s_s_sell_shares.choice[1].label -->
Keep the rights and cut platform costs instead.

<!-- fate:skyline/s_s_sell_shares.choice[1].result -->
You cut platform expenses hard, stretching contractor shifts, combining supply boat runs, and closing the second cafeteria at night. The crews complain, though operations hold together and you keep the rights to the strand.

## s_s_aurelia_advance · THE NEIGHBORLY OFFER [scene · gated] — speaker: Katarina Volkov

<!-- fate:skyline/s_s_aurelia_advance.leadIn -->
Katarina Volkov always shows up the exact week your cash runs thin, which tells you Aurelia tracks your supplier payments closely. She asks for ten minutes and places a single page on your desk.

<!-- fate:skyline/s_s_aurelia_advance.prose -->
“Here is a two-hundred-million-dollar advance against future transit fees,” she says. “We wire it this week, with zero equity and zero board seats.” She pauses so the number sinks in. “There is one condition. Aurelia’s port authority becomes the exclusive supplier for your platform, handling all fuel, food, and freight for ten years.” She caps her pen and states the trade directly. “You make payroll by Friday, and every supply boat reaching your platform belongs to us. You have four days to decide.”

### s_s_aurelia_advance · choice 1
<!-- fate:skyline/s_s_aurelia_advance.choice[0].label -->
Take the $200M advance and give Aurelia supply control.

<!-- fate:skyline/s_s_aurelia_advance.choice[0].result -->
The two hundred million dollars lands in thirty-one hours. From that week forward, every load of food, fuel, and steel arrives on ships flying Aurelia’s flag. Mateo writes one blunt note in his strategy file: WE HANDED THEM THE SUPPLY LINE.

### s_s_aurelia_advance · choice 2
<!-- fate:skyline/s_s_aurelia_advance.choice[1].label -->
Decline Aurelia’s cash and keep your supply boats independent.

<!-- fate:skyline/s_s_aurelia_advance.choice[1].result -->
Volkov accepts your refusal with quiet respect and jots a note in notebook forty-three. Cash stays painfully tight, but you keep the right to choose your own suppliers.

## s_s_paycut · THE CAFETERIA MEETING [scene · gated]

<!-- fate:skyline/s_s_paycut.leadIn -->
Money gets tight enough that the platform crews notice before reporters do. Supply runs combine, overtime stops, and rumors spread quickly among four hundred workers. The shift leads ask to meet with you in the main cafeteria so everyone can attend.

<!-- fate:skyline/s_s_paycut.prose -->
The head welder, a woman named Osei who is no relation to the journalist, speaks for the group. “We can read a supply manifest, boss. You have less than six weeks of cash left.” She slides a stack of papers across the table with three hundred and eighty signatures. “Here is our business offer. Every crew member on FIRST RUNG takes a pay cut in exchange for two percent of the company. We built this platform, and we want to own part of it.” Four hundred workers wait quietly for your answer.

### s_s_paycut · choice 1
<!-- fate:skyline/s_s_paycut.choice[0].label -->
Accept the pay cut and give crews 2% equity.

<!-- fate:skyline/s_s_paycut.choice[0].result -->
Your lawyers set up the employee stock pool within a week with Anders acting as trustee, and the cafeteria erupts in cheers. Years later, business schools still study the deal, while the immediate effect is simple: four hundred workers head back onto the deck owning a real piece of the cable.

### s_s_paycut · choice 2
<!-- fate:skyline/s_s_paycut.choice[1].label -->
Refuse the pay cut and protect their wages.

<!-- fate:skyline/s_s_paycut.choice[1].result -->
You tell the room clearly that you will sell your own assets before cutting their paychecks. The crews respect the decision, even while grumbling a little. Osei folds up the signed petition and hands it to you anyway. “Keep it so you know we were ready to back you,” she says.

## s_insolvency · RUNWAY ZERO [scene]

<!-- fate:skyline/s_insolvency.leadIn -->
A space company runs out of money the same way a garage startup does. The bank freezes payments and investors stop calling back.

<!-- fate:skyline/s_insolvency.prose -->
Payroll bounces. Before the bank’s warning email finishes loading, an insurer is on the phone asking how you plan to keep the crews safe. Anders asks who can cover the next shift. Only a few painful choices remain.

### s_insolvency · choice 1
<!-- fate:skyline/s_insolvency.choice[0].label -->
Take a $250M bridge loan against the project

<!-- fate:skyline/s_insolvency.choice[0].result -->
A group of lenders accepts the patents, equipment, and strand inventory as collateral. As you sign the last page, one banker asks how they would ever repossess a space elevator. Nobody laughs.

### s_insolvency · choice 2
<!-- fate:skyline/s_insolvency.choice[1].label -->
Sell the project to the World Orbital Commission

<!-- fate:skyline/s_insolvency.choice[1].result -->
Accountants close the takeover in eleven days at a steep distress discount. The member nations now own the project, and their press release politely thanks you for your service to humanity.

### s_insolvency · choice 3
<!-- fate:skyline/s_insolvency.choice[2].label -->
Shut down SKYLINE and declare bankruptcy

<!-- fate:skyline/s_insolvency.choice[2].result -->
You close the company and turn the assets over to bankruptcy trustees. The crews bring in the equipment and lock the last gate.

## s_burnout · BREAKING POINT [scene]

<!-- fate:skyline/s_burnout.leadIn -->
You collapse between meetings after missing a step and losing your balance. You wake up in the clinic with diagnostic monitors beeping steadily beside your bed.

<!-- fate:skyline/s_burnout.prose -->
The doctor spent years on oil rigs and navy ships, and she has seen your test results before. “Founders and ship captains always look the same on these charts,” she says calmly. Three companies have pushed your body past its limit. She shows you the numbers and reminds you that company safety rules let her ground anyone unfit for duty, then asks if she needs to order you off the schedule.

### s_burnout · choice 1
<!-- fate:skyline/s_burnout.choice[0].label -->
Pay $1M for a month of relief crews

<!-- fate:skyline/s_burnout.choice[0].result -->
You put Mateo in charge and authorize the relief crews. On shore, you lock your phone in a drawer. That night you sleep nine hours without once dreaming of the cable.

### s_burnout · choice 2
<!-- fate:skyline/s_burnout.choice[1].label -->
Ignore the doctor and push through the schedule

<!-- fate:skyline/s_burnout.choice[1].result -->
You talk the doctor into clearing you for work one last time. Before signing off, she reads her chart note out loud: “Nothing left in the tank after this.” She underlines it and has you initial the page.

### s_burnout · choice 3
<!-- fate:skyline/s_burnout.choice[2].label -->
Step down and shut down the company

<!-- fate:skyline/s_burnout.choice[2].result -->
You decide your health comes first and end the run. Mateo oversees an orderly shutdown, and the last transfer off the platform pays every worker’s final check on time with a personal letter from you.

## SKYLINE · ENDINGS

### ending: ascent — THE ROAD OPEN TO ALL [triumph]
<!-- fate:skyline/end.ascent.prose -->
The seizure treaty failed, and a fourth-grade teacher rode the space elevator for the price of a mid-sized car. Your company owns the cable. For the first time, ordinary people can save up for a ticket to orbit.

#### ending ascent · film screen 1
<!-- fate:skyline/end.ascent.screen[0].prose -->
Her name is Dana Whitfield. She teaches fourth grade in Ohio, and she once asked a TV reporter whether her class would ever afford a ride to space.

On the morning of the first passenger trip, she boards climber PILGRIM wearing her school lanyard because her students voted that she had to. The price printed on the ticket matches the cost of a mid-sized car. Her class spent a whole week comparing it with the price of a rocket launch.

#### ending ascent · film screen 2
<!-- fate:skyline/end.ascent.screen[1].prose -->
The climb takes five days. At four hundred kilometers up, she teaches a live lesson to eleven million students, and she tears up only once when the sky turns black outside the window while the cable keeps rising.

When she reaches the orbital station, she holds her class photo up to the main window facing Earth.

Down on FIRST RUNG, four hundred crew members pack the cafeteria and watch the live feed in total quiet.

#### ending ascent · film screen 3
<!-- fate:skyline/end.ascent.screen[2].prose -->
Back in the Flats, on the block where a laundromat once sat under your garage, a corner screen plays the climb all day.

Mrs. Delgado used to own the laundromat. She passed away before she could see the elevator. Her granddaughter, who used to ride the bus forty minutes for insulin, stands on that same porch holding her young daughter up to see the screen.

“That road to space started right here,” she tells her.

#### ending ascent · interlude (the years after)
<!-- fate:skyline/end.ascent.interlude.prose -->
Two years of passenger climbs bring students, families, and retirees up to orbit for the price of a car. Your company makes steady profits like a shipping port while serving the public, which baffles Wall Street analysts and wins over everyone else. At the top of the cable, freight transfers to the Moon keep breaking records. Every traffic report highlights the same gap: hundreds of workers live in temporary dorms at the lunar south pole with no real town around them. Some evenings, you stand by the platform railing watching climbers rise and wonder which passenger will build the first town.

### ending: eminent_domain — IN PUBLIC HANDS [sale]
<!-- fate:skyline/end.eminent_domain.prose -->
The World Orbital Commission takes ownership of the elevator project. Every major investment now needs a committee vote. Out on the platform, the workers’ original FIRST RUNG paint still shows through under the new official coats.

#### ending eminent_domain · interlude (the years after)
<!-- fate:skyline/end.eminent_domain.interlude.prose -->
For three years, you read every quarterly report on the elevator. You know the names of the crews behind every figure. Each proposal for a new route needs more signatures than your first company had employees. What bothers you most is what is happening at the top of the line: the Moon has work crews and contracts, yet nobody is building a real town for them. In the third spring, you hire a team to survey the lunar south pole.

### ending: bankrupt — THE STUMP [noble]
<!-- fate:skyline/end.bankrupt.prose -->
You shut down SKYLINE. Back at the materials lab, the stump of the original strand still hangs from the machine it broke. The lab director cuts off a short piece and gives it to you for the ride home.

#### ending bankrupt · interlude (the years after)
<!-- fate:skyline/end.bankrupt.interlude.prose -->
A year of legal meetings and quiet weeks passes. The engineers you worked with move on to universities and research labs to teach others how to build safely at huge scale. At the end of the first term, one invites you to speak. You pass the piece of strand down the rows and ask the students what they would make with it.

### ending: garrison — THE GARRISON [disgrace]
<!-- fate:skyline/end.garrison.prose -->
The military warships keep every promise Admiral Reyes-Cain made. No treaty touches your cable, no rival interferes, and no unauthorized boat comes near the platform. Operations run smoothly and profitably under armed guard. When a fourth-grade teacher from Ohio writes to ask if regular people will ever ride, she waits eleven weeks and receives a polite form letter citing security clearances. She does not write again.

#### ending garrison · interlude (the years after)
<!-- fate:skyline/end.garrison.interlude.prose -->
Four years of tight military security pass. The cable makes huge profits hauling cargo and cleared staff, the platform gets a restricted floor you cannot enter, and twice a year the Admiral toasts you at formal dinners. You are wealthy, heavily guarded, and need a security escort to visit your own structure. At night, climbers carry supplies and troops toward a Moon run like an army base. In the fourth year, you privately start sketching plans for a civilian settlement up there with no military fence.

### ending: venture_state — MINISTER OF THE CENTURY [disgrace]
<!-- fate:skyline/end.venture_state.prose -->
You receive Aurelia passport number 000001. Your space elevator becomes Aurelia’s national property, protected by sovereign treaties and backed by a massive treasury. Everything you built is permanently funded and safe, and none of it belongs to you anymore.

#### ending venture_state · interlude (the years after)
<!-- fate:skyline/end.venture_state.interlude.prose -->
You spend three years running infrastructure for a brand-new country built like a tech company, with short meetings and new flags everywhere. Rashid keeps every promise he made, and Katarina Volkov becomes a close ally who always tells you the blunt truth. The cable thrives, freight prices drop, and Aurelia grows from nine buildings to ninety. Still, you sign every letter under a government title instead of your own company, and some mornings you miss being independent. In the third year, you draft Aurelia’s lunar settlement law and quietly register one plot at the lunar south pole in your own personal name.

### ending: port_authority — THE PORT AUTHORITY OF THE SKY [transformation]
<!-- fate:skyline/end.port_authority.prose -->
You turn the elevator into an international public trust on your own terms, setting affordable fares and adopting Anders’s safety rules while keeping the chairman’s seat. World governments sign on because it removes their fear of a private monopoly, and your crews back it once Anders approves the charter. Freight prices drop twice in the first year. Historians debate whether you gave away a fortune or secured permanent control of space access.

#### ending port_authority · interlude (the years after)
<!-- fate:skyline/end.port_authority.interlude.prose -->
You spend two years chairing the orbital port authority without taking a salary. Governments file complaints that your safety board answers with clear data, and the public trust sets aside money for affordable passenger service. Meanwhile, the lunar south pole is filling up with rotating work crews who have nowhere permanent to stay. At the second annual board dinner, a retired Anders leans over and asks the exact question on your mind: “The road to space is finished. Now what are we building at the other end of it?”

### ending: long_road — THE BUILDER STAYS [transformation]
<!-- fate:skyline/end.long_road.prose -->
You keep control of the company and keep expanding. You survey a second elevator site and pick a name for the third as the world gets used to daily climbs to orbit. Mateo steps up to run day-to-day operations and then takes the CEO title, while you stay focused on building what comes next.

#### ending long_road · interlude (the years after)
<!-- fate:skyline/end.long_road.interlude.prose -->
Four years of rapid growth follow, with a second cable rising at a new equatorial anchor and drawing steady port fees. You hand the CEO job to Mateo during a loud cafeteria ceremony and take one simple role for yourself: leading the next big project. Your climbers now deliver habitats and machinery to ships bound for the Moon around the clock. Every month, returning workers ask the same question during exit interviews: why is there still no real town on the Moon? In the fourth year, you launch a formal lunar survey to build one.

### ending: cable_fall — THE NIGHT THE SKY FELL [ruin]
<!-- fate:skyline/end.cable_fall.prose -->
The cable snaps and falls for four hours, burning across the night sky and halting space elevators for a generation. Nobody on the platform dies because Anders’s strict evacuation drills save every worker. The official investigation lasts two years and confirms every warning in his old safety memos. You proved a space elevator could be built, and you cut the safety margin that kept it standing.

#### ending cable_fall · interlude (the years after)
<!-- fate:skyline/end.cable_fall.interlude.prose -->
Two years of hearings, legal settlements, and tense meetings follow. You testify honestly every single time, and Anders sits beside you giving plain factual answers without ever attacking you in public. One vital thing survives the wreck: the engineering proof. The cable held until the thinner sections failed, so every engineer on Earth now knows both how to build one and what happens when you cut safety margins. In the second winter, a new engineering group calls to ask what you would change next time. You spend six hours walking them through every mistake while they take notes.


---

# FILLERS — the quiet weeks

### filler: f_runway_counting
<!-- fate:filler/f_runway_counting.text -->
You keep doing the runway math in your head during other meetings. The cash left stays the same every time you check.

### filler: f_runway_groceries
<!-- fate:filler/f_runway_groceries.text -->
You cut your grocery list down to rice and basics. Mrs. Delgado hands you a free laundry token and refuses to take your money.

### filler: f_runway_invoices
<!-- fate:filler/f_runway_invoices.text -->
You stay awake until the exact hour the bank updates your account balance, refreshing the screen to see what cleared.

### filler: f_basement
<!-- fate:filler/f_basement.text -->
You give up your apartment and move back into your parents’ basement. Your old model rockets are still on the shelf, and nobody asks hard questions at dinner.

### filler: f_arrears_meter
<!-- fate:filler/f_arrears_meter.text -->
You feed coins into the garage electric meter by hand just to keep the workbench lights running for another day.

### filler: f_subletter_hum
<!-- fate:filler/f_subletter_hum.text -->
The vinyl cutter in the garage runs all day. Your subletter waves at your hanging shuttle every morning when he unlocks the shop.

### filler: f_stress_sleep
<!-- fate:filler/f_stress_sleep.text -->
You wake up every few hours all night. At 4 a.m., you stare at the hanging prototype and run through everything that could still fail.

### filler: f_stress_jaw
<!-- fate:filler/f_stress_jaw.text -->
Your jaw hurts all week before you realize you have been clenching your teeth. You skip the dentist because you cannot spare the cash.

### filler: f_stress_email
<!-- fate:filler/f_stress_email.text -->
You reread one sent email eleven times looking for a mistake. The message is fine, and you are just worn down from the pressure.

### filler: f_calm_bench
<!-- fate:filler/f_calm_bench.text -->
You have a calm week for once. The workbench stays clean and organized for three days straight.

### filler: f_sofia_rig
<!-- fate:filler/f_sofia_rig.text -->
Sofia puts a new foam landing pad on the test rig and tapes a sign above it that says GRAVITY ALWAYS WINS.

### filler: f_sofia_commits
<!-- fate:filler/f_sofia_commits.text -->
Sofia pushes code updates at 2 a.m. with short notes like LAND SOFTER and TOO HARD. The software gets simpler, and the drop tests keep getting smoother.

### filler: f_priya_check
<!-- fate:filler/f_priya_check.text -->
Priya’s weekly check-in is always short. This week she sends three words: “Watch your burn.” She is usually right.

### filler: f_couriers_wave
<!-- fate:filler/f_couriers_wave.text -->
A courier waves up at the garage window while passing on her route. The drivers you hired as full employees have started calling the delivery tubes “ours.”

### filler: f_funded_burn
<!-- fate:filler/f_funded_burn.text -->
Having real cash in the bank makes operations easier. You order good connectors without worrying about every dollar.

### filler: f_rep_loved
<!-- fate:filler/f_rep_loved.text -->
A neighborhood kid drew your shuttle in crayon on cardboard and taped it to the laundromat window. Mrs. Delgado leaves it right where it is.

### filler: f_rep_cold
<!-- fate:filler/f_rep_cold.text -->
The coffee shop worker who used to ask about your shuttles now just takes your money without speaking. People in this neighborhood have long memories.

### filler: f_grey_van
<!-- fate:filler/f_grey_van.text -->
The city compliance van drives slowly past the garage again. You write down the times it passes, and you assume the inspector is tracking your hours too.

### filler: f_storm_quiet
<!-- fate:filler/f_storm_quiet.text -->
People around town have gone quiet around you, and you stop checking the news feeds. You focus on the work in front of you.

### filler: f_storm_letters
<!-- fate:filler/f_storm_letters.text -->
Thick city envelopes keep arriving at the garage with official stamps and required signatures. You sign for every one of them.

### filler: f_dryer_heat
<!-- fate:filler/f_dryer_heat.text -->
Warm air from the laundromat dryers rises through the garage floorboards every evening at six. Everything in the room smells faintly of fabric softener.

### filler: f_meridian_sky
<!-- fate:filler/f_meridian_sky.text -->
MERIDIAN’s delivery drones pass overhead on a strict schedule every evening, their blue lights heading toward the rich hills.

### filler: f_flats_night
<!-- fate:filler/f_flats_night.text -->
On Friday evening, neighbors fire up grills on the fire escapes and play music two blocks over. The Flats still feels like home.

### filler: f_shuttle_tether
<!-- fate:filler/f_shuttle_tether.text -->
You check the rope holding the prototype before locking up every night. It has been steady for months, and checking it is a habit now.

### filler: f_citation_list
<!-- fate:filler/f_citation_list.text -->
You keep the old parking ticket with your first customer waiting list on the back inside your desk drawer.

### filler: f_weather
<!-- fate:filler/f_weather.text -->
Heavy rain hits the city midweek and grounds the local delivery drones. Your sheltered tubes keep running on schedule.

### filler: f_todo_wall
<!-- fate:filler/f_todo_wall.text -->
You add nine new tasks to the wall and cross off four. One task has been sitting there since your very first week.

### filler: f_small_hours
<!-- fate:filler/f_small_hours.text -->
At 2 a.m., the building settles and creaks while the rest of the street sleeps. You get used to the sound of working late alone.

### filler: f_receipt_folder
<!-- fate:filler/f_receipt_folder.text -->
You find a stack of crumpled receipts in your jacket pocket and sort them into a folder before midnight.

### filler: f_coffee_ledger
<!-- fate:filler/f_coffee_ledger.text -->
Someone adds up how much the team spends on coffee and puts it on a slide at standup. The person who bought the last three bags laughs the loudest.

### filler: f_cape_launch
<!-- fate:filler/f_cape_launch.text -->
A rocket lifts off from the launch pads south of your hangar, shaking the roof seconds later. Most of the staff barely look up anymore.

### filler: f_cape_gulls
<!-- fate:filler/f_cape_gulls.text -->
Seagulls nest in the hangar rafters and squawk at the forklift every morning. The crew named all of them after old journal reviewers.

### filler: f_counter_hum
<!-- fate:filler/f_counter_hum.text -->
The relay dashboard stays lit all night in the corner of the floor, tracking every signal handoff to the Moon. You check the numbers before you go home.

### filler: f_moon_sideways
<!-- fate:filler/f_moon_sideways.text -->
On the live video feed from the Moon, the sunlight hits the ground at a sharp angle. The whole shift pauses for a moment to watch the long black shadows move.

### filler: f_verge_traffic
<!-- fate:filler/f_verge_traffic.text -->
Commander Salazar’s weekly report from Shackleton Verge arrives at 4 a.m. His only comment this week is “Adequate,” and the team prints it out to pin on the wall.

### filler: f_operator_hands
<!-- fate:filler/f_operator_hands.text -->
Cass runs the morning calibration with his eyes closed so he can focus on the timing of the signal delay. The new trainees watch closely to learn how he does it.

### filler: f_tourist_letters
<!-- fate:filler/f_tourist_letters.text -->
Thank-you letters and photos from customers pile up in a shoebox beside the control chair. Someone writes KEEP THESE on the lid with a marker.

### filler: f_halcyon_watch
<!-- fate:filler/f_halcyon_watch.text -->
HALCYON’s quarterly presentation leaks to the press again. Slide forty-one mentions your company in very polite terms, and you pin a printed copy by the door.

### filler: f_burn_cape
<!-- fate:filler/f_burn_cape.text -->
You learn which spaceport vending machine still works and when the local bakery discounts leftover bread. Running a space company on tight cash feels just like the garage years.

### filler: f_june_ledger
<!-- fate:filler/f_june_ledger.text -->
Every Friday, June updates her list called WAYS WE DIE and reads the funniest entry at standup. She says keeping morale up is part of the budget.

### filler: f_platform_weather
<!-- fate:filler/f_platform_weather.text -->
You learn to read the ocean weather by listening to the platform’s mooring lines. Everyone on board knows the difference between calm wind and a coming storm.

### filler: f_cable_lights
<!-- fate:filler/f_cable_lights.text -->
On clear nights, the warning lights along the space elevator cable stretch straight up into the dark. New crew members always stop to stare the first time they see it.

### filler: f_cafeteria_bets
<!-- fate:filler/f_cafeteria_bets.text -->
The cafeteria betting pool now covers storm times, climber speeds, and which visiting official will get seasick first. Mateo denies running it, even though he tracks all the payouts.

### filler: f_aurelia_paper
<!-- fate:filler/f_aurelia_paper.text -->
Aurelia’s weekly harbor notices arrive filled with stiff legal wording. Mateo reads them out loud at standup in a deadpan voice to make the crew laugh.

### filler: f_anders_walks
<!-- fate:filler/f_anders_walks.text -->
Anders walks the main deck every morning before getting coffee, running his hand along the nearest anchor cable to check its tension.

### filler: f_treaty_chatter
<!-- fate:filler/f_treaty_chatter.text -->
One think-tank report cites your safety record eleven times as proof the elevator is safe. A rival report cites the exact same record to call it dangerous.

### filler: f_flats_postcard
<!-- fate:filler/f_flats_postcard.text -->
A second-grade class from the Flats mails you a crayon drawing of the space elevator. Mateo frames it and hangs it in the office right away.

### filler: f_burn_platform
<!-- fate:filler/f_burn_platform.text -->
You start measuring every expense on the platform in weeks of runway, from crane rentals to supply boats. Every budget line is up for review.

### filler: fb_weeks_blur
<!-- fate:filler/fb_weeks_blur.text -->
Several busy weeks blur together into hardware fixes, unpaid bills, and test runs. The equipment holds together through all of it.

### filler: fb_routine
<!-- fate:filler/fb_routine.text -->
A few quiet weeks pass with no major crises. You catch up on sleep and clear out the backlog.

### filler: fb_grind
<!-- fate:filler/fb_grind.text -->
Several ordinary weeks go by without a headline. The team steadily fixes dozens of small problems that make the whole operation run better.
