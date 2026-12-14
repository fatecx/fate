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
People in the Flats talk, and half the block has seen the receipt Mrs. Delgado taped behind her register. Combined with your public business filing, your workshop has drawn attention. On Monday, a veteran freight executive asks for twenty minutes.

<!-- fate:hyperchute/h_priya_pitch.prose -->
Priya Raghavan managed freight networks across three continents and worked through two company bankruptcies. She looks around the garage for a few seconds and gets straight to business. “You built a machine that drops boxes onto people’s homes,” she says. “You need to keep the city on your side, get the right insurance, and find out which deputy commissioner already dislikes you. I can help with all three.” She slides a contract across the workbench offering to join as an advisor for two percent equity vesting over twelve months, including her industry introductions.

### h_priya_pitch · variant 1 (plays when its condition is true)
<!-- fate:hyperchute/h_priya_pitch.vary[0].leadIn -->
People in the Flats talk, and half the block has seen your prototype testing above Mrs. Delgado’s laundromat. Combined with your public business filing, your workshop has drawn attention. On Monday, a veteran freight executive asks for twenty minutes.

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
Everyone downtown gives you the same address for a startup lawyer, and it sounds like a joke until you arrive.

<!-- fate:hyperchute/h_b_container.prose -->
The law office really is a metal shipping container squeezed between two glass towers downtown. A brass sign on the door reads REYES, ABOGADO. Inside, the room is air-conditioned and lined with law books from floor to ceiling. A lawyer in rolled shirtsleeves waves you into a chair across from his desk.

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
Appeal the denial with flight test data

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
Accept the flight corridor and fly legal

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

<!-- fate:hyperchute/h_june_term.prose -->
June turns her phone toward you to show a wiring diagram of your shuttle marked up with her own notes. “I did my homework,” she says. “Here is my offer: one hundred fifty thousand dollars for eight percent of the company. I only back ideas I can explain clearly to other investors, and local overhead delivery makes sense to me.”

### h_june_term · variant 1 (plays when its condition is true)
<!-- fate:hyperchute/h_june_term.vary[0].prose -->
June closes her notebook and sets her phone face down. “My first offer is off the table,” she says plainly. “After that discussion, the best I can offer is one hundred thousand dollars for twelve percent. Take it or build on your own.”

### h_june_term · variant 2 (plays when its condition is true)
<!-- fate:hyperchute/h_june_term.vary[1].prose -->
June taps her phone and leaves her original offer on the screen. “One hundred fifty thousand dollars for eight percent, firm,” she says. “You did not win enough ground to push me lower today. Take the deal or bootstrap.”

### h_june_term · negotiation round 1
<!-- fate:hyperchute/h_june_term.round[0].prose -->
June zooms in on your battery pack. “My engineer says wind cuts your battery range in half. What does one delivery cost you right now?”

#### response 1
<!-- fate:hyperchute/h_june_term.round[0].prompt[0].label -->
“Three forty today. Under eighty cents at scale.”

<!-- fate:hyperchute/h_june_term.round[0].prompt[0].reply -->
June nods with real interest. “Exact numbers without checking a slide deck. That is a good start.”

<!-- fate:hyperchute/h_june_term.round[0].prompt[0].flash -->
June respected that you knew your exact unit costs.

#### response 2
<!-- fate:hyperchute/h_june_term.round[0].prompt[1].label -->
“Battery cost drops fast once we cover more blocks.”

<!-- fate:hyperchute/h_june_term.round[0].prompt[1].reply -->
“Every hardware founder says scale will fix their costs,” June replies flatly. “Give me real math next time.”

<!-- fate:hyperchute/h_june_term.round[0].prompt[1].flash -->
June wanted exact numbers, not projections.

#### response 3
<!-- fate:hyperchute/h_june_term.round[0].prompt[2].label -->
“Let me pull up the spreadsheet on my laptop.”

<!-- fate:hyperchute/h_june_term.round[0].prompt[2].reply -->
June sets her phone down. “If you need a laptop to know your cost per drop, you are too early for my valuation.”

<!-- fate:hyperchute/h_june_term.round[0].prompt[2].flash -->
Checking your laptop cost you leverage with June.

#### response 4
<!-- fate:hyperchute/h_june_term.round[0].prompt[3].label -->
“Tomás already audited our flight logs. Three forty flat.”

<!-- fate:hyperchute/h_june_term.round[0].prompt[3].reply -->
June smiles slightly. “Tomás never puts his name behind bad numbers. Now you have my full attention.”

<!-- fate:hyperchute/h_june_term.round[0].prompt[3].flash -->
Tomás’s backing gave you an edge with June.

### h_june_term · negotiation round 2
<!-- fate:hyperchute/h_june_term.round[1].prose -->
June steps closer to the prototype. “MERIDIAN can outcompete you in a week with a price war. What is going to protect my investment?”

#### response 1
<!-- fate:hyperchute/h_june_term.round[1].prompt[0].label -->
“Their drones are too loud for dense blocks. Our tubes work there.”

<!-- fate:hyperchute/h_june_term.round[1].prompt[0].reply -->
“A physical advantage they cannot copy without new hardware,” June says, unlocking her phone. “That is the answer I wanted.”

<!-- fate:hyperchute/h_june_term.round[1].prompt[0].flash -->
June bought your competitive advantage.

#### response 2
<!-- fate:hyperchute/h_june_term.round[1].prompt[1].label -->
“Local customers will stay loyal to our brand.”

<!-- fate:hyperchute/h_june_term.round[1].prompt[1].reply -->
June shakes her head. “Brand loyalty does not stop a ninety-billion-dollar competitor from undercutting your price.”

<!-- fate:hyperchute/h_june_term.round[1].prompt[1].flash -->
June saw a weak defense against MERIDIAN.

#### response 3
<!-- fate:hyperchute/h_june_term.round[1].prompt[2].label -->
“We will figure out how to respond if they notice us.”

<!-- fate:hyperchute/h_june_term.round[1].prompt[2].reply -->
June closes her notebook. “If you have no plan for MERIDIAN, I cannot price this risk at eight percent.”

<!-- fate:hyperchute/h_june_term.round[1].prompt[2].flash -->
Having no answer for MERIDIAN broke June’s first offer.

### h_june_term · choice 1 → h_b_wired
<!-- fate:hyperchute/h_june_term.choice[0].label -->
Take $150k for 8%

<!-- fate:hyperchute/h_june_term.choice[0].result -->
The money lands on Wednesday. You have real cash in the bank now.

### h_june_term · choice 2 → h_b_wired
<!-- fate:hyperchute/h_june_term.choice[1].label -->
Counter at 6%

<!-- fate:hyperchute/h_june_term.choice[1].result -->
She thinks for a second without blinking. “Seven percent, because you asked,” she says. You sign before she can change her mind.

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
Signed customer waivers pile up next to your printer every night. After five early mornings, your test runs have turned into a real delivery service that operates before sunrise.

<!-- fate:hyperchute/h_first_drops_rogue.prose -->
You run all your deliveries at dawn before city inspectors start their shifts. Neighbors and their friends sign waivers printed at the laundromat, and they pay real money for the service. Last night, however, a city van circled your block twice while tracking your airspace.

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
Give Sofia 3% equity and $5,200 a week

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
Nadia Osei writes the tech column that every local investor reads. Her email is short: “Coffee? Off the record?” Below her signature is a link to her recent report on MERIDIAN’s warehouse injuries, which forced a company vice president out of headquarters. A story from her could put HYPERCHUTE in front of every major investor in the city.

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
Your first year ends with real customers, and year two starts moving even faster.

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
The flight certificate arrives by email first, followed by a paper copy in the mail with an official raised seal. You are approved for one flight corridor two hundred feet above ground, and renewal depends on safe operations and clean logs. Your first legal delivery is scheduled for Tuesday morning at Mrs. Delgado’s house, right after she signed the porch-sleeve consent form.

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
Staying independent means tracking every dollar you spend. You write your weekly budget on the whiteboard to see how many paid drops it takes to cover parts, power, and rent. Every week is a simple math test: customer revenue has to grow faster than your expenses. June’s business card stays face up on your workbench in case you ever need outside capital.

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
Give her 2% more equity as a co-founder.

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
Sofia packs up her notes by Friday. MERIDIAN just hired the engineer who built your safety system, and your garage feels exposed immediately.

## h_viral · THE FOUR-MINUTE SAVE [scene · gated]

<!-- fate:hyperchute/h_viral.leadIn -->
Tuesday feels ordinary until 3:12 p.m., when every phone in the garage lights up with the same porch-camera video. The view count climbs by millions while you watch.

<!-- fate:hyperchute/h_viral.prose -->
A man on Forty-First Street collapses, and the city 911 drone is eleven minutes out. Your nearest tube delivers a defibrillator to his porch in four minutes, and the first courier on scene performs CPR. The courier is Rosa, and she agrees to talk to reporters about the rescue. The video passes 40 million views nationwide.

### h_viral · choice 1 → h_b_after_viral
<!-- fate:hyperchute/h_viral.choice[0].label -->
Do the national TV interviews and op-eds yourself.

<!-- fate:hyperchute/h_viral.choice[0].result -->
You do eleven interviews in six days and repeat one simple point about helping real neighborhoods. Forty thousand people join your waitlist.

### h_viral · choice 2 → h_b_after_viral
<!-- fate:hyperchute/h_viral.choice[1].label -->
Send Rosa the courier to do the interviews.

<!-- fate:hyperchute/h_viral.choice[1].result -->
Rosa goes on national TV and tells the story better than any executive could. Viewers trust her immediately, and the response grows even larger.

## h_series_a · THE SERIES A OFFER [scene · gated] — speaker: June Park

<!-- fate:hyperchute/h_series_a.leadIn -->
June schedules a formal meeting a week ahead and sends a written agenda. She brings a partner from Sandhill who has already studied every file in your data room.

<!-- fate:hyperchute/h_series_a.prose -->
The Sandhill partner asks twenty minutes of tough questions, and then June makes the offer. “Two million dollars for twenty percent of the company,” she says. “You get a real board, clear rules, and enough runway to beat MERIDIAN. Take this deal now, because it only comes once.”

