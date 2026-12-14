# FATE, INC.

You start Hyperchute in a garage in 2031. The people you meet and the promises you make follow you to Teleport and Skyline. The final retrospective looks back 25 years after you started. The number of weeks you actually run each company depends on your decisions.

See [negotiations and saved games](docs/negotiations.md) for current terms, simulation results and rollback. The [launch audit](docs/LAUNCH_AUDIT.md) covers earlier fixes and outstanding release checks. The [design brief](DESIGN.md) contains early proposals, including a fourth company. The playable game has three.

## Fate Studio

Open [Fate Studio](https://fate.cx/studio) or [map.html](map.html) locally. Start with **Game brief** or press **/** to find a scene, a line or a character. Use **Try this choice** to play from a recorded position. **View path** shows the decisions that brought the founder there. The [Studio guide](docs/STUDIO.md) covers editing, verification and rollback.

**Story map** shows links across scenes. In its side panel, **View playthrough** highlights the selected decision and gives its replay command. This route takes the first two companies public and carries passengers to orbit.

```sh
npm run audit -- --seed=3
```

The map contains spoilers and editing tools. The web build encrypts it when `FATE_MAP_PASS` is configured. Keep the plaintext file out of public hosting.

## Verify a change

Use Node 22 and install dependencies with `npm ci` on a clean checkout.

```sh
npm run typecheck
npm test
npm run audit -- --verify
npm run build
```

The replay check runs the distinct first-seen seeds recorded in [sim/audit.json](sim/audit.json). For a deeper run, `npm run audit -- --forks` tries every other answer at each of those saved positions. See [browser checks](docs/ui-audit.md) for both readers. After an intentional rule change, generate a new sample into a temporary file and review the misses and differences before replacing that record.

```sh
npm run audit -- 10000 /tmp/fate-review.json
```

Use `npm run script` to export the current story into `script.md` and its matching lock. Save any outstanding editorial work before regenerating. Use `npm run map` to regenerate the local map independently of a web build.

## Code

- `src/content` contains the typed chapters, cast, conditions, and effects.
- `src/engine` runs deterministic decisions and save compatibility.
- `src/app` contains the web and local readers, landing page, sound, and ledger.
- `api` handles passkeys, payments, withdrawal, and editorial saves.
- `tests/sim/roads.ts` records targeted routes to every ending.
- `scripts/sim` runs larger playtests. The original million-life simulation predates negotiations. It remains a historical comparison.

Pushes to main start the production workflow. Check [AGENTS.md](AGENTS.md) and the release checks in the audit first.
