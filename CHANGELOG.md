# Changelog

## stage1-d
Made after watching a recording of the whole tutorial and the first minutes in Stillwind on an iPhone.

**Look**
- New lighting: soft edges, glow, warm sun and cool shade, cloud shadows, moving sky, stars, drifting leaves and fireflies.
- Trees and bushes have real leaves. New grass, wild flowers, water, cliffs and distant islands.
- New people: bigger heads with proper eyes that blink, hair in locks, rounder bodies and clothes. Smoother creatures.
- New interface: dark blue glass, gold headings, a clearer reading font, brighter icons, neat answer buttons.
- Sword trails, and a pillar of light when you gain a level.

**Faults fixed**
- Tapped things turned into a solid coloured blob. They now get a clean outline.
- Some roofs were inside out, so you could see through them.
- Caves were nearly black, with ladders that were hard to find. They are lit, and ladders have a shaft of light.
- Buildings in the way turned into rows of dots. They now fade out smoothly.
- Your character looked washed out close up.
- Messages in the corner never went away, and the same one repeated.
- Ladders made the whole screen flash white. It is now a short dark fade.
- The "look over" card covered the bag.
- Quests that ask you to look something over needed a held finger. A tap now does it.
- Making quests pointed at the anvil when you had nothing to make. They now lead to what is missing.

**Play**
- A trail of light on the ground leads to your next step (settings can turn it off).
- Things you need to put on flash in the bag.
- Automatic quality no longer lowers the picture when the phone itself limits speed.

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
