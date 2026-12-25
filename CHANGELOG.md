# Changelog

## stage1-c
**World**
- The Cradle is rebuilt as one guided walk: landing house, stores, pond, kitchen, records house, old mine workings underground, bank, bird tower, council circle.
- Stillwind has a chapel, two cottages, a dry river with a bridge, hedges, stalls and street lamps. Buildings come in different styles and are furnished inside.
- New small dungeon, the Sinkhole, with a new creature (the dripling) and a chest to find.
- New painted surfaces, grass that moves, warmer light, dark caves with firelight, hens, sheep and cats.
- New opening scene.

**Play**
- Tutorial has 27 short steps. Buttons appear one at a time and flash when they are needed. It teaches sword, bow and magic.
- You are greeted when you reach Stillwind.
- Paths: four lists of five small goals with rewards.
- 28 bag slots (was 24). Drag items to move them. Tidy button.
- Character maker: ten hair styles, beard, height, trousers.
- Gold outline on the lesson target, white or red on what you tapped. Experience bar. Bigger map that you can tap to walk.
- People no longer stand inside each other.
- On a computer: right-click menus, keyboard shortcuts, names when you point at things.

**Under the hood**
- Saves are version 2. Version 1 saves are updated when opened. Someone halfway through the old tutorial starts the new one.
- Saving sits behind one small file (`src/save.ts`), ready to be swapped for a server.

## stage1-b
Look, interface, movement and tap response rebuilt.

## stage1-a
First playable version: the Cradle, Stillwind, twelve skills, combat, seven quests.