### h_series_a · variant 1 (plays when its condition is true)
<!-- fate:hyperchute/h_series_a.vary[0].prose -->
The Sandhill partner packs his laptop and leaves the conference room. June stays behind across the table. “The two million lead offer is gone,” she says plainly. “I can put together a $1.2 million rescue for twenty-six percent, or you stay independent.”

### h_series_a · variant 2 (plays when its condition is true)
<!-- fate:hyperchute/h_series_a.vary[1].prose -->
The Sandhill partner caps his pen and looks at June. “Two million dollars for twenty percent stays on the table, firm,” June tells you. “Fifteen percent is off the table after that discussion. Sign or go alone.”

### h_series_a · negotiation round 1
<!-- fate:hyperchute/h_series_a.round[0].prose -->
The Sandhill partner taps a chart of Chute’s clone service. “They discount every delivery by four dollars. What stops our two million from funding a losing price war?”

#### response 1
<!-- fate:hyperchute/h_series_a.round[0].prompt[0].label -->
“Higher route density cuts our unit cost forty percent.”

<!-- fate:hyperchute/h_series_a.round[0].prompt[0].reply -->
The partner circles one line on your cost sheet and nods. June looks relieved. “Go on,” he says.

<!-- fate:hyperchute/h_series_a.round[0].prompt[0].flash -->
Your unit economics kept Sandhill engaged.

#### response 2
<!-- fate:hyperchute/h_series_a.round[0].prompt[1].label -->
“Local customers prefer our service over a cheap discount.”

<!-- fate:hyperchute/h_series_a.round[0].prompt[1].reply -->
The partner caps his pen. “Customers switch for ninety-nine cents. That answer weakens your valuation.”

<!-- fate:hyperchute/h_series_a.round[0].prompt[1].flash -->
Sandhill pushed back on your brand argument.

#### response 3
<!-- fate:hyperchute/h_series_a.round[0].prompt[2].label -->
“June can walk you through our neighborhood numbers.”

<!-- fate:hyperchute/h_series_a.round[0].prompt[2].reply -->
June jumps in to cover for you, though the partner looks cold. “You need to own your own numbers,” June whispers.

<!-- fate:hyperchute/h_series_a.round[0].prompt[2].flash -->
Passing the question to June hurt your leverage.

#### response 4
<!-- fate:hyperchute/h_series_a.round[0].prompt[3].label -->
“Sofia’s landing software runs twice as fast in crosswinds.”

<!-- fate:hyperchute/h_series_a.round[0].prompt[3].reply -->
The partner checks Sofia’s name on your team list and nods. “Real technical edge. That helps.”

<!-- fate:hyperchute/h_series_a.round[0].prompt[3].flash -->
Sofia’s engineering record boosted your Series A position.

### h_series_a · negotiation round 2
<!-- fate:hyperchute/h_series_a.round[1].prose -->
He turns to your cash burn sheet. “If a city audit drops you to eight weeks of runway, what do you cut first—staff, safety tests, or routes?”

#### response 1
<!-- fate:hyperchute/h_series_a.round[1].prompt[0].label -->
“Never safety. Cut ads, trim weak routes, tell the board.”

<!-- fate:hyperchute/h_series_a.round[1].prompt[0].reply -->
June smiles with real confidence as the partner pushes the clean term sheet forward. “That is a disciplined answer.”

<!-- fate:hyperchute/h_series_a.round[1].prompt[0].flash -->
You held strong in the Sandhill room.

#### response 2
<!-- fate:hyperchute/h_series_a.round[1].prompt[1].label -->
“With two million wired, we will not hit that crunch.”

<!-- fate:hyperchute/h_series_a.round[1].prompt[1].reply -->
The partner shuts his laptop. “Every hardware founder who ran out of cash said that exact line. We are passing on the lead.”

<!-- fate:hyperchute/h_series_a.round[1].prompt[1].flash -->
Sandhill pulled out of the $2M lead check.

#### response 3
<!-- fate:hyperchute/h_series_a.round[1].prompt[2].label -->
“We will decide what to cut if that problem happens.”

<!-- fate:hyperchute/h_series_a.round[1].prompt[2].reply -->
He packs his binder into his bag. “We do not wire two million without a real downside plan. Good luck.”

<!-- fate:hyperchute/h_series_a.round[1].prompt[2].flash -->
Having no downside plan cost you the $2M round.

### h_series_a · choice 1 → h_b_after_a
<!-- fate:hyperchute/h_series_a.choice[0].label -->
Accept $2M for 20% equity.

<!-- fate:hyperchute/h_series_a.choice[0].result -->
The $2 million lands in your account on Friday. By Monday you have a hiring plan, a legal budget, and a board meeting scheduled with outside investors.

### h_series_a · choice 2 → h_b_after_a
<!-- fate:hyperchute/h_series_a.choice[1].label -->
Counter at $2M for 15% equity.

<!-- fate:hyperchute/h_series_a.choice[1].result -->
June pushes back and settles at eighteen percent because you stood your ground. The $2 million arrives in your bank account Friday.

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

## h_board · WHO HOLDS THE GAVEL [scene · gated]

<!-- fate:hyperchute/h_board.leadIn -->
Your lawyers and June’s lawyers trade contract drafts for a full week. Now everyone meets in a conference room at June’s fund to settle who controls the board.

<!-- fate:hyperchute/h_board.prose -->
June left one line blank in the board agreement. Founders who still own at least 55% can claim the deciding vote. Otherwise, an independent director breaks a tie. June wants to hear how you would handle a fight over money.

### h_board · negotiation round 1
<!-- fate:hyperchute/h_board.round[0].prose -->
June taps the term sheet. “My investors just wired the money. Why should a first-time founder keep the deciding board vote?”

#### response 1
<!-- fate:hyperchute/h_board.round[0].prompt[0].label -->
“I built the routes and know this city best.”

<!-- fate:hyperchute/h_board.round[0].prompt[0].reply -->
June nods slowly. “Local knowledge helps. How do we make sure you protect the money?”

<!-- fate:hyperchute/h_board.round[0].prompt[0].flash -->
June respected your direct answer.

#### response 2
<!-- fate:hyperchute/h_board.round[0].prompt[1].label -->
“Two investor seats let you replace me next year.”

<!-- fate:hyperchute/h_board.round[0].prompt[1].reply -->
June leans forward across the table. “We want clear checks on big spending, and we want you running the company.”

<!-- fate:hyperchute/h_board.round[0].prompt[1].flash -->
Your blunt reply made the room tense.

#### response 3
<!-- fate:hyperchute/h_board.round[0].prompt[2].label -->
“Take the seats if that gets this signed.”

<!-- fate:hyperchute/h_board.round[0].prompt[2].reply -->
An investor smiles and marks his pad. June watches you closely. “Never give up control just to finish a meeting.”

<!-- fate:hyperchute/h_board.round[0].prompt[2].flash -->
Giving ground fast weakened your leverage.

#### response 4
<!-- fate:hyperchute/h_board.round[0].prompt[3].label -->
“Tomás drafted a charter that protects your cash.”

<!-- fate:hyperchute/h_board.round[0].prompt[3].reply -->
June reads Tomás’s page and passes it around. “Protective votes on debt and sales, with you keeping operations. That is fair.”

<!-- fate:hyperchute/h_board.round[0].prompt[3].flash -->
Tomás’s draft won over the table.

### h_board · negotiation round 2
<!-- fate:hyperchute/h_board.round[1].prose -->
June sets down her pen. “Say MERIDIAN cuts prices again and we disagree on cutting burn. Who breaks a tie in a real crisis?”

#### response 1
<!-- fate:hyperchute/h_board.round[1].prompt[0].label -->
“Give the deciding vote to a trusted independent.”

<!-- fate:hyperchute/h_board.round[1].prompt[0].reply -->
June nods once. “A neutral third seat forces both of us to make a real case with real numbers.”

<!-- fate:hyperchute/h_board.round[1].prompt[0].flash -->
June liked your focus on a fair tiebreaker.

#### response 2
<!-- fate:hyperchute/h_board.round[1].prompt[1].label -->
“The CEO decides, and the board reviews monthly numbers.”

<!-- fate:hyperchute/h_board.round[1].prompt[1].reply -->
“Fast calls matter in a price war,” June says. “Just remember you answer for those monthly numbers if they miss.”

<!-- fate:hyperchute/h_board.round[1].prompt[1].flash -->
You made a strong case for CEO authority.

#### response 3
<!-- fate:hyperchute/h_board.round[1].prompt[2].label -->
“We will figure that out when a crisis hits.”

<!-- fate:hyperchute/h_board.round[1].prompt[2].reply -->
June shakes her head. “Board fights always start when cash gets low. Hoping for peace is a bad plan.”

<!-- fate:hyperchute/h_board.round[1].prompt[2].flash -->
Dodging the tiebreaker cost you credibility.

### h_board · choice 1
<!-- fate:hyperchute/h_board.choice[0].label -->
Keep the deciding vote as founder.

<!-- fate:hyperchute/h_board.choice[0].result -->
You keep control of the board. June backs your decisions twice during the first year, and on the third major vote she votes against you.

### h_board · choice 2
<!-- fate:hyperchute/h_board.choice[1].label -->
Split control evenly with one shared independent.

<!-- fate:hyperchute/h_board.choice[1].result -->
When you and June disagree, the independent director gets the deciding vote. You pick a retired ferry captain who keeps every meeting short and honest.

## h_bridge_pre_act3 · EIGHTEEN MONTHS OF PRICE WAR [cutscene · gated]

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
The offer letter goes into a drawer, though its message stays clear. MERIDIAN is now trying to weaken your company by hiring away your key people one by one. Somewhere in their corporate offices, recruiters keep an updated list of everyone working in your garage. From now on, keeping your team is just as important as keeping your customers.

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
The wire from June’s group changes how the company operates right away. Your rough hiring notes turn into formal plans with real start dates. A calendar invite lands in your inbox titled BOARD MEETING, the first major meeting at Hyperchute that someone else scheduled. June’s messages get shorter and more direct, and outside eyes now watch every big call you make.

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

### h_accident · choice 1
<!-- fate:hyperchute/h_accident.choice[0].label -->
Ground the fleet and release the fault report.

