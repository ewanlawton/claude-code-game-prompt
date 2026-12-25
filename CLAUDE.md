# Thornwake: notes for Claude

Original old-school 3D RPG for iPhone (landscape). TypeScript, Vite, Three.js. The owner does not code: use plain English.

## Layout
- `src/sim` rules only, no graphics. `game.ts` fills `events`; screens read them. `bot.ts` is the robot player. `debug.ts` is the test menu.
- `src/data` items, things, people, quests, maps. Add content here first.
- `src/view` the screen. `tex.ts` paints every surface, `geo.ts` builds shapes, `wear.ts` clothes and tools, `actors.ts` people, creatures and movement, `models.ts` scenery and houses, `ground.ts` land and water, `scene.ts` joins them, `pictures.ts` photographs models for icons and talking heads, `hud.ts` + `style.css` the interface. `src/audio` music and sounds, made in code.
- `src/main.ts` joins it all: loop, touch, saving.

## Rules
- Nothing from any existing game: no names, text, maps, tunes, icons, tables or layouts. New libraries need a licence that allows sale; add them to `CREDITS.md`.
- Every test build sent out needs a new `BUILD` in `src/config.ts`. A new build opens as a first launch, with "Continue old save".
- Saves must survive updates: raise `SAVE_VERSION` and add a step to `MIGRATE` in `src/sim/state.ts`.
- Speech: under 142 letters, always skippable. Hint at the mystery, never explain it fully.
- No quests beyond the seven without asking. Do not start Stage 2 without a go-ahead.
- The look: old-school 3D RPG (textured low-poly, muted earth colours, carved stone panels, parchment talk). That style is wanted; copying any game's art, icons, names, map or text is not.
- Look at iPhone-sized screenshots before calling a visual change done.

## Checks
- `npm test` rules, content, saving, every quest. `npm run playthrough 1 2 3` robot runs. `npm run xp` levelling speed.
- `npm run build && npm run preview -- --port 4173`, then `node tools/browser-run.cjs` (whole game in the real build) and `node tools/touch.cjs [portrait]` (tutorial by finger taps).
