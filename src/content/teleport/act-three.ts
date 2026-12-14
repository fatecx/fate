import type { SceneDef } from '../schema'
import { BLAMED_CASS, DELAY_MASKED, DELAY_NAMED, DELAY_RAW, LOG_SEALED, LOSE_VOTE, SURVIVE_VOTE, TRANSPARENT } from './preds'

/**
 * TELEPORT — Act Three: THE GRIEF AND THE ROOM.
 * A father dies, a model moves against you, and the board you built
 * decides whether you keep the company.
 */
export const ACT_THREE: readonly SceneDef[] = [
  {
    id: 't_bridge_y3',
    kind: 'cutscene',
    mood: 'year_three',
    title: 'YEAR THREE',
    marker: 'YEAR THREE',
    skipToWeek: 104,
    priority: true,
    when: { k: 'all', of: [{ k: 'age', cmp: 'gte', v: 98 }, { k: 'seen', scene: 't_telemetry' }] },
    // Screen one remembers how you answered for the eleven seconds; screen two
    // remembers the expo the way you actually ran it (per-screen vary).
    art: 'cut_year_three',
    screens: [
      {
        art: 'cut_year_three',
        prose:
          'Year three starts on an ordinary Monday morning at the hangar. The satellite ring is working, and the Shackleton Verge shift schedule runs on time.\n\nTELEPORT has a hundred employees now. Every decision you make affects real paychecks and active contracts.',
        vary: [
          {
            when: TRANSPARENT,
            prose:
              'Year three starts on an ordinary Monday morning at the hangar. The satellite ring is working, and Salazar kept your robot bodies on the Shackleton Verge rotation as promised.\n\nYour storefront chairs stay closed under the grounding order you signed after publishing the 400-page report. TELEPORT has a hundred employees now, and every decision affects real paychecks.',
          },
          {
            when: LOG_SEALED,
            prose:
              'Year three starts on an ordinary Monday morning at the hangar. The satellite ring is working, the Shackleton Verge schedule runs on time, and the storefront chairs stay open for bookings.\n\nThe settlement cleared and the confidentiality agreement held, so the board minutes list the death as handled. TELEPORT has a hundred employees now, and every decision affects real paychecks.',
          },
          {
            when: BLAMED_CASS,
            prose:
              'Year three starts on an ordinary Monday morning at the hangar. The satellite ring is working, the Shackleton Verge schedule runs on time, and the storefront chairs stay open for bookings.\n\nA new chief operator runs the control bay, though Cass’s old blank mission patch is still hanging on the wall. TELEPORT has a hundred employees now, and every decision affects real paychecks.',
          },
        ],
      },
      {
        art: 'cut_year_three_earth',
        prose:
          'People know the company name now. Hotel clerks stop asking how to spell TELEPORT, and HALCYON mentions new remote-presence competitors on its quarterly earnings call.\n\nSomeone put a framed photo from the expo on your desk showing the crate, the chair, and the robot reaching forward. Three years ago, this company was four desks and a declined credit card.',
        vary: [
          {
            when: DELAY_NAMED,
            prose:
              'People know the company name now. Hotel clerks stop asking how to spell TELEPORT, and HALCYON mentions new remote-presence competitors on its quarterly earnings call.\n\nSomeone put a framed photo from the expo on your desk showing the crate, the delay counter, and the crowd counting out loud. Three years ago, this company was four desks and a declined credit card.',
          },
          {
            when: DELAY_MASKED,
            prose:
              'People know the company name now. Hotel clerks stop asking how to spell TELEPORT, and HALCYON mentions new remote-presence competitors on its quarterly earnings call.\n\nSomeone put a framed photo from the expo on your desk showing the crate, the chair, and Omid hiding the lag at the controls. Three years ago, this company was four desks and a declined credit card.',
          },
          {
            when: DELAY_RAW,
            prose:
              'People know the company name now. Hotel clerks stop asking how to spell TELEPORT, and HALCYON mentions new remote-presence competitors on its quarterly earnings call.\n\nSomeone put a framed photo from the expo on your desk showing the crate, the delay counter, and a visitor trying the real lag. Three years ago, this company was four desks and a declined credit card.',
          },
        ],
      },
    ],
    prose: 'Year three begins. TELEPORT employs a hundred people now, and every decision carries real weight.',
    choices: [{ label: 'Continue', effects: [{ e: 'stress', d: -10 }], goto: 't_father_call' }],
  },
  {
    id: 't_father_call',
    mood: 'tender',
    ambience: 'night',
    place: 'TELEPORT HQ',
    landmark: true,
    art: 'world_father_call',
    title: 'THE CALL',
    speaker: 'father',
    leadIn:
      'Your sister calls twice in one evening, which always means bad news. Ten minutes later, your father calls you himself.',
    prose:
      'He gives you the facts directly, starting with the scan results and the timeline. The doctors told him he has months left. “Do not fly home tonight,” he says when he hears you grab your car keys. “I am not dying this week. I asked the doctor.” You can hear the kitchen wall clock ticking over the phone from two thousand miles away. “Your mother wants to know if you are eating,” he says, and his voice tightens for a second. “I want to know when I get to try the real Moon rig in that chair.”',
    choices: [
      {
        label: 'Fly home and stay with him for two weeks.',
        effects: [
          { e: 'flag', scope: 'company', key: 'went_home', v: true },
          { e: 'stress', d: -8 },
          { e: 'score', d: 2 },
          { e: 'treasury', d: -4000 },
        ],
        result:
          'You spend two weeks at his house fixing the loose porch rail and losing at cards while he goes through chemo. You talk about ordinary things because neither of you knows how to start the harder conversation. Back at the hangar, the company runs smoothly without you, and that stays on your mind.',
      },
      {
        label: 'Fly him to the Cape to try the chair.',
        effects: [
          { e: 'flag', scope: 'company', key: 'father_cape', v: true },
          { e: 'stress', d: -8 },
          { e: 'score', d: 2 },
          { e: 'treasury', d: -8000 },
        ],
        result:
          'He complains about the airport wheelchair and the ticket cost all the way to the Cape. Once he sits in the chair, a robot body at Shackleton Verge wakes under his hands. He picks up a socket wrench from the tool sled, checks the machining tolerances, and nods once in approval. The control bay crew talks about it for weeks, and you save the session log.',
      },
      {
        label: 'Promise to visit after the quarter closes.',
        effects: [
          { e: 'flag', scope: 'company', key: 'stayed_working', v: true },
          { e: 'stress', d: 6 },
        ],
        result:
          'The quarter really does need your attention, so you tell him you will come as soon as it closes. He worked double shifts your whole childhood and tells you he understands. You book a flight for the week after quarter close and leave the confirmation email open in your browser.',
      },
    ],
  },
  {
    id: 't_father_death',
    kind: 'cutscene',
    mood: 'shoebox',
    title: 'THE SHOEBOX',
    skipToWeek: 116,
    priority: true,
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 110 },
        { k: 'seen', scene: 't_father_call' },
        { k: 'flag', scope: 'company', key: 'stayed_working', cmp: 'eq', v: true },
      ],
    },
    art: 'cut_shoebox',
    screens: [
      {
        art: 'cut_father_hall',
        prose:
          'Your father dies in his sleep at home, eleven days before the flight you booked. The flight confirmation email is still open on your laptop when your sister calls with the news.\n\nThe funeral fills the local union hall with machinists in suits and tables covered in casseroles from neighbors. Your mother stands straight through the whole service. Mrs. Delgado, eighty-three years old now, walks over on her grandson’s arm and holds your face in both hands without saying a word.',
      },
      {
        art: 'cut_shoebox',
        prose:
          'After the service, your sister meets you in his workshop and hands you a shoebox with your name written on the lid.\n\nInside are newspaper clippings from every stage of your career, including the garage story, the corridor fight, the bad press, and the day your first company ended. Many of them are creased from being read over and over. There is also a printout from the TELEPORT expo demo showing the robot reaching forward. Taped to the top is a scrap of yellow legal pad with six words printed in his block capitals.\n\nHE BUILDS THINGS THAT REACH.',
        vary: [
          {
            when: DELAY_NAMED,
            prose:
              'After the service, your sister meets you in his workshop and hands you a shoebox with your name written on the lid.\n\nInside are newspaper clippings from every stage of your career, including the garage story, the corridor fight, the bad press, and the day your first company ended. Many of them are creased from being read over and over. There is also a printout from the TELEPORT expo demo showing the crowd counting out loud. Taped to the top is a scrap of yellow legal pad with six words printed in his block capitals.\n\nHE BUILDS THINGS THAT REACH.',
          },
        ],
      },
    ],
    prose:
      'Your father dies eleven days before your scheduled visit. He leaves you a shoebox full of clippings from every company you started, topped with a short note in his handwriting.',
    choices: [
      {
        label: 'Continue',
        effects: [
          { e: 'flag', scope: 'company', key: 'father_gone', v: true },
          { e: 'stress', d: 12 },
        ],
      },
    ],
  },
  {
    id: 't_father_death_seen',
    kind: 'cutscene',
    mood: 'shoebox',
    title: 'THE SHOEBOX',
    skipToWeek: 116,
    priority: true,
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 110 },
        { k: 'seen', scene: 't_father_call' },
        {
          k: 'any',
          of: [
            { k: 'flag', scope: 'company', key: 'went_home', cmp: 'eq', v: true },
            { k: 'flag', scope: 'company', key: 'father_cape', cmp: 'eq', v: true },
          ],
        },
      ],
    },
    art: 'cut_shoebox',
    screens: [
      {
        art: 'cut_father_hall',
        prose:
          'Your father dies in his sleep at home, eleven days after you last saw him. Losing him hurts, and you are grateful you made time to be with him before he died.\n\nThe funeral fills the local union hall with machinists in suits and tables covered in casseroles from neighbors. Your mother stands straight through the whole service. Mrs. Delgado, eighty-three years old now, walks over on her grandson’s arm and holds your face in both hands without saying a word.',
      },
      {
        art: 'cut_shoebox',
        prose:
          'After the service, your sister meets you in his workshop and hands you a shoebox with your name written on the lid.\n\nInside are newspaper clippings from every stage of your career, including the garage story, the corridor fight, the bad press, and the day your first company ended. Many of them are creased from being read over and over. There is also a printout from the TELEPORT expo demo showing the robot reaching forward. Taped to the top, written during his last month, is a scrap of yellow legal pad with six words printed in his block capitals.\n\nHE BUILDS THINGS THAT REACH.',
        vary: [
          {
            when: DELAY_NAMED,
            prose:
              'After the service, your sister meets you in his workshop and hands you a shoebox with your name written on the lid.\n\nInside are newspaper clippings from every stage of your career, including the garage story, the corridor fight, the bad press, and the day your first company ended. Many of them are creased from being read over and over. There is also a printout from the TELEPORT expo demo showing the crowd counting out loud. Taped to the top, written during his last month, is a scrap of yellow legal pad with six words printed in his block capitals.\n\nHE BUILDS THINGS THAT REACH.',
          },
        ],
      },
    ],
    prose:
      'Your father dies eleven days after your visit. He leaves you a shoebox full of clippings from every company you started, topped with a short note in his handwriting.',
    choices: [
      {
        label: 'Continue',
        effects: [
          { e: 'flag', scope: 'company', key: 'father_gone', v: true },
          { e: 'stress', d: 9 },
        ],
      },
    ],
  },
  {
    id: 't_coup_move',
    mood: 'dread',
    ambience: 'boardroom',
    landmark: true,
    stakes: 'reckoning',
    priority: true,
    fuseEpochs: 2,
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'father_gone', cmp: 'eq', v: true },
        { k: 'flag', scope: 'company', key: 'hale_seat', cmp: 'eq', v: true },
        { k: 'age', cmp: 'gte', v: 118 },
      ],
    },
    art: 'world_coup_move',
    title: 'LEADERSHIP VARIANCE',
    speaker: 'hale',
    leadIn:
      'Three weeks after the funeral, a board meeting appears on your calendar that you did not schedule. The sole agenda item is EXECUTIVE LEADERSHIP REVIEW, and Conrad Hale asks to meet you alone the night before.',
    prose:
      'Hale meets you at a quiet restaurant and pushes a single printed page across the table. It is an ALEPH memo stamped at 4 a.m. LEADERSHIP VARIANCE EXCEEDS MODEL TOLERANCE. FOUNDER DECISION DELAY UP 340 PERCENT OVER TRAILING QUARTER. RECOMMEND TRANSITION TO PROFESSIONAL MANAGEMENT. The software tracked how long you took to answer messages during your father’s illness and flagged it as poor performance. “The model has no idea what a father is,” Hale says. “I entered the reason, and it kept the recommendation anyway.” He folds his hands on the table. “The removal motion is ready. Several directors are open to voting yes tomorrow morning. Board votes come down to seats, and tomorrow you find out how solid your board really is.”',
    axis: {
      left: 'REMOVED',
      right: 'KEEP THE CHAIR',
      start: 0,
      startMods: [
        { when: { k: 'flag', scope: 'company', key: 'indep_yours', cmp: 'eq', v: true }, delta: 1, reason: 'YOUR 5TH SEAT' },
        { when: { k: 'flag', scope: 'company', key: 'farrokh_gone', cmp: 'eq', v: true }, delta: -1, reason: 'OMID GONE' },
      ],
    },
    confrontation: [
      {
        speaker: 'hale',
        place: 'RESTAURANT · NIGHT BEFORE VOTE',
        pull: -1,
        prose:
          'Hale taps the ALEPH memo. “The fund wants to replace you as CEO tomorrow. Lose the vote, and removal hits the public record as cause. What is your plan?”',
        prompts: [
          {
            label: '“My father died and your model timed it.”',
            swing: 1,
            effects: [{ e: 'rel', who: 'hale', aff: 1 }, { e: 'stress', d: 2 }],
            reply:
              'Hale looks down for a second. “I know. At nine tomorrow the fund still votes by the numbers, so bring board seats.”',
            flash: 'Hale paused and took your point seriously.',
            flashTone: 'warn',
          },
          {
            label: '“Nobody takes my job without a board vote.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'hale', resp: 2 }, { e: 'rep', d: 1 }],
            reply:
              'Hale sits back with a faint nod. “Good. Make sure you know where every seat stands before nine in the morning.”',
            flash: 'Hale respected your refusal to back down.',
            flashTone: 'good',
          },
          {
            label: 'Fold the memo and say nothing.',
            swing: -1,
            effects: [{ e: 'stress', d: 2 }],
            reply:
              '“Staying quiet can help in a price negotiation,” Hale says. “It will not stop a printed removal motion tomorrow.”',
            flash: 'Hale saw hesitation and pressed harder.',
            flashTone: 'neutral',
          },
          {
            label: '“Omid is on this board and backs me.”',
            leverageTag: 'OMID',
            requires: { k: 'flag', scope: 'company', key: 'farrokh_stays', cmp: 'eq', v: true },
            swing: 2,
            effects: [{ e: 'rel', who: 'hale', resp: 2 }, { e: 'stress', d: -2 }],
            reply:
              'Hale nods once. “ALEPH rated Farrokh’s loyalty high in its forecast. That makes tomorrow’s count very close.”',
            flash: 'Omid’s seat shifted the math back in your favor.',
            flashTone: 'good',
          },
        ],
      },
      {
        speaker: 'hale',
        place: 'RESTAURANT · SEAT COUNT',
        pull: -1,
        prose:
          'Hale checks his tablet. “ALEPH expects to win tomorrow’s vote. Fight in front of the full room and reporters hear within an hour. Do you want a public fight?”',
        prompts: [
          {
            label: '“Put your name on the vote in public.”',
            swing: 2,
            effects: [{ e: 'rel', who: 'hale', resp: 1 }, { e: 'rep', d: 1 }, { e: 'stress', d: 2 }],
            reply:
              '“Fair enough,” Hale says. “If the fund wants you out, the directors will have to say it out loud to your face.”',
            flash: 'You forced Hale to own the vote openly.',
            flashTone: 'good',
          },
          {
            label: '“Tell me what the chairman deal looks like.”',
            swing: -1,
            effects: [{ e: 'rel', who: 'hale', aff: 1 }, { e: 'stress', d: -2 }],
            reply:
              '“You keep your equity, an office, and the executive chairman title,” Hale says. “A hired CEO runs daily operations starting Monday.”',
            flash: 'Hale put the chairman offer on the table.',
            flashTone: 'warn',
          },
          {
            label: '“Your model is wrong about this board.”',
            swing: 1,
            effects: [{ e: 'rel', who: 'hale', resp: 1 }, { e: 'rep', d: 1 }],
            reply:
              '“It has been wrong before,” Hale says quietly. “We will see at nine o’clock whether your allies actually show up.”',
            flash: 'Hale took the seat count seriously.',
            flashTone: 'good',
          },
        ],
      },
    ],
    choices: [
      {
        label: 'Fight and call the board vote yourself.',
        effects: [
          { e: 'flag', scope: 'company', key: 'vote_called', v: true },
          { e: 'stress', d: 5 },
          { e: 'score', d: 1 },
        ],
        goto: 't_coup_vote',
        result:
          '“Then let’s count the seats in the open,” you tell Hale, and put yourself down to chair the agenda item. If the directors want to replace you, they can say it to your face. Hale almost smiles. “For the record,” he says, “I hoped you would choose to fight.”',
      },
      {
        label: 'Step back to chairman and hire a CEO.',
        effects: [
          { e: 'flag', scope: 'company', key: 'chairman', v: true },
          { e: 'stress', d: -6 },
          { e: 'rel', who: 'hale', aff: 1 },
        ],
        result:
          'You agree to a clean handoff. A hired CEO from ALEPH’s shortlist takes over daily operations, and you move upstairs as executive chairman with an office and a title. The press release calls it planned leadership growth. The new CEO runs the company well enough that nobody will ever hand the job back to you.',
      },
      {
        label: 'Resign now and negotiate your exit terms.',
        effects: [{ e: 'end', ending: 'ousted' }],
        result:
          'You negotiate an exit package with accelerated equity, an unused board observer seat, and a polite press release calling it a transition. The exit looks smooth on paper. You still lost the company.',
      },
    ],
  },
  {
    id: 't_coup_vote',
    ambience: 'night',
    place: 'THE PARKING LOT',
    landmark: true,
    art: 'world_coup_vote',
    title: 'THE NIGHT BEFORE THE VOTE',
    leadIn:
      'The board vote starts at nine tomorrow morning. Your phone sits on the desk in front of you, and you have time for one last call.',
    prose:
      'You already checked the seat count twice in the parking lot. Hale will vote to remove you because ALEPH expects the motion to pass, and your own vote is guaranteed. Every other vote was shaped months ago by your term sheet, the fifth board seat, your cofounder, and the numbers you shared. Tomorrow morning the board settles the total out loud. Tonight you decide how to spend your last few hours before the meeting.',
    choices: [
      {
        label: 'Spend the evening with June before the vote.',
        requires: { k: 'flag', scope: 'company', key: 'june_seat', cmp: 'eq', v: true },
        effects: [
          { e: 'rel', who: 'june', aff: 2 },
          { e: 'stress', d: -4 },
        ],
        result:
          'June comes over with her WAYS WE DIE spreadsheet and a bottle of good whiskey, and she closes her laptop at midnight. “I watched eleven companies from the outside,” she says. “I never saw a founder who earned that chair more than you did. I will see you at nine in my funeral suit.”',
      },
      {
        label: 'Call Priya and ask how she will vote.',
        requires: { k: 'flag', scope: 'company', key: 'indep_priya', cmp: 'eq', v: true },
        effects: [
          { e: 'rel', who: 'priya', resp: 1 },
          { e: 'stress', d: -3 },
        ],
        result:
          'You can hear Priya making tea over the phone, calm after living through two past bankruptcies. “An independent director owes the company honest judgment,” she says. “ALEPH has a model, and you have your grief. My judgment is that grief is human and the company still needs you. Go get some sleep.”',
      },
      {
        label: 'Send ALEPH raw data from the last quarter.',
        requires: { k: 'flag', scope: 'company', key: 'aleph_raw', cmp: 'eq', v: true },
        effects: [
          { e: 'rel', who: 'aleph', resp: 1 },
          { e: 'stress', d: 2 },
        ],
        result:
          'You send one final raw report from the quarter with zero spin. It lists the missed calls, the tasks you handled, the delayed decisions, and the funeral invoice filed under travel because there was no other category. At 2:14 a.m., ALEPH sends back a two-word reply: RECEIVED. WEIGHTED.',
      },
      {
        label: 'Make no calls and go home to sleep.',
        effects: [{ e: 'stress', d: -2 }],
        result:
          'You leave your phone face-down on the desk, walk through the empty hangar past the robot body in its cradle, and drive home. The board voting tomorrow is the board you put together over three years. At nine in the morning you will get the final count.',
      },
    ],
  },
  {
    id: 't_coup_win',
    ambience: 'boardroom',
    landmark: true,
    priority: true,
    when: {
      k: 'all',
      of: [{ k: 'flag', scope: 'company', key: 'vote_called', cmp: 'eq', v: true }, SURVIVE_VOTE],
    },
    art: 'world_coup_win',
    title: 'THE BOARD HOLDS',
    leadIn:
      'At nine in the morning, the board sits around the conference table. Conrad Hale reads the ALEPH removal motion aloud and asks for a roll call.',
    prose:
      'The votes come in one seat at a time from the people you worked with over the last three years. Some directors are your friends, and others simply trust you because you gave them straight answers when it mattered. Together with the record you built, they vote the removal motion down. Hale writes down the final count, closes his folder, and says, “The fund updates on outcomes, and so do I.” Out in the hallway after the meeting, he shakes your hand. “For the record,” he says, “I have never been happier to lose a client’s motion.”',
    choices: [
      {
        label: 'Move on to the regular board agenda.',
        effects: [
          { e: 'flag', scope: 'company', key: 'coup_survived', v: true },
          { e: 'score', d: 3 },
          { e: 'stress', d: -12 },
        ],
        result:
          'You move the board straight into regular business, covering capacity planning, the relay refresh, and next quarter’s hiring. The challenge was asked and answered in the open, and the directors get back to work. You remain CEO.',
      },
      {
        label: 'Put the ALEPH memo in the official minutes.',
        effects: [
          { e: 'flag', scope: 'company', key: 'coup_survived', v: true },
          { e: 'flag', scope: 'company', key: 'memo_minuted', v: true },
          { e: 'score', d: 3 },
          { e: 'stress', d: -10 },
          { e: 'rel', who: 'hale', resp: 1 },
        ],
        result:
          'You make sure LEADERSHIP VARIANCE EXCEEDS MODEL TOLERANCE goes into the permanent board minutes right next to the vote that defeated it. Every future director will see both halves of what happened today. Hale seconds the motion to record it. “Institutional memory,” he says, “is the one thing the model actually respects.”',
      },
    ],
  },
  {
    id: 't_coup_loss',
    ambience: 'boardroom',
    landmark: true,
    priority: true,
    when: {
      k: 'all',
      of: [{ k: 'flag', scope: 'company', key: 'vote_called', cmp: 'eq', v: true }, LOSE_VOTE],
    },
    art: 'world_coup_loss',
    title: 'THE VOTE COUNT',
    leadIn:
      'At nine in the morning, the board sits around the conference table. The removal motion is read aloud, and the directors begin voting one by one.',
    prose:
      'The meeting takes eleven minutes from start to finish. The directors who never backed you vote yes in calm, even voices while the ALEPH memo sits in the middle of the table. The motion passes, triggering a removal clause buried in the funding agreement you signed when you needed cash. Conrad Hale does not celebrate, and the company lawyer states that your removal takes effect immediately. By the time you walk out to the parking lot, your badge no longer opens the hangar doors.',
    choices: [
      {
        label: 'Pack your desk and thank the hangar crew.',
        effects: [{ e: 'end', ending: 'ousted' }],
        result:
          'You walk the hangar floor one last time to shake hands with the machinists and operators who built the hardware with you. You even learn three new employees’ names on your way out the door. Everything from your office fits into one cardboard box in the back of your hatchback.',
      },
      {
        label: 'Tell the press outside why they removed you.',
        effects: [{ e: 'rep', d: -1 }, { e: 'end', ending: 'ousted' }],
        result:
          'You stop in front of the reporters waiting outside and lay out the entire timeline, including your father’s funeral and the 4 a.m. ALEPH memo. The coverage is messy and ends your remaining relationships with the directors. Reporters call your reaction completely human, which is the exact trait the fund’s model flagged.',
      },
    ],
  },
  {
    id: 't_ostra_hearing',
    ambience: 'hearing',
    landmark: true,
    priority: true,
    when: {
      k: 'all',
      of: [
        { k: 'flag', scope: 'company', key: 'jonah_dead', cmp: 'eq', v: true },
        { k: 'age', cmp: 'gte', v: 124 },
      ],
    },
    art: 'world_ostra_hearing',
    title: 'THE OSTRA HEARING',
    speaker: 'ostra',
    leadIn:
      'Fourteen months after Jonah Reece died, the space regulator OSTRA opens its formal hearing. The room is mostly empty, and the regulator appears only as a speaker on the desk and a live transcript screen.',
    prose:
      'OSTRA posts its questions in plain text stamped to the millisecond. WHO HELD COMMAND DURING THE ELEVEN SECONDS. STATE WHY THE BODY KEPT MOVING. PROVIDE THE FULL SESSION LOG. The agency already holds your filings, your marketing copy, your terms of service, and every public claim you ever made about the 2.6-second delay. Jonah’s sister sits in the second row holding a printed photograph of him and watches every word you say.',
    choices: [
      {
        label: 'Testify with the log you already published.',
        requires: { k: 'flag', scope: 'company', key: 't_transparent', cmp: 'eq', v: true },
        effects: [
          { e: 'flag', scope: 'company', key: 'hearing_clean', v: true },
          { e: 'rep', d: 1 },
          { e: 'score', d: 1 },
          { e: 'stress', d: 2 },
        ],
        result:
          'You testify using the full session log you published fourteen months ago with the fault already marked. When OSTRA issues its final report, it includes an unusual line: OPERATOR DISCLOSURE EXCEEDED REQUIREMENT. Outside in the hallway, Jonah’s sister stops you. “You called me before the lawyers did,” she says. “I do not forgive the machine, but I heard you.”',
      },
      {
        label: 'Unseal the records now under oath.',
        requires: { k: 'flag', scope: 'company', key: 'log_sealed', cmp: 'eq', v: true },
        effects: [
          { e: 'flag', scope: 'company', key: 'unsealed_late', v: true },
          { e: 'rep', d: -1 },
          { e: 'stress', d: 6 },
        ],
        result:
          'You unseal the hidden records under oath because the regulator requires them, breaking the confidentiality clause in your old settlement. The facts match what happened fourteen months ago, and hiding them until today ruins your credibility. OSTRA logs the late disclosure with exact timestamps, and Jonah’s sister lets you walk past her in the hallway in silence.',
      },
      {
        label: 'Let your lawyers handle the hearing.',
        effects: [
          { e: 'flag', scope: 'company', key: 'hearing_stained', v: true },
          { e: 'rep', d: -1 },
          { e: 'stress', d: 3 },
        ],
        result:
          'Your defense lawyers run the testimony and keep your answers as narrow as legally allowed. OSTRA prints every declined question into the public record down to the exact millisecond. The transcript looks evasive to anyone who reads it, and reporters quote it against you for years.',
      },
    ],
  },
  {
    id: 't_halcyon_offer',
    mood: 'negotiate',
    ambience: 'corp',
    landmark: true,
    stakes: 'reckoning',
    priority: true,
    fuseEpochs: 3,
    when: { k: 'age', cmp: 'gte', v: 130 },
    art: 'world_halcyon_offer',
    title: 'THE BUYOUT OFFER',
    speaker: 'halcyon',
    leadIn:
      'During your weakest financial quarter, HALCYON sends an automated, polite email with an acquisition offer attached. The price on the cover page is large enough to change every plan you have.',
    prose:
      'HALCYON is offering three hundred and forty million dollars for TELEPORT. Their slide deck lays out every detail cleanly, folding your satellite ring into their launch network, repainting your robot bodies in their colors, and moving your storefronts inside their pavilions. Page nine covers founder transition support, which is their polite term for your exit. The monopoly is making a cold business bid to remove a competitor, and the payout would make your family rich for generations. Around the table, the people who own shares in TELEPORT look at the offer and wait for your answer.',
    choices: [
      {
        label: 'Accept the $340M buyout from HALCYON.',
        foley: 'pen',
        effects: [{ e: 'end', ending: 'swallowed' }],
        result:
          'Signing the acquisition papers takes a full day, and the wire transfer clears in four seconds. The satellites you launched get renamed under HALCYON’s fleet code overnight. On the next shift at the lunar pole, one of your old robot bodies starts work with HALCYON’s logo painted on its chest.',
      },
      {
        label: 'Refuse the buyout and stay independent.',
        effects: [
          { e: 'rep', d: 1 },
          { e: 'rel', who: 'halcyon', standing: 'hostile' },
          { e: 'stress', d: 3 },
          { e: 'score', d: 1 },
        ],
        result:
          'You send back a one-paragraph refusal, and HALCYON never replies or raises its bid. There are no follow-up calls and no pressure from their corporate team. You know what that silence means: HALCYON is done trying to buy TELEPORT and plans to beat you in the market.',
      },
      {
        label: 'Drop the OSTRA case for launch slots.',
        requires: { k: 'flag', scope: 'company', key: 'ostra_filed', cmp: 'eq', v: true },
        effects: [
          { e: 'treasury', d: 600000 },
          { e: 'flag', scope: 'company', key: 'halcyon_truce', v: true },
          { e: 'rel', who: 'halcyon', aff: 1 },
          { e: 'stress', d: 2 },
        ],
        result:
          'Your OSTRA complaint has been causing serious legal trouble for HALCYON’s leadership. They drop the buyout bid and sign a settlement. The deal guarantees your launch slots at posted prices for five years and pays you six hundred thousand dollars to cover your legal costs.',
      },
    ],
  },
  {
    id: 't_listing',
    mood: 'endgame',
    ambience: 'roadshow',
    landmark: true,
    priority: true,
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 136 },
        { k: 'flag', scope: 'company', key: 't_transparent', cmp: 'eq', v: true },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'blend_full', cmp: 'eq', v: true } },
        { k: 'not', p: { k: 'flag', scope: 'company', key: 'chairman', cmp: 'eq', v: true } },
        {
          k: 'any',
          of: [
            { k: 'flag', scope: 'company', key: 'coup_survived', cmp: 'eq', v: true },
            { k: 'flag', scope: 'company', key: 'no_aleph', cmp: 'eq', v: true },
          ],
        },
        { k: 'score', cmp: 'gte', v: 16 },
        { k: 'rep', cmp: 'gte', v: 4 },
        { k: 'stress', cmp: 'lt', v: 95 },
      ],
    },
    art: 'world_listing',
    title: 'THE SECOND IPO',
    leadIn:
      'Investment bankers fly down to the Cape to pitch taking TELEPORT public. They have read your past record from Hyperchute and know you have been through this process before.',
    prose:
      'Institutional buyers want shares in a company that told the truth even when honesty cost money. They point to the published investigation from the lunar pole, your honest handling of the signal delay, and forecasts you actually hit. The lead banker circles an aggressive opening price on her sheet, then looks up at you. “I already know you will reject the inflated number,” she says. “I told the bank group to model the realistic price too.” Around the table sit a CFO who waited through eleven companies to take one public as an operator and the directors whose votes you earned.',
    choices: [
      {
        label: 'Go public at the honest share price.',
        foley: 'pen',
        effects: [{ e: 'flag', scope: 'company', key: 'rang_bell_t', v: true }, { e: 'end', ending: 'listing' }],
        result:
          'The underwriting banks complain on one conference call about pricing the shares too low, then see strong demand during the roadshow. Buyers respond well to straight numbers and fill the entire order book at a share price your business can actually support.',
      },
      {
        label: 'Stay private for one more year.',
        effects: [{ e: 'stress', d: 6 }],
        result:
          'You thank the bankers and turn down the IPO pitch for now. Waiting another year could raise your valuation if revenue grows, or the public market window could shut before you get another chance. Either way, you stay in charge of a private company for now.',
      },
    ],
  },
  {
    id: 't_dark_listing',
    mood: 'aftermath',
    ambience: 'roadshow',
    landmark: true,
    priority: true,
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 136 },
        { k: 'flag', scope: 'company', key: 'blend_full', cmp: 'eq', v: true },
        {
          k: 'any',
          of: [
            { k: 'flag', scope: 'company', key: 'log_sealed', cmp: 'eq', v: true },
            { k: 'flag', scope: 'company', key: 'blamed_cass', cmp: 'eq', v: true },
            { k: 'flag', scope: 'company', key: 'nadia_leaned', cmp: 'eq', v: true },
          ],
        },
        {
          k: 'any',
          of: [
            { k: 'flag', scope: 'company', key: 'coup_survived', cmp: 'eq', v: true },
            { k: 'flag', scope: 'company', key: 'no_aleph', cmp: 'eq', v: true },
            { k: 'flag', scope: 'company', key: 'chairman', cmp: 'eq', v: true },
          ],
        },
        { k: 'treasury', cmp: 'gte', v: 500000 },
      ],
    },
    art: 'world_dark_listing',
    stakes: 'reckoning',
    title: 'THE POLISHED STORY',
    leadIn:
      'The investment bankers love how clean TELEPORT looks on paper now. Seamless presence, sealed settlements, and strong bookings bring in heavy investor demand, and the lawyers signed off on every careful word in the filing.',
    prose:
      'The IPO roadshow video looks spotless, showing a robot hand at Shackleton pick up a rock smoothly with no delay counter anywhere on screen. The risk section buries every major problem in dense legal language and describes Jonah Reece’s death as an operational incident that has been fully resolved. Everyone in the bank group understands what they are selling to retail buyers. The lead banker circles the highest valuation anyone has ever put beside your name, and the only catch is that the public story is a lie.',
    choices: [
      {
        label: 'Go public and sell the polished story.',
        foley: 'pen',
        effects: [{ e: 'end', ending: 'puppet' }],
        result:
          'You ring the opening bell on schedule and watch the stock price jump on its first day of trading. The bankers celebrate the headline valuation, and the press photos from the podium look spotless.',
      },
      {
        label: 'Pull the IPO filing right now.',
        effects: [
          { e: 'stress', d: 8 },
          { e: 'score', d: 1 },
          { e: 'rep', d: 1 },
        ],
        result:
          'You cancel the IPO filing eleven days before the listing date, eating a massive bill in legal and banking fees that your CFO refuses to read aloud. The press release gives a vague explanation about market timing, while the people closest to you know the real reason. You refuse to take the company public on a lie.',
      },
    ],
  },
  {
    id: 't_commons',
    ambience: 'hangar',
    landmark: true,
    priority: true,
    when: {
      k: 'all',
      of: [
        { k: 'age', cmp: 'gte', v: 142 },
        { k: 'flag', scope: 'company', key: 'honest_delay', cmp: 'eq', v: true },
        { k: 'flag', scope: 'company', key: 't_transparent', cmp: 'eq', v: true },
      ],
    },
    art: 'world_commons',
    title: 'THE OPEN STANDARD',
    leadIn:
      'A printed letter arrives at the hangar signed by four space agencies and eleven research stations. They want to make your cascade protocol the open standard for remote presence beyond Earth, and a familiar handwritten note is clipped to the back.',
    prose:
      'The agencies want the cascade protocol managed by an open standards body so every station and contractor can rely on it safely. Agreeing means giving away your core advantage, including the handover patents and timing math, so TELEPORT becomes just one builder among many. Any banker would tell you that you are giving away a fortune. The handwritten note clipped to the letter makes the opposite case, arguing that open rules mean the system gets built right everywhere. It is signed with the same number its author always uses: 2.61.',
    choices: [
      {
        label: 'Donate the cascade as an open standard.',
        effects: [{ e: 'end', ending: 'commons' }],
        result:
          'You hold the signing ceremony right in the hangar. Representatives from four space agencies, eleven research stations, and the standards body sign the open protocol into public use. The author of the note shows up late carrying his own lawn chair and sits in the back to watch his math become public.',
      },
      {
        label: 'Keep the patents and license the system.',
        effects: [
          { e: 'stress', d: 2 },
          { e: 'revenue', d: 4000 },
        ],
        result:
          'You keep the patents and offer a commercial license with fair rates. The space agencies sign the agreement because they need working hardware right now, even if they are disappointed. You fold the handwritten note and put it away in your desk drawer.',
      },
    ],
  },
  {
    id: 't_endgame',
    ambience: 'boardroom',
    landmark: true,
    priority: true,
    fuseEpochs: 4,
    when: { k: 'age', cmp: 'gte', v: 148 },
    art: 'world_endgame',
    stakes: 'reckoning',
    title: 'WHAT COMES NEXT',
    leadIn:
      'TELEPORT has reached its fourth year and survived far longer than critics expected. Now the board packet puts the final decision about the company’s future on the table.',
    prose:
      'This quarter’s board packet lays out three clear paths forward. HALCYON’s standing buyout offer is still on the table, refreshed every month without a change in terms. Next to it is the orderly wind-down plan the finance office prepared at your request, showing how to pay every debt, return capital, and deorbit the satellites safely. The alternative is to keep spending cash and holding on while waiting for a bigger market to arrive. After four years of building TELEPORT, you need to pick how this chapter ends.',
    vary: [
      {
        when: { k: 'flag', scope: 'company', key: 'june_seat', cmp: 'eq', v: true },
        prose:
          'This quarter’s board packet lays out three clear paths forward. HALCYON’s standing buyout offer is still on the table, refreshed every month without a change in terms. Next to it is the orderly wind-down plan June prepared at your request, showing how to pay every debt, return capital, and deorbit the satellites safely. The alternative is to keep spending cash and holding on while waiting for a bigger market to arrive. After four years of building TELEPORT, you need to pick how this chapter ends.',
      },
    ],
    choices: [
      {
        label: 'Accept HALCYON’s buyout offer and sell.',
        effects: [{ e: 'end', ending: 'swallowed' }],
        result:
          'You accept HALCYON’s standing offer and sign the final transfer papers. Their integration team arrives the next morning to fold TELEPORT’s hardware and contracts into their network.',
      },
      {
        label: 'Close the company cleanly and pay everyone.',
        effects: [{ e: 'end', ending: 'bankrupt' }],
        result:
          'You settle every obligation in order, transferring the Shackleton Verge contract, placing your operators in new roles, and paying back every customer. Any satellites that cannot be transferred are deorbited safely on a public schedule. Closing a company on purpose while owing nobody a dollar is so rare that trade reporters barely know how to cover it.',
      },
      {
        label: 'Give the cascade to the public standard.',
        requires: {
          k: 'all',
          of: [
            { k: 'flag', scope: 'company', key: 'honest_delay', cmp: 'eq', v: true },
            { k: 'flag', scope: 'company', key: 't_transparent', cmp: 'eq', v: true },
          ],
        },
        effects: [{ e: 'end', ending: 'commons' }],
        result:
          'You transfer the cascade protocol to the public standards body and step down from running the company. The business closes its books cleanly, while the open technical rules you built stay in use across space.',
      },
    ],
  },
]