<!-- fate:hyperchute/h_accident.choice[0].result -->
You ground every shuttle immediately and publish the full technical fault report. Your lawyer warns it creates legal risk, while city officials praise you for acting responsibly.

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
The crash is now national news, with cable channels looping the porch video and a senator mentioning Hyperchute during a press conference. In the middle of the noise, Nadia sends an urgent message.

<!-- fate:hyperchute/h_press_storm.prose -->
Nadia’s email says two words: “Coffee. Now.” Someone inside the corridors office leaked her the early investigation draft, and she goes to print in forty-eight hours. “I would rather get your side directly,” she says. “Either way, I am publishing this story.”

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
Sofia listens quietly and then starts packing her tools. Her final software commit leaves a brief note for whoever takes over her code.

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
Testify yourself and present the version-ten fix.

<!-- fate:hyperchute/h_suspension.choice[0].result -->
You testify for eleven minutes and give every commissioner a copy of your fault report. The board still votes 4–1 for a ninety-day suspension, though the dissenting commissioner praises your honesty on the record.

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
The company cannot cover another week of bills. Your own wallet holds fifteen dollars, the garage electric meter needs coins, and you still have to eat.

<!-- fate:hyperchute/h_last_fifteen.prose -->
You lay the fifteen dollars on the workbench and do the math. That cash buys either one week of electricity for the garage or one week of groceries for yourself. The shuttle needs power on the bench, and you need food. You stand there holding the money while trying to pick which one comes first.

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
People with comfortable savings call credit card debt reckless, while founders facing payroll on Friday understand the trap. The deal is simple and harsh. You can pull twenty-five thousand dollars across all three cards at terrible interest rates, and it is the only money available today.

### h_plastic · choice 1
<!-- fate:hyperchute/h_plastic.choice[0].label -->
Max out all three credit cards for $25,000.

<!-- fate:hyperchute/h_plastic.choice[0].result -->
Three card charges ruin your personal credit score and keep the company alive. High interest charges start piling up immediately, and you tape the maxed-out cards to the garage wall so you never forget the cost.

### h_plastic · choice 2
<!-- fate:hyperchute/h_plastic.choice[1].label -->
Cut up the cards and refuse the debt.

<!-- fate:hyperchute/h_plastic.choice[1].result -->
You cut all three cards in half with scissors and throw them in the trash. Your cash shortage stays just as bad, though at least you are not buried in personal credit card debt.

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
You post two job openings before leaving the shop. His signature is on the contract, witnesses watched him sign, and you assume the money is guaranteed.

### h_ghost_check · choice 2
<!-- fate:hyperchute/h_ghost_check.choice[1].label -->
File the papers and wait for the wire.

<!-- fate:hyperchute/h_ghost_check.choice[1].result -->
You lock the signed paperwork in a folder and refuse to hire anyone until the cash lands in your account. You scrawl a reminder across the folder in red ink. CELEBRATE AFTER THE WIRE CLEARS.

## h_ghost_dies_spent · THE CANCELED WIRE [scene · gated]

<!-- fate:hyperchute/h_ghost_dies_spent.leadIn -->
Elliot Vance’s two-hundred-and-fifty-thousand-dollar wire is now three weeks late. In week one, his office said legal was reviewing it. In week two, they stopped replying. In week three, his assistant sent one stiff line promising a call.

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
Both hires start Monday without knowing how close you came to letting them go. Priya finds out anyway and quietly respects your choice. Her very next introduction is to an investor who actually wires money on time.

## h_ghost_dies_clean · THE CANCELED WIRE [scene · gated]

<!-- fate:hyperchute/h_ghost_dies_clean.leadIn -->
Elliot Vance’s two-hundred-and-fifty-thousand-dollar wire is three weeks late. After a week of legal excuses and a week of silence, a call comes in from a personal phone number outside ATLAS.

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
Take three weeks off on doctor’s orders

<!-- fate:hyperchute/h_burnout.choice[0].result -->
The company keeps running for three weeks without you, which is humbling and reassuring at the same time. You return rested and immediately write down every key process so it is no longer trapped in your head.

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
You spend four years vesting inside the company that bought you out. You have a nice office with your name on the door and no window. You watch MERIDIAN shelve your plans for the neighborhood and call it cost control. In the fourth winter, you walk past your old prototype locked in a lobby display case. Your non-compete expired in June. You call June Park that night, and she answers on the first ring. “There you are,” she says. “What took you so long?”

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
Five years pass with three promotions and your own division. You are very good at running a huge corporation, which bothers you more than you admit. In April, the company quietly shuts down the old Flats routes, and you sign the press release because it is your job. Late at night, you still open a private folder of projects you want to build on your own. Your non-compete ends on a Tuesday, and you show up at June’s door on Wednesday.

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
Make June your third founder and CFO

<!-- fate:teleport/t_june_condition.choice[0].result -->
She lets out a long breath and smiles. By Friday she has a desk in the hangar, a working payroll system, and a weekly spreadsheet titled WAYS WE DIE that she sends to all three founders.

### t_june_condition · choice 2 → t_b_warroom
<!-- fate:teleport/t_june_condition.choice[1].label -->
Take her money and keep her an angel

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
Omid argues for Mars first. “The Moon is just a demo. Mars is the real mission. A four-to-twenty-four-minute signal delay is a problem worth a lifetime.” He originally designed the relay chain for Mars, and everyone in space knows it. The budget charts on the wall tell a harder truth. Mars is ten years and a billion dollars away. The Moon already has bases, contracts, tourists, and a 2.6-second delay you can sell today. June says it plainly: “Mars is a dream. The Moon is a real business.” Omid looks at you. “You break the tie,” he says quietly. “Make the call.”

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
The decision holds, and the wall map is redrawn around the Moon. The company plan is simpler now: relay satellites in lunar orbit, robot bodies at the south pole, and a control chair on Earth. Every few days another company’s rocket launches down the coast while your rent and payroll bills keep arriving. Next, TELEPORT needs robot hardware tough enough to work in space. The best machinist you know runs his shop an hour north in Fresno.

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
Throw a hangar dinner for the team tonight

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
The demo is built to be simple. A visitor sits in the control chair and moves their arm. At the distant test yard, the robot arm moves 2.6 seconds later on the screen. Everyone in the crowd can see the lag. Most remote-robot demos try to disguise that pause, and the audience is waiting to see how you handle it.

### t_expo_demo · choice 1 → t_expo_checks
<!-- fate:teleport/t_expo_demo.choice[0].label -->
Call out the 2.6-second delay out loud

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
Close Salazar, Vance, and Hale all tonight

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
You bring out a manager, show Salazar’s signed letter as proof your company is real, and use what is left of your voice to negotiate. The manager agrees to invoice you later. You spend the weekend calling the expo organizers until they apply your prepaid room deposit to the bill.

## t_hale_terms · THE MODEL’S OFFER [scene · gated] — speaker: Conrad Hale

<!-- fate:teleport/t_hale_terms.leadIn -->
Vance’s $400,000 wire clears, and the Verge pilot is turning into a contract. Then ALEPH sends a Series A term sheet along with an AI analysis of your company.

<!-- fate:teleport/t_hale_terms.prose -->
Conrad Hale sits across from you in a borrowed conference room and points to the numbers. ALEPH is offering $2.5 million at a fair valuation. The catch sits in clause 8(c): Hale gets one board seat, and ALEPH gets the right to pick the fifth independent director when the board expands. Whoever picks that fifth seat can control any tie vote later. “Our model insists on clean board control,” Hale says. “It set those terms after reading every file you ever signed.”

### t_hale_terms · variant 1 (plays when its condition is true)
<!-- fate:teleport/t_hale_terms.vary[0].prose -->
Hale closes his tablet and leaves the standard term sheet between you. “ALEPH will not concede clause 8(c) after that conversation,” he says calmly. “Take the $2.5 million as written, or grow on revenue without us.”

### t_hale_terms · variant 2 (plays when its condition is true)
<!-- fate:teleport/t_hale_terms.vary[1].prose -->
Hale checks a brief update on his tablet and looks up with genuine surprise. “The model updated its governance weight,” he says. “You earned the right to keep the fifth board seat if you want to take the $2.5 million.”

### t_hale_terms · negotiation round 1
<!-- fate:teleport/t_hale_terms.round[0].prose -->
Hale taps clause 8(c) on the term sheet. “ALEPH never alters its governance template. Why should your startup get our first exception?”

#### response 1
<!-- fate:teleport/t_hale_terms.round[0].prompt[0].label -->
“Your model cannot run a lunar base when hardware breaks.”

<!-- fate:teleport/t_hale_terms.round[0].prompt[0].reply -->
Hale pauses with a slight nod. “Direct and accurate. The model tracks founders who speak plainly.”

<!-- fate:teleport/t_hale_terms.round[0].prompt[0].flash -->
Hale respected your pushback on clause 8(c).

#### response 2
<!-- fate:teleport/t_hale_terms.round[0].prompt[1].label -->
“Let us run the board and we will double your return.”

<!-- fate:teleport/t_hale_terms.round[0].prompt[1].reply -->
“Every founder promises double returns,” Hale replies evenly. “Our model prices control, not optimism.”

<!-- fate:teleport/t_hale_terms.round[0].prompt[1].flash -->
Hale brushed off the return promise.

#### response 3
<!-- fate:teleport/t_hale_terms.round[0].prompt[2].label -->
“We need the cash fast so we can start building.”

<!-- fate:teleport/t_hale_terms.round[0].prompt[2].reply -->
“Then signing our standard paperwork is the fastest path,” Hale says, sliding the pen toward you.

<!-- fate:teleport/t_hale_terms.round[0].prompt[2].flash -->
Showing urgency handed Hale the advantage.

#### response 4
<!-- fate:teleport/t_hale_terms.round[0].prompt[3].label -->
“Salazar signed for me on a crate, not for a fund.”

<!-- fate:teleport/t_hale_terms.round[0].prompt[3].reply -->
Hale glances at the signed Verge letter in his binder. “Salazar only signs for operators he trusts. Fair point.”

<!-- fate:teleport/t_hale_terms.round[0].prompt[3].flash -->
Salazar’s signed pilot gave you real leverage.

### t_hale_terms · negotiation round 2
<!-- fate:teleport/t_hale_terms.round[1].prose -->
Hale checks his notes. “If you and Omid split over strategy next year, who breaks a deadlocked board without an investor seat?”

