# Play and resume audit

## Mobile landing check · December 14, 2026

The production check of `03c6ee2` found five missing phone images, including the opening artwork. The scroll and [image generator](../scripts/art/landing-sm.ts) now share the same backdrop IDs. We rendered the five missing WebP files from the existing art and fixed the visible layer so it switches to the original if a small image fails.

Chromium decoded all nine landing backdrops at phone width. A simulated failure of the opening image displayed the full-size version. The [landing test](../tests/landing.spec.ts) checks both sizes. Rerun the generator after changing artwork. Revert this document's mobile fix commit to restore the previous images and loader together. Game rules and saves are unchanged.

## Changes

- `src/app/main.ts` gives Classic and Drama the same negotiation controls, then restores the player’s preferred reader. The engine controls the sequence, leverage and legal choices. The latest reply, effects and transcript save together. Reloading keeps that reply on screen. Older saves with only a bar open at the offer to avoid granting a reply twice. A repriced offer displays in full.
- Both readers follow the actual queue through films and interruptions. Choice results remain readable before the next film or ending. A closed company opens at its epilogue even if the saved queue is empty or still contains a film. The final interlude closes the record once. The Skyline vote shows only its actual tally.
- Committed actions save before their animations. Old choices, open drawers, confirmation dialogs and repeated keys cannot trigger another decision underneath. A short tap, pointer exit or lost focus cancels a hold. Activation without pointer events offers a confirmation. Development reset and skip controls require a development build.
- Welcome distinguishes active weeks at the current company, closed chapters and completed lives. The final scene looks back from the 25th anniversary in 2056, or a later year if needed. It reports actual operating weeks separately. The anniversary adds no weeks to the engine or score.
- Save loading checks the chapter, queue, progress, negotiation and ending references, cap-table rows and transcript fields, then applies the repairs described in [the engine audit](engine-audit.md). An unreadable record stops at recovery. The web game verifies the signed account and filing before using a device cache. A failed sync warns the player and offers a retry. Withdrawal first waits for a successful sync. Repeated checkout callbacks cannot start two lives.
- Paid players see the withdrawal deadline on the invoice, before answering Tomás and before early surrender. Community results disclose historical simulations. Local games omit online controls.
- `locks.ts`, `stage.ts`, `simhud.ts` and `leaderboard.ts` credit the correct unlock, distinguish alternatives, show actual ownership after dilution, use UTC dates and label Skyline’s ascent correctly. The company panel reflects cast departures and rehires, arrears and break-even cash flow. Reports use authored titles and allow Teleport’s leadership change to be a resignation or dismissal. An unplayed speaker left in a closed queue stays unmet. The ledger and controls fit narrower screens in `style.css`.
- `audio.ts` loads tracks on demand, retains twelve recent buffers and stops retrying missing tracks in a loop that could freeze the first gesture.

## Verification

Run from the repository root.

```sh
npm run typecheck
npm test -- tests/stage.spec.ts tests/locks.spec.ts tests/sound.spec.ts
node scripts/check-ui.mjs
node scripts/check-ui.mjs --all
```

The optional browser check uses Playwright Core and its Chromium binary. If installed elsewhere, set `NODE_PATH` to the directory containing `playwright-core`. The audit used version 1.64.1. It bundles the local game in memory and intercepts all requests. It plays one first-legal-choice biography per reader with reduced motion, reloads on each negotiation response and verifies final resume. Each reader also tests nine negotiations including older saves, a bankruptcy during a negotiation, six closed queues, both treaty results and recovery from a corrupt transcript.

With `--all`, each reader also loads 458 positions drawn from complete playthroughs. It activates 376 authored exits and 63 replies, compares the full saved state with the reducer and checks all 19 ending titles. Consecutive scripted films share one save at the end of the sequence.

Additional Chromium checks used real pointer and keyboard events, interrupted holds, a reload during the decision animation, damaged saves and widths from 320 to 1366 pixels. A separate local mock exercised unavailable account records, paid and zero-fee warnings, duplicate callbacks, a stale cache after withdrawal, failed writes, retry and blocking withdrawal after failed sync. Live passkeys, payments, refunds and cross-device sync still require a staging check.

## Rollback

Find the patch with `git log --oneline -- docs/ui-audit.md`. Inspect its changes with `git show` and revert the affected hunks on a review branch. A full revert needs the corresponding engine and cloud interfaces because the readers use the negotiation helpers, save repairs and account-bound writes. Retain player records and rerun the checks above.
