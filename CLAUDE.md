# VICTRIX: notes for Claude

Original old-school 3D RPG for iPhone (landscape). TypeScript, Vite, Three.js. The owner does not code: use plain English.

## Read first
At the start of every session and every round, re-read `PROGRESS.md`, `FULL_AUDIT.md` (every thing in the game, scored) and `LORE.md` (the facts all speech must agree with), and the owner's briefs: `full-game-audit-prompt.md` (the live one), `critique-and-deepen-prompt.md` (how speech and lore must be written) and `evolve-the-game-prompt.md` (the look). The briefs stay out of this public repository, so a fresh copy may lack them: `FULL_AUDIT.md` and `EVOLVE.md` hold the goals, the rules and the scores.

## Layout
- `src/sim` rules only, no graphics. `game.ts` fills `events`; screens read them. `bot.ts` is the robot player. `world.ts` holds the ground, gates and ladders. `debug.ts` is the test menu. `talker.ts` conversations and noticing, `watch.ts` paid jobs, `supper.ts`, `happenings.ts`.
- `src/data` items, things, people, quests, maps. Add content here first. `paths.ts` is the Paths (small goals with rewards). `badges.ts` the nine tutor badges. `ahead.ts` how to train each skill and the plans up to level 100.
- `src/view` the screen. `tex.ts` paints every surface, `geo.ts` builds shapes and leaf cards and holds the surface, rim-light and leaf shaders, `post.ts` the final picture (smooth edges, glow, colour, outlines), `wear.ts` clothes and tools, `body.ts` the shape of a person, `paint.ts` their painted skin and clothes, `motion.ts` how people move, `actors.ts` joins those and holds the creatures, `hair.ts` hair, `garb.ts` clothes, `forge.ts` weapons and armour, `props.ts` things people carry, `morph.ts` changes only the parts of a panel that are different, `stage.ts` the sky rock in the character maker, `sculpt.ts` + `beasts.ts` creatures in clay, `clutter.ts` small things in rooms, `civic.ts` landmarks, `carve.ts` interface frames, `chart.ts` the drawn map, `wares.ts` item models, `follow.ts` turns whole tiles and beats into smooth running, `village.ts` stalls, haystack and pedestal, `spots.ts` fish in the water, `fire.ts` the comet, `shows.ts` the landing and farewell films, `houses.ts` buildings by style, `furniture.ts` what goes in them, `keepsakes.ts` + `oddities.ts` secret and orchard objects, `pantry.ts` + `turnups.ts` food and lost things, `fittings.ts` + `homely.ts` + `trades.ts` what is inside homes and shops, `lands.ts` big things out of doors, `capes.ts` capes, `models.ts` other scenery, `surfaces.webp` the painted surfaces (made by `npm run paint`), `opening.ts` the fall, `ground.ts` land and water, `scene.ts` joins them, `pictures.ts` photographs models for icons and talking heads, `hud.ts` + `style.css` the interface. `src/audio` music and sounds, made in code (`noises.ts` creature voices and steady noises, `tunes.ts` the tunes).
- `src/data/mapkit.ts` tools for laying out land and houses, `city.ts` + `citizens.ts` the bigger Stillwind and its people, `wardrobe.ts` everything the character maker (`src/maker.ts`) offers, `finds.ts` the collection log and feats. `pockets.ts` the odd thing in each pocket (anybody with a `mark` needs a line), `remarks.ts` what people say as you pass. `talk.ts` how speech files are written, `speech/` what everybody says (`overheard.ts` to each other, `deeds.ts` about what you did), `lore.ts` the journal, `books.ts`, `looks.ts` examine lines (`AGAIN` holds the second and third look), `secrets.ts` + `keepsakes.ts` things nobody tells you about, `supper.ts` the big supper, `knacks.ts` powers by level, `happenings.ts` small events, `pets.ts` animals, `evening.ts` who goes to which inn.
- `src/save.ts` where saves are kept. `src/account.ts` accounts, on this phone only until there is a server: never pretend otherwise, never store a password. `src/main.ts` joins it all: loop, touch, mouse and keys, character maker.
- Underground is part of the same map: `plan.under` is its area, about 40 below ground. Ladders have `to`.
- Tutorial gates in `maps.ts` have `need`: the step number that opens them. Changing tutorial steps means changing those, `TAUGHT` in `hud.ts` and the recipe steps in `tools/touch.cjs`.

## Rules
- Nothing from any existing game: no names, text, maps, tunes, icons, tables or layouts. New libraries need a licence that allows sale; add them to `CREDITS.md`.
- Every test build sent out needs a new `BUILD` in `src/config.ts`. A new build opens as a first launch, with "Continue old save".
- Saves must survive updates: raise `SAVE_VERSION` and add a step to `MIGRATE` in `src/sim/state.ts`.
- Speech: under 142 letters, always skippable. Hint at the mystery, never explain it fully.
- The tutorial has no Skip buttons. Everyone runs, and one or two tiles away is a walk. There is no stamina and no lesson about it.
- No quests beyond the seven without asking. Do not start Stage 2 without a go-ahead.
- The look: modern, bright, stylised 3D (soft light, glow, leafy trees, people with real proportions, painted faces and layered clothes, dark blue slate panels in bronze frames, gold headings, parchment for reading) with old-school play. The owner called the earlier brown, blocky look outdated and boring. Never copy any game's art, icons, names, map or text.
- Keep it light: `Land.thin` in `ground.ts` thins far grass, shadows redraw every other frame. Aim under about 600,000 triangles in town at the normal zoom, counting shadows.
- Look at iPhone-sized screenshots before calling a visual change done. The owner's real game window is about 809 by 335.
- Test low graphics too: Auto can switch to it.

## Checks
- `npm test` rules, content, saving, every quest. `npm run playthrough 1 2 3` robot runs. `npm run xp` levelling speed. `npx tsx tools/rooms.ts <ids>` draws a room as letters, `tools/icons.cjs` photographs every item picture.
- `npm run build && npm run preview -- --port 4173`, then `node tools/browser-run.cjs` (whole game in the real build) and `node tools/touch.cjs [portrait]` (tutorial by finger taps; `FROM` and `UNTIL` split it: use 6, 11, 16, 21, three at a time, as each run stops after 72 seconds) and `node tools/desktop.cjs [keys|save]` (mouse, keys, dragging, opening a real save from the last version, `tools/old-save.json`).
- Quest steps may have `alts: {flag: {...}}`, which replace parts of the step once a `pick` has set the flag. Read steps through `stepOf`, never from the list directly.
- Talk conditions also include `feat:ID` and `echo:FLAG` (somebody has already greeted you about that flag).
- Street cries are in `src/data/cries.ts`. A new person needs some.
- `node tools/hear.cjs fx1|fx2|hits|beasts|tunes` measures sounds as a phone would play them (dev server running, Playwright on `NODE_PATH`).