#### response 1
<!-- fate:teleport/t_hale_terms.round[1].prompt[0].label -->
“A real industry operator we agree on, not a fund proxy.”

<!-- fate:teleport/t_hale_terms.round[1].prompt[0].reply -->
Hale taps the table once. “An independent operator with real accountability. That is a case I can take back to the model.”

<!-- fate:teleport/t_hale_terms.round[1].prompt[0].flash -->
You made a strong governance case to ALEPH.

#### response 2
<!-- fate:teleport/t_hale_terms.round[1].prompt[1].label -->
“Omid and I will handle our own disagreements privately.”

<!-- fate:teleport/t_hale_terms.round[1].prompt[1].reply -->
“Cofounders always believe that in year one,” Hale says mildly. “Our model has seen too many splits.”

<!-- fate:teleport/t_hale_terms.round[1].prompt[1].flash -->
Hale doubted informal cofounder promises.

#### response 3
<!-- fate:teleport/t_hale_terms.round[1].prompt[2].label -->
“We can worry about the fifth seat after Series B.”

<!-- fate:teleport/t_hale_terms.round[1].prompt[2].reply -->
Hale closes the binder. “Deferring governance until a crisis is exactly why ALEPH keeps clause 8(c).”

<!-- fate:teleport/t_hale_terms.round[1].prompt[2].flash -->
Putting off governance locked clause 8(c).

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
Your ninety-day pilot at Shackleton Verge finishes with zero excuses. Commander Salazar sends a short review — “Your robots showed up every shift” — and an offer for a real contract.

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

## t_indep_seat · THE FIFTH CHAIR [scene · gated]

<!-- fate:teleport/t_indep_seat.leadIn -->
The board expands to five seats this year. You and Omid have one each. ALEPH holds a third, and a finance director holds the fourth. The independent director you pick today could break a tie.

<!-- fate:teleport/t_indep_seat.prose -->
Two candidates are on the table. Priya Raghavan spent nineteen years in logistics, survived two bankruptcies, and asks sharper questions than any investor. ALEPH’s pick is a former aerospace CFO whose background file notes he voted with investors in 94 percent of split board votes. Conrad Hale presents him calmly. “Our model prefers him,” Hale says. “I want him in that seat.” The clause you signed at Series A decides who gets the final say.

### t_indep_seat · variant 1 (plays when its condition is true)
<!-- fate:teleport/t_indep_seat.vary[0].prose -->
Hale folds his hands and nods across the boardroom table. “You made a serious case for an independent operator,” he says evenly. “Now put your decision on the minutes.”

### t_indep_seat · variant 2 (plays when its condition is true)
<!-- fate:teleport/t_indep_seat.vary[1].prose -->
Hale slides his nominee’s file back to the center of the table. “ALEPH’s position is firm,” he says quietly. “We still want our candidate, and the $250,000 bonus is yours if you agree.”

### t_indep_seat · negotiation round 1
<!-- fate:teleport/t_indep_seat.round[0].prose -->
Hale slides his nominee’s bio across the table. “Twenty years in aerospace finance and clean audits. Why pass on him for Priya?”

#### response 1
<!-- fate:teleport/t_indep_seat.round[0].prompt[0].label -->
“He voted with investors ninety-four percent of the time.”

<!-- fate:teleport/t_indep_seat.round[0].prompt[0].reply -->
Hale pauses for a beat. “You read page two of our own packet. Most founders stop at the resume.”

<!-- fate:teleport/t_indep_seat.round[0].prompt[0].flash -->
Calling out the 94% stat put Hale on defense.

#### response 2
<!-- fate:teleport/t_indep_seat.round[0].prompt[1].label -->
“Priya asks practical questions and understands operations.”

<!-- fate:teleport/t_indep_seat.round[0].prompt[1].reply -->
“Operational advice helps,” Hale says calmly. “Board governance still needs financial discipline.”

<!-- fate:teleport/t_indep_seat.round[0].prompt[1].flash -->
Hale heard your point and held his line.

#### response 3
<!-- fate:teleport/t_indep_seat.round[0].prompt[2].label -->
“I do not want another finance executive on our board.”

<!-- fate:teleport/t_indep_seat.round[0].prompt[2].reply -->
“Dismissing financial oversight raises red flags in our risk model,” Hale replies smoothly.

<!-- fate:teleport/t_indep_seat.round[0].prompt[2].flash -->
ALEPH logged your pushback against oversight.

#### response 4
<!-- fate:teleport/t_indep_seat.round[0].prompt[3].label -->
“I met Priya at Hyperchute. She questioned every assumption.”

<!-- fate:teleport/t_indep_seat.round[0].prompt[3].reply -->
Hale notes that in his margin. “So you already know she will challenge you. That carries weight.”

<!-- fate:teleport/t_indep_seat.round[0].prompt[3].flash -->
Priya’s record strengthened your hand.

### t_indep_seat · negotiation round 2
<!-- fate:teleport/t_indep_seat.round[1].prose -->
Hale lowers his voice. “If you force Priya onto this board against ALEPH’s recommendation, the fund will remember that on every future vote.”

#### response 1
<!-- fate:teleport/t_indep_seat.round[1].prompt[0].label -->
“An independent seat should stay independent from both of us.”

<!-- fate:teleport/t_indep_seat.round[1].prompt[0].reply -->
“Fair principle,” Hale answers quietly. “Now let us see which signature goes into the minutes.”

<!-- fate:teleport/t_indep_seat.round[1].prompt[0].flash -->
Hale respected your stand on independence.

#### response 2
<!-- fate:teleport/t_indep_seat.round[1].prompt[1].label -->
“I am sticking to the Series A terms we signed.”

<!-- fate:teleport/t_indep_seat.round[1].prompt[1].reply -->
Hale nods once. “Contracts work both ways. Make your call.”

<!-- fate:teleport/t_indep_seat.round[1].prompt[1].flash -->
You anchored the room on the contract.

#### response 3
<!-- fate:teleport/t_indep_seat.round[1].prompt[2].label -->
“Maybe keeping peace on the board is worth more right now.”

<!-- fate:teleport/t_indep_seat.round[1].prompt[2].reply -->
Hale smiles slightly. “Our alignment bonus is ready whenever you want to sign.”

<!-- fate:teleport/t_indep_seat.round[1].prompt[2].flash -->
Hale sensed you were ready to compromise.

### t_indep_seat · choice 1
<!-- fate:teleport/t_indep_seat.choice[0].label -->
Use your Series A clause to seat Priya

<!-- fate:teleport/t_indep_seat.choice[0].result -->
You invoke the board clause you won at Series A, and Priya joins with a thin paper folder and no laptop. Her first move as a director is asking for raw operations data before anyone polishes it for slides. Hale watches closely and takes notes.

### t_indep_seat · choice 2
<!-- fate:teleport/t_indep_seat.choice[1].label -->
Fight Hale and force Priya onto the board

<!-- fate:teleport/t_indep_seat.choice[1].result -->
You ask Priya to make her case directly to the fund. Three weeks of letters and one angry phone call later, ALEPH agrees to nominate her and logs the fight in your permanent file.

### t_indep_seat · choice 3
<!-- fate:teleport/t_indep_seat.choice[2].label -->
Accept ALEPH’s candidate to keep the peace

<!-- fate:teleport/t_indep_seat.choice[2].result -->
The former CFO joins with a polite handshake, and ALEPH wires an extra $250,000 bonus for board alignment. Board meetings become smooth and half an hour shorter, and you have just handed investors a reliable tie-breaking vote.

## t_aleph_asks · THE DATA ROOM [scene · gated] — speaker: ALEPH

<!-- fate:teleport/t_aleph_asks.leadIn -->
ALEPH skips friendly check-in calls and sends the same monthly data request instead. This month Conrad Hale adds a short note: “The model noticed a gap between your pitch and your flight logs.”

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
Revenue drops right away, and Hale calls from ALEPH to question the decision. You put the 2.61 counter on the home page, and Omid gets back to work in the corner office.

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
Your father dies eleven days after your visit. He leaves you a shoebox full of clippings from every company you started, topped with a short note in his handwriting.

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
Soon after the funeral, a board meeting appears on your calendar that you did not schedule. The sole agenda item is EXECUTIVE LEADERSHIP REVIEW, and Conrad Hale asks to meet you alone the night before.

<!-- fate:teleport/t_coup_move.prose -->
Hale meets you at a quiet restaurant and pushes a single printed page across the table. It is an ALEPH memo stamped at 4 a.m. LEADERSHIP VARIANCE EXCEEDS MODEL TOLERANCE. FOUNDER DECISION DELAY UP 340 PERCENT OVER TRAILING QUARTER. RECOMMEND TRANSITION TO PROFESSIONAL MANAGEMENT. The software tracked how long you took to answer messages during your father’s illness and flagged it as poor performance. “The model has no idea what a father is,” Hale says. “I entered the reason, and it kept the recommendation anyway.” He folds his hands on the table. “The removal motion is ready. Several directors are open to voting yes tomorrow morning. Board votes come down to seats, and tomorrow you find out how solid your board really is.”

### t_coup_move · negotiation round 1
<!-- fate:teleport/t_coup_move.round[0].prose -->
Hale taps the ALEPH memo. “The fund wants to replace you as CEO tomorrow. Lose the vote, and removal hits the public record as cause. What is your plan?”

#### response 1
<!-- fate:teleport/t_coup_move.round[0].prompt[0].label -->
“My father died and your model timed it.”

<!-- fate:teleport/t_coup_move.round[0].prompt[0].reply -->
Hale looks down for a second. “I know. At nine tomorrow the fund still votes by the numbers, so bring board seats.”

<!-- fate:teleport/t_coup_move.round[0].prompt[0].flash -->
Hale paused and took your point seriously.

#### response 2
<!-- fate:teleport/t_coup_move.round[0].prompt[1].label -->
“Nobody takes my job without a board vote.”

<!-- fate:teleport/t_coup_move.round[0].prompt[1].reply -->
Hale sits back with a faint nod. “Good. Make sure you know where every seat stands before nine in the morning.”

<!-- fate:teleport/t_coup_move.round[0].prompt[1].flash -->
Hale respected your refusal to back down.

#### response 3
<!-- fate:teleport/t_coup_move.round[0].prompt[2].label -->
Fold the memo and say nothing.

