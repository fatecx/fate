# FATE launch audit

Audited on December 14, 2026. The starting checkout and previous production release were `1d207ec` in `fatecx/fate`. The existing Vercel project is `fate`.

The [negotiation update](negotiations.md) supersedes the gameplay counts and rollback target below. It changes five negotiations, their consequences and how earlier saves resume after funding. The account and payment checks still apply.

## Original release decision

Ship the audited [player](https://www.fate.cx/) and [Studio](https://fate.cx/studio) together through the existing [main workflow](../.github/workflows/ship.yml). The update retains the same domain, ownership and historical million-life sample. It requires no data migration. For an urgent rollback, restore the previous Vercel production deployment for `1d207ec` and follow up with the corresponding Git revert before the next push.

The [first combined build](https://github.com/fatecx/fate/actions/runs/49263937332) passed type checking, 162 tests and 70 recorded biographies from a clean install. Live checks identified two follow-ups for [phone artwork](ui-audit.md) and [Studio music lengths](STUDIO.md). The follow-up build passed 164 tests locally, including the optional audio check.

We checked the live checkout plan, save schema and passkey challenges without making a purchase or editing a save. The account and payment tests use fixtures. Complete this staging rehearsal before promoting the game to a wider audience.

1. Register a real test passkey, resume on a second device, then verify a stale tab cannot replace the newer record. Check the same flow with a pre-audit biography.
2. Confirm a test purchase, retry its receipt once, and verify one payment and one biography. Test a discounted payment and a zero-fee filing. Confirm the provider returns the expected plan and settled amount.
3. Use a refundable test payment. Withdraw before answering Tomás, verify the processor and all four record tables, and confirm the old cache cannot reopen the filing. With another test account, check that filing and early bankruptcy both close the withdrawal window.
4. After deployment, check the player, ledger, passkey origin and Studio unlock on the live domain. Recheck provider credentials and data permissions before any future ownership change.

## Evidence

The [negotiation and reading pass](ui-audit.md#negotiation-and-reading-pass--december-14-2026) compares the later production baseline `6c2a143` with the revised nine negotiations. It includes the rollback order, the checks for unchanged outcomes and a separate test of the first-button shortcut. The new script export contains 1,376 blocks and the suite now has 167 tests.

The original 90 tests passed while fresh biographies ignored their seeds, negotiation prompts could repeat, and a founder who missed Marcus could lose the entire Skyline story. A structural graph alone cannot detect those failures. The new [coverage record](../sim/audit.json) stores the seed of a completed life for every individual item. The [interactive map](../map.html) shows complete played routes with the requested decision highlighted. Search an ID or title and press Enter. Use **View playthrough** to see the exact choices through all three companies. Solid links are direct consequences. Dotted links identify potential dependencies. Draw conditions apply when the dealer selects the scene. A direct link can bring it forward. The clock waits while the player reads and the week advances when the queue empties. The deadlines express game time.

| Item | Exercised |
| --- | ---: |
| Scenes | 183 of 183 |
| Final choices including bridges | 376 of 376 |
| Replies across nine negotiation rooms | 63 of 63 |
| Chapter endings | 19 of 19 |
| Conditional scene or film variants | 59 of 59 |
| Negotiation starting modifiers | 14 of 14 |
| Achievements | 25 of 25 |

The 10,000 biographies covered 1,272,431 engine transitions. They use random, greedy, and score-seeking policies, plus targeted choices that stress cash flow and prove the three-triumph path. This sample establishes reachability for individual branches. It does not enumerate every sequence or estimate player odds. The old million-life run, published odds, and leaderboard seeds belong to the earlier rules. The landing page and map now identify that history explicitly. Live decision splits still include the historical sample.

- Run `npm run audit -- --verify` to replay the 70 distinct seeds that cover this table. CI checks them on each push. A changed path must be investigated before refreshing the evidence. Run `npm run audit -- --seed=3` to trace Hyperchute IPO, Teleport listing and Skyline ascent in one life. Scene, round and choice indices in the report start at zero.
- Run `npm run audit -- --forks` for the larger check. It serialized and restored 8,533 playable positions, exercised voluntary bankruptcy at each, rejected 919 locked inputs and finished 9,307 additional careers. It tries each alternate action once at those positions and plays forward with a seeded random policy. Every scene has an unconditional non-spending option except the treaty count and two required payments. Tests check the two funding chains and the mutually exclusive vote outcomes.
- The test suite includes 21 authored ending routes, all 108 two-reply combinations in fully unlocked rooms, all 16 Teleport voting coalitions under both Omid loyalty paths and all 32 Skyline coalitions. A separate serialization check round-tripped 2,993 actions across the 21 routes.
- Chromium completed both readers with media unavailable. It checked negotiations, saved endings, interrupted input and both treaty results. [The extended browser check](ui-audit.md) ran 458 cases in each reader. All 376 exits and 63 replies produced the expected engine state, and all 19 ending titles matched. Replaying an uninterrupted film sequence checks the save after its last panel.
- The map check opened all 202 nodes and all 714 playthrough links. It found no overlapping cards and checked search and narrow layouts. An encrypted build rejected a wrong passphrase, unlocked and reopened after a refresh. The landing preview used all three opening decisions at 390 and 1440 pixels.
- Generated 125 biographies with each of the two earlier engines, `d15c1e8` and `1d207ec`. The current save validator accepted all 29,562 serialized engine snapshots with empty transcripts. It always found a legal next step in a playable position. I finished a sample of 427 continuations covering the distinct scenes, reply stages and closing states seen in each set. Chromium also checked the two earlier Hyperchute fundraising rooms in both recorded outcomes and confirmed that a signature in history still closed withdrawal. No live account data was used.
- A separate save check compared each of the 8,533 positions with the next playable position, the completed life, immediate voluntary bankruptcy and the state after leaving that bankruptcy. All four continuations won in either sync order. A conflicting device can no longer replace a committed bankruptcy with a later one. A founder who quits during a negotiation keeps the replies already given.
- Chromium registered and re-presented a virtual passkey with the actual verification library and a local account fixture. Mocked cloud tests covered duplicate checkout notifications, read failures, a corrupted local copy and a rejected ending. The ending only reached the ledger after a successful retry. A 125-row ledger fixture correctly ranked humans beyond the global top 100. An unavailable ledger now displays an error.
- Payment fixtures follow [Whop payment retrieval](https://docs.whop.com/api-reference/payments/retrieve-payment) and [refund confirmation](https://docs.whop.com/api-reference/payments/refund-payment). The game accepts a verified fee of zero and checks the plan and amount. A missing price no longer defaults to $20. Either a recorded answer to Tomás or the filing flags close the window. A malformed record stops the request. Only a confirmed full refund of the matching payment allows record deletion. An interrupted cleanup can be retried with the same payment key. The staging checks above remain necessary.
- The script export contains 1,375 blocks, including the negotiations. Applying it without edits in an isolated copy changed zero files.
- Node 22 passed type checking, 159 tests in 19 files, and the production and itch.io builds in a separate checkout using the committed lockfile. The ZIP passed its integrity check. The Vite build warned about a 602 kB shared bundle before compression. Installation warned about two transitive development dependencies, `tar` and `stream-to-promise`. The existing dependency edits were left alone. The native desktop bundle was outside the fate.cx release check.

## Decisions to review

**Skyline construction.** Before this fix, fundraising added hundreds of millions to the treasury without paying for construction. The original million lives never reached four Skyline rescue scenes or insolvency. I chose a $390M first invoice. The smaller $350M round requires $40M from existing cash. The larger $600M round retains $210M of the wire. The decision and invoice show these costs. The charge has its own commit, `93c9ed3`.

A paired check used identical random policies for 1,500 lives with and without the charge. Of 696 founders raising $350M, 26 saw a rescue and four reached insolvency with the charge. Previously neither occurred. Nineteen changed endings, with six additional bankruptcies. All 804 founders raising $600M kept the same ending. This experiment isolates the charge and says little about how humans will play.

**Time.** The retrospective looks back from 2056, 25 years after the garage opening. Earlier shutdowns shorten active play. The game reports actual operating weeks separately and never adds artificial payroll or score for the retrospective. This preserves existing chapter pacing. Across the 70 covering routes, the three companies operated for 217–420 weeks in total. Including interludes, the simulated clock advanced 373–1,016 weeks. A full 25 years of operating decisions would require a separate pacing and content change.

**Continuity.** Saves with a pressure bar but no round number reopen at the offer. This can skip a remaining reply and prevents duplicate rewards. The earliest builds sometimes saved the effects of a reply without recording the reply itself. For June’s two rounds, a weakened offer keeps the best remaining original price and a lost offer keeps the repriced terms. Without any marker, a room can replay once after upgrading. The original exchange cannot be reconstructed from that save. Past money, scores and applied stress remain intact. New histories retain negotiation replies and the original seed. Cloud writes check the account and the version read. When two saved paths conflict, the committed cloud path wins. A failed write warns the player. Save state and public scores still originate on the client. Competitive integrity would require separate server validation.

## Change and rollback index

| Change | Commit or source |
| --- | --- |
| Queue, deadlines, seed, negotiation order, buyout, simulator and legacy repairs | `49ca6c8`, `e79fe31`, `9692f12` · [Engine report](engine-audit.md) |
| Cast, money, contradictory dialogue, eligibility, badges, early exits and shared endings | `1eb3ad8`, `1fe90b1`, `c4c49eb` · [Story report](story-audit.md) |
| Construction cost | `93c9ed3` |
| Save versions, account changes, receipt verification and refund cleanup | `9ccd156`, `32893fc`, `fc3ac41`, `ff5a97c` · [Cloud tests](../tests/cloud.spec.ts), [filing tests](../tests/filing.spec.ts) |
| Mid-negotiation bankruptcy, closure conflicts and save consistency | `77f45dc` |
| Earliest fundraising save compatibility | `96daf25` |
| Withdrawal eligibility on a damaged or partially restored record | `ed6c7c7` |
| Passkey verification and binary encoding compatibility | `e648cff` · [Passkey tests](../tests/passkey.spec.ts) |
| Landing, filing warning, personal loan due on sale, historical simulation copy | `36a5ed4`, `c42450c` |
| Stage controls, outcomes, ending persistence, audio, rendering and resume | `c55d318`, `93dca2a` · [Interface report](ui-audit.md) |
| Cohort rankings, mobile ledger and company balance at exit | `2808d05` |
| Burnout expenses, second-crisis warnings, forced closure reasons and filing copy | `34e74b1` |
| Type checks, production controls, graph, artwork and voting tests | `4b1af6a`, `9a8e951` |
| Script export and [choice map](../scripts/map/generate.ts) | `430b501`, `075730f`, `31c6587` |
| [Coverage and alternate paths](../scripts/audit.ts) | `98af5ab`, `31c6587`, `f4ee86a` |
| [Browser checks](../scripts/check-ui.mjs) for every decision, reply and ending | `3239fdc` |
| Reduced motion on the map and removal of developer click handlers from production | `cb1a4e7` |

Review `git log --oneline 1d207ec..HEAD` and `git show <commit>`. For a single change, use `git revert <commit>` on a review branch and rerun the checks. For example, reverting `93c9ed3` removes the invoice. Expect missing emergency routes to be flagged by the audit. For a full comparison, create a separate branch at `1d207ec`. Keep the four pre-audit commits and the existing lockfile edits intact. The former buyout format and earlier reducer are interdependent, so roll those changes back together. Regenerate derived files after any approved rule change. Reverting code cannot undo a payment, a refund, or writes to a live database.
