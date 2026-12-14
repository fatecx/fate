# Negotiations and saved games

December 14, 2026 · [Before](https://github.com/fatecx/fate/tree/dc55ea1) · [Release](https://github.com/fatecx/fate/tree/82b1550) · [Studio](https://fate.cx/studio)

Five of nine negotiations used to offer the same decisions at every score. All nine now let the replies change what the founder can sign. We kept all 183 scenes, 63 replies, 19 endings and 376 existing choice indices. Six new choices follow the existing ones. Every old choice keeps its destination.

## Board control

[Try June’s board meeting](https://fate.cx/studio#scene/hyperchute:h_board). These costs apply before weekly spending, ordinary stress and meter limits.

| Final position | Terms for the deciding vote |
| --- | --- |
| +1 or +2 | June signs. Gain 1 founder point. |
| 0 | June signs for monthly reviews. Add 3 stress. |
| Below 0 with at least 55% ownership | Overrule June. Add 7 stress and lose 1 reputation. June loses 2 affinity and 1 respect. |
| Below 0 with less than 55% | June withholds her signature. An independent director breaks ties. |

Appointing the independent at any score adds 1 reputation and 3 stress. That director vetoes a separate executive job with [Marcus](https://fate.cx/studio#scene/hyperchute:h_offer). Selling for $200M and refusing the sale stay available. The job still needs at least 1 affinity with Marcus.

At 71.1% ownership, a founder can keep control through a defeat at a cost. In a targeted career at 53.24%, with Sofia gone and no help from Tomás, a draw was the best possible result. Monthly reviews give that founder a route to June’s signature.

## Other negotiations

| Meeting | How the final position matters |
| --- | --- |
| June’s seed round | Existing prices. $150K for 8% at even or better. A winning counter settles at 7%. A loss leaves $100K for 12%. |
| Sandhill Series A | Existing prices. $2M for 20% at even or better. The 15% counter settles at 18%. A loss leaves $1.2M for 26%. |
| Hale’s investment | Existing rule. Keep the appointment right at +2, or at 0 and above after naming the delay. Hale’s closing line now follows the same rule. |
| Fifth director | A win offers Priya and $125K for quarterly reviews. The CFO brings $250K. A prior appointment right still seats Priya directly. Otherwise a founder who knows her can appeal to the fund if Hale declines the joint nomination. |
| Removal vote | Seating Priya improves the opening position. A loss costs the option to stay as chair. A win lets the founder make one last appeal with raw data. Prior raw access still qualifies. Two allies among June, Omid, Priya and ALEPH still block removal. |
| Aurelia financing | Existing rule. Rashid drops the port option at +2, or at 0 and above after a direct question at tea. His closing line now follows the same rule. |
| ALEPH’s $2.1B | The live feed costs 14%. At 0, standard reports also cost 14%. Above 0, monthly certification replaces standard reports at 12% and 3 stress. Declining remains possible. |
| Treaty | Stand on the record at any score. At 0 or above a charter pledge earns 1 respect from Okonkwo. A win opens a fare veto for smaller nations and 2 respect. On a loss the commission can set fares for 1 respect. |

Okonkwo needs 2 respect. Two of four blocs must also back the founder or stand aside. Publishing the tear or granting a fare veto wins the smaller nations once. A veto never earns disclosure credit. The other blocs are Marcus, ALEPH and Chen.

## Saves and emergency credit

The old Mac app could queue credit cards before a wire and display them with $2.1M in the bank. The web player already rechecked emergencies after a funding decision. Both clients now recheck runway on load across all three companies and remove stale emergencies and their timers. An empty queue advances through the normal weekly close, including spending and stress.

Cards remain eligible below eight weeks of runway before Hyperchute’s last act. Maxing them adds $25K and $350 in weekly interest. Past choices, recorded stress and completed endings stand. Pending terms and future decisions use the new rules, including an existing shared board. The local Mac build is 0.1.1, signed only for local use.

## Verification

- A clean Node 22 checkout passed type checking, 180 tests and the production build. The [10,000-career route sample](../sim/audit.json) covered 1,271,630 actions, every scene, reply, choice and ending, all 66 story variants, 14 opening modifiers and 25 achievements. Seed 3 still earns three triumphs.
- `npm run audit -- --forks` restored 8,653 positions, rejected 1,088 locked actions and completed 9,441 alternate careers. All 379 negotiation starts had at least two possible menus across 4,149 legal reply pairs. A separate check varied ownership, allies and contracts across 50 starting configurations and 522 pairs. This establishes individual reachability. It cannot exhaust every possible life.
- Both readers matched the reducer on 464 browser cases each. Studio checked 727 links and every preview. Eight isolated Mac WebKit cases covered old saves, the three wires, genuine distress and board outcomes.

The new engine loaded 8,533 positions from the previous release. The previous engine loaded 8,653 in reverse. All had a legal next step and retained their history. We finished a career on the new engine after each of the 13 original decisions in the five meetings and on the old engine after each of the six new decisions. Restoring an older build restores its rules for future decisions.

The [vote tests](../tests/votes.spec.ts) fork a real career just before one decision. Read a route with `npm run audit -- --seed=4662`.

| Seed | Losing action | Winning action |
| --- | --- | --- |
| 4662 | Go home before the vote. | Send the final report after Hale reopens the file. ALEPH votes to keep the founder. |
| 1086 | Rely on the construction record. | Grant a fare veto. The smaller nations supply the deciding bloc. |
| 326 | Rely on the construction record. | Let the commission set fares. Okonkwo backs the founder. |

## Simulation comparison

The [original million](../sim/report.json) predates negotiations. Its report and the [community data](../sim/community.json) are unchanged. For this comparison we replayed the same 125,000 seeds with eight automated strategies on each version. All 2,000,000 careers completed with zero reported exceptions or violations. These are simulated frequencies. They cannot predict player behavior.

**Largest shift.** Taking the executive job fell from 4.88% to 2.45%. In a separate 10,000-career check, 239 of the 475 founders who previously took that job had agreed to shared control. Those terms now let the director veto it.

All three endings matched in 807,137 paired careers (80.71%). Some bots draw a random number for every available option. Changing the number of options shifts their later tie breaks. In the 10,000-career check, 8,107 triples matched normally and 9,578 matched when bot tie breaks were keyed to each scene and round. That control changed only the test driver. Neither experiment estimates how many human players would change course.

<details>
<summary>All 19 endings · counts per million and percentage point changes</summary>

| Chapter | Ending | Before | Revised | Change in points |
| --- | --- | ---: | ---: | ---: |
| Hyperchute | `acquired` | 392,634 | 408,680 | +1.605 |
| Hyperchute | `bankrupt` | 292,140 | 296,963 | +0.482 |
| Hyperchute | `walkaway_opensource` | 265,685 | 269,033 | +0.335 |
| Hyperchute | `become_them` | 48,818 | 24,460 | −2.436 |
| Hyperchute | `triumph_ipo` | 723 | 864 | +0.014 |
| Teleport | `bankrupt` | 427,497 | 423,725 | −0.377 |
| Teleport | `ousted` | 297,547 | 303,353 | +0.581 |
| Teleport | `swallowed` | 145,287 | 143,531 | −0.176 |
| Teleport | `listing` | 126,777 | 126,839 | +0.006 |
| Teleport | `puppet` | 1,495 | 1,303 | −0.019 |
| Teleport | `commons` | 1,397 | 1,249 | −0.015 |
| Skyline | `venture_state` | 495,255 | 495,293 | +0.004 |
| Skyline | `bankrupt` | 204,055 | 205,683 | +0.163 |
| Skyline | `garrison` | 130,823 | 129,757 | −0.107 |
| Skyline | `eminent_domain` | 48,650 | 47,391 | −0.126 |
| Skyline | `long_road` | 43,262 | 43,218 | −0.004 |
| Skyline | `port_authority` | 41,990 | 42,551 | +0.056 |
| Skyline | `cable_fall` | 35,231 | 35,272 | +0.004 |
| Skyline | `ascent` | 734 | 835 | +0.010 |

</details>

**Reproduction.** Run `npm run sim -- --runs=125000 --seedbase=331776` in separate clean checkouts of `dc55ea1` and `82b1550`. The command writes `sim/local-report.json`. Compare ending counts by strategy. The run here used ten batches per strategy, recorded each ending triple and used a faster copy of the plain game state in a temporary simulator. The regular simulator matched all report fields except timing for 212,500 earlier and 10,000 revised careers. The final speaker and introductory text corrections leave every simulation input used for decisions unchanged.

## Rollback

| Commit | Change |
| --- | --- |
| `521e5ac` | Repair pending emergencies, share the weekly close and clarify the card cost. |
| `a54ddcc` | June’s board agreement and Marcus’s job offer. |
| `a54d000` | Hale, Priya and the vote on removal. |
| `90e415c` | Rashid, ALEPH and the treaty. |
| `5fb721d` | Speaker attribution, visible explanations for locked choices and touch spacing. |
| `8ec5d33` | Check every reply pair at recorded negotiation starts and test rare states. |
| `ab01d9b` | Regenerate Studio, the script, its lock and the route sample. |
| `67b40e4` | Bump the Mac bundle version. |
| `3701a9e` | Replay the three decisive votes above. |
| `82b1550` | Explain a draw and an agreed nomination when showing locked alternatives. |

For an immediate web rollback, restore the [previous deployment](https://github.com/fatecx/fate/actions/runs/49276837734). This rehearsal in a clean checkout restored the exact Git tree for `dc55ea1`. The documentation commit can stay. Review the staged diff before committing.

```sh
git revert --no-commit 82b1550 3701a9e 67b40e4 ab01d9b 8ec5d33 5fb721d 90e415c a54d000 a54ddcc 521e5ac
npm run typecheck
npm test
npm run audit -- --verify
```

For one chapter, review its commit with the related tests and dialogue. Regenerate the route sample, script and Studio together. The stricter audit will flag a restored negotiation whose answers all lead to the same menu. For a Mac rollback, quit the player and restore the old app from the verified archive in `~/Library/Application Support/FATE/Backups/`. Leave biography storage in place. Rolling back preserves decisions already made.