<!-- fate:teleport/t_coup_move.round[0].prompt[2].reply -->
“Staying quiet can help in a price negotiation,” Hale says. “It will not stop a printed removal motion tomorrow.”

<!-- fate:teleport/t_coup_move.round[0].prompt[2].flash -->
Hale saw hesitation and pressed harder.

#### response 4
<!-- fate:teleport/t_coup_move.round[0].prompt[3].label -->
“Omid is on this board and backs me.”

<!-- fate:teleport/t_coup_move.round[0].prompt[3].reply -->
Hale nods once. “ALEPH rated Farrokh’s loyalty high in its forecast. That makes tomorrow’s count very close.”

<!-- fate:teleport/t_coup_move.round[0].prompt[3].flash -->
Hale acknowledged Omid’s support.

### t_coup_move · negotiation round 2
<!-- fate:teleport/t_coup_move.round[1].prose -->
Hale checks his tablet. “ALEPH expects to win tomorrow’s vote. Fight in front of the full room and reporters hear within an hour. Do you want a public fight?”

#### response 1
<!-- fate:teleport/t_coup_move.round[1].prompt[0].label -->
“Put your name on the vote in public.”

<!-- fate:teleport/t_coup_move.round[1].prompt[0].reply -->
“Fair enough,” Hale says. “If the fund wants you out, the directors will have to say it out loud to your face.”

<!-- fate:teleport/t_coup_move.round[1].prompt[0].flash -->
You forced Hale to own the vote openly.

#### response 2
<!-- fate:teleport/t_coup_move.round[1].prompt[1].label -->
“Tell me what the chairman deal looks like.”

<!-- fate:teleport/t_coup_move.round[1].prompt[1].reply -->
“You keep your equity, an office, and the executive chairman title,” Hale says. “A hired CEO runs daily operations starting Monday.”

<!-- fate:teleport/t_coup_move.round[1].prompt[1].flash -->
Hale put the chairman offer on the table.

#### response 3
<!-- fate:teleport/t_coup_move.round[1].prompt[2].label -->
“Your model is wrong about this board.”

<!-- fate:teleport/t_coup_move.round[1].prompt[2].reply -->
“It has been wrong before,” Hale says quietly. “We will see at nine o’clock whether your allies actually show up.”

<!-- fate:teleport/t_coup_move.round[1].prompt[2].flash -->
Hale took the seat count seriously.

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
The board vote starts at nine tomorrow morning. Your phone sits on the desk in front of you, and you have time for one last call.

<!-- fate:teleport/t_coup_vote.prose -->
You already checked the seat count twice in the parking lot. You need two allies beside your own vote. June can back you from the finance seat. Omid and Priya can help if they hold seats and stand with you. Even Hale has to follow ALEPH’s final instructions, and that model remembers every report you sent. Tonight you decide how to spend your last few hours before the meeting.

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
You cancel the IPO filing eleven days before the listing date, eating a massive bill in legal and banking fees that your CFO refuses to read aloud. The press release gives a vague explanation about market timing, while the people closest to you know the real reason. You refuse to take the company public on a lie.

## t_commons · THE OPEN STANDARD [scene · gated]

<!-- fate:teleport/t_commons.leadIn -->
A printed letter arrives at the hangar signed by four space agencies and eleven research stations. They want to make your cascade protocol the open standard for remote presence beyond Earth, and a familiar handwritten note is clipped to the back.

<!-- fate:teleport/t_commons.prose -->
The agencies want the cascade protocol managed by an open standards body so every station and contractor can rely on it safely. Agreeing means giving away your core advantage, including the handover patents and timing math, so TELEPORT becomes just one builder among many. Any banker would tell you that you are giving away a fortune. The handwritten note clipped to the letter makes the opposite case, arguing that open rules mean the system gets built right everywhere. It is signed with the same number its author always uses: 2.61.

### t_commons · choice 1
<!-- fate:teleport/t_commons.choice[0].label -->
Donate the cascade as an open standard.

<!-- fate:teleport/t_commons.choice[0].result -->
You hold the signing ceremony right in the hangar. Representatives from four space agencies, eleven research stations, and the standards body sign the open protocol into public use. The author of the note shows up late carrying his own lawn chair and sits in the back to watch his math become public.

### t_commons · choice 2
<!-- fate:teleport/t_commons.choice[1].label -->
Keep the patents and license the system.

<!-- fate:teleport/t_commons.choice[1].result -->
You keep the patents and offer a commercial license with fair rates. The space agencies sign the agreement because they need working hardware right now, even if they are disappointed. You fold the handwritten note and put it away in your desk drawer.

## t_endgame · WHAT COMES NEXT [scene · gated]

<!-- fate:teleport/t_endgame.leadIn -->
TELEPORT is nearly three years old. At the next meeting, the board wants a decision about the future of the company.

<!-- fate:teleport/t_endgame.prose -->
HALCYON has sent a fresh offer to buy the company. Beside it sits the wind-down plan the finance office prepared at your request, showing how to pay every debt, return capital, and deorbit the satellites safely. The standards body can still take over the relay patents if your company kept the signal honest and published the full investigation. The board waits for your answer.

### t_endgame · variant 1 (plays when its condition is true)
<!-- fate:teleport/t_endgame.vary[0].prose -->
HALCYON has sent a fresh offer to buy the company. Beside it sits the wind-down plan June prepared at your request, showing how to pay every debt, return capital, and deorbit the satellites safely. The standards body can still take over the relay patents if your company kept the signal honest and published the full investigation. The board waits for your answer.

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
You transfer the cascade protocol to the public standards body and step down from running the company. The business closes its books cleanly, while the open technical rules you built stay in use across space.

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
Take June’s $900,000 down round for 8% equity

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
Take three full weeks off to recover

<!-- fate:teleport/t_burnout.choice[0].result -->
You hand off daily decisions and stay off your phone for three weeks. When you get back, the company is still running smoothly without you. Learning that the team can handle things on its own helps you almost as much as the rest.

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
You play the test video in private rooms for selected investors, one meeting at a time. Every room goes quiet once they see the cable works. A project this big leaks eventually, and keeping it private buys you nine quiet weeks.

## s_b_famous · THE WORD ELEVATOR [bridge]

<!-- fate:skyline/s_b_famous.prose -->
Analysts start putting a price on the space elevator. HALCYON’s stock drops four percent in a day. June Park calls on Sunday and laughs for ten seconds before saying hello. “I hear you found a taller building for your delivery line.” Government offices around the world open files on your company. Nobody underestimates you anymore.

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
Take $140M from the venture syndicate.

<!-- fate:skyline/s_series_a.choice[0].result -->
The syndicate closes in three weeks. June organized half the group from her kitchen and takes the lead board seat. You put the Aurelia card in your desk drawer, knowing Sheikh Rashid will reach out again.

### s_series_a · choice 2 → s_rashid_tea
<!-- fate:skyline/s_series_a.choice[1].label -->
Take $140M and meet Sheikh Rashid.

<!-- fate:skyline/s_series_a.choice[1].result -->
You close the $140 million syndicate round and accept Sheikh Rashid’s invitation for tea. When a $900 billion sovereign fund asks to talk, you want to hear their plans directly.

### s_series_a · choice 3 → s_b_funded
<!-- fate:skyline/s_series_a.choice[2].label -->
Take $180M from the aerospace giants.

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
“The board wants the cable done in three years,” Anders says by the derrick. “Safe engineering takes five.” He opens his tablet and shows you two schedules side by side. “I know how to finish in three years. You cut backup layers, run fewer tests, and rush the checklist. Engineers who build that way end up with accidents.” The fast plan frees up $100 million now and saves two years on paper. The five-year plan keeps his full safety margin circled in red at the bottom, giving the cable extra strength for bad storms. “My job is to set the safety margins. Pick the plan, and I will build it as well as I can. Only the five-year plan is truly safe.”

### s_anders_margin · choice 1
<!-- fate:skyline/s_anders_margin.choice[0].label -->
Keep the five-year safety margin.

<!-- fate:skyline/s_anders_margin.choice[0].result -->
The board pushes back at first, until Anders walks them through the failure math in person and ends the debate. You lose two years on the schedule and keep the full safety reserve. On his way out, Anders claps your shoulder once and nods.

### s_anders_margin · choice 2
<!-- fate:skyline/s_anders_margin.choice[1].label -->
Rush the lower cable, keep margins up high.

<!-- fate:skyline/s_anders_margin.choice[1].result -->
Anders accepts the compromise professionally and hands you a formal memo. The document lists every lower section with thinner margins and states clearly that he objects. “Put this in the permanent record,” he says, and you file it.

### s_anders_margin · choice 3
<!-- fate:skyline/s_anders_margin.choice[2].label -->
Take the fast three-year plan.

<!-- fate:skyline/s_anders_margin.choice[2].result -->
The board applauds the $100 million boost to your budget and the faster delivery date. Anders keeps his word and works around the clock on the shorter schedule. He stops joking with the crew, and his meetings with you become strictly about numbers.

## s_aurelia_b · SIX HUNDRED MILLION [scene · gated] — speaker: Sheikh Rashid al-Mansour

<!-- fate:skyline/s_aurelia_b.leadIn -->
You need $390 million up front for cable, anchors, and shipyards. You are raising $600 million so you can cover the build and still make payroll. Only governments, sovereign wealth funds, and giants like ALEPH write checks that large, and Sheikh Rashid arrives first with Katarina Volkov.

<!-- fate:skyline/s_aurelia_b.prose -->
Rashid handles the vision while Volkov lays out the paperwork in neat rows. “Six hundred million dollars,” Volkov says. “Fourteen percent equity, generous timelines, and one board seat for the Sheikh with no board control.” The terms look cleaner than any venture deal you have seen. Then Mateo points to a short paragraph at the bottom of page nine: Aurelia gets first option to host your anchor operations inside any special economic zone it administers. Mateo writes one word on his notepad and angles it toward you: TERRITORY?

### s_aurelia_b · variant 1 (plays when its condition is true)
<!-- fate:skyline/s_aurelia_b.vary[0].prose -->
Volkov caps her pen and slides the original agreement back across the table. “The territory clause stays non-negotiable,” she says evenly. “Sign the $600 million deal as written, or raise less money from ordinary funds.”

