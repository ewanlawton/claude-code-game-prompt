# Progress and roadmap

**Stage 1 is built (`stage1-g`) and waiting for the owner to play it.** Rounds 1 to 7 of the evolve brief and every point in the owner's playtest list are in it. No score has reached 8 from fresh eyes yet, so the rounds go on: start with the open boxes at the end of `EVOLVE.md`. Do not start Stage 2 until asked. See `CHANGELOG.md` for what changed.

This is a single-player game saved on the device. There is no server and no real multiplayer. Accounts exist on one phone only: they cannot be used on another phone, and a lost password cannot be reset. The other newcomers are computer characters.

## Now: the full audit (started 26 December 2026)
The live brief is `full-game-audit-prompt.md`, with the speech and lore rules of `critique-and-deepen-prompt.md` folded in. Both are kept out of this public repository.
- The starting point is commit `56421ae` (build `stage1-g`), tagged `before-audit` on the build machine.
- **Steps 1 to 3 done:** 1,001 things listed and scored in `FULL_AUDIT.md`. `npx tsx tools/audit.ts [changes.txt]` updates scores and fails if anything in the game has no line.
- **Next:** `LORE.md`, then round 1.
- **Rounds planned:** 1 broken things and the talk box. 2 speech for the main people. 3 the rest of the town, overheard talk, examine lines. 4 books, journal, secrets. 5 control and combat feel, skills and useless items. 6 rooms, pictures, movements, menus. 7 onwards: whatever scores lowest.

## Not proven yet
- This build has not been run on a real iPhone. Speed, the on-screen keyboard over the login boxes, and how the films feel need checking there.
- Tutorial time is worked out, not timed with a person: about 10 minutes if you read everything, plus about 15 seconds of falling and 20 seconds of farewell.
- Play time for a real person is an estimate (90 to 110 minutes). The robot takes about 50.
- Boss difficulty for a real person is an estimate.

## Known weak spots
- The skill guide above about level 25 is a plan. Those things are not in the game yet.
- The market draws about 450,000 triangles at the normal zoom, about 800,000 on the frames that redraw shadows (every other one). Automatic quality lowers detail if the phone struggles.
- The name Victrix is also used by other companies. Check it properly before selling.
- Music and sounds are made in code. Levels were measured, but only a person can say if they sound good.
- Source lines are very long, which makes changes harder to review.

## Next, in order
1. Fix whatever real iPhone testing shows, speed first.
2. More faces that react, more hand-laid rooms, tunes you remember.
3. Stage 2 land beyond the Water Gate (needs a go-ahead).
4. iPhone app wrapper.
5. Accounts and saves on a server (replace `src/account.ts`), then real multiplayer. The rules in `src/sim` are already separate from the screen so a server can run them.
