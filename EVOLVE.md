# The honest list

The goal: improve the test run, over and over, until it is good enough to build the rest of the game on. Someone who loves old-school RPGs should feel at home within a minute. Every model, movement, icon, screen and sound should be readable, charming, full of character and all of one world. Everything is our own. Existing saves never break. 60 frames a second is the aim on an iPhone, never below 30.

What matters most to the owner: choosing your character, models, animation, graphics and interface. The next build must be a big, obvious difference.

**Scoring:** 5 works but looks like a prototype. 8 would impress an old-school fan. 10 is a screenshot people share.
**Each round:** pick from the top, think of three ways, build, look at before and after at phone size, play it, run every test, load an old save, check speed, get a fresh pair of eyes, update this file and `PROGRESS.md`, save with Git.
**Before pictures** come from the Git tag `before-evolve`. Studio: `tools/gallery.cjs`. Screens: `tools/menus.cjs`. Rough player: `tools/chaos.cjs`.

## Where the brief and the game differ (the game wins)
- The brief says chunky and simple. The owner later chose photos with real proportions, painted faces and detailed clothes. We keep those people and push shape, contrast and chunk everywhere else.
- The brief says a carved interface. We have dark slate in bronze frames, which the owner approved. We keep the colours and make them look made by hand.
- Skill guides to level 100, Examine lines, badges, small goals (Paths), a shop and stall map, and compare already exist. They get better, not built twice.
- Foraging was swapped for Thieving at the owner's request.
- The jail town is the Cradle, and the first town is Stillwind.

## The list, most noticeable first

"Now" is my own score after round 7. The "weakest thing" column is what was wrong at the start. Fresh eyes score lower than I do: see the end.

| # | What | Before | Now | Weakest thing about it | What would make it a 9 |
|---|---|---|---|---|---|
| 1 | Choosing your character | 4 | 7.5 | 5 lists, one shirt shape, 11 hairs that look alike, a bare blue background | 20 hairs, 8+ of every garment, faces, builds, a big turning figure in a place from the story |
| 2 | Creatures | 3 | 7 | Tubes and balls stuck together. The Gloamling is a purple peg | Sculpted bodies with weight, faces and moods |
| 3 | Townspeople | 5 | 7.5 | Same height, same shoulders, same boots, same long neck and face. Three wear the same robe | You know each one from their outline |
| 4 | Buildings | 4 | 7.5 | One box with one roof, recoloured | Crooked, chunky, each shaped by who lives there |
| 5 | Gear you wear | 4 | 7.5 | Three metals, one shape, three colours | Each tier has its own outline. The best looks heroic |
| 6 | Fighting moves | 4 | 7.5 | One swing for sword, mace, axe and fists. No flinch, block or fall | Each weapon has its own wind-up, hit and settle. Bodies react |
| 7 | Interface frames | 5 | 8 | Flat blue boxes with a thin line. Looks like a website | Carved, riveted, layered, with real depth and small ornaments |
| 8 | Item icons | 5 | 7 | Thin things vanish. Bars, logs, crystals and bundles are one shape recoloured | One set with bold shapes, thick outlines and the same light |
| 9 | Ground and light | 5 | 7 | One flat green everywhere, weak shadows, no sense of height | Colour changes as you walk, warm light, cool shade, wind and drifting cloud shadow |
| 10 | Skill panel, spells, style | 5 | 7.5 | Rows of boxes with small print | Medallions you want to fill |
| 11 | Walk, run, idle | 6 | 7.5 | Smooth but everybody moves alike | Posture and stride suit the person |
| 12 | Level-up, quest done, defeat | 6 | 7.5 | Same box each time, plain defeat screen | Each has its own ceremony |
| 13 | Skill movements | 6 | 7 | Fishing hardly moves, cooking stirs nothing | Weight, tools and results you can see |
| 14 | Trees, rocks, plants | 6 | 7 | Trees good. All ore rocks share one shape. Two flowers share one | Type and tier clear from the outline |
| 15 | Fish and fishing spots | 7 | 7 | Good badges, dull water | Leaping fish, rings and light |
| 16 | Map | 5 | 7 | Square pixels, plain | Inked on parchment, readable |
| 17 | Insides of houses | 5 | 7 | Furniture along the walls | Clutter that says who lives there |
| 18 | Title, fall, landing, farewell | 7 | 8 | Good. The island on the title looks thin | The new light and shapes |
| 19 | Reasons to keep playing | 5 | 7 | No record of what you have found, no trophies, no pets | A collection log, feats, rare followers |
| 20 | Skill choices | 5 | 6.5 | Glints only | A relaxed way and a fast way in every skill |
| 21 | Combat depth | 6 | 7 | Triangle and food matter. Only bosses have a move to dodge | Every tough creature has a tell |
| 22 | Little world moments | 4 | 6 | The world waits for you | Falling stars, a passing merchant, a cat with opinions |
| 23 | Music | 6 | 6 | Pleasant, few hooks | Tunes you hum afterwards |
| 24 | Sounds | 6 | 7 | Same sound every time in places | Slight changes every time, more life in town |
| 25 | Story and talk | 7 | 7.5 | Strong voices. Little changes after quests | Something to hide, a reason to come back |
| 26 | First ten minutes | 7 | 7.5 | Clear. Lots of telling | Something fun in the first minute |
| 27 | Shops, bank, making | 6 | 7.5 | Clear but bare | A real counter and shopkeeper |
| 28 | Quest log | 7 | 7 | Reads well | Handwritten touches |
| 29 | Speed | 7 | 7 | Measured only on a computer | Checked on the owner's iPhone |