### s_aurelia_b · variant 2 (plays when its condition is true)
<!-- fate:skyline/s_aurelia_b.vary[1].prose -->
Sheikh Rashid laughs softly and picks up his fountain pen while Volkov watches closely. “You caught page nine and stood your ground,” Rashid says. “Tell me to strike the territory clause, and the $600 million still wires clean.”

### s_aurelia_b · negotiation round 1
<!-- fate:skyline/s_aurelia_b.round[0].prose -->
Katarina Volkov taps page nine. “Our sovereign charter requires a host-port option on infrastructure deals above five hundred million. Why should we cut it?”

#### response 1
<!-- fate:skyline/s_aurelia_b.round[0].prompt[0].label -->
“If one country controls our port, other nations block us.”

<!-- fate:skyline/s_aurelia_b.round[0].prompt[0].reply -->
Rashid nods appreciatively while Volkov writes a crisp line in her notebook. “Neutral access protects our return too,” Rashid admits.

<!-- fate:skyline/s_aurelia_b.round[0].prompt[0].flash -->
Your geopolitical argument landed with Rashid.

#### response 2
<!-- fate:skyline/s_aurelia_b.round[0].prompt[1].label -->
“We need full freedom to pick the safest ocean site.”

<!-- fate:skyline/s_aurelia_b.round[0].prompt[1].reply -->
“You still choose the engineering site,” Volkov replies smoothly. “Our clause only governs port administration.”

<!-- fate:skyline/s_aurelia_b.round[0].prompt[1].flash -->
Volkov defended the legal wording smoothly.

#### response 3
<!-- fate:skyline/s_aurelia_b.round[0].prompt[2].label -->
“Why does an investment fund need legal territory at all?”

<!-- fate:skyline/s_aurelia_b.round[0].prompt[2].reply -->
Volkov’s expression stays cool. “Because sovereign funds protect national interests, not just quarterly spreadsheets.”

<!-- fate:skyline/s_aurelia_b.round[0].prompt[2].flash -->
Volkov held firm on Aurelia’s terms.

#### response 4
<!-- fate:skyline/s_aurelia_b.round[0].prompt[3].label -->
“MERIDIAN already runs our port network across forty countries.”

<!-- fate:skyline/s_aurelia_b.round[0].prompt[3].reply -->
Volkov glances up sharply. “Existing global freight contracts reduce our leverage here,” she tells Rashid quietly.

<!-- fate:skyline/s_aurelia_b.round[0].prompt[3].flash -->
Your alliance with Marcus weakened Volkov’s hand.

### s_aurelia_b · negotiation round 2
<!-- fate:skyline/s_aurelia_b.round[1].prose -->
Rashid sets down his pen. “Six hundred million clears in one wire today. Venture funds take four months for half that. Is page nine worth delaying the build?”

#### response 1
<!-- fate:skyline/s_aurelia_b.round[1].prompt[0].label -->
“Yes. Cut the clause, or I raise the money slower.”

<!-- fate:skyline/s_aurelia_b.round[1].prompt[0].reply -->
Rashid smiles genuinely. “A founder willing to walk away from six hundred million is rare.”

<!-- fate:skyline/s_aurelia_b.round[1].prompt[0].flash -->
Walking-away discipline earned Rashid’s respect.

#### response 2
<!-- fate:skyline/s_aurelia_b.round[1].prompt[1].label -->
“Limit the clause to port logistics, never legal control.”

<!-- fate:skyline/s_aurelia_b.round[1].prompt[1].reply -->
“Our lawyers spent three months drafting that paragraph,” Volkov cuts in. “It stays whole or goes whole.”

<!-- fate:skyline/s_aurelia_b.round[1].prompt[1].flash -->
Volkov refused a partial rewrite.

#### response 3
<!-- fate:skyline/s_aurelia_b.round[1].prompt[2].label -->
“We cannot afford a four-month construction delay right now.”

<!-- fate:skyline/s_aurelia_b.round[1].prompt[2].reply -->
Volkov slides the unedited agreement back to you. “Then we have a standard closing ready for your signature.”

<!-- fate:skyline/s_aurelia_b.round[1].prompt[2].flash -->
Admitting time pressure locked the territory clause.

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
Refuse Aurelia and raise $350M. Spend $40M of your cash.

<!-- fate:skyline/s_aurelia_b.choice[2].result -->
June’s group of venture funds pulls together $350 million after weeks of negotiations. You have less cash and a slower build, with no sovereign strings attached. Rashid stays warm when you decline and tells you his offer stays open. Volkov shuts her notebook without writing a single line.

## s_b_sovereign · THE BUYING SPREE [bridge]

<!-- fate:skyline/s_b_sovereign.prose -->
The shipyards send their first invoice and wait for your $390 million payment to start the build. Meanwhile, Aurelia keeps buying assets. Over the next six months the fund purchases a container port in Sri Lanka, a deep-sea mining fleet, and two undersea fiber operators. Then Mateo flags one more purchase in red ink: Aurelia quietly bought Kiribela’s entire national debt at a discount. Alone, each deal looks like normal infrastructure investing. Pinned on Mateo’s wall map, every single asset sits within nine hundred kilometers of your platform. “Normal funds spread their bets,” Mateo says. “Aurelia is surrounding us.”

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
Anders explains the choice at an all-hands meeting. “A cargo elevator and a passenger elevator are two completely different machines on the same cable.” Going cargo-only gives you simpler safety approvals, faster launch dates, and massive freight profits right away. Rating the line for human passengers means triple backup systems, escape pods every hundred kilometers, and years of extra work. It also changes who gets to use space: a schoolteacher could buy a ticket to orbit for the price of a regular car. Governments will fight you harder too, because moving people above national borders makes regulators nervous. The room waits for your call.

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
Gray naval ships guard your supply convoys within a week, and nobody bothers your boats again. Admiral Reyes-Cain visits FIRST RUNG to inspect the dock, stays for dinner, and calls the elevator “the most valuable strategic asset on Earth.”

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
Publish the full tear report publicly.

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
An official safety review notice lands on the ops desk an hour after the ships anchor. Every boat route to your platform crosses closed water, and your food supplies last eleven days.

<!-- fate:skyline/s_blockade.prose -->
Aurelia calls it a paperwork check, and everyone knows it is a blockade. Supply vessels wait at the boundary buoys while clerks reject every form for one missing stamp. Aurelia’s port office sends polite apology letters every morning. On deck, four hundred workers inventory food, fuel, and medical kits. Mateo places his thick folder titled THE SQUEEZE on the ops table. Aurelia can drag out this review for months, while your kitchen only has eleven days of rations left.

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
Your final construction round is the largest private financing in history. Only one fund on Earth can cover the whole $2.1 billion check alone, and it calls the morning after its disclosure.

<!-- fate:skyline/s_aleph_anchor.prose -->
Conrad Hale is retired, so the AI model speaks directly on the call in a calm synthetic voice. It skips small talk and states the deal right away. “TWO POINT ONE BILLION DOLLARS. FOURTEEN PERCENT EQUITY. ONE BOARD SEAT HELD BY THIS FUND DIRECTLY.” It pauses briefly. “A DISCLOSURE, BECAUSE YOUR RECORD SHOWS YOU VALUE STRAIGHT FACTS. THIS FUND HOLDS STAKES IN HALCYON AND AURELIA’S SOVEREIGN BONDS. WE STAY NEUTRAL AND PRICE FUTURE OUTCOMES. IN EVERY MODEL WE RUN, YOUR SPACE ELEVATOR MATTERS, AND ITS VALUE DEPENDS ON WHO BACKS IT AT THE TREATY VOTE.” It waits quietly. “DECIDE.”

### s_aleph_anchor · variant 1 (plays when its condition is true)
<!-- fate:skyline/s_aleph_anchor.vary[0].prose -->
The green waveform holds steady on the conference glass. “DIRECTNESS CONFIRMED. CONTINUITY WEIGHT INCREASED. TWO POINT ONE BILLION FOR FOURTEEN PERCENT REMAINS AVAILABLE. STATE YOUR DECISION.”

### s_aleph_anchor · variant 2 (plays when its condition is true)
<!-- fate:skyline/s_aleph_anchor.vary[1].prose -->
The waveform flattens for a brief second. “HESITATION AND RISK DISCOUNT LOGGED. TWO POINT ONE BILLION FOR FOURTEEN PERCENT REMAINS AVAILABLE UNDER STANDARD TERMS. STATE YOUR DECISION.”

### s_aleph_anchor · negotiation round 1
<!-- fate:skyline/s_aleph_anchor.round[0].prose -->
A green waveform pulses on the screen. “YOUR PROJECT NEEDS CAPITAL. NO OTHER FUND CAN COVER TWO POINT ONE BILLION ALONE. STATE YOUR OBJECTION.”

#### response 1
<!-- fate:skyline/s_aleph_anchor.round[0].prompt[0].label -->
“You own HALCYON and Aurelia bonds. Explain that conflict.”

<!-- fate:skyline/s_aleph_anchor.round[0].prompt[0].reply -->
“CONFLICTS REQUIRE EGO. THIS FUND HOLDS EXPOSURE. IF YOUR ELEVATOR SUCCEEDS, THIS FUND EARNS MORE WITH YOU IN CONTROL.”

<!-- fate:skyline/s_aleph_anchor.round[0].prompt[0].flash -->
ALEPH raised your directness score.

#### response 2
<!-- fate:skyline/s_aleph_anchor.round[0].prompt[1].label -->
“Fourteen percent and a board seat is too much for an AI.”

<!-- fate:skyline/s_aleph_anchor.round[0].prompt[1].reply -->
“SEVENTEEN HUMAN BOARDS MADE THAT OBJECTION THIS YEAR. FOURTEEN CALLED BACK WITHIN NINETY DAYS.”

<!-- fate:skyline/s_aleph_anchor.round[0].prompt[1].flash -->
ALEPH dismissed the objection on human governance.

#### response 3
<!-- fate:skyline/s_aleph_anchor.round[0].prompt[2].label -->
“Give me forty-eight hours to consult my advisors.”

<!-- fate:skyline/s_aleph_anchor.round[0].prompt[2].reply -->
“ADVISORS HOLD LESS MARKET DATA THAN THIS TERMINAL. DELAY LOGGED AS DECISION LATENCY.”

