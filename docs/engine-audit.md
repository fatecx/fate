# Engine and simulation audit

## Changes

Commit `49ca6c8` fixes the reducer, the simulation clients and the tests.

- A new biography keeps its requested random seed. The old reducer overwrote every starting seed with zero. Replaying the same seed and actions remains deterministic.
- Answering a scene cancels its deadline. A real missed deadline still adds eight stress. A cash rescue removes other queued emergencies whose conditions just stopped being true. Direct story links take priority and a resolved scene cannot be enqueued again.
- Each negotiation records the responses in order. The engine enforces the next legal round, computes the displayed pressure and blocks the final choice until the exchange ends. Each successful action advances the save revision, including replies within one week. Stress resolves at the final decision.
- A buyout retires Omid’s entire remaining stake for the authored price. Other holders retain their relative shares and together own 100%. Earlier code dropped a flat 20 points from the table.
- The test pilots, command-line simulator, diagnostic trace and optional language-model playtester take the same negotiation actions as players. Invalid runs fail the simulation command. Local output defaults to `sim/local-report.json`, separate from the historical million-life `sim/report.json`. Earlier simulation odds describe earlier rules.

## Existing saves

The [negotiation update](negotiations.md) also repairs pending cash emergencies from older clients. It uses the normal weekly close when the queue becomes empty. A decision already in the history stays there.

`src/engine/save.ts` removes obsolete timers and repairs a recorded Teleport buyout while that cap table still exists. Commit `e79fe31` also restores cast and badge flags from recorded choices in order. Loading leaves past scores, economic outcomes and already-applied stress intact.

Older saves recorded a negotiation bar without a round number. The engine preserves that bar and resumes at the deal. This can skip a remaining reply in an old mid-negotiation save. It prevents a second award for a reply that was already applied. New saves resume from the exact recorded response.

Revision `d15c1e8` predates the pressure bar. In commit `96daf25`, a saved Hyperchute room marked lost resumes at the repriced offer. A shaken room keeps the original price without the counteroffer. Existing numeric pressure always takes priority. Some early saves applied reply effects without leaving any marker. The game cannot distinguish those positions from an untouched room, so one exchange can repeat on upgrade.

## Verification

- `npm run typecheck` and `npm test -- tests/engine.spec.ts tests/determinism.spec.ts tests/economy.spec.ts tests/live.spec.ts tests/stage.spec.ts` check persistence, seed handling, all 108 fully unlocked two-reply combinations, early closures and 1,000 simulated biographies. The 21 routes in `tests/sim/roads.ts` each verify a specific decision and ending across all 19 endings.
- `npm run sim -- --runs=500 --seedbase=20817` completed 4,000 biographies across eight policies in 67.7 seconds on the audit machine. It reported zero errors and covered 182 of 183 scenes. The Teleport robot sale required a targeted cash shortage. Replaying the random, greedy and elite samples in the test runner matched the three policies’ chapter ending counts and runway panic rates. A separate offline mock checked the language-model client’s exchange handling.
- `npm run audit -- --verify` checks the targeted routes recorded in `sim/audit.json`. Reaching each branch establishes individual reachability. It cannot prove every possible combination of decisions.

## Rollback

Inspect `git show 49ca6c8` and `git show e79fe31`. For a narrow change, restore the relevant hunks and rerun the checks above. A full rollback also needs the corresponding UI, story and audit changes because they import negotiation helpers, use the buyout effect and share the route definitions. Keep existing save data intact.