## The owner's playtest list (after `stage1-f`)
| What was asked | State |
|---|---|
| Called VICTRIX, a designed name, nothing written under it | done, seen |
| Everybody runs. One or two tiles away is a walk. No stamina | done, tested |
| Pim easy to reach | done, seen |
| One height. Boy and Girl | done, seen |
| Straying in the tutorial points you back to the quest box | done, seen |
| Told at the start to collect every badge. Badges never shown after the tutorial | done, tested |
| More talk, more humour | done in the tutorial and the new city |
| No magic orb. Motes stack to 9,999. A small counter only while a staff is held | done, tested |
| Faces like people in an RPG, not dolls | done, seen |
| Shoot the rats from outside the cage | done, tested |
| The mainland starts you with a set kit and some coins | done, tested |
| Quest box a little smaller. Free spaces shown under the map | done, seen |
| Several quests at once, follow one | done, tested |
| Given-things and talk boxes see-through | done, seen |
| Shops buy what suits them. One shop buys anything for less | done, seen |
| Running smooth, at once | done, measured on a computer only |
| No sideways swipes. Scrolling solid | done, needs a real finger |
| The city three times bigger, more creatures and fields | done, seen |

## Missing from the brief, added by me
- A way to see what every creature can drop, filled in as you find it (part of the collection log).
- Shadows and shapes that still work on low graphics, because Auto can switch to it.
- Colour is never the only clue (gear tier, plant kind, better or worse).
- Names and signs must stay clear of each other in a crowd.
- The tutorial hides the panel buttons as eight empty boxes, which looks broken.
- The place name stays on screen when you arrive somewhere by magic (seen in test pictures).

## What fresh eyes said
**After round 1 (a helper that had not seen the game before).** Overall look 6.5, light 6.5 (night 5), ground 6.5, buildings 7.5 outside and 5 with the roof off, people 5.5, Nibbler 7, other creatures 5, interface 6.5, icons 6. "Big, obvious improvement?" Not yet: most players would need the two pictures side by side. To do:
- [ ] A roof beam hangs in the air when a roof hides (windreach 24,50); a neighbour's roof fills the screen at distance 14.
- [ ] Cut-away houses look like white trays: keep back walls tall, thin dark top edge, more clutter.
- [ ] One long stern face for everyone, a child with an adult's face, carved lumps of hair (round 2).
- [ ] The hero is beige: needs one strong colour (round 2).
- [ ] Stoneback looks like the ore round it. Gloamling is a cone, hogs are black blobs, cage rats are the old ones (round 4).
- [ ] Barley looks like spikes in a doormat (round 4).
- [ ] Midnight from above is a dim brown day: bluer, darker, warm pools at lamps and windows.
- [ ] Grass swings from acid yellow to green in big soft blotches: halve it, break it up.
- [ ] Caves are flat pale beige: dark violet walls, pools of crystal and torch light.
- [ ] Three skill icons are dark mud on navy; item icons are thin (round 3).
- [ ] Bugs: black spikes in the grass at the cliff (43,13 and 46,14), a dark slab at the top of the view (49,9 and 43,13), chimney smoke is a big polygon, place name covers the hero's face, name labels overlap, shirt colours in the character maker come out wrong, ghost figure drawn over people close up, dotted fades look like noise.

