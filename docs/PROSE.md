# PROSE.md — the house standard for all player-facing text

Every `title`, `leadIn`, `prose`, `result`, `choices[].label`, `vary`, `screens`, ending, interlude, prologue, filler, and character bio in `src/content/` is read by the player. This ruleset applies to every word in the game.

**There are no sacred lines.** Only sacred concepts, themes, scenes, facts, and outcomes. If a line sounds cute, literary, clever, or AI-written, rewrite it plain.

## The bar

**Plain 7th-grade English. Literal, direct, human.**
Every sentence sounds like a real person talking in a room where money, jobs, or a company are on the line. Not a novelist. Not a movie trailer. Not a riddle.

**The Meeting Test:** Say the line out loud in a real business meeting or text message. If anyone would pause, cringe, or ask "what do you mean?", rewrite it straight.

- Bad: *"MERIDIAN can crush you in a week. Why doesn't my money burn up?"*
- Good: *"MERIDIAN can outcompete you in a week. What protects my investment?"*
- Bad: *"Room 4-B smells like toner and judgment."*
- Good: *"Room 4-B is small and bright. Your forty pages of test data sit on the table."*
- Bad: *"The garage suddenly smells like possibility instead of dryer sheets."*
- Good: *"The money lands on Wednesday. You have real cash in the bank now."*
- Bad: *"He orders pie like a man with nothing left to prove."*
- Good: *"He orders pie and gets straight to the point."*
- Bad: *"It is dignified. Dignity, it turns out, is what they give you on the way out."*
- Good: *"The exit looks polite on paper. You still lost the company."*

## The 7 rules

1. **Zero metaphors, similes, or poetic pairings.**
   - Say the literal thing: *outcompete you*, *protect my investment*, *lose my money*, *run out of cash*, *she is angry*, *the deal is dead*.
   - Ban: *"smells like [concrete] and [abstract]," "like a man who…," "the way a…," "burns up," "evaporates," "vanishes," "rain on dry ground," "bleeds."*
2. **Zero clever kicker endings.**
   - Ban: *"it turns out," "which is how you know," "which is worse," "and that is the whole test," "some doors…," "people who…"*
   - Stop talking as soon as the fact, number, or question is clear.
3. **Zero negative framing or riddles.**
   - State what something IS, never what it is not. Ban *"not X, but Y"* and *"it wasn't X, it was Y."*
   - Never make the player decode a hint. State the offer, threat, deadline, or ask directly.
4. **Zero semicolons and zero staccato.**
   - No semicolons anywhere. Use periods or commas.
   - Do not write three or more tiny narration sentences (≤7 words) in a row. Connect ideas naturally.
   - Avoid stacked em-dashes (max one per paragraph, prefer simple commas or periods).
5. **Short, clear sentences. One idea per sentence.**
   - Cut throat-clearing (*"for one long second," "without looking up," "before anyone can slow her down," "in the way of people who"*).
   - Keep `prose` crisp and fast to read. Keep `leadIn` to 1–2 direct sentences (≥40 chars). Keep bridge `prose` plain and grounded (≥120 chars).
6. **Simple, direct, concise choice labels.**
   - Every choice button names the exact action in 3–10 plain words.
   - Bad: *"Take her money — and open your books to it, raw, like before."*
   - Good: *"Take the $2.1B and share raw operations data."*
   - Bad: *"Refuse. The railway is not for sale."*
   - Good: *"Refuse the buyout and stay independent."*
7. **Facts, numbers, names, and logic never change.**
   - Keep every dollar amount, percentage, week count, character name, company name, scene `id`, `when`, `requires`, `effects`, `goto`, `priority`, `weight`, `fuseEpochs`, `skipToWeek`, and ending outcome 100% intact.
   - Keep real founder/business words (*term sheet, cap table, burn, runway, board seat, down round, bridge loan, IPO, equity*). Translate obscure legal/aerospace jargon into plain English.

## Hard test gates

- `tests/prose.spec.ts` enforces no semicolons, no staccato, no presence hedges, no banned AI-tell tropes, and concise choice labels.
- `tests/echo.spec.ts` enforces no 5-word overlap between a choice `result` and its target scene prose.
- `tests/graph.spec.ts` enforces zero dangling refs, `leadIn >= 40` chars, bridge `prose >= 120` chars.
- `tests/economy.spec.ts` enforces all witness roads and balance invariants.
