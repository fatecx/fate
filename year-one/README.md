# FATE, INC. — Year One

Run `npm run year-one` from the repository root to build the standalone edition into `dist-year-one/`. Only that directory is the game. The normal web build remains in `dist/`.

The standalone edition uses the same deterministic engine as fate.cx. It keeps the first company, resolves Vance’s promised investment before the time jump, and ends with a route-specific choice in week 52 or an earlier sale or bankruptcy. Progress belongs to this browser and origin. There is no account or transfer to the full game.

Run `npm test -- tests/year-one.spec.ts` for chapter and branch checks. With Playwright Core available and `CHROME_PATH` pointing to Chrome, run `node scripts/check-year-one.mjs` after building. It uses isolated browser contexts and serves files through request interception. Run `opengame check . --build --json` for OpenGame packaging checks.

The original Hyperchute story and gameplay date to August 2026. The newer presentation, negotiations and standalone ending build on that game. Disclose that history when checking jam eligibility. The creator must approve each upload and each publication separately.