**After round 2.** Character maker 7.5, faces 6, hair 7, clothes 7.5, gear 7, named townsfolk 8, animation 7, people in the real view 7. "Big, obvious improvement?" Yes: "the old people are pale, thin and similar, the new ones have colour, outlines, props and real costumes, and it shows at normal distance without being told." To do:
- [ ] The see-through effect tears ragged holes in people and leaves lamps glowing with no post: fade things whole. Keep townsfolk off the spot where you return.
- [ ] The name box in the maker covers a tall hero's head.
- [ ] Trousers look like underpants over leggings: carry colour and pattern over the hips.
- [ ] Face shapes and noses too alike, slender has the broad one's jaw and neck.
- [ ] The darkest skins lose their features at full size.
- [ ] Hushmetal is one pale lilac mass: dark indigo with bright edges and one glow, a smaller bell on the mace.
- [ ] Armour stops at the boots: foot plates with the greaves, darker under-layer on Ruddle.
- [ ] Hair band pokes through the closed Hush helm. Sorrel's hood is a plain slab behind.
- [ ] Hair looks carved: bigger locks, smoother crown, a soft shine, fainter grain.
- [ ] Stiff standing: weight on one hip, a slight smile, bent knees in a fight, enemies half a step back.
- [ ] Small: colour dots and row tabs small for thumbs, third row of tops only a sliver.

**After round 3.** Frames 8, skill medals 7, item icons 7, bag 4 (fixed since), gear 7, map 7, shop 8, bank 6, talk 8, special moments 7, title 8, maker 7, faces 6 (rebuilt since), hair 7, clothes 7, armour 7. "Big, obvious improvement."

**After round 6 (new eyes).** Overall 6.5. Title 7.5, town 7, night 7, buildings 7, rooms 6, people 6, faces 6.5, icons 6, bag 7, skills 7.5, shop 6.5, map 6, talk 7, quest list 5.5, quest box 5. Fixed since: sellers hidden behind awnings, a white hero, shop goods with no names, glowing windows by day, a half-empty weather hall, a quest list that said nothing.

**After round 7 (another pair of new eyes).** Overall 6.5. Town 7, night 6.5, buildings 6.5, rooms 6.5, people 6.5, faces 5, character maker 5.5, icons 7, bag 6.5, skills 7, shop 7, map 6, talk 7, quest list 6, quest box 6. Fixed after it, and not yet scored by anyone new: rounder eyes, a lower hair line and a softer chin, face choices that really differ, bigger Boy and Girl cards, near roofs that melt away, fewer names in a crowd, dark windows at night, a quest list with faces and "Start here", whole rows in the skill panel and shop, a map key you can see. Still open:
- [x] The great vane's letters tangled: now on enamel plates that read from both sides.
- [x] Large plain roofs and walls: patchy tiles, damp at the foot, rain streaks under the eaves.
- [ ] Hair passes through puffed sleeves.
- [ ] A stall's awning goes speckled when you stand right behind it.
- [ ] Bread does not stack. That is on purpose, but it looks like a fault.

**After round 8 (third pair of new eyes).** Overall 7. Town 7.5, night 7, buildings 7, rooms 7.5, people 6.5, faces 5, character maker 6, icons 7.5, bag 7.5, skills 7.5, shop 7.5, map 6.5, talk 8, quest list 7, quest box 6.5. Fixed after it, not yet scored by anyone new: softer and younger faces, no red band at the neck, jaws that no longer balloon, the maker panel whole on the screen, a map key with the arrow and the "!". Still open:
- [ ] Yellow and green roofs are still loud. Moss sits in squares.
- [ ] The boy and girl share too many features.
- [ ] Posts at the edge of the picture lean, because the lens is wide.
- [ ] The parchment of the maker against the slate of everything else: keep or match?
- [ ] The place name says "High Town" when you are inside the Weather House.

## Needs the owner's decision
None of these is in the game.
- A new quest: the great vane in High Town has pointed south for ten years. Somebody is holding it.
- A new quest: a boat that never left the harbour, and a passenger list with your name on it.
- A house of your own in the West End to fill with what you find.
- The name: "Victrix" is already used by other companies. A proper trademark check is needed before selling.
- Accounts that work on more than one phone need a server, which costs money every month.
