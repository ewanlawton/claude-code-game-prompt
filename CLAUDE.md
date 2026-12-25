# Thornwake: notes for Claude

Original old-school 3D RPG for iPhone (landscape). TypeScript, Vite, Three.js. The owner does not code: use plain English.

## Layout
- `src/sim` rules only, no graphics. `game.ts` fills `events`; screens read them. `bot.ts` is the robot player. `world.ts` holds the ground, gates and ladders. `debug.ts` is the test menu.
- `src/data` items, things, people, quests, maps. Add content here first. `paths.ts` is the Paths (small goals with rewards).
- `src/view` the screen. `tex.ts` paints every surface, `geo.ts` builds shapes and leaf cards and holds the surface, rim-light and leaf shaders, `post.ts` the final picture (smooth edges, glow, colour, outlines), `wear.ts` clothes and tools, `actors.ts` people, creatures and movement, `houses.ts` buildings by style, `furniture.ts` what goes in them, `models.ts` other scenery, `surfaces.webp` the painted surfaces (made by `npm run paint`), `opening.ts` the fall, `ground.ts` land and water, `scene.ts` joins them, `pictures.ts` photographs models for icons and talking heads, `hud.ts` + `style.css` the interface. `src/audio` music and sounds, made in code.
- `src/save.ts` where saves are kept. `src/main.ts` joins it all: loop, touch, mouse and keys, character maker.
- Underground is part of the same map: `plan.under` is its area, about 40 below ground. Ladders have `to`.
- Tutorial gates in `maps.ts` have `need`: the step number that opens them. Changing tutorial steps means changing those, `TAUGHT` in `hud.ts` and the recipe steps in `tools/touch.cjs`.

## Rules
- Nothing from any existing game: no names, text, maps, tunes, icons, tables or layouts. New libraries need a licence that allows sale; add them to `CREDITS.md`.
- Every test build sent out needs a new `BUILD` in `src/config.ts`. A new build opens as a first launch, with "Continue old save".
- Saves must survive updates: raise `SAVE_VERSION` and add a step to `MIGRATE` in `src/sim/state.ts`.
- Speech: under 142 letters, always skippable. Hint at the mystery, never explain it fully.
- No quests beyond the seven without asking. Do not start Stage 2 without a go-ahead.
- The look: modern, bright, stylised 3D (soft light, glow, leafy trees, big expressive heads, dark blue slate panels in bronze frames, gold headings, parchment for reading) with old-school play. The owner called the earlier brown, blocky look outdated and boring. Never copy any game's art, icons, names, map or text.
- Keep it light: `Land.thin` in `ground.ts` thins far grass, shadows redraw every other frame. Aim under about 600,000 triangles in town at the normal zoom, counting shadows.
- Look at iPhone-sized screenshots before calling a visual change done. The owner's real game window is about 809 by 335.
- Test low graphics too: Auto can switch to it.

## Checks
- `npm test` rules, content, saving, every quest. `npm run playthrough 1 2 3` robot runs. `npm run xp` levelling speed.
- `npm run build && npm run preview -- --port 4173`, then `node tools/browser-run.cjs` (whole game in the real build) and `node tools/touch.cjs [portrait]` (tutorial by finger taps; `FROM` and `UNTIL` split it: use 6, 10, 14, 20, three at a time, as each run stops after 72 seconds) and `node tools/desktop.cjs` (mouse, keys, dragging, opening a real save from the last version, `tools/old-save.json`).