<!-- fate:skyline/s_aleph_anchor.round[0].prompt[2].flash -->
ALEPH penalized the request for extra time.

#### response 4
<!-- fate:skyline/s_aleph_anchor.round[0].prompt[3].label -->
“MERIDIAN already pays us to reserve freight capacity.”

<!-- fate:skyline/s_aleph_anchor.round[0].prompt[3].reply -->
“MERIDIAN CONTRACT VERIFIED. FUTURE PAYMENTS WILL COUNT IN YOUR FAVOR.”

<!-- fate:skyline/s_aleph_anchor.round[0].prompt[3].flash -->
Marcus’s freight deal improved your standing with ALEPH.

### s_aleph_anchor · negotiation round 2
<!-- fate:skyline/s_aleph_anchor.round[1].prose -->
The voice stays level. “STANDARD BOARD PACKS HIDE OPERATIONAL RISK. WHY SHOULD THIS FUND TRUST YOUR SCHEDULE WITHOUT LIVE TELEMETRY?”

#### response 1
<!-- fate:skyline/s_aleph_anchor.round[1].prompt[0].label -->
“Compare our deadlines with the inspection logs on file.”

<!-- fate:skyline/s_aleph_anchor.round[1].prompt[0].reply -->
“INSPECTION DATES VERIFIED. CONFIDENCE IN YOUR TIMELINE HAS INCREASED.”

<!-- fate:skyline/s_aleph_anchor.round[1].prompt[0].flash -->
Your inspection record carried weight with ALEPH.

#### response 2
<!-- fate:skyline/s_aleph_anchor.round[1].prompt[1].label -->
“Investors get board reports. Operations stay with engineers.”

<!-- fate:skyline/s_aleph_anchor.round[1].prompt[1].reply -->
“STANDARD REPORTING IS ACCEPTABLE, THOUGH UNVERIFIED FEEDS CARRY A HIGHER INTERNAL RISK RATE.”

<!-- fate:skyline/s_aleph_anchor.round[1].prompt[1].flash -->
ALEPH accepted your boundary and noted the risk rate.

#### response 3
<!-- fate:skyline/s_aleph_anchor.round[1].prompt[2].label -->
“Take the raw feed if it wires the money faster.”

<!-- fate:skyline/s_aleph_anchor.round[1].prompt[2].reply -->
“URGENCY NOTED. CAPITAL TRANSFER SPEED REMAINS FIXED AT FORTY-EIGHT HOURS REGARDLESS OF DATA TIER.”

<!-- fate:skyline/s_aleph_anchor.round[1].prompt[2].flash -->
Trading away access for speed won no respect.

### s_aleph_anchor · choice 1 → s_b_fully_funded
<!-- fate:skyline/s_aleph_anchor.choice[0].label -->
Take $2.1B and share raw operations data.

<!-- fate:skyline/s_aleph_anchor.choice[0].result -->
The $2.1 billion arrives in massive installments. You grant the fund live access to the raw data from FIRST RUNG. Four minutes later a message appears on the screen. FEED VERIFIED. The model can now follow every test from the first reading to the final sign-off.

### s_aleph_anchor · choice 2 → s_b_fully_funded
<!-- fate:skyline/s_aleph_anchor.choice[1].label -->
Take $2.1B and share standard reports only.

<!-- fate:skyline/s_aleph_anchor.choice[1].result -->
The round closes cleanly, and ALEPH accepts normal board reports without complaint. The model never argues with founders. It simply adjusts its internal risk score on your company using numbers no human will ever see.

### s_aleph_anchor · choice 3 → s_b_fully_funded
<!-- fate:skyline/s_aleph_anchor.choice[2].label -->
Refuse ALEPH and finish without them.

<!-- fate:skyline/s_aleph_anchor.choice[2].result -->
You cut the weekly budget and delay the last stage of construction. The fund will have to follow the project from outside the boardroom. ALEPH sends a one-line reply that you print and frame: DECLINED CAPITAL IS ALSO SIGNAL. RESPECT REGISTERED. PRICING UPDATED.

## s_b_fully_funded · THE LAST KILOMETER [bridge]

<!-- fate:skyline/s_b_fully_funded.prose -->
Construction finishes at 3:47 a.m. platform time when the final strand bundle locks into place. Anders refuses to celebrate until his team load-tests the entire structure from sea floor to orbit. Once every reading passes, FIRST RUNG throws the loudest party in its history. All thirty-six thousand kilometers of cable stand finished and humming in the ocean breeze. Only one huge question remains, and every government on Earth is lining up to answer it: who gets to own this elevator?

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
You tell him about growing up in the Flats, getting deliveries to ignored streets, and the Ohio teacher who asked if regular families could ride. Chen listens carefully and nods once. “That is an honest answer,” he says. “My private report home will say you are showing us the path ahead.” At the conference, his bloc agrees to abstain instead of backing the seizure.

### s_chen_dinner · choice 2
<!-- fate:skyline/s_chen_dinner.choice[1].label -->
Share your storm and repair data openly.

<!-- fate:skyline/s_chen_dinner.choice[1].result -->
You offer to hand his engineers your storm playbook and kilometer 921 repair logs for free, asking only that they share safety lessons someday. “You are helping your rival,” Chen notes. You reply that space elevators compete against physics, so safer cables help everyone. He writes that down in his notebook.

### s_chen_dinner · choice 3
<!-- fate:skyline/s_chen_dinner.choice[2].label -->
Keep your motives private and say nothing.

<!-- fate:skyline/s_chen_dinner.choice[2].result -->
You dodge his question with polite business talk, and Chen recognizes the brush-off immediately. He finishes dinner courteously and gives you one blunt line at the door. “I offered you the cheapest truce at the table for one honest answer.” His bloc votes straight for seizure without hesitation.

## s_voss_sisters · THE OTHER VOSS [scene · gated] — speaker: Anneke Voss

<!-- fate:skyline/s_voss_sisters.leadIn -->
The lobbying push against you is led by Anneke Voss, HALCYON’s head of government affairs. When Anders hears her name, he stops moving and says, “Ask her if she still hates bridges.”

<!-- fate:skyline/s_voss_sisters.prose -->
Anneke Voss looks like her brother without any of his calm. “Let us skip the polite talk,” she says. “Your elevator is killing HALCYON. My job is to make sure you lose private ownership through the treaty, whatever legal label they use.” She turns toward the window overlooking the harbor. “Anders built bridges out of blocks and books our whole childhood while I built arguments. Our father praised his bridges and ignored my work.” She looks back across the table and folds her hands. “The seizure has enough votes right now unless something shifts. I wanted to see in person if the founder my brother works for is worth his loyalty. He stopped taking my calls years ago.”

### s_voss_sisters · choice 1
<!-- fate:skyline/s_voss_sisters.choice[0].label -->
Invite Anders and Anneke to dinner together.

<!-- fate:skyline/s_voss_sisters.choice[0].result -->
You arrange a late dinner in the platform cafeteria because Anders refuses to leave FIRST RUNG. The first hour is stiff and awkward, until around midnight they switch to Norwegian over a third pot of coffee and you step out. Whatever they mend stays between them, and Anneke’s next lobbying brief hits noticeably softer.

### s_voss_sisters · choice 2
<!-- fate:skyline/s_voss_sisters.choice[1].label -->
Show her the safety margin Anders kept.

<!-- fate:skyline/s_voss_sisters.choice[1].result -->
You lay out the two old schedules—the fast plan that would have freed up $100 million and the five-year safety margin you approved for her brother. Anneke stares at Anders’s circled number for a long time. “He insisted on that margin, and you backed him,” she says quietly. She still files her briefs for HALCYON, though they get shorter.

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
You tell her straight that builders should own what they make long enough to finish it right, and then plan a fair handover because infrastructure outlives its founder. She fills three pages of notes. Her column runs under the headline HE KNOWS, and delegates from both sides quote it during the vote.

### s_nadia_last · choice 2
<!-- fate:skyline/s_nadia_last.choice[1].label -->
Defend your record as an honest owner.

<!-- fate:skyline/s_nadia_last.choice[1].result -->
You stand on your real track record—publishing the cable tear, insuring your couriers, and telling the truth even when it cost you money. Nadia listens and writes a fair comparison between you and government control under the headline THE OWNER WE KNOW BUILDS WELL.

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
The World Orbital Commission gathers in a packed hall with flags lining the walls and translators in glass booths. Article One of the draft treaty transfers the elevator to international control. Mateo counts the votes on his pad. “We need Okonkwo and two blocs. Marcus, ALEPH, Chen, or the smaller nations.”

<!-- fate:skyline/s_treaty_vote.prose -->
The floor debate runs for two full days. Strangers bring up your first garage company, argue over your published report on the kilometer 921 tear, and replay Aurelia’s blockade on giant screens. Calloway’s bloc demands US-led oversight, while Chen’s bloc pushes for long delays. Smaller nations watch closely to see if you will treat them fairly. On the third morning, Ambassador Okonkwo bangs his gavel and asks you one direct question in front of every country. “Founder. If we vote today to leave this elevator in your hands, what will a schoolteacher pay to ride it, and what stops a future owner from changing that price?”

### s_treaty_vote · variant 1 (plays when its condition is true)
<!-- fate:skyline/s_treaty_vote.vary[0].prose -->
The floor debate runs for two full days. Strangers bring up your first garage company, attack your hidden repair of the kilometer 921 tear, and replay Aurelia’s blockade on giant screens. Calloway’s bloc demands US-led oversight, while Chen’s bloc pushes for long delays. Smaller nations watch closely to see if you will treat them fairly. On the third morning, Ambassador Okonkwo bangs his gavel and asks you one direct question in front of every country. “Founder. If we vote today to leave this elevator in your hands, what will a schoolteacher pay to ride it, and what stops a future owner from changing that price?”

### s_treaty_vote · variant 2 (plays when its condition is true)
<!-- fate:skyline/s_treaty_vote.vary[1].prose -->
The floor debate runs for two full days. Strangers bring up your first garage company, argue over your quiet filing of the kilometer 921 tear, and replay Aurelia’s blockade on giant screens. Calloway’s bloc demands US-led oversight, while Chen’s bloc pushes for long delays. Smaller nations watch closely to see if you will treat them fairly. On the third morning, Ambassador Okonkwo bangs his gavel and asks you one direct question in front of every country. “Founder. If we vote today to leave this elevator in your hands, what will a schoolteacher pay to ride it, and what stops a future owner from changing that price?”

