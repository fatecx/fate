# FATE, INC.

You start Hyperchute in a garage in 2031. The people you meet and the promises you make follow you to Teleport and Skyline. The final retrospective looks back 25 years after you started. The number of weeks you actually run each company depends on your decisions.

See [negotiations and saved games](docs/negotiations.md) for current terms, simulation results and rollback. The [launch audit](docs/LAUNCH_AUDIT.md) covers earlier fixes and outstanding release checks. The [design brief](DESIGN.md) contains early proposals, including a fourth company. The playable game has three.

## Fate Studio

Fate Studio (`map.html`) is **local-only** and ignored by git. Run `npm run map` and open `map.html` directly to inspect scenes, art, and playthrough paths. Start with **Game brief** or press **/** to find a scene, a line or a character. Use **Try this choice** to play from a recorded position. **View path** shows the decisions that brought the founder there.

**Story map** shows links across scenes. In its side panel, **View playthrough** highlights the selected decision and gives its replay command.

```sh
npm run audit -- --seed=3
```

Keep the generated `map.html` file out of public hosting (it contains spoilers).

## Public site during the OpenGame jam

Vercel builds `npm run build -- --mode coming-soon`. The homepage links to [Year One on OpenGame](https://opengame.io/g/6tqpztpiu7). The old `/play` routes return to the homepage, and `/ledger` stays available. The site leaves existing game saves alone. The standalone edition has separate progress.

To launch the full game on the web, remove the `buildCommand` override in `vercel.json` and deploy with the intended access mode below. This switch only affects the website. It does not publish the game on any storefront.

## Full game access, routing & holder snapshot

- `fate.cx/` — always the landing homepage (CTA switches to `Continue →` when a preview or wallet session exists).
- `fate.cx/play` — always the live game (wordmark, `HOME` button, and browser Back return to `/`).
- `fate.cx/ledger` — public Founders’ Ledger.

Year One is free, including for players who connect early. Before the Year Two film (`h_bridge_y2`), or before founding the next company after an early exit, players sign in with a Base wallet (EIP-6963 injected wallets or **Base Account** passkey smart wallet, verified via SIWE at `/api/auth`) and unlock the full three-company biography once for **$20 USDC on Base** (`/api/pay`, sent to the Studio Buxor Base Safe; overrideable anytime via `FATE_TREASURY_ADDRESS` + `VITE_TREASURY_ADDRESS`).

Holders on the static Base `$FATE` and Bitcoin Ordinals `Bureaucrats` snapshot can claim **one free filing per address** (`/api/claim`). Connected `$FATE` wallets see an automatic 1-click waiver; Bitcoin `Bureaucrats` and cold-vault wallets sign a read-only BIP-322 / `personal_sign` message. Import snapshot files with:

```sh
npm run allowlist:import -- --chain=base --collection=fate --file=snapshot.csv --min=1
npm run allowlist:import -- --chain=btc --collection=bureaucrats --file=bureaucrats.csv
```

## Website access modes

The standalone [Year One edition](year-one/README.md) always runs locally, regardless of website settings.

| `VITE_FATE_MODE` | Website sign-in | New purchases |
| --- | --- | --- |
| unset | Original wallet flow | Base USDC |
| `passkey` | Passkey first, with wallet access for existing founders | Whop for passkeys, Base USDC for wallets |
| `wallet` | Wallet first, with returning passkey sign-in | Base USDC |

Passkeys and wallets identify separate founders. Sign back in the same way to recover an existing paid game. The trial is local until the filing is confirmed. No paid biographies are merged or reassigned.

Before enabling Whop, apply [the additive database setup](scripts/passkeys.sql) and register the signed `payment.succeeded` webhook for the Fate account at `https://www.fate.cx/api/whop-webhook`. Use Whop API version `2026-12-16-2` and check the account, one-time USD plan and full $20 price in [the receipt validator](api/_whop.ts). Configure `WHOP_API_KEY` and `WHOP_WEBHOOK_SECRET` in the server environment only. Keep the existing Supabase credentials and `FATE_AUTH_PEPPER`. Set the same mode for the Vite build and server functions, then redeploy. The return URL never grants access. A signed notification creates the filing, including if the player closes the checkout tab.

Rehearse checkout and delivery with test credentials before enabling real purchases. Check the storefront name, receipt, available payment methods, sign-in on a second device, interrupted checkout and recovery of an existing wallet save. In a rollback, set the mode to `wallet` and retain the webhook secret and passkey tables for outstanding checkouts and returning players. Refunds and disputes require manual review.

With Playwright Core available and `CHROME_PATH` set, run `node scripts/check-passkey.mjs` and `node scripts/check-filing.mjs`. These use isolated browser contexts, a virtual authenticator, and simulated providers and storage. They do not make real purchases.

## Verify a change

Use Node 22 and install dependencies with `npm ci` on a clean checkout.

```sh
npm run typecheck
npm test
npm run audit -- --verify
npm run build
```

The replay check runs the distinct first-seen seeds recorded in [sim/audit.json](sim/audit.json). For a deeper run, `npm run audit -- --forks` tries every other answer at each of those saved positions. The [launch audit](docs/LAUNCH_AUDIT.md) records the latest gameplay and filing checks. After an intentional rule change, generate a new sample into a temporary file and review the misses and differences before replacing that record.

```sh
npm run audit -- 10000 /tmp/fate-review.json
```

Optional offline checks use an installed `playwright-core` and Chromium. Set `NODE_PATH` if the package is outside this checkout and `CHROME_PATH` to use a local Chrome executable. These scripts run headlessly and intercept all network requests.

```sh
node scripts/check-ui.mjs --all
node scripts/check-filing.mjs
```

The first script plays a full biography and reloads saved negotiations at two viewport sizes. It also reopens individual decisions in the same tab and checks the result against the reducer. The second script exercises the web gate with mock accounts and a simulated transfer.

Use `npm run script` to export the current story into `script.md` and its matching lock. Save any outstanding editorial work before regenerating. Use `npm run map` to regenerate the local map independently of a web build.

## Code

- `src/content` contains the typed chapters, cast, conditions, and effects.
- `src/engine` runs deterministic decisions and save compatibility.
- `src/app` contains the Drama-stage reader, landing page, sound, headless wallet/USDC checkout, holder claim panel, and ledger.
- `api` handles SIWE wallet auth (`/api/auth`), Base USDC payment verification (`/api/pay`), and snapshot holder claims (`/api/claim`).
- `tests/sim/roads.ts` records targeted routes to every ending.
- `scripts/sim` runs larger playtests. The original million-life simulation predates negotiations. It remains a historical comparison.

Published by **Studio Buxor**. Pushes to main start the production workflow. Check [AGENTS.md](AGENTS.md) first.
