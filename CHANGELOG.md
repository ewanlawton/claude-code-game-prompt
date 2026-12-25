# Changelog

## stage1-f
Made from a written list of changes, five reference pictures for style and a recording.

**The start**
- A front door: log in, create an account, or play without one. Accounts live on this phone only, and it says so. Passwords are never stored, only a scrambled fingerprint of them.
- You fall as a comet, seen from far off, close up and from above. You hit a real haystack, bounce off it and land beside it in torn clothes, smoking a little.
- The arrivals book has two builds and six eye colours.

**The tutorial**
- 28 steps. No Skip button anywhere. The first lesson is running: you cannot move until you tap the boot.
- Nine tutors, nine badges. They are kept at the top of the Quests tab.
- It ends with a short film: you stand on the pedestal, the badges fly to you, and the tutors send you to the mainland in a flash of light.

**People and world**
- New people: smooth jointed bodies, real proportions, painted faces, layered clothes, and new movements that blend into each other.
- Stillwind is a crooked village now, not a circle: lanes, a market square, five kinds of stall, a duck pond, a chapel, gardens and odd corners.
- Ponds have smooth edges. Ripples lie on the water.
- Every fish has its own shape. A badge over each fishing spot shows what is there, and turns grey if your level is too low.
- Names show over people within six tiles.

**Finding your way**
- The round map draws the quickest path to your next step, with an arrow on the rim when it is out of sight.
- A flag marks where you are walking to, on the map and on the ground.
- Every shop and stall has its own picture on both maps. The big map has a key saying what each one sells. Tap a line to walk there.
- Tapping the ground closes a conversation and walks you there.

**Thieving instead of Foraging**
- Pick pockets for coins: hold a finger on a person. Steal from stalls while the keeper is not looking.
- Get caught and you see stars for a few seconds. The Watch may come running.
- Foraging practice in old saves becomes Thieving practice. Plants can still be picked.

**Panels**
- The bag is see-through.
- Compare: hold anything in your bag up against what you are wearing.
- Tap a skill to see how to train it, everything it does now, and what is planned up to level 100.
- The task box is smaller.


## stage1-e
Made after watching about 38 minutes of real play, from the tutorial to the last quests.

**Look**
- Night is a bright moonlit blue and passes in under three minutes. Caves are lighter.
- The grey void round the islands is now blue sky with heaps of cloud.
- Roofs melt away whole when they hide you, or when your target is inside. Settings can hide them always.
- People and creatures are bigger and the camera sits closer. Rocks show their ore. Barley grows in rows.
- New interface: dark blue slate in bronze frames, and parchment for talk, quests and rewards. Bigger icons and text. Nothing sits on top of anything else.
- Overhead speech is yellow and stays behind the interface. A message box sits in the corner and can be hidden.
- Quest givers have a gold mark over their heads. The thing your quest needs is outlined.

**Feel**
- Blows are shown when the weapon lands: a white flash, a shove, a burst of light, bigger numbers, and a gold one for your best hit.
- Spells and arrows fly in an arc and burst on landing. Chips fly as each axe or pick stroke lands. Trees fall over.
- Level-ups have fireworks and a banner saying what is new. Quest rewards and defeat have proper screens.
- Drop button in the bag: each tap drops one thing. Holding an item offers every one of its kind.

**Sound**
- Music has a new second voice, strings, bass and lute, and takes turns between them. Crickets at night.
- New sounds for hits, blocks, tools, falling trees. Every skill has its own level-up call. Loud moments no longer crackle.

**Fairer**
- Food is not eaten if you are not hurt. Stonebacks do not attack first. Old Tatter's fight is shorter. You hit a little more often.
- Things you cannot use yet say which level they need when you hold a finger on them.

**Faults fixed**
- On low graphics, roofs and the far view stopped updating.
- A quest target under a roof glowed but could not be tapped.
- Opening a bank or shop left the bag open afterwards, even in the tutorial where its button was locked.
- The open bag covered the run gauge. Labels such as "Climb down ladder down".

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