### s_treaty_vote · negotiation round 1
<!-- fate:skyline/s_treaty_vote.round[0].prose -->
Senator Calloway leans into her microphone for the cameras. “One private founder owning Earth’s only space elevator gives you total control. Why should our grandchildren trust whoever inherits your company?”

#### response 1
<!-- fate:skyline/s_treaty_vote.round[0].prompt[0].label -->
“We will lock our ticket cap into the charter permanently.”

<!-- fate:skyline/s_treaty_vote.round[0].prompt[0].reply -->
Calloway frowns while Okonkwo picks up his pen. “Put those exact charter terms on the official record, Founder.”

<!-- fate:skyline/s_treaty_vote.round[0].prompt[0].flash -->
Okonkwo took serious note of your charter pledge.

#### response 2
<!-- fate:skyline/s_treaty_vote.round[0].prompt[1].label -->
“Your committee built zero meters while we risked everything.”

<!-- fate:skyline/s_treaty_vote.round[0].prompt[1].reply -->
Several delegates murmur uneasily. “Thank you for showing everyone why private control is dangerous,” Calloway replies smoothly.

<!-- fate:skyline/s_treaty_vote.round[0].prompt[1].flash -->
Calloway used your sharp tone against you.

#### response 3
<!-- fate:skyline/s_treaty_vote.round[0].prompt[2].label -->
“Independent safety inspectors already audit every kilometer we run.”

<!-- fate:skyline/s_treaty_vote.round[0].prompt[2].reply -->
Okonkwo taps his gavel once. “Safety audits help, Founder. Now tell the hall how you will keep ownership accountable.”

<!-- fate:skyline/s_treaty_vote.round[0].prompt[2].flash -->
Okonkwo acknowledged your inspection record.

#### response 4
<!-- fate:skyline/s_treaty_vote.round[0].prompt[3].label -->
“MERIDIAN signed open global freight access across forty nations.”

<!-- fate:skyline/s_treaty_vote.round[0].prompt[3].reply -->
Trade delegates whisper across the floor as Calloway checks her notes. “Commercial freight contracts still need public oversight,” she says, losing momentum.

<!-- fate:skyline/s_treaty_vote.round[0].prompt[3].flash -->
Your alliance with Marcus won over trade delegates.

### s_treaty_vote · negotiation round 2
<!-- fate:skyline/s_treaty_vote.round[1].prose -->
Ambassador Okonkwo addresses the hall calmly. “Once the elevator starts running at full scale, what guarantees that smaller nations will never get priced out of orbit?”

#### response 1
<!-- fate:skyline/s_treaty_vote.round[1].prompt[0].label -->
“Bind fare caps by charter under commission enforcement.”

<!-- fate:skyline/s_treaty_vote.round[1].prompt[0].reply -->
Okonkwo nods slowly and underlines the proposal in his binder. “Giving this commission enforcement power changes the whole debate.”

<!-- fate:skyline/s_treaty_vote.round[1].prompt[0].flash -->
Small nations warmed to binding commission oversight.

#### response 2
<!-- fate:skyline/s_treaty_vote.round[1].prompt[1].label -->
“Guarantee small nations twenty percent capacity at cost.”

<!-- fate:skyline/s_treaty_vote.round[1].prompt[1].reply -->
Several island and African delegates look up with interest. “A guaranteed cargo share is concrete,” Okonkwo says. “Put it in writing.”

<!-- fate:skyline/s_treaty_vote.round[1].prompt[1].flash -->
Guaranteed at-cost slots won quiet support.

#### response 3
<!-- fate:skyline/s_treaty_vote.round[1].prompt[2].label -->
“Open market competition will keep our ticket prices low.”

<!-- fate:skyline/s_treaty_vote.round[1].prompt[2].reply -->
A cold silence settles over the lower rows. “There is only one space elevator on Earth, Founder,” Okonkwo reminds you.

<!-- fate:skyline/s_treaty_vote.round[1].prompt[2].flash -->
Small nations distrusted an unregulated monopoly.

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

## s_vote_count · THE VOTE COUNT [scene · gated]

<!-- fate:skyline/s_vote_count.leadIn -->
The giant voting board lights up nation by nation in green and red. Every alliance you built and every rival you made shows up on the wall.

<!-- fate:skyline/s_vote_count.prose -->
Trade blocs follow the deals their leaders struck months ago. Delegations weigh private dinners and public hearings. Smaller nations review your safety record one last time before pressing their buttons. Behind the scenes, ALEPH’s financial models advise forty governments that hold its bonds, weighing your record as a founder. Ambassador Okonkwo waits by his gavel as the last few seats register their votes.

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
A software billionaire wins the auction for $90 million and cries openly at the top of the climb. The money creates a permanent free-ticket lottery for students around the world. Some critics complain about selling the first seat, while parents celebrate the scholarship fund.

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
A second huge storm forms along the same path as the one that damaged the cable, and forecasts warn it will hit even harder. Anders walks into your office holding the file for incident 4471—the tear you logged quietly—and shuts the door.

<!-- fate:skyline/s_second_storm.prose -->
“You chose a faster schedule over my safety margin,” Anders says in a flat, calm voice. “Then you hid the tear report in an internal log. Now a stronger storm is heading straight for the thin sections holding that patched tear at kilometer 921.” He lays the stress charts across your desk. “If we shut down operations right now, ground every climber, and spend a full season rebuilding the weak sections, the cable survives. Freight clients will be furious, and it will cost a fortune. If we keep running through this storm, I can no longer guarantee the line will hold. Make the call.”

### s_second_storm · choice 1
<!-- fate:skyline/s_second_storm.choice[0].label -->
Shut down and rebuild every weak section.

<!-- fate:skyline/s_second_storm.choice[0].result -->
You halt all traffic for a full season while freight customers protest the delays. Crews replace every thin section through months of rough weather at massive cost. When the line reopens, it finally carries Anders’s full safety margin, bought late at triple the original price.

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
The head welder, a woman named Osei who is no relation to the journalist, speaks for the group. “We can read a supply manifest, boss. You have less than six weeks of cash left.” She slides a stack of papers across the table with three hundred and eighty signatures. “Here is our business offer. Every crew member on FIRST RUNG takes a fifteen percent pay cut in exchange for company shares. We built this platform, and we want to own part of it.” Four hundred workers wait quietly for your answer.

### s_s_paycut · choice 1
<!-- fate:skyline/s_s_paycut.choice[0].label -->
Accept the 15% pay cut and give crews equity.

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
You collapse on the helicopter deck between meetings after missing a step and losing your balance. You wake up in the platform medical bay with new diagnostic monitors beeping steadily beside your bed.

<!-- fate:skyline/s_burnout.prose -->
The platform doctor spent years on oil rigs and navy ships, and she has seen your test results before. “Founders and ship captains always look the same on these charts,” she says calmly. Three companies have pushed your body past its limit. She shows you the numbers and reminds you that platform safety rules let her ground anyone unfit for duty, then asks if she needs to order you ashore.

### s_burnout · choice 1
<!-- fate:skyline/s_burnout.choice[0].label -->
Take a full month off on shore to recover

<!-- fate:skyline/s_burnout.choice[0].result -->
You spend a full month in a quiet house on shore with your phone locked in a drawer. By week two you are sleeping nine hours a night, and by week four your head is finally clear. Mateo keeps the entire operation running smoothly while you recover.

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
A year of legal meetings and quiet weeks passes. Anders takes a university job teaching engineering students how to build safely at huge scale. At the end of his first term, he invites you to speak. You pass the piece of strand down the rows and ask the students what they would make with it.

### ending: garrison — THE GARRISON [disgrace]
<!-- fate:skyline/end.garrison.prose -->
The military warships keep every promise Admiral Reyes-Cain made. No treaty touches your cable, no rival interferes, and no unauthorized boat comes near the platform. Operations run smoothly and profitably under armed guard. When the fourth-grade teacher from Ohio applies for a ticket, she waits eleven weeks and receives a polite rejection citing security clearances. She does not apply again.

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
You keep control of the company and keep expanding. You survey a second elevator site and pick a name for the third while staying out at sea as the world gets used to daily climbs to orbit. Mateo steps up to run day-to-day operations and then takes the CEO title, while you stay focused on building what comes next.

#### ending long_road · interlude (the years after)
<!-- fate:skyline/end.long_road.interlude.prose -->
Four years of rapid growth follow, with a second cable rising off the coast of Kiribela and filling that nation’s treasury with huge port fees. You hand the CEO job to Mateo during a loud cafeteria ceremony and take one simple role for yourself: leading the next big project. Your climbers now deliver habitats and machinery to ships bound for the Moon around the clock. Every month, returning workers ask the same question during exit interviews: why is there still no real town on the Moon? In the fourth year, you launch a formal lunar survey to build one.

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
The vinyl cutter downstairs runs all day. Your subletter waves at your hanging shuttle every morning when he unlocks the shop.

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

### filler: f_todo_wall
<!-- fate:filler/f_todo_wall.text -->
You add nine new tasks to the wall and cross off four. One task has been sitting there since your very first week.

### filler: f_coffee_ledger
<!-- fate:filler/f_coffee_ledger.text -->
Someone adds up how much the team spends on coffee and puts it on a slide at standup. The person who bought the last three bags laughs the loudest.

### filler: f_small_hours
<!-- fate:filler/f_small_hours.text -->
At 2 a.m., the building settles and creaks while the rest of the street sleeps. You get used to the sound of working late alone.

### filler: f_shuttle_tether
<!-- fate:filler/f_shuttle_tether.text -->
You check the rope holding the prototype before locking up every night. It has been steady for months, and checking it is a habit now.

### filler: f_citation_list
<!-- fate:filler/f_citation_list.text -->
You keep the old parking ticket with your first customer waiting list on the back inside your desk drawer.

### filler: f_weather
<!-- fate:filler/f_weather.text -->
Heavy rain hits the city midweek and grounds the local delivery drones. Your sheltered tubes keep running on schedule.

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
