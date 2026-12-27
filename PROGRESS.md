# Progress and roadmap

**The owner has `stage1-h` to play (27 December 2026): everything up to the middle of audit round 6.** The next build sent must be `stage1-i`. Rounds 1 to 7 of the evolve brief and every point in the owner's playtest list are in it. Do not start Stage 2 until asked. See `CHANGELOG.md` for what changed.

This is a single-player game saved on the device. There is no server and no real multiplayer. Accounts exist on one phone only: they cannot be used on another phone, and a lost password cannot be reset. The other newcomers are computer characters.

## Now: the full audit (started 26 December 2026)
The live brief is `full-game-audit-prompt.md`, with the speech and lore rules of `critique-and-deepen-prompt.md` folded in. Both are kept out of this public repository.
- The starting point is commit `56421ae` (build `stage1-g`), tagged `before-audit` on the build machine.
- **Steps 1 to 3 done:** 1,001 things listed and scored in `FULL_AUDIT.md`. `npx tsx tools/audit.ts [changes.txt]` updates scores and fails if anything in the game has no line.
- **Round 1 done:** `LORE.md`; new speech for everybody (conversation trees, answers with a manner, gossip, noticing what you did, wear and carry); overheard talk; books, letters and notes to find; a journal; small secrets; quests with choices; a new talk box; new movements; new room objects; many faults mended. Fresh critics scored it (story 5 to 9, player about 7.5 overall).
- **Round 2 done:** a real supper with the whole town at it; the Far Orchard; **knacks** (`src/data/knacks.ts`); **happenings** (`src/data/happenings.ts`); thirty animals you can pat (`src/data/pets.ts`); evenings (`src/data/evening.ts`). Three fresh critics scored it (player 7.5 to 9, artist 7.8 to 8.9, story 7.8 to 8.8). Their lists were then worked through: every home, shop and office laid out by hand, a dug quarry, the Mast and the Ear, the Wind Garden and the First Dent on High Town's lawns, a mural on rock, Crispin Stint and the price of a list, voices for every creature, footsteps by floor, fires that crackle as you pass, twenty tunes to collect, second and third things to notice about everything, a power of its own for each charm, people who notice the Paths you finish, shadows under people on low graphics.
- **Checked on the real build:** the tutorial by finger taps, an old save, load time and drawing cost against the build from before the audit (load 6.8 s against 8.3 s on this slow machine, about the same number of triangles).
- **Round 3 done:** three fresh critics; their faults mended (see `CHANGELOG.md`, "Audit round 3").
- **Round 4 done:** about sixty models rebuilt, rooms laid out again, sounds for a phone speaker, postcards. Three fresh critics scored it and their ten weakest things were worked through (see `CHANGELOG.md`, "Audit round 5").
- **Round 5 done:** new turns in two quests, warehouses rebuilt, followers with something to say about each place, shops that sell out for the day and let you buy back.
- **Round 6, done.** Art critic 8.1 across 212 things, story critic 282 things, old-school player critic 8.2 (quests 9.5, goals and first ten minutes 9, shops and making screens lowest). All scores are in, and the ten weakest things from each are fixed.
- **Round 7, under way.** Two fresh reviewers are playing (art: everything visual still under 9; player: everything about playing still under 9). Their reports land in the scratch folder as `critic_art8.md` and `critic_player8.md`. Done meanwhile: five new things to find in the empty parts of the map, 70 item descriptions tied to people here, new Guard and Vigour rewards, a new tune for the West End, clean edges on cave walls.
- **Next:** put their scores in, work each ten weakest, one fresh story reader for `r7keys_T` (items, people, paths), full tests, then Step 5 as build `stage1-i`. If this round brings no real gain, stop and say so.
- **Checks owed before `stage1-i`:** 809 by 335 pictures, low graphics in every district.

## Not proven yet
- This build has not been run on a real iPhone. Speed, the on-screen keyboard over the login boxes, and how the films feel need checking there.
- Tutorial time is worked out, not timed with a person: about 10 minutes if you read everything, plus about 15 seconds of falling and 20 seconds of farewell.
- Play time for a real person is an estimate (90 to 110 minutes). The robot takes about 50.
- Boss difficulty for a real person is an estimate.

## Known weak spots
- New tools, trees, ores and recipes above about level 25 are a plan for the lands past the Water Gate. The knacks up to level 100 are real.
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
