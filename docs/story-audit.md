# Story and choice audit

The chapter files in `src/content` define the story. The audit kept scene IDs, choice order and ending IDs intact. An ending shared by several routes now describes what those routes have in common. The specific deal, refusal or loss stays in the choice result. Later chapters use relative time because the earlier exits change the calendar.

## Hyperchute

- `act-one.ts` and `survival.ts` reconcile Mrs. Delgado’s stake, permit timing, unauthorized flights, courier work and Sofia’s weekly cost with the actual decisions. The wallet scene can appear with less than a week of runway. Refusing credit cards leaves the debt flag clear.
- `act-two.ts` and `act-three.ts` remove a viral publicity bonus that came after the negotiations that used it. The board meeting now fits both the $2M round and June’s $1.2M rescue. Negotiation labels describe June’s reaction. The founder still needs 55% for the deciding vote.
- `late-stubs.ts` and `index.ts` align the different MERIDIAN sales and allow a shutdown before the first delivery. Majority Owner and Never Needed a Rescue require an answer to Marcus’s formal offer, so immediate surrender earns neither. A stake above 50% qualifies. The smaller rescue round disqualifies the rescue-free badge.

## Teleport

- `act-one.ts` reconciles Ray’s single prototype, Vance’s customer advance, the hotel bill and the funding recap. Earlier failures and skipped meetings no longer imply previous deals.
- `act-two.ts` honors the independent seat clause even when Priya is a new contact. Without the clause, forcing her nomination requires knowing her. The $400,000 buyout retires Omid’s actual stake using the engine’s buyout effect. Transmissions take about 1.3 seconds each way. The handover fault can occur even when the player refused predictive controls.
- `act-three.ts` uses the same test for Omid’s support in negotiations and in the vote. The hearing, buyout and listing allow different board histories, disclosures and earlier bids. The shared departure ending covers resignation and dismissal.
- `survival.ts` records personal loans, robot sales and consulting only when accepted. `late-stubs.ts` and `index.ts` cover shutdowns before launch. Second IPO requires fair-price listings in both chapters.

## Skyline

- `act-one.ts` introduces Marcus even after two immediate shutdowns. The original gate required meeting him at Hyperchute and blocked the next proof scene. Mateo’s history and the funding descriptions now work on that route too.
- `act-two.ts` aligns the funding options, permit geography, time markers and construction savings in commit `1eb3ad8`. The follow-up commits for the negotiators and construction payment are separate.
- `act-three.ts` avoids assuming prior data access, fixed runway, a passenger service, a public safety report or a specific treaty pledge. The climb takes five days at the stated speed. `index.ts` covers voluntary sales and forced handovers, and keeps the shutdown ending valid before construction.
- `survival.ts` and `late-stubs.ts` no longer require a finished elevator or valuable TELEPORT shares. The $120M sale covers bridge and tunnel rights. Refusals leave the deal flags clear. Four Hundred Owners requires giving the crew equity. Independent Cable accepts either refusal of the ministry. Held Control Twice requires both the earlier coup win and the treaty win.

## Continuity and verification

The cast in `world.ts` and the chapter effects track departures, losses and Sofia’s return. The game records the relevant history across company changes. The save repair for older games restores world flags from recorded choices while preserving active gameplay outcomes. Existing saves can lack these facts when earlier decisions are missing from their history.

Run `npm test -- tests/story.spec.ts tests/engine.spec.ts tests/votes.spec.ts tests/live.spec.ts tests/economy.spec.ts tests/graph.spec.ts tests/prose.spec.ts` and `npm run typecheck`. The focused story tests check costs, gates, exclusive branches and badges. The economy and engine tests exercise the reducer. These checks sample full biographies and verify specific decisions, without enumerating every possible biography.

For the exact edits, use `git log --oneline -- docs/story-audit.md` and `git show 1eb3ad8`. Revert the applicable commit or individual hunks on a review branch. Keep later construction and engine changes separate, and rerun the checks before regenerating the map.
