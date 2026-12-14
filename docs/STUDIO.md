# Fate Studio

Open [Fate Studio](https://fate.cx/studio) with the existing passphrase, or open [map.html](../map.html) from the checkout. Artwork and audio live in `public/`. The web build encrypts the hosted panel when `FATE_MAP_PASS` is set. The public repository includes the script and the unencrypted map. Keep confidential material out of both.

![Fate Studio with three illustrated chapters and the Hyperchute scene list](studio.webp)

## Live review · December 14, 2026

[Open the Studio preview](https://fate-4w7jfvffn-buxors.vercel.app/map) with the existing map passphrase. This snapshot of `e5b0e6f` runs on the Fate project's Vercel preview environment. It contains the encrypted panel and its media. Publishing and media saves are disabled. Drafts stay in the tab.

The production build writes one encrypted page at `/studio`. Both `/map` and `/map/` redirect there, including links to specific scenes. The local `map.html` source and passphrase stay the same. To reverse this move, restore the output path in `scripts/map/encrypt.mjs` and remove both redirects in `vercel.json` together.

The review snapshot remains separate and contains no player or backend. To retire the preview, remove only deployment `dpl_yagf5TbW1VE5YAnPfiX6F67ouUKU` from the `fate` project.

## Review a decision

For a quick comparison, open [Who Holds the Gavel](https://fate.cx/studio#scene/hyperchute:h_board). Expand a final choice and select **Try this choice**. Compare June’s backing, monthly reviews and the override. Each preview loads a real position where the choice is legal. Review the [contract rules and simulation results](negotiations.md) alongside the [offer from Marcus](https://fate.cx/studio#scene/hyperchute:h_offer).

1. Press **/** or **⌘K** (**Ctrl K** on Windows). Find `h_june_term` or search for a line of dialogue.
2. In **June’s Offer**, open a round to see the replies and their requirements. **After both replies** shows how the scene closes before **Final choices**. For the Sandhill meeting, [open the Series A scene](https://fate.cx/studio#scene/hyperchute:h_series_a) and select **Try scene**.
3. **Try reply** starts from a position where that reply is legal. Try a different answer, continue, undo or reset. Closing the preview drops the rehearsal. It never loads or writes a player save.
4. **View path** shows how the founder got there. Drag along the stress chart or expand **All decisions along this path**. Pick any step to inspect or play from there. The highlighted answer is the recorded one.

**Story** lists scenes in script order. **Story map** shows direct links and possible dependencies. A dotted link means a scene checks a condition another choice can affect. The engine resolves the actual sequence from the queue, eligibility, prior choices and seed.

**Cast** links characters to scenes through speakers, replies, effects and conditions. **Mechanics** explains the economy and links achievements to the chapter close that earned them. **Game brief** records the creative intent, including why a founder who loses all three companies should still have a memorable life.

The script and preview put replies in the same order as the game. Studio can show a locked reply for review. The player only sees eligible replies. The number on a button is a screen position. Keep the original prompt index in the script anchor so edits, saves and replays still refer to the same answer.

## Which data to trust

| Question | Source |
| --- | --- |
| What does a scene say? | [Game content](../src/content) supplies the current script, characters, films, alternate lines, outcomes and conditions. |
| What happens if I choose this? | [The game reducer](../src/engine/reduce.ts) applies the action in memory. Studio condenses the presentation and exposes extra information for review. |
| Has the branch been reached? | [Current audit](../sim/audit.json) records 10,000 completed lives, including targeted play. The explorer reconstructs the 70 runs that demonstrate coverage. These counts measure reachability. |
| How did the original million runs end? | **Simulations → Original million** reads the [archived totals](../sim/community.json). Those strategies played earlier rules. Choice wording changed, and `h_june_term` and `h_series_a` each gained a fourth option. Studio keeps historical visits at scene level. |

Studio is generated. Change the game at its source, then rebuild. The creative brief and the short explanations in [pages.ts](../scripts/map/pages.ts) are written by hand. Review those when the design changes.

## Editing and privacy

**Library** contains Script, Artwork, Music and the original graph. Each scene links to its script block and map node. Unpublished drafts stay in the open browser tab when switching tools. Bookmarks and recent scene IDs use browser storage.

The existing **Publish** and media review save actions can write to the configured repository. The local file can contact the live save endpoint when you explicitly use these actions. A push to main starts the production workflow. The inspector shows the built version until a rebuild and reload.

## Verify or revert

The first combined deployment (`03c6ee2`) displayed the 90-second composition brief for all 19 Music 2.0 auditions. Studio now reads `renderedSeconds` for each finished track in [music/v2.json](../music/v2.json). Update the field after trimming a track. With `ffprobe` installed, [the music tests](../tests/music-candidates.spec.ts) compare it with the actual MP3, rounded to the nearest second. The audio files and the in-game score are unchanged. Reverting the duration fix restores the previous build-time lookup.

Run from the project root. The last command uses the optional Playwright Core and Chromium setup in [browser checks](ui-audit.md).

```sh
npm run map
npm run typecheck
npm test
npm run audit -- --verify
node scripts/check-studio.mjs
```

The Studio change replaces the map entrance and unlock page, adds the reader, replay, search and bookmarks, and retains drafts during navigation. The script editor also preserves paragraph breaks when pasting multiline text. [Studio tests](../tests/studio.spec.ts) compare reconstructed lives with the audit.

The preceding game audit ends at `b9859d4`. Run `git log --oneline b9859d4..HEAD -- scripts/map` to find the Studio commit. Revert that commit to restore the previous map. If content has changed since then, run `npm run map` to rebuild the restored map. The [launch audit](LAUNCH_AUDIT.md) covers earlier gameplay changes separately.
