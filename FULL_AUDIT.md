# Full audit

Everything in the playable test run, one line each: **1098 things**. The brief is `full-game-audit-prompt.md`. The standard ("Theirs") is the best-loved old-school RPG, for how it plays. We never copy what is in it.

**Scores:** 1 to 3 missing, broken or confusing. 4 to 5 prototype. 6 to 7 decent but behind. 8 close. 9 as good, one small thing left. 10 as good or better.
**How each was judged:** the tutorial by finger taps in the real build from a new character; the seven quests by a robot player in the real build, photographed at every step; every item, creature, face, model, building, room, movement and menu from a picture taken for this audit; words quoted from the game. **Not proven:** sound and music (I cannot hear them, so those are judged from the notes and earlier sound pictures), and anything that needs a real iPhone.
**Averages:** each group inside a category counts once, so 140 items cannot drown one big fault.
**Rounds:** a fresh reviewer scores what changed. The lower score stands.

| Category | Things | Average, start | Average, now |
|---|---|---|---|
| Movement and controls | 19 | 6.9 | 6.9 |
| The rhythm | 5 | 7.0 | 7.0 |
| Skills and levels | 26 | 6.6 | 6.6 |
| Combat | 44 | 7.2 | 7.1 |
| Quests | 13 | 6.5 | 8.1 |
| Items, drops and shops | 174 | 6.6 | 6.7 |
| Speech and characters | 97 | 5.1 | 8.0 |
| Lore and secrets | 38 | 5.6 | 8.3 |
| The world | 399 | 6.4 | 6.6 |
| Graphics | 17 | 7.4 | 7.4 |
| Characters and animation | 71 | 6.6 | 7.0 |
| Interface | 30 | 7.0 | 7.0 |
| Sound and music | 59 | 6.8 | 6.8 |
| Reasons to keep playing | 90 | 6.8 | 7.0 |
| First ten minutes | 8 | 7.5 | 7.5 |
| Technical | 8 | 6.9 | 6.9 |

## What the standard has that we lack
**Add now**
- An examine line for every single thing: cheap, funny, and where clues live.
- Replies with personality, and people who remember them: the biggest gap in the game.
- Books, letters and a journal: nowhere to look things up at the moment.
- People talking to each other over their heads: makes a town live.
- Small bounties: a reason to fight each creature.
- A page that collects tunes: gives music a purpose.
- A use for every log, hide, dust and cloth: four of seven trees lead nowhere.
- Take everything on the ground at once: thumbs are not mice.
- Something that happens to you while training: breaks up long stretches.

**Add later**
- Trading, chat, friends, an exchange, clans, high scores: need a server and other players.
- Player-owned house: wants the wood, stone and coins of all four regions.
- Farming that grows while you are away: suits a phone, but belongs with the Water region.
- More training spots per skill, bigger bosses, harder gear: need the next regions.
- Long treasure trails from place to place: wants more land. The secrets are the seed.
- A calmer picture to save battery: needs measuring on a real phone.

**Doesn’t suit our game**
- Tiredness when running: the owner removed it.
- Losing your things when you die: cruel on a phone that rings.
- Fighting other players: not with this story.
- Tiny close-packed click spots and long menus: made for a mouse.
- Random strangers interrupting you to prove you are awake: it was there to catch cheats.


## Movement and controls

### Moving
**Theirs:** A tap sets you off on the next beat, two tiles a beat when running, with a small mark where you tapped. It works because it never argues and you can plan by counting tiles.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| ctl:tap | Tap response | 7.5 | 7.5 | You set off on the frame you tap when standing still. Changing direction mid-run waits for the next tile (up to 0.3 s). | Turn mid-stride with no visible corner, proved by frame pictures |
| ctl:mark | Where you tapped | 7.5 | 7.5 | Gold tile outline, a flag and a word such as "Chop whitebeam". | Different marks for walk, use and refused, so a failed tap is obvious without reading |
| ctl:refuse | A tap that cannot work | 6 | 6 | A line in the message corner, "You cannot get there from here.", far from your finger. | Say it at the finger, with a shake of the mark |
| ctl:route | Finding the way | 8 | 8 | Straightened shortest path; 27 areas crossed by the robot without sticking once in 39 game-minutes. | Never step round a corner the eye would cut |
| ctl:doors | Going into houses | 7.5 | 7.5 | Tapping a house walks through its door and the roof melts. | Tap the exact room you want while the roof is on |
| ctl:run | Running | 7.5 | 7.5 | Always on, two tiles a beat, no tiredness (owner’s choice). | Lean into turns, settle on stopping |
| ctl:walk | Walking one or two tiles | 7.5 | 7.5 | Close taps walk. | Same |
| ctl:crowd | Tapping in a crowd | 6 | 6 | In the market a tap near a stall often picks the person beside it. Quest targets win ties. | Tapping a crowd offers the two or three nearest as buttons when it is truly unclear |
| ctl:follow | Talking to somebody who is walking | 7 | 7 | They stop when you reach them. | They notice you coming and wait |
| ctl:queue | Doing one thing then another | 7 | 7 | Hold, then "then". Nobody is told about it. | Teach it once, in passing |

### Camera and menu
**Theirs:** You spin the view with one finger and hold for a list of every option, each with a plain verb. Nothing is hidden.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| ctl:spin | Turning the view | 7.5 | 7.5 | One finger anywhere on the world. | A little weight at the end of a flick |
| ctl:pinch | Zooming | 7.5 | 7.5 | Two fingers, smooth. | Remember your favourite distance indoors and out |
| ctl:compass | Compass | 7.5 | 7.5 | Tap to face north. | Fine once the vane joke is on it |
| ctl:hold | Hold for options | 6.5 | 6.5 | 0.4 s, then a list. "Look at Bram" says only "Smith.". | A real examine line for every person and thing |
| ctl:looks | Examining the scenery | 2 | 2 | Tapping a bed, clock, bookcase, barrel or statue does nothing at all. Over 100 kinds of thing are dumb. | Every object answers with a short dry line, often a clue |
| ctl:left | Left-handed layout | 7.5 | 7.5 | Swaps the sides. | Same care for the talk box |
| ctl:portrait | Phone held upright | 7 | 7 | Turns the picture round. | Fine |
| ctl:minitap | Tapping the little map | 7.5 | 7.5 | Walks you there. | Show the route for a moment |
| ctl:pc | Mouse and keys | 7 | 7 | Works, hover text shown. | Not the main game |


## The rhythm

### The beat
**Theirs:** Everything lands on one steady beat of 0.6 seconds. Good timing wins fights and speeds up skills, but nobody has to bother.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| beat:tick | The 0.6 s beat | 8 | 8 | All rules run on it. Blows, chops and steps land together. | Sound locked to it everywhere, so you feel it |
| beat:glint | Glints while gathering | 7.5 | 7.5 | Tap when it flashes for extra; five in a row fills your swing. | A different small skill for each trade, not the same flash |
| beat:relax | Half-watching | 7 | 7 | Chopping, mining, fishing and fighting carry on alone. | Longer jobs before you must touch the phone again |
| beat:focus | Concentrating | 6 | 6 | Glints and dodges reward attention. Nothing else does. | One faster, fiddlier way in every skill |
| beat:queue | Eating and swapping between blows | 6.5 | 6.5 | Works, but nothing teaches it or shows it worked. | A tiny flash when you act on the beat |


## Skills and levels

### The twelve skills
**Theirs:** Each skill has a ladder of unlocks, a lazy way and a fast way, and something another skill needs. Early levels take seconds, later ones take evenings, and each level is announced to the world.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| skill:might | Might | 7 | 7 | Sword and mace, three metals. Nothing new between 8 and 18. | Something worth having every two or three levels |
| skill:guard | Guard | 6.5 | 6.5 | Grows only by choosing the Careful style. | A shield move you time |
| skill:aim | Aim | 6.5 | 6.5 | Three bows in 25 levels. "Keep shooting" is the whole method. | Arrows that differ, and picking up spent ones |
| skill:spellcraft | Spellcraft | 7 | 7 | Seven spells, each does something. | Spells useful outside fights |
| skill:vigour | Vigour | 6.5 | 6.5 | Your health. Grows alone. | Marks at 10 and 20 that you feel |
| skill:woodcutting | Woodcutting | 7 | 7 | Seven trees that look different, levels 1 to 24. | Birds’ nests, and logs with more uses than arrows |
| skill:mining | Mining | 7 | 7 | Seven rocks. The Quarry is the best-looking training spot. | A richer, riskier seam |
| skill:fishing | Fishing | 7.5 | 7.5 | Off a cliff, with a kite. Unique. | Weather and time of day matter |
| skill:thieving | Thieving | 7 | 7 | Pockets, stalls, the Watch gives chase. | Things to find in pockets that tell stories |
| skill:smithing | Smithing | 6 | 6 | Same nine shapes in three colours. The first bar takes one tap. | Work the heat: strike on the beat for a finer thing |
| skill:cooking | Cooking | 6.5 | 6.5 | Burning, meals that help in a fight. | Recipes learned from people, not only levels |
| skill:binding | Binding | 5.5 | 5.5 | Eight charms, one loom, no reason to visit it early. | Charms with powers you choose between |

### How it feels to gain
**Theirs:** Each skill has a ladder of unlocks, a lazy way and a fast way, and something another skill needs. Early levels take seconds, later ones take evenings, and each level is announced to the world.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| xp:drops | XP drops | 7.5 | 7.5 | Rise beside the little map with the skill icon. | Fine |
| xp:bar | Skill bar while training | 7.5 | 7.5 | Shows level and progress. | Say how many more logs to go |
| xp:levelup | Level-up | 7 | 7 | Medal, rays, joke, fireworks. The card covers your own character’s celebration (seen at Woodcutting 6). | Move the card off the hero so both are seen |
| xp:early | Early levels | 7.5 | 7.5 | Level 2 on the second log. | Fine |
| xp:late | Late levels | 5 | 5 | About 200 hours to 100, but nothing to unlock past 26 in this test. | Honest: needs the later regions. A reason to reach 30 now |
| xp:feed | Skills feeding each other | 6.5 | 6.5 | Ore to bars to swords to fighting. Woodcutting and Binding hang loose. | Every skill needs two others |
| xp:guide | Skill guide | 6 | 6 | Unlocks to 100, but only one row shows under the training notes. | Unlocks first |

### Making things (53 recipes)
**Theirs:** Pick a thing, pick how many, watch it happen, hear it happen.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| rec:furnace | Smelting: 3 bars | 6.5 | 6.5 | Clear list; the bar appears in the bag, not on the tongs. | See the bar |
| rec:swords | Forging swords and maces: 6 | 6.5 | 6.5 | Hammering looks right. All metals behave alike. | Finer work for good timing |
| rec:armour | Forging armour: 12 | 6 | 6 | A long list of the same shapes. | Same |
| rec:tools | Forging axes, pickaxes, arrows, rod: 10 | 6.5 | 6.5 | Useful and cheap. | Same |
| rec:fish | Cooking fish: 7 | 6.5 | 6.5 | All cooked fish are the same orange fish. | Each plate its own dish |
| rec:meals | Bread, dough, broth, cakes, pies, cordial, flour: 7 | 7 | 7 | Good meals help in fights. | Recipes that people give you |
| rec:charms | Binding charms: 8 | 5.5 | 5.5 | Numbers go up, nothing else changes. | A real choice between them |


## Combat

### Fighting
**Theirs:** Splats show the damage, colours show a miss, and every weapon has a speed. Food, gear, style and position all matter, and the last hit is always worth watching.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| cmb:splat | Hits and misses | 7.5 | 7.5 | Red splat for damage, blue for a miss, gold for your best. | Fine |
| cmb:hp | Health and danger | 7 | 7 | Orb and red edge. No warning at low health. | A heartbeat and a flashing orb below a quarter |
| cmb:triangle | Swords, bows, magic | 7.5 | 7.5 | Right style hits more often. Jory teaches it. | Fine |
| cmb:style | Fighting styles | 6.5 | 6.5 | Three styles, small numbers. | Each changes the swing you see |
| cmb:food | Eating in a fight | 7 | 7 | Costs a beat. | Show the heal over your head |
| cmb:tells | Red ground to dodge | 8 | 8 | Ten creatures give their big move away. Missing the dodge hurts. | More shapes with more character |
| cmb:safespot | Shooting over fences | 7.5 | 7.5 | Taught by Brock. | Fine |
| cmb:loot | Loot on the ground | 7 | 7 | Named, tappable, one by one. | Take all with one tap |
| cmb:death | Losing | 7 | 7 | Wake at the Lantern Stone, a few coins poorer. Nobody mentions it. | People notice |
| cmb:reason | A reason to fight each creature | 6 | 6 | Drops and Paths. Nobody in town asks you to. | Small bounties from the Watch |
| cmb:multi | Being ganged up on | 6.5 | 6.5 | Works, unclear who is hitting you. | Mark who is after you |

### What weapons are good at
**Theirs:** Weapons differ in speed and habit, and people have favourites.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| quirk:sword | Sword: Riposte | 7.5 | 7.5 | After a miss, your next blow lands. | Show the turn |
| quirk:mace | Mace: Stagger | 7.5 | 7.5 | Can cost them a turn. | Fine |
| quirk:bow | Bow: First arrow | 7 | 7 | Hits harder on the unhurt. | Reason to reposition |
| quirk:staff | Staff: Weather | 7.5 | 7.5 | Each spell does something else. | Fine |
| quirk:axe | Axe: Bite | 6.5 | 6.5 | Good against wood and straw. | Say so in the fight |
| quirk:pick | Pickaxe: Crack | 6.5 | 6.5 | Good against stone. | Say so in the fight |
| quirk:fists | Fists | 6.5 | 6.5 | You can punch a turtle. | People comment |

### Spells
**Theirs:** A small book of clear pictures. Teleports change how you use the map.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| spell:gust | Gust | 7 | 7 | Shoves. | Fine |
| spell:needle | Needlewind | 7 | 7 | Finds gaps. | Louder look |
| spell:hail | Hailburst | 7.5 | 7.5 | Slows. | Fine |
| spell:thunder | Thunderclap | 7.5 | 7.5 | Stuns. | Fine |
| spell:home | Homeward | 7.5 | 7.5 | To the Lantern Stone. | Fine |
| spell:mend | Mending Breeze | 7 | 7 | Heals 12. | Fine |
| spell:fleet | Tailwind | 7 | 7 | Six quick blows. | See the wind on you |
| spell:fetch | Come Here | - | 6 | New. “Whatever is lying about nearby blows into your bag.” | Not judged by fresh eyes yet |
| spell:warm | Warm Hands | - | 6 | New. “Cooks one raw thing where you stand. It never burns.” | Not judged by fresh eyes yet |
| spell:listen | Listening Wind | - | 6 | New. “Leans toward the nearest thing that nobody has told you about.” | Not judged by fresh eyes yet |

### Creatures (16)
**Theirs:** Each has a look, a noise, a habit and one thing you hope it drops.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| mob:cagerat | Cage rat | 7.5 | 7.5 | "It has a better cell than you did." Good model. | A noise when named |
| mob:paperbird | Paper bird | 8 | 8 | Folded, and flaps like it. | Unfold when beaten, with writing on it |
| mob:nibbler | Nibbler | 8 | 8 | Great teeth. Silent. | Mutters, steals a crumb |
| mob:chaffling | Chaffling | 7.5 | 7.5 | Good face. | Says half-remembered words, a clue to the straw |
| mob:crowkite | Crowkite | 7.5 | 7.5 | Half kite, half crow. Dives. | Fine |
| mob:gloamling | Gloamling | 7 | 7 | Good shape, reads as any ghost. | Whispers in your own words |
| mob:dripling | Dripling | 8 | 8 | Sulks with a toy boat on its head. | Says something about the river |
| mob:bramblehog | Bramble hog | 7.5 | 7.5 | A hedge with tusks. | Fine |
| mob:stoneback | Stoneback | 8 | 8 | A walking hill. | Fine |
| mob:wharfrat | Wharf rat | 7.5 | 7.5 | Woolly hat. | It talks. It has a job |
| mob:galecrow | Gale crow | 7 | 7 | Same bird, new crest. | Own habit |
| mob:thornback | Thornback hog | 6.5 | 6.5 | Same hog, purple. | Own habit |
| mob:mossback | Mossback | 7.5 | 7.5 | A forest on its back. | Birds in the trees |
| mob:longshade | Long shadow | 7 | 7 | Crown, cold. | A line that worries you |
| mob:tatter | Old Tatter (boss) | 8 | 8 | Sad and frightening. "Night-night." | Talks during the fight |
| mob:doorkeeper | The Doorkeeper (boss) | 8 | 8 | A lock with legs, three acts. | Uses what the soup and the blade taught you |


## Quests

### The seven quests and the tutorial
**Theirs:** Short, odd, funny stories that go somewhere you did not expect, with choices, puzzles and a thing you will use for weeks. The world remembers.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| quest:cradle | The Cradle (tutorial) | 7.5 | 8 | Hobb's book of clothes and "4,112" set the joke at once | Fewer lines that only teach |
| quest:mill | The Mill That Stopped | 7 | 7 | "Look over three different kinds of tree", buy axe, chop, return. Ending choice (brake or clatter) is the best part | Put the "somebody stopped it" find in the middle |
| quest:stones | Ringing Stones | 7.5 | 7 | The same errand in rock. Dorrit carries it | One thing goes wrong because of me |
| quest:blade | A Blade for Nobody | 8.5 | 9 | Order book, forty years early: "Name of {name}. Tell them: this time, do not go through the door." | Best turn in the game; open quicker |
| quest:clouds | Fishing the Clouds | 6 | 9 | The table fills, the candles are lit, Odda calls for the words, three toasts, and the crowd stays and talks (sb_46 to sb_53) | A real smile; let Nan's cup be seen |
| quest:soup | Bitter Soup | 7.5 | 8.5 | "There was a door. And we locked it behind us." / "...It was knocking, dear." Then who drinks the last cup | Hold |
| quest:tatter | Something in the Grain | 7.5 | 8.5 | "Night-night," says the straw. But Jory explains it flat: "It must have soaked something up. All those people, lying there, trying to remember" | Cut the explanation |
| quest:cell | The Empty Cell | 8 | 9 | "The last hinge says, quite clearly, 'sorry'." / reading Ilse only the good half: "You fold paper very neatly." | "(quiet)" is in the middle of the best line of that ending |

### Quests as a whole
**Theirs:** Same.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| qst:choice | Choices | 2 | 8 | Six good choices; people mention them later | One that costs me something |
| qst:after | What changes afterwards | 4 | 8.5 | Greetings change all over town after each quest | Fix the marks and changed facts |
| qst:log | Quest list and notes | 7.5 | 8 | Tracker says one plain thing at a time (sb_42) | Hold |
| qst:reward | Rewards | 7 | 7 | Wax seal covers the start of the title: "shing the Clouds" (sb_80) | Move the seal or the title |
| qst:arrow | Arrows and hints | 7 | 8 | Star, arrow and chevrons led straight to the table | Hold |


## Items, drops and shops

### Every item (140)
**Theirs:** Every thing has a clear little picture, a dry examine line, a price somebody will pay and a job in some skill. Even junk is wanted by someone.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| item:ruddle_ore | Ruddle ore | 7 | 8.5 | "Tap it. Nothing. It eats the sound." | Hold |
| item:ruddle_bar | Ruddle bar | 6 | 6.5 | Shares its one line with two others | A line of its own |
| item:ruddle_sword | Ruddle sword | 6.5 | 6.5 | 30 items share 10 lines: "Quick and honest." three times | A third line each for hushmetal at least: it eats sound, so say so |
| item:ruddle_mace | Ruddle mace | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:ruddle_helm | Ruddle helm | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:ruddle_plate | Ruddle plate | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:ruddle_greaves | Ruddle greaves | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:ruddle_shield | Ruddle shield | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:ruddle_axe | Ruddle axe | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:ruddle_pick | Ruddle pickaxe | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:ruddle_arrow | Ruddle arrow | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:greyvane_ore | Greyvane ore | 7 | 8.5 | "Tap it. Nothing. It eats the sound." | Hold |
| item:greyvane_bar | Greyvane bar | 7 | 6.5 | Shares its one line with two others | A line of its own |
| item:greyvane_sword | Greyvane sword | 6.5 | 6.5 | 30 items share 10 lines: "Quick and honest." three times | A third line each for hushmetal at least: it eats sound, so say so |
| item:greyvane_mace | Greyvane mace | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:greyvane_helm | Greyvane helm | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:greyvane_plate | Greyvane plate | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:greyvane_greaves | Greyvane greaves | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:greyvane_shield | Greyvane shield | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:greyvane_axe | Greyvane axe | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:greyvane_pick | Greyvane pickaxe | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:greyvane_arrow | Greyvane arrow | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:hush_ore | Hushmetal ore | 7 | 8.5 | "Tap it. Nothing. It eats the sound." | Hold |
| item:hush_bar | Hushmetal bar | 6 | 6.5 | Shares its one line with two others | A line of its own |
| item:hush_sword | Hushmetal sword | 6.5 | 6.5 | 30 items share 10 lines: "Quick and honest." three times | A third line each for hushmetal at least: it eats sound, so say so |
| item:hush_mace | Hushmetal mace | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:hush_helm | Hushmetal helm | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:hush_plate | Hushmetal plate | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:hush_greaves | Hushmetal greaves | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:hush_shield | Hushmetal shield | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:hush_axe | Hushmetal axe | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:hush_pick | Hushmetal pickaxe | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:hush_arrow | Hushmetal arrow | 6.5 | 6.5 | Shares its one line with two others | A line of its own |
| item:worn_axe | Worn axe | 7 | 7 | “Older than you. Then again, you cannot be sure.” Worn or held, a tool. 4 coins | Somebody in town has an opinion about it |
| item:worn_pick | Worn pickaxe | 7 | 7 | “The handle remembers many hands.” Worn or held, a tool. 4 coins | Somebody in town has an opinion about it |
| item:line_rod | Line rod | 7 | 7 | “A stick, a string and some patience.” A tool. 6 coins | Somebody in town has an opinion about it |
| item:kite_rod | Kite rod | 7 | 7 | “The kite carries the hook out to the clouds.” A tool. 30 coins | Somebody in town has an opinion about it |
| item:gale_rod | Gale rod | 7 | 7 | “Braced with greyvane. Does not mind a storm.” A tool. 160 coins | Somebody in town has an opinion about it |
| item:council_blade | Cradle blade | 8 | 8 | “Council property. They will not want it back.” Worn or held, a quest wants it. 8 coins | Somebody in town has an opinion about it |
| item:nobody_blade | Nobody’s Blade | 8.5 | 9 | "Two sticks holding hands." / "A window with no house." / "It was food. It has moved on." | Hold |
| item:ash_bow | Ash bow | 7 | 7 | “Creaks when it is thinking.” Worn or held, a quest wants it. 40 coins | Somebody in town has an opinion about it |
| item:sway_bow | Swaybough bow | 7 | 7 | “It bends and bends and never breaks.” Worn or held. 220 coins | Somebody in town has an opinion about it |
| item:horn_bow | Hornbeam bow | 7 | 7 | “Pulls like a stubborn door.” Worn or held. 420 coins | Somebody in town has an opinion about it |
| item:wind_staff | Windfall staff | 7 | 7 | “A branch that fell on a wizard. He took it as a sign.” Worn or held, a quest wants it. 44 coins | Somebody in town has an opinion about it |
| item:kite_staff | Kitestone staff | 7 | 7 | “It hums if you hold it wrong. It always hums.” Worn or held, a quest wants it. 300 coins | Somebody in town has an opinion about it |
| item:mote | Air mote | 7 | 7 | “A pinch of bottled breeze. The Windfall staff burns these.” Fuels a staff. 3 coins | Somebody in town has an opinion about it |
| item:ember_mote | Ember mote | 7 | 7 | “The last warm bit of a very old fire. The Kitestone staff burns these.” Fuels a staff. 5 coins | Somebody in town has an opinion about it |
| item:larkhide_head | Larkhide cap | 6.5 | 6.5 | One line per set; the trousers "flap when excited" too | One line per piece |
| item:larkhide_body | Larkhide jerkin | 6.5 | 6.5 | “Light enough to forget you have it on.” Worn or held, a quest wants it. 39 coins | Its own examine line |
| item:larkhide_legs | Larkhide trousers | 6.5 | 6.5 | “Light enough to forget you have it on.” Worn or held. 28 coins | Its own examine line |
| item:harrier_head | Harrier cap | 6.5 | 6.5 | “Stitched for people who prefer to be elsewhere.” Worn or held. 95 coins | Its own examine line |
| item:harrier_body | Harrier jerkin | 6.5 | 6.5 | “Stitched for people who prefer to be elsewhere.” Worn or held. 209 coins | Its own examine line |
| item:harrier_legs | Harrier trousers | 6.5 | 6.5 | “Stitched for people who prefer to be elsewhere.” Worn or held. 152 coins | Its own examine line |
| item:kiteweave_head | Kiteweave hat | 6.5 | 6.5 | “Made of old kites. Flaps when excited.” Worn or held, a quest wants it. 18 coins | Its own examine line |
| item:kiteweave_body | Kiteweave robe | 6.5 | 6.5 | “Made of old kites. Flaps when excited.” Worn or held, a quest wants it. 39 coins | Its own examine line |
| item:kiteweave_legs | Kiteweave skirts | 6.5 | 6.5 | “Made of old kites. Flaps when excited.” Worn or held. 28 coins | Its own examine line |
| item:duskweave_head | Duskweave hat | 6.5 | 6.5 | “Dyed with duskberry. Do not lick it.” Worn or held. 95 coins | Its own examine line |
| item:duskweave_body | Duskweave robe | 6.5 | 6.5 | “Dyed with duskberry. Do not lick it.” Worn or held. 209 coins | Its own examine line |
| item:duskweave_legs | Duskweave skirts | 6.5 | 6.5 | “Dyed with duskberry. Do not lick it.” Worn or held. 152 coins | Its own examine line |
| item:newcomer_tunic | Newcomer’s tunic | 7 | 7 | “Cut just as you drew it in the arrivals book.” Worn or held, a quest wants it. 2 coins | Somebody in town has an opinion about it |
| item:landing_boots | Landing boots | 7 | 7 | “Thick soles, for people who arrive from above.” Worn or held. 14 coins | Somebody in town has an opinion about it |
| item:strider_boots | Strider boots | 7 | 7 | “Your feet argue less.” Worn or held. 140 coins | Somebody in town has an opinion about it |
| item:wool_cape | Wool cape | 7 | 7 | “Dramatic in a breeze. There is no breeze.” Worn or held. 22 coins | Somebody in town has an opinion about it |
| item:patch_cape | Patchwork cape | 7 | 9 | "Two sticks holding hands." / "A window with no house." / "It was food. It has moved on." | Hold |
| item:night_cape | Nightblue cape | 7 | 7 | “The lining is the exact colour of the sky you fell from.” Worn or held. 240 coins | Somebody in town has an opinion about it |
| item:poppy_cape | Poppy cape | 7 | 7 | “People will see you coming. That is the point.” Worn or held. 200 coins | Somebody in town has an opinion about it |
| item:miner_lamp | Lampcap | 8 | 8 | “Dorrit’s spare. The candle is real, so do not nod.” Worn or held, a quest wants it. 120 coins | Somebody in town has an opinion about it |
| item:forager_hood | Sorrel’s hood | 6 | 6 | “Smells of soup, and of somewhere else.” Reads as a helmet; Worn or held, a quest wants it. 120 coins | Its own picture |
| item:tatter_hat | Old Tatter’s hat | 8 | 9 | "Two sticks holding hands." / "A window with no house." / "It was food. It has moved on." | Hold |
| item:twig_charm | Twig charm | 7 | 9 | "Two sticks holding hands." / "A window with no house." / "It was food. It has moved on." | Hold |
| item:nettle_charm | Nettle charm | 7 | 7 | “It stings whatever stings you.” Worn or held. 24 coins | Somebody in town has an opinion about it |
| item:kitestone_charm | Kitestone ward | 7 | 7 | “Pulls gently upwards.” Worn or held. 60 coins | Somebody in town has an opinion about it |
| item:honey_charm | Honeybulb charm | 7 | 7 | “Slowly mends you. Slowly attracts bees.” Worn or held. 90 coins | Somebody in town has an opinion about it |
| item:hum_charm | Hum charm | 7 | 9 | "Two sticks holding hands." / "A window with no house." / "It was food. It has moved on." | Hold |
| item:salt_charm | Cloudsalt ward | 7 | 7 | “Tastes of the sky.” Worn or held. 260 coins | Somebody in town has an opinion about it |
| item:lily_charm | Sorrow charm | 7 | 9 | "Two sticks holding hands." / "A window with no house." / "It was food. It has moved on." | Hold |
| item:sky_charm | Skyglass ward | 7 | 7 | “Look through it and the stars are closer.” Worn or held. 700 coins | Somebody in town has an opinion about it |
| item:beam_log | Whitebeam log | 7 | 7 | “Pale, plain and everywhere.” Made into 4 things, a quest wants it. 4 coins | Somebody in town has an opinion about it |
| item:gale_log | Gale ash log | 7 | 7 | “Straight grained. Snaps if you insult it.” Made into 1 things, a quest wants it. 8 coins | Somebody in town has an opinion about it |
| item:sway_log | Swaybough log | 7 | 7 | “Bends like it is bowing to you.” A quest wants it. 14 coins | Somebody in town has an opinion about it |
| item:horn_log | Hornbeam log | 5 | 5 | “Blunts axes for fun.” No use at all but selling. 18 coins | A real use |
| item:copper_log | Copperleaf log | 5 | 5 | “Warm to the touch, even in snow.” No use at all but selling. 30 coins | A real use |
| item:thunder_log | Thunder oak log | 5 | 5 | “Struck by lightning so often it stopped noticing.” No use at all but selling. 46 coins | A real use |
| item:sky_log | Skyroot log | 5 | 5 | “Its roots grow up. Nobody has asked it why.” No use at all but selling. 70 coins | A real use |
| item:kitestone | Kitestone | 7 | 7 | “Lighter than it should be.” Made into 2 things, a quest wants it. 12 coins | Somebody in town has an opinion about it |
| item:hum_quartz | Hum quartz | 7 | 7 | “Hold it to your ear. Somebody is muttering.” Made into 2 things. 34 coins | Somebody in town has an opinion about it |
| item:cloudsalt | Cloudsalt | 7 | 7 | “Clouds, once they settle down.” Made into 2 things. 28 coins | Somebody in town has an opinion about it |
| item:skyglass | Skyglass | 7 | 9 | "Two sticks holding hands." / "A window with no house." / "It was food. It has moved on." | Hold |
| item:bellmint | Bellmint | 7 | 7 | “Rings very faintly when picked.” Made into 1 things, a quest wants it. 4 coins | Somebody in town has an opinion about it |
| item:nettle | Stoutnettle | 7 | 7 | “Rude to touch. Lovely in broth.” Made into 2 things, a quest wants it. 6 coins | Somebody in town has an opinion about it |
| item:honeybulb | Honeybulb | 7 | 7 | “Sweet, sticky and full of opinions about bees.” Made into 2 things, eaten. 10 coins | Somebody in town has an opinion about it |
| item:dreamparsley | Dream parsley | 7 | 7 | “Smooth stems. Smells of a house you do not know.” A quest wants it. 9 coins | Somebody in town has an opinion about it |
| item:liarparsley | Liar’s parsley | 7 | 7 | “Spotted stems. It is lying about being parsley.” A joke, and a good one. 1 coins | Somebody in town has an opinion about it |
| item:duskberry | Duskberry | 7 | 7 | “Only ripe when nobody is watching.” Made into 1 things, eaten. 14 coins | Somebody in town has an opinion about it |
| item:windwort | Windwort | 7 | 7 | “Grows sideways out of spite.” Made into 1 things. 18 coins | Somebody in town has an opinion about it |
| item:sorrowlily | Sorrow lily | 6 | 6 | “It droops because it knows.” Drawn as a blue onion; Made into 1 things. 26 coins | Its own picture |
| item:starmoss | Starmoss | 7 | 7 | “Glows where something once landed.” Made into 1 things. 40 coins | Somebody in town has an opinion about it |
| item:twine | Vine twine | 7 | 7 | “Holds charms together. And trousers.” Made into 9 things. 2 coins | Somebody in town has an opinion about it |
| item:barley | Barley | 6 | 6 | “Whiskery.” Nearly the same as straw; Made into 1 things. 2 coins | Its own picture |
| item:flour | Barley flour | 7 | 7 | “It gets everywhere. It is already in your ears.” Made into 4 things. 5 coins | Somebody in town has an opinion about it |
| item:cloth_bolt | Bolt of cloth | 5 | 5 | “Good cloth. It fell off the back of a stall.” No use at all but selling. 26 coins | A real use |
| item:dough | Dough bait | 7 | 7 | “Fish adore it. So does Pell.” A quest wants it, bait. 2 coins | Somebody in town has an opinion about it |
| item:feather | Crowkite feather | 7 | 7 | “Half feather, half paper.” Bait. 4 coins | Somebody in town has an opinion about it |
| item:straw | Enchanted straw | 4 | 4 | “Still trying to walk off.” Nearly the same as barley; No use at all but selling. 6 coins | Its own picture, a real use |
| item:hide | Hog bristle | 5 | 5 | “Used for brushes, and for regrets.” No use at all but selling. 9 coins | A real use |
| item:gloam | Gloam dust | 4 | 4 | “What is left when a shadow gives up.” Same picture as an air mote; No use at all but selling. 10 coins | Its own picture, a real use |
| item:raw_sprat | Raw cistern sprat | 7 | 7 | “Small, grey and resigned.” Made into 1 things. 2 coins | Somebody in town has an opinion about it |
| item:sprat | Cistern sprat | 6 | 5 | All seven: "Cooked just right. Heals N." The raw ones are delightful ("Mostly fog, with a face.") | Seven short jokes |
| item:raw_minnow | Raw wisp minnow | 7 | 7 | “Mostly fog, with a face.” Made into 1 things. 5 coins | Somebody in town has an opinion about it |
| item:minnow | Wisp minnow | 6 | 5 | All seven: "Cooked just right. Heals N." The raw ones are delightful ("Mostly fog, with a face.") | Seven short jokes |
| item:raw_herring | Raw drift herring | 7 | 7 | “Swims in shoals above the barley.” Made into 1 things. 9 coins | Somebody in town has an opinion about it |
| item:herring | Drift herring | 6 | 5 | All seven: "Cooked just right. Heals N." The raw ones are delightful ("Mostly fog, with a face.") | Seven short jokes |
| item:raw_skate | Raw cloud skate | 6 | 6 | “Flat, so the wind goes over it.” Drawn as a purple brick; Made into 2 things. 20 coins | Its own picture |
| item:skate | Cloud skate | 6 | 5 | All seven: "Cooked just right. Heals N." The raw ones are delightful ("Mostly fog, with a face.") | Seven short jokes |
| item:raw_eel | Raw lantern eel | 7 | 7 | “Lights up when it is embarrassed.” Made into 1 things. 34 coins | Somebody in town has an opinion about it |
| item:eel | Lantern eel | 6 | 5 | All seven: "Cooked just right. Heals N." The raw ones are delightful ("Mostly fog, with a face.") | Seven short jokes |
| item:raw_pike | Raw gale pike | 7 | 7 | “Bites kites in half.” Made into 1 things. 52 coins | Somebody in town has an opinion about it |
| item:pike | Gale pike | 6 | 5 | All seven: "Cooked just right. Heals N." The raw ones are delightful ("Mostly fog, with a face.") | Seven short jokes |
| item:raw_moonfin | Raw moonfin | 7 | 7 | “Only seen when the moon looks away.” Made into 1 things. 85 coins | Somebody in town has an opinion about it |
| item:moonfin | Moonfin | 6 | 5 | All seven: "Cooked just right. Heals N." The raw ones are delightful ("Mostly fog, with a face.") | Seven short jokes |
| item:burnt | Burnt offering | 6 | 9 | "Two sticks holding hands." / "A window with no house." / "It was food. It has moved on." | Hold |
| item:bread | Flatbread | 6 | 6 | “Flat on purpose. Heals 5.” Same picture as honey cake; Eaten. 7 coins | Its own picture |
| item:broth | Nettle broth | 6 | 6 | “Green, and good for you. Heals 10.” Same bowl as three others; Eaten. 22 coins | Its own picture |
| item:honeycake | Honey cake | 6 | 6 | “Heals 13, and most sulks.” Same picture as flatbread; Eaten. 40 coins | Its own picture |
| item:skypie | Sky pie | 6 | 6 | “Fish, flour and altitude. Heals 20.” A pie drawn as a bowl of soup; Eaten. 75 coins | Its own picture |
| item:duskwine | Duskberry cordial | 6 | 6 | “Heals 16. Nobody ever drinks just one.” A cordial drawn as a bowl of soup; Eaten. 60 coins | Its own picture |
| item:star_fragment | “Genuine” star fragment | 7 | 7 | “Painted gravel. The paint is still wet.” A joke, and a good one. 1 coins | Somebody in town has an opinion about it |
| item:starglass | Fallen glimmer | 5 | 5 | “A real one. Corvin must never find out.” Same star picture as two others; Rare, but only good for selling. 1500 coins | Its own picture, something to do with it that you would tell a friend about |
| item:spark | Cooling spark | 5 | 5 | “It fell a long way to be in your pocket. Tap it to cup it in your...” Same star picture as two others; Rare, but only good for selling. 60 coins | Its own picture, something to do with it that you would tell a friend about |
| item:straw_heart | Straw heart | 5 | 9 | "Two sticks holding hands." / "A window with no house." / "It was food. It has moved on." | Hold |
| item:kite_ribbon | Lost kite ribbon | 5 | 5 | “Somebody’s name is written on it, smudged.” Drawn as a coil of rope; Rare, but only good for selling. 45 coins | Its own picture, something to do with it that you would tell a friend about |
| item:hum_note | Hum rubbing | 7 | 7 | “A rubbing of the carving in the sealed seam.” A quest wants it | Somebody in town has an opinion about it |
| item:star_blank | Unfinished sword | 7 | 7 | “Bram has dusted it every day for forty years.” A quest wants it | Somebody in town has an opinion about it |
| item:hot_blank | Glowing sword | 7 | 7 | “White hot. Get it to the anvil!” A quest wants it | Somebody in town has an opinion about it |
| item:drawn_blank | Shaped sword | 7 | 7 | “Shaped and still hot. Quench it!” A quest wants it | Somebody in town has an opinion about it |
| item:memory_soup | Memory soup | 6 | 6 | “Do not drink it. You have little enough to remember.” Same bowl as three others; A quest wants it | Its own picture |
| item:tally_page | Odda’s first page | 7 | 7 | “Line one has a number, but no tick and no name.” A quest wants it | Somebody in town has an opinion about it |
| item:hum_core | Tuned quartz | 6 | 6 | “Dorrit tuned it by shouting at it.” Same as plain hum quartz; A quest wants it | Its own picture |
| item:cell_key | Humming key | 7 | 7 | “It pulls towards the guardhouse.” A quest wants it | Somebody in town has an opinion about it |
| item:page_scrap | Scrap of a page | 6 | 6 | Quotes words the quest scrap does not contain | Same words |
| item:copper_bow | Copperleaf bow | - | 6 | New. “The string sings a little flat. It says that is the arrow’s fault.” | Not judged by fresh eyes yet |
| item:thunder_bow | Thunder bow | - | 6 | New. “You hear it a moment after you see it.” | Not judged by fresh eyes yet |
| item:sky_staff | Skyroot staff | - | 6 | New. “Let go, and it falls up. Hold on to it.” | Not judged by fresh eyes yet |
| item:gloam_arrow | Gloam arrow | - | 6 | New. “Very quiet. It goes round armour rather than through it.” | Not judged by fresh eyes yet |
| item:hook_arrow | Hook arrow | - | 6 | New. “Twine on one end, regret on the other. Whatever it hits comes on slower.” | Not judged by fresh eyes yet |
| item:stillpear | Stillpear | - | 6 | New. “A pear that never fell. It is a little proud of it. Heals 3.” | Not judged by fresh eyes yet |
| item:peartart | Pear tart | - | 6 | New. “Six slices, perfectly straight. Heals 11.” | Not judged by fresh eyes yet |

### Shops (20)
**Theirs:** A shop has a person, a speciality and a reason to walk there. Stock runs out and prices move.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| shop:general | Hask’s Honest Goods | 7.5 | 7.5 | 10 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:tools | Tooke’s Tools | 6.5 | 6.5 | 9 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:smith | Tuck’s Smithy | 7 | 7 | 11 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:food | Crumb’s Stall | 6.5 | 6.5 | 7 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:clothes | Stitch and Sons (no Sons) | 6.5 | 6.5 | 11 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:bows | The Long Shot | 6.5 | 6.5 | 9 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:magic | Mote and Candle | 7 | 7 | 9 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:veg | Barrow’s Barrow | 6.5 | 6.5 | 5 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:cloth | Weft’s Cloth | 6.5 | 6.5 | 6 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:fish | Low Tide Fish | 6.5 | 6.5 | 7 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:cart | Anything, Once | 7.5 | 7.5 | 16 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:armour | Dent and Daughters | 6.5 | 6.5 | 10 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:ship | The Becalmed Ship | 6.5 | 6.5 | 6 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:pie | Suet’s Pies | 6.5 | 6.5 | 5 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:flower | Bloom’s Blooms | 6.5 | 6.5 | 6 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:rope | The Loose End | 6.5 | 6.5 | 7 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:smoke | Brine’s Smokery | 6.5 | 6.5 | 6 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:foundry | Cinder Yard | 6.5 | 6.5 | 6 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:bakery | The Second Oven | 6.5 | 6.5 | 5 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:gems | The Bright Tray | 6.5 | 6.5 | 6 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |

### Bank, bag and money
**Theirs:** One tap puts things away. You arrange your bank like a drawer you love.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| itm:bag | Bag of 28 | 7.5 | 7.5 | Tidy, drop, free-space count. | Drag to arrange |
| itm:bank | Bank | 6.5 | 6.5 | Works. No pages, no search. | Sort by kind; put everything away with one tap |
| itm:prices | Prices | 6.5 | 6.5 | Fair. Shops pay 55%, the general store 40%. | Reasons to save up at every stage |
| itm:rare | Rare drops | 7 | 7 | Rays, a fanfare, a card. | Something you would tell a friend about |
| itm:compare | Better or worse arrows on gear | 7 | 7 | Arrows are clear at a glance. | Fine |
| itm:death | What you lose | 7 | 7 | A few coins. | Fine |
| itm:sinks | Things to spend on | 5.5 | 5.5 | After the best metal, nothing. | Small luxuries: a drink for a friend, a bench with your name on it |


## Speech and characters

### Everybody (86)
**Theirs:** The best characters have a voice you know with the name covered, change their tune when you have done something, and hide jokes for people who ask twice.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| npc:odda | Odda Fenn, innkeeper | 7 | 9.5 | "Four of them saved room for pudding." On coming back: "You're back, 4,112. I like it when a number comes back." (sb_14) | One moment where she is wrong about somebody |
| npc:bram | Bram Tuck, smith | 7 | 9 | "Hm. Buying, selling, or standing in my light?" plus the chalk list of his nine Hms, read in his smithy | Dorrit's "I know this one" should change something between them |
| npc:pell | Pell, aged ten | 6.5 | 9 | "He was going to write as soon as he got anywhere. So he hasn't got anywhere yet." Portrait falls with the line (sb_05) | Let me really send the letter I promise |
| npc:sorrel | Mother Sorrel, forager | 7.5 | 8.5 | "I remember being cross about it."; "I say you're tired. Both can be true." | Two of five or six kind older women; see weakest no. 7 |
| npc:juno | Juno Farthing, traveller with things to sell | 7 | 8.5 | "Wished you would miss the barley."; "Took first prize. The marrow, I mean."; "It is not a prophecy. It is a tragedy."; "nine of you, on nine roads" | Juno's promised answer must be worth the wait |
| npc:corvin | Corvin Hask, shopkeeper | 7 | 9 | "Don't touch, they're drying." (sb_15) | The nine-year search needs an ending |
| npc:ilse | Warden Ilse, guard captain | 7 | 8.5 | "Rocks taught me that."; "Pell has never fallen off ANYTHING."; "They got to Reed." | Hold |
| npc:tamsin | Tamsin Vane, miller | 5.5 | 8.5 | "One of your lot fell through my roof... Very polite", then the roof topic: "sat down in the hopper, and said 'excuse me'" | One telling |
| npc:dorrit | Dorrit Slate, quarrywoman | 7.5 | 8.5 | "Rocks taught me that."; "Pell has never fallen off ANYTHING."; "They got to Reed." | Hold |
| npc:wick | Wick Marrow, cloud fisher | 7.5 | 9 | "Shh. They can hear you being impatient." / "Hollis's teeth! He has some!" | One mark printed as words in his herring line |
| npc:jory | Jory Stook, farmer | 7 | 8.5 | "Wished you would miss the barley."; "Took first prize. The marrow, I mean."; "It is not a prophecy. It is a tragedy."; "nine of you, on nine roads" | Juno's promised answer must be worth the wait |
| npc:nettie | Nettie Crumb, food seller | 5.5 | 8.5 | "WHERE? Oh, that's only how the crust cracks! ...TURN IT OVER." | Hold |
| npc:perrin | Perrin Stitch, tailor | 5.5 | 8.5 | "Wished you would miss the barley."; "Took first prize. The marrow, I mean."; "It is not a prophecy. It is a tragedy."; "nine of you, on nine roads" | Juno's promised answer must be worth the wait |
| npc:gunnel | Gunnel Tooke, toolseller | 5.5 | 8 | Good jobs, good secrets. Gunnel is "he" to Tamsin and "She opens the drawer a crack" in Gunnel's own talk | Settle Gunnel; more want, less job |
| npc:quill | Abacus Quill, banker | 5.5 | 8.5 | "nothing, nothing, nothing, and then a bucket."; "You make a dent. Somebody is slowing you down." | Hold |
| npc:lumen | Brother Lumen, star-worshipper | 7 | 9 | "O radiant one! O tumbling light! O... you have some straw in your hair." | His jars should do something once, in front of you |
| npc:grudge | Hollis Grudge, sick of all this | 7.5 | 9 | "Oh good. Another drop." / "I've got an ELBOW joint, with feelings." | Tell the chimney once, not as his standard answer and again as a topic |
| npc:fitch | Fitch, Starfallen no. 4,098 | 7.5 | 9 | "I ate somebody's LIGHT." / "Six out of ten. Bit waxy." | Nothing much; keep him rare |
| npc:posy | Posy Larch, official welcomer | 6.5 | 8 | "There is no puddle! One day there will be, and you will be ready!" but her "Where is everything?" is three boxes of plain directions (sb_07) | Give the directions in her own trouble |
| npc:aldo | Aldo Finn, ferryman, resting | 5.5 | 8 | Good jobs, good secrets. Gunnel is "he" to Tamsin and "She opens the drawer a crack" in Gunnel's own talk | Settle Gunnel; more want, less job |
| npc:mabel | Mabel Fenn, gardener | 5.5 | 8.5 | "Wished you would miss the barley."; "Took first prize. The marrow, I mean."; "It is not a prophecy. It is a tragedy."; "nine of you, on nine roads" | Juno's promised answer must be worth the wait |
| npc:tobin | Tobin Rusk, bridge inspector | 5.5 | 8 | Good jobs, good secrets. Gunnel is "he" to Tamsin and "She opens the drawer a crack" in Gunnel's own talk | Settle Gunnel; more want, less job |
| npc:winna | Winna Sedge, keeps the chapel | 5.5 | 8.5 | "I remember being cross about it."; "I say you're tired. Both can be true." | Two of five or six kind older women; see weakest no. 7 |
| npc:kip | Kip, aged eight | 5.5 | 8.5 | "Rocks taught me that."; "Pell has never fallen off ANYTHING."; "They got to Reed." | Hold |
| npc:hettie | Hettie Barrow, vegetable seller | 5.5 | 8 | "A turnip that looks like Hollis! Not for sale, the turnip." Very good. Cabbage joke told twice | One telling |
| npc:osric | Osric Weft, cloth merchant | 5.5 | 8 | One clear trick each (Ada's lists, Col's three words) | A second thing each |
| npc:morrow | Morrow Pike, fishmonger | 5.5 | 8 | Good jobs, good secrets. Gunnel is "he" to Tamsin and "She opens the drawer a crack" in Gunnel's own talk | Settle Gunnel; more want, less job |
| npc:isolde | Isolde Bright, charm seller | 5.5 | 8.5 | "And then the thing you were afraid of sees somebody who's..." Later she speaks whole tidy sentences: "Corvin wept. He wept on MY stall. I've kept the hanky." | Rewrite the later lines as halves |
| npc:nock | Tamar Nock, bowyer | 5.5 | 9 | "So I pay a boy. To stand up on the range. And say he's me." (sb_21). Knowable with the name hidden | A payoff on the wall |
| npc:sable | Sable Wickham, candle witch | 5.5 | 8 | Good jobs, good secrets. Gunnel is "he" to Tamsin and "She opens the drawer a crack" in Gunnel's own talk | Settle Gunnel; more want, less job |
| npc:reed | Constable Reed, of the Watch | 5.5 | 9 | "Paperwork with legs on."; "Gravedigger's boy, me. In a town that sends its dead up on KITES." | Muddle asks after Tilda; no reply lets me say I know her |
| npc:muddle | Constable Muddle, of the Watch | 5.5 | 9 | "Paperwork with legs on."; "Gravedigger's boy, me. In a town that sends its dead up on KITES." | Muddle asks after Tilda; no reply lets me say I know her |
| npc:ada | Ada Penn, has errands | 5.5 | 8 | One clear trick each (Ada's lists, Col's three words) | A second thing each |
| npc:garrick | Garrick Moss, between jobs | 5.5 | 9 | "...Is there pudding?"; "Best breakfast I've ever had." | Hold |
| npc:lettie | Lettie Crane, washes everything | 5.5 | 8 | One clear trick each (Ada's lists, Col's three words) | A second thing each |
| npc:barnaby | Old Barnaby, remembers it differently | 5.5 | 9 | "...Is there pudding?"; "Best breakfast I've ever had." | Hold |
| npc:col | Col Harrow, field hand | 5.5 | 8 | One clear trick each (Ada's lists, Col's three words) | A second thing each |
| npc:bess | Bess Tiller, field hand | 5.5 | 8 | One clear trick each (Ada's lists, Col's three words) | A second thing each |
| npc:ferrow | Doctor Ferrow, studies the falling | 5.5 | 8.5 | "nothing, nothing, nothing, and then a bucket."; "You make a dent. Somebody is slowing you down." | Hold |
| npc:almira | Almira Stand, Keeper of the Weather | 6.5 | 7.5 | Before: "It came at closing time... I did not read it". After: "It came with the biscuits, on a Monday... There was a hood." | Pick one paper |
| npc:fallow | Tibb Fallow, Clerk of Fog | 4.5 | 7.5 | Each un-tells or changes a secret; list in weakest no. 1 | Same fix |
| npc:maudie | Maudie Gust, Clerk of Gusts | 7 | 8 | Ivo: "We'll look like CRUMBS!" Brisk's second sentence: "Please." Sizzle: "Oh, she knew me!" | Sizzle, Brisk, Hilda, Magda and Basil must stop sharing one shout |
| npc:cuthbert | Cuthbert Moll, Clerk of Drizzle | 5.5 | 9 | "eleven words for damp"; "Every one of them ends in the middle of a sentence."; "You are taking up a moment."; "One does not reheat." | Give Ottilie and Almira one habit of speech each that the other could not use |
| npc:ottilie | Ottilie Spine, librarian | 5.5 | 9 | "eleven words for damp"; "Every one of them ends in the middle of a sentence."; "You are taking up a moment."; "One does not reheat." | Give Ottilie and Almira one habit of speech each that the other could not use |
| npc:basil | Basil Knapp, keeper of fallen things | 5.5 | 7.5 | Each un-tells or changes a secret; list in weakest no. 1 | Same fix |
| npc:hilda | Dame Hilda Dent, armourer | 5.5 | 7.5 | Confesses she has no daughters; as a friend, says "MARVELLOUS! All three!" and confesses again, "nineteen years ago" for nine | One confession |
| npc:ambrose | Ambrose Tick, clockmaker | 5.5 | 9 | "eleven words for damp"; "Every one of them ends in the middle of a sentence."; "You are taking up a moment."; "One does not reheat." | Give Ottilie and Almira one habit of speech each that the other could not use |
| npc:orla | Captain Orla Becalm, keeps the Becalmed Ship | 7 | 8 | Ivo: "We'll look like CRUMBS!" Brisk's second sentence: "Please." Sizzle: "Oh, she knew me!" | Sizzle, Brisk, Hilda, Magda and Basil must stop sharing one shout |
| npc:magda | Magda Suet, pie seller | 5.5 | 7.5 | Magda's 87 sentences hold 113 words in capitals. Ned's *cough* is typed, not a voice | A reason to be loud, and one quiet scene each |
| npc:fenwick | Fenwick Bloom, flower seller | 5.5 | 8 | Ivo: "We'll look like CRUMBS!" Brisk's second sentence: "Please." Sizzle: "Oh, she knew me!" | Sizzle, Brisk, Hilda, Magda and Basil must stop sharing one shout |
| npc:decimal | Decimal Quill, banker, the smaller branch | 5.5 | 7.5 | Each un-tells or changes a secret; list in weakest no. 1 | Same fix |
| npc:brisk | Sergeant Brisk, of the Wall Watch | 5.5 | 8 | Ivo: "We'll look like CRUMBS!" Brisk's second sentence: "Please." Sizzle: "Oh, she knew me!" | Sizzle, Brisk, Hilda, Magda and Basil must stop sharing one shout |
| npc:dobbs | Constable Dobbs, of the Watch | 5.5 | 7 | Same question twice in one list (sb_62); then he says "(happy)" aloud (sb_63) | Both fixed he is an 8.5: "I ate it at attention" is lovely |
| npc:hedley | Hedley Moss-Bramwell, gardener | 5.5 | 7.5 | Each un-tells or changes a secret; list in weakest no. 1 | Same fix |
| npc:perpetua | Lady Perpetua Vale, takes the air | 5.5 | 9 | "eleven words for damp"; "Every one of them ends in the middle of a sentence."; "You are taking up a moment."; "One does not reheat." | Give Ottilie and Almira one habit of speech each that the other could not use |
| npc:oswin | Oswin Tape, measures things | 5.5 | 8 | Ivo: "We'll look like CRUMBS!" Brisk's second sentence: "Please." Sizzle: "Oh, she knew me!" | Sizzle, Brisk, Hilda, Magda and Basil must stop sharing one shout |
| npc:brannagh | Salt Brannagh, harbourmaster | 5.5 | 8 | Ivo: "We'll look like CRUMBS!" Brisk's second sentence: "Please." Sizzle: "Oh, she knew me!" | Sizzle, Brisk, Hilda, Magda and Basil must stop sharing one shout |
| npc:twyla | Twyla Knot, rope seller | 5.5 | 7.5 | Each un-tells or changes a secret; list in weakest no. 1 | Same fix |
| npc:ned | Ned Brine, smokes fish | 5.5 | 7.5 | Magda's 87 sentences hold 113 words in capitals. Ned's *cough* is typed, not a voice | A reason to be loud, and one quiet scene each |
| npc:maggs | Cinder Maggs, runs the foundry | 5.5 | 7.5 | Magda's 87 sentences hold 113 words in capitals. Ned's *cough* is typed, not a voice | A reason to be loud, and one quiet scene each |
| npc:willa | Willa Madder, dyer | 5.5 | 7.5 | Each un-tells or changes a secret; list in weakest no. 1 | Same fix |
| npc:tansy | Big Tansy, keeps the Dry Dock | 5.5 | 8.5 | Greeting to somebody rude: "No." But she confesses she drinks Gerald's cup, then says "Gerald." when asked who drinks it | Make the second topic start from the confession |
| npc:dov | Dov Hawser, docker | 5.5 | 7.5 | Each un-tells or changes a secret; list in weakest no. 1 | Same fix |
| npc:nan | Nan Tarry, mends nets | 7 | 9.5 | "They've gone to such a lot of trouble. How could I tell them? It'd break their hearts." (text) | One mark printed as words in her supper greeting |
| npc:sizzle | Osbert Sizzle, fries things | 5.5 | 8 | Ivo: "We'll look like CRUMBS!" Brisk's second sentence: "Please." Sizzle: "Oh, she knew me!" | Sizzle, Brisk, Hilda, Magda and Basil must stop sharing one shout |
| npc:minnow | Minnow, aged nine, dock pirate | 5.5 | 7.5 | Whistle told two ways: Nan with "potato on her hands", then Nan "with her coat on over her nightie" and every lamp lit | Keep the potato |
| npc:plod | Hob Plod, stablehand | 5.5 | 7 | "He was called Admiral" and "He'll be busy. It's the quarter end." Later the horse is "she" and has never written | One horse |
| npc:una | Una Crust, baker | 5.5 | 8.5 | "I woke up in the straw, and the only thing I knew in the world was how much salt." Then "Does Nettie know?" exists twice and the second has her deny it all: "I'm from Greater Loaf" | Remove the second one |
| npc:ivo | Ivo Loft, kite maker | 5.5 | 8 | Ivo: "We'll look like CRUMBS!" Brisk's second sentence: "Please." Sizzle: "Oh, she knew me!" | Sizzle, Brisk, Hilda, Magda and Basil must stop sharing one shout |
| npc:thimble | Granny Thimble, owns the chickens | 5.5 | 7 | "One of you fell on the henhouse. Six eggs, all at once." Next answer: "One came through my henhouse. Six eggs in one go." (sb_68, sb_69) | Merge; and she never followed the hen |
| npc:wilmot | Wilmot Harrowgate, farmer | 5.5 | 8 | Ivo: "We'll look like CRUMBS!" Brisk's second sentence: "Please." Sizzle: "Oh, she knew me!" | Sizzle, Brisk, Hilda, Magda and Basil must stop sharing one shout |
| cnpc:hobb | Guard Hobb, looks after the straw | 7.5 | 8.5 | "Nobody gets missed! ...One did." / "Do you know how tiring it is, being charming to someone, in case?" | Maud says "more than four hundred"; the journal says "four thousand" |
| cnpc:maud | Councillor Maud, of the council | 5.5 | 8.5 | "Nobody gets missed! ...One did." / "Do you know how tiring it is, being charming to someone, in case?" | Maud says "more than four hundred"; the journal says "four thousand" |
| cnpc:pim | Quartermaster Pim, hands out trousers | 7 | 8 | Short and distinct enough | Dob and Birdie could swap lines |
| cnpc:ash | Trainer Ash, trees and fish | 5 | 7.5 | Teach first, people second | One want each, seen in the lesson |
| cnpc:gritta | Trainer Gritta, mining and smithing | 5 | 7.5 | Teach first, people second | One want each, seen in the lesson |
| cnpc:marl | Trainer Marl, cooking | 5 | 7.5 | Teach first, people second | One want each, seen in the lesson |
| cnpc:brock | Trainer Brock, fighting | 7.5 | 7.5 | Teach first, people second | One want each, seen in the lesson |
| cnpc:tibb | Clerk Tibb, vault clerk | 4 | 8 | Short and distinct enough | Dob and Birdie could swap lines |
| cnpc:wren | Mage Wren, grew the walls, folds the birds | 7 | 8.5 | Mossop: "If you wait until you're ready, there's a chair." Tansel: "There's always a hair on the pillow." | Hold |
| cnpc:new1 | Dob, newcomer | 5 | 8 | Short and distinct enough | Dob and Birdie could swap lines |
| cnpc:new2 | Una, newcomer | 5 | 8 | Short and distinct enough | Dob and Birdie could swap lines |
| cnpc:new3 | Osk, newcomer | 5 | 8 | Short and distinct enough | Dob and Birdie could swap lines |
| cnpc:new4 | Tansel, newcomer | 6.5 | 8.5 | Mossop: "If you wait until you're ready, there's a chair." Tansel: "There's always a hair on the pillow." | Hold |
| cnpc:new5 | Birdie, newcomer | 5 | 8 | Short and distinct enough | Dob and Birdie could swap lines |
| cnpc:new6 | Old Mossop, never left | 7 | 8.5 | Mossop: "If you wait until you're ready, there's a chair." Tansel: "There's always a hair on the pillow." | Hold |

### Talking as a whole
**Theirs:** Click through, pick a reply, and the replies are half the fun.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| say:replies | What you can say | 3 | 8 | Up to four replies, each with its own colour edge, and "liked that" appears by the name (sb_08, sb_12). But one good answer rarely changes the next line | Replies that carry a fact I learned elsewhere |
| say:repeat | Hearing it again | 3 | 8.5 | Every person says "again" in their own way: "You asked that at the same speed as last time. Interesting." | Fix the double topics |
| say:notice | Noticing you | 3 | 8.5 | Una: "Is that one of mine? ...It's got my thumb in it." Thimble's later "Your herring was dry. I had five." (text) | Marks shown as words in about ten of these |
| say:gossip | Gossip | 4 | 8 | Good, and mostly true | More that points at a place |
| say:each | People talking to each other | 1 | 8 | "THIEF! STOP! ...Has he got it?" / "You're waving at him, love." / "I'm waving in a FURY." (sb_75, sb_77) | Replies are cut off by the top of the screen; half the exchange is lost |
| say:mob | Creatures making themselves heard | 3 | 3 | Only Old Tatter speaks. | A line or a noise where it is funny or unsettling |
| say:face | Portrait while talking | 6 | 8.5 | Pell's face falls, Una winces; but Hollis scowls through "*is briefly seen smiling*" (sb_46) | Make him smile. It is the joke |
| say:box | Talk box | 6 | 8 | Clean, readable, never covers a face. "(happy)" printed as words (sb_63, sb_65) | Fix; then 9 |
| say:turn | Turning to face you, gestures | 6 | 9 | Everybody turned to face me, camera moves in, listener glows | Hold |
| say:leave | Leaving | 7.5 | 8.5 | One tap; a goodbye line floats after you: "Mind the turnip!" | Hold |
| say:near | Remarks as you pass | 5 | 8 | "Slug forty-one." "Breathe out..." | Fewer at once in the market |


## Lore and secrets

### Signs, stones and books you can read (28 kinds)
**Theirs:** Hundreds of books and signs, written by people with a reason to write, many of them wrong.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| sign:sign_high | signpost: high | 7 | 7 | 1 page. “HIGH TOWN. Please wipe your feet, your boots, and any opinions about the...” | Changes after the quest it belongs to |
| sign:sign_south2 | signpost: south2 | 7 | 7 | 1 page. “SOUTHBANK. Harbour, ropes, fish. If you smell burning, that is Osbert. If you...” | Changes after the quest it belongs to |
| sign:sign_west | signpost: west | 7 | 7 | 1 page. “THE WEST END. The cobbles stop here. So did the council.” | Changes after the quest it belongs to |
| sign:sign_downs | signpost: downs | 7 | 7 | 1 page. “THE DOWNS. Good stone, big sky. The green boulders are not boulders.” | Changes after the quest it belongs to |
| sign:sign_heath | signpost: heath | 7 | 7 | 1 page. “THE HEATH. Old weather station, closed for repairs. The repairs were also...” | Changes after the quest it belongs to |
| sign:board2 | board2 | 7 | 8.5 | "The keeper of the time regrets drinking it." | Hold |
| sign:board3 | board3 | 7.5 | 8.5 | "The keeper of the time regrets drinking it." | Hold |
| sign:vane | vane | 7 | 8.5 | "WHEN IT TURNS, SO WILL WE." Somebody has added a small drawing of a chicken. | Hold |
| sign:ex_boot | museum: boot | 7.5 | 8.5 | "The keeper of the time regrets drinking it." | Hold |
| sign:ex_spoon | museum: spoon | 7 | 8.5 | "The keeper of the time regrets drinking it." | Hold |
| sign:ex_hat | museum: hat | 7.5 | 8.5 | "The keeper of the time regrets drinking it." | Hold |
| sign:ex_cup | museum: cup | 8 | 8.5 | "The keeper of the time regrets drinking it." | Hold |
| sign:ex_empty | museum: empty | 8 | 8.5 | "The keeper of the time regrets drinking it." | Hold |
| sign:forecast | forecast | 8 | 8.5 | "The keeper of the time regrets drinking it." | Hold |
| sign:unfinished | unfinished | 8 | 8.5 | "The keeper of the time regrets drinking it." | Hold |
| sign:station | station | 8 | 8.5 | "The keeper of the time regrets drinking it." | Hold |
| sign:sign_town | signpost: town | 7 | 7 | 1 page. “STILLWIND. Population: enough. Wind: none. Questions about the wind: also none.” | Changes after the quest it belongs to |
| sign:sign_woods | signpost: woods | 7 | 7 | 1 page. “THE WHISPER WOODS. Deeper trees need better axes. Deeper shadows need arrows.” | Changes after the quest it belongs to |
| sign:sign_quarry | signpost: quarry | 7 | 7 | 1 page. “QUARRY. Orange is ruddle, amber is kitestone, blue is greyvane. If a rock looks...” | Changes after the quest it belongs to |
| sign:sign_cliff | signpost: cliff | 7 | 7 | 1 page. “CLOUD’S EDGE. Fishing permitted. Falling not permitted. Someone has scratched...” | Changes after the quest it belongs to |
| sign:sign_meadow | signpost: meadow | 7 | 7 | 1 page. “SORREL’S MEADOW. Not everything with leaves is lunch.” | Changes after the quest it belongs to |
| sign:sign_field | signpost: field | 7 | 7 | 1 page. “BARLEY FIELDS. Beware of the crop.” | Changes after the quest it belongs to |
| sign:sign_south | signpost: south | 7 | 7 | 1 page. “SOUTH: The Water Gate, the Drownlands, and wet socks.” | Changes after the quest it belongs to |
| sign:board | board | 7 | 8.5 | "The keeper of the time regrets drinking it." | Hold |
| sign:grave1 | grave1 | 7 | 8.5 | "The keeper of the time regrets drinking it." | Hold |
| sign:grave2 | grave2 | 8 | 8.5 | "The keeper of the time regrets drinking it." | Hold |
| sign:sign_sink | signpost: sink | 7 | 7 | 1 page. “SINKHOLE. Where the river went. Climb down at your own risk, and up at...” | Changes after the quest it belongs to |
| sign:crater | crater | 8 | 8 | 1 page. “A shallow crater, long grown over. In the middle, one perfect bootprint,...” | A second hand has added something |

### The deep story
**Theirs:** You piece it together from people who disagree, and the wiki has arguments about it.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| lore:history | History you can uncover | 4 | 8.5 | People disagree about the Still Night in character | The narrator must not say "ten years" |
| lore:prophecy | The prophecy | 5 | 8.5 | "They will look the sa—" | The scrap's own description quotes other words (weakest no. 9) |
| lore:fallen | How people feel about the Fallen | 5 | 7.5 | Best theme, most repeated joke (weakest no. 3) | Half as many polite landings |
| lore:books | Real books and letters | 3 | 9.5 | Hms list, house rules, pew scratches, each on its own kind of page (sb_25, sb_28) | Hold |
| lore:journal | Somewhere to keep what you learn | 1 | 9 | Sorted by question, "Hardly anybody has been asked yet." 8 of 233 (sb_30) | Show when two notes disagree |
| lore:region | The other three regions | 4 | 9 | Kites for the dead; boots over doors; cousin's letters from the other lands | Let me carry one letter to its owner |
| lore:secret | Secrets nobody points to | 4 | 9 | Ankle-high door: "Behind the letterbox there is a very small post. All of it is for next door." Found and read in play | Hold |
| lore:daily | Daily life: food, feast days, burial, games, swearing | 4 | 9 | Kites for the dead; boots over doors; cousin's letters from the other lands | Let me carry one letter to its owner |
| lore:proof | Things in the world that prove the stories | 5 | 9 | Kites for the dead; boots over doors; cousin's letters from the other lands | Let me carry one letter to its owner |
| lore:examine | Examine lines on things | 4 | 9 | "The sash says WELCOMER. The stitching is her own." (sb_79) | Hold |


## The world

### Areas (27)
**Theirs:** You know where you are from one landmark. Every place has a job, a tune and a story.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| area:The Vault | The Vault | 7 | 7 | Chequered floor. | Fine |
| area:The Records House | The Records House | 7 | 7 | Ladders, scrolls. | One readable record |
| area:The Landing House | The Landing House | 8 | 8 | The haystack, the breakfast table, the scratched names. | Fine |
| area:The Bird Tower | The Bird Tower | 8 | 8 | Purple, round windows, folded birds. | Fine |
| area:Pond Camp | Pond Camp | 7 | 7 | Pond and trees. | Fine |
| area:The Kitchen Garden | The Kitchen Garden | 7 | 7 | Cheerful. | Fine |
| area:The Council Circle | The Council Circle | 8 | 8 | The farewell. | Fine |
| area:Newcomers’ Green | Newcomers’ Green | 7 | 7 | People who never left. | More cottages than people: show it |
| area:The Old Workings | The Old Workings | 7 | 7 | Warm torches, purple rock. | Older marks on the walls |
| area:The Rat Pit | The Rat Pit | 7.5 | 7.5 | Golden straw, purple rats. | Fine |
| area:The Whisper Woods | The Whisper Woods | 7.5 | 7.5 | Seven kinds of tree, the bowing willows glow. | Something in there that whispers |
| area:Cloud’s Edge | Cloud’s Edge | 8 | 8 | Fishing off the end of the world. | A windy story of its own |
| area:The West End | The West End | 6.5 | 6.5 | Kite loft, stables, tannery. Pleasant. | A reason to come |
| area:The Heath | The Heath | 6 | 6 | Hogs, a wrecked weather station with a great log book. Otherwise bare. | More of the station’s story on the ground |
| area:The Old Town | The Old Town | 8 | 8 | The market is crowded and colourful. | People talking to each other |
| area:Sorrel’s Meadow | Sorrel’s Meadow | 7 | 7 | Flowers, sheep, Sorrel’s cauldron. | Fine |
| area:The Water Gate road | The Water Gate road | 6.5 | 6.5 | A great gate behind you, a bridge ahead. The knock is good. | Something happens here now and then |
| area:Stillwind Quarry | Stillwind Quarry | 8 | 8 | Best training spot to look at. | Old workers’ marks |
| area:The Downs | The Downs | 7.5 | 7.5 | Rich rocks and mossy giants. | Fine |
| area:Mill Hill | Mill Hill | 8 | 8 | The mill turns after you mend it. | Fine |
| area:The Harbour | The Harbour | 7 | 7 | Boats in a dry river. Funny once. | Sailors with foreign stories |
| area:High Town | High Town | 8 | 8 | The vane and the Weather House. | Fine |
| area:Southbank | Southbank | 6.5 | 6.5 | Lots of doors, few reasons. | Every house tells you who lives there |
| area:The Barley Fields | The Barley Fields | 7.5 | 7.5 | Golden, busy. | Fine |
| area:The Far Orchard | The Far Orchard | 5 | 5 | It is a second barley field. Hardly an orchard. | Real rows of fruit trees and somebody to scold you |
| area:The Walled Patch | The Walled Patch | 7.5 | 7.5 | Old Tatter’s arena. | Fine |
| area:The Sinkhole | The Sinkhole | 7.5 | 7.5 | Shafts of light, sulking driplings, a painting. | Lost things that belonged to people you know |

### Buildings and rooms (68)
**Theirs:** Few, but each one is for something, and small oddities reward nosing about.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| house:c_landing | The Landing House | 8 | 8 | Haystack, long table, armour. | Fine |
| house:c_kitchen | Marl’s kitchen | 7 | 7 | Clean, tiled, a bit empty. | Steam and mess |
| house:c_records | The Records House | 7 | 7 | Shelves of scrolls. | A record you can read |
| house:c_vault | The Vault | 7.5 | 7.5 | Grand. | Fine |
| house:c_tower | The Bird Tower | 8 | 8 | Crystal ball, telescope, purple. | Fine |
| house:c_cot1 | Newcomers’ cottage | 5.5 | 5.5 | Two beds and a drawer. | Signs that people stopped waiting |
| house:c_cot2 | Newcomers’ cottage | 5.5 | 5.5 | Two beds and a drawer. | Signs that people stopped waiting |
| house:c_cot3 | The Second Pillow | 6 | 6 | A counter. | Fine |
| house:w_inn | The Last Landing | 7 | 7 | Range, bar, clock, one table. Half the floor is empty. | A full bar at night, a corner somebody always sits in |
| house:w_general | Hask’s Honest Goods | 7 | 7 | Shelves, sacks, Corvin in a top hat. | Impossible bargains with labels |
| house:w_bank | Stillwind Bank | 7.5 | 7.5 | Vault door, chests, chequered floor. | The humming box is visible |
| house:w_smithy | Tuck’s Smithy | 8 | 8 | Furnace, anvil, trough, order book, the sword. | Fine |
| house:w_tools | Tooke’s Tools | 6.5 | 6.5 | Tidy shop. | Failed inventions on the wall |
| house:w_clothes | Stitch and Sons | 7.5 | 7.5 | Mirror, loom, dummies. | Fine |
| house:w_guard | Guardhouse | 6.5 | 6.5 | Very bare. The strange door is hidden under a tiny rug. | Something that says a guard sits here every night, listening |
| house:w_hut | Sorrel’s hut | 6.5 | 6.5 | A cottage with a pot plant. Nothing says herbs, soup or Sorrel. | Hanging herbs, jars, nine chairs |
| house:w_chapel | The Still Chapel | 6.5 | 6.5 | Handsome glass, six pews, nothing to read. | A hymn book with its last line torn out |
| house:w_cottage | Crumb cottage | 6 | 6 | Bed, drawers, fire, rug. | Something only this person would own |
| house:w_cottage2 | Fenn cottage | 6 | 6 | Bed, drawers, fire, rug. | Something only this person would own |
| house:w_bows | The Long Shot | 6.5 | 6.5 | Target, racks. | A trophy with a lie on its label |
| house:w_magic | Mote and Candle | 7 | 7 | Tiny, purple, globe. | Fine |
| house:w_rusk | Rusk cottage | 5.5 | 5.5 | Bed, basket, stove sunk into the front wall. | Something only this person would own |
| house:w_verger | Penn cottage | 5.5 | 5.5 | Bed, basket, stove sunk into the front wall. | Something only this person would own |
| house:w_moss | Moss cottage | 5 | 5 | Nearly empty: a bed or drawers, a table, and a stove half inside the front wall. | Furnish it, and say who lives here |
| house:w_harrow | Harrow cottage | 5 | 5 | Nearly empty: a bed or drawers, a table, and a stove half inside the front wall. | Furnish it, and say who lives here |
| house:w_weather | The Weather House | 8 | 8 | Orrery, pillars, blue carpet. Best room in town. | Fine |
| house:w_weatherw | Office of Wind | 6 | 6 | Exact twins: Wind and Rain have the same room. | One bone dry and one dripping |
| house:w_weathere | Office of Rain (and Drizzle) | 6 | 6 | Exact twins: Wind and Rain have the same room. | One bone dry and one dripping |
| house:w_towerw | West Weather Tower | 5.5 | 5.5 | Exact twins, two bookcases each. | A telescope pointing somewhere worrying |
| house:w_towere | East Weather Tower | 5.5 | 5.5 | Exact twins, two bookcases each. | A telescope pointing somewhere worrying |
| house:w_library | The Unfinished Library | 7 | 7 | Full of shelves, one readable page. | A dozen things to read |
| house:w_museum | The House of Fallen Things | 7.5 | 7.5 | Six labelled cases. | Cases that change as you find things |
| house:w_trades | The Trades Hall | 7.5 | 7.5 | Loom, rope, banners: every trade in one hall. | Fine |
| house:w_becalmed | The Becalmed Ship | 5 | 5 | Meant to be a ship run aground. It is an ordinary bar with round-edged tables. | A mast through the roof, a wheel, hammocks, a sloping floor |
| house:w_armoury | Dent and Daughters | 6 | 6 | Bare stone, one rack, one suit. | Dented things with stories |
| house:w_bank2 | Stillwind Bank, Smaller Branch | 7 | 7 | Smaller vault. | Fine |
| house:w_clock | The Clockmaker’s | 4.5 | 4.5 | The clockmaker’s has no clocks in it at all. | Clocks everywhere, all stopped at the same minute |
| house:w_bank_a | Number 1, Riverside | 5.5 | 5.5 | Riverside row: the same bed, fire, rug and table in six colours. | Each one tells you who lives there |
| house:w_bank_b | Number 2, Riverside | 5.5 | 5.5 | Riverside row: the same bed, fire, rug and table in six colours. | Each one tells you who lives there |
| house:w_bank_c | Number 3, Riverside | 5.5 | 5.5 | Riverside row: the same bed, fire, rug and table in six colours. | Each one tells you who lives there |
| house:w_bank_d | Number 4, Riverside | 5.5 | 5.5 | Riverside row: the same bed, fire, rug and table in six colours. | Each one tells you who lives there |
| house:w_bank_e | Number 5, Riverside | 5.5 | 5.5 | Riverside row: the same bed, fire, rug and table in six colours. | Each one tells you who lives there |
| house:w_bank_f | Number 7, Riverside | 5.5 | 5.5 | Riverside row: the same bed, fire, rug and table in six colours. | Each one tells you who lives there |
| house:w_barracks | The Wall Watch | 5.5 | 5.5 | An empty stone room with a suit of armour. | Bunks, a rota, a card game |
| house:w_candle | Wax and Wane | 5 | 5 | A candlemaker’s with no candles. | Candles, wax, a smell in the text |
| house:w_gardener | The Gardener’s Lodge | 5.5 | 5.5 | A cottage. | Seeds, a prize marrow |
| house:w_wares | Warehouse One | 6 | 6 | Crates and sacks. The joke is on the sign (there is no Two). | A crate addressed to Warehouse Two |
| house:w_wares2 | Warehouse Three (There Is No Two) | 6 | 6 | Crates and sacks. The joke is on the sign (there is no Two). | A crate addressed to Warehouse Two |
| house:w_drydock | The Dry Dock | 4.5 | 4.5 | A dry dock with no boat: it is a second bar. | A half-mended hull |
| house:w_ropes | The Loose End | 7.5 | 7.5 | A real ropewalk down the middle. | Fine |
| house:w_foundry | Cinder Yard | 7 | 7 | Big furnace. | Fine |
| house:w_dyer | Madder and Woad | 7.5 | 7.5 | Vats of colour. | Fine |
| house:w_net_a | Netmender’s cottage | 5.5 | 5.5 | Bed, fire, rug, table again. | Each one tells you who lives there |
| house:w_net_b | Tar cottage | 5.5 | 5.5 | Bed, fire, rug, table again. | Each one tells you who lives there |
| house:w_net_c | Barnacle cottage | 5.5 | 5.5 | Bed, fire, rug, table again. | Each one tells you who lives there |
| house:w_net_d | The Lodgers | 5.5 | 5.5 | Bed, fire, rug, table again. | Each one tells you who lives there |
| house:w_net_e | Low cottage | 5.5 | 5.5 | Bed, fire, rug, table again. | Each one tells you who lives there |
| house:w_cook2 | The Fry House | 6.5 | 6.5 | Ovens and a tiled floor. | Trays of things |
| house:w_west_a | Thimble cottage | 5.5 | 5.5 | Bed, fire, rug, table again. | Each one tells you who lives there |
| house:w_west_b | Pocket cottage | 5.5 | 5.5 | Bed, fire, rug, table again. | Each one tells you who lives there |
| house:w_west_c | The Kite Loft | 4.5 | 4.5 | The kite loft has no kites in it. | Kites hung from every beam |
| house:w_west_d | Dumpling cottage | 5.5 | 5.5 | Bed, fire, rug, table again. | Each one tells you who lives there |
| house:w_west_e | Long cottage | 5.5 | 5.5 | Bed, fire, rug, table again. | Each one tells you who lives there |
| house:w_stables | Plod’s Stables | 5.5 | 5.5 | Straw and no animal. | Somebody in the stall |
| house:w_tannery | Hyde and Seeker | 5 | 5 | A tannery with no hides. | Hides on frames, and use for hog bristle |
| house:w_bakery | The Second Oven | 6.5 | 6.5 | Ovens and a tiled floor. | Trays of things |
| house:w_barn | Stook’s barn | 7 | 7 | Straw, bales. | Fine |
| house:w_farmhouse | Harrowgate Farm | 5 | 5 | Nearly empty: a bed or drawers, a table, and a stove half inside the front wall. | Furnish it, and say who lives here |

### Scenery and furniture (98)
**Theirs:** Simple shapes you can name at once. Every one of them answers when you examine it.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| decor:altar | altar | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:armour | armour | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:banner | banner | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:barrel | barrel | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:basket | basket | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:bed | bed | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:bench | bench | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:bigtree | bigtree | 7 | 7 | Lovely model. | A dry line when you look at it |
| decor:bones | bones | 5 | 5 | Plain block or lump. Says nothing when examined. | A better shape and a dry line |
| decor:bookcase | bookcase | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:bookpile | bookpile | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:boulder | boulder | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:bridge | bridge | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:broom | broom | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:bunting | bunting | 6.5 | 6.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:bush | bush | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:candles | candles | 5.5 | 9 | "There is a patch on the back where somebody has rubbed one out." / "You wait. It does not move. You both know why you waited." | windsock also says "ten years" as fact |
| decor:cart | cart | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:chair | chair | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:clock | clock | 6 | 6 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:coil | coil | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:column | column | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:counterlong | counterlong | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:crane | crane | 7 | 7 | Lovely model. | A dry line when you look at it |
| decor:crate | crate | 5 | 5 | Plain block or lump. Says nothing when examined. | A better shape and a dry line |
| decor:crystalball | crystalball | 7 | 7 | Lovely model. | A dry line when you look at it |
| decor:crystals | crystals | 6.5 | 6.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:deadlog | deadlog | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:desk | desk | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:dresser | dresser | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:fireplace | fireplace | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:flower | flower | 5 | 5 | Plain block or lump. Says nothing when examined. | A better shape and a dry line |
| decor:fountain | fountain | 6 | 6 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:fpost | fpost | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:gatehouse | gatehouse | 7 | 7 | Lovely model. | A dry line when you look at it |
| decor:globe | globe | 7 | 9 | "There is a patch on the back where somebody has rubbed one out." / "You wait. It does not move. You both know why you waited." | windsock also says "ten years" as fact |
| decor:handloom | handloom | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:hanging | hanging | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:hatstand | hatstand | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:hay | hay | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:haystack | haystack | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:hedge | hedge | 5 | 5 | Plain block or lump. Says nothing when examined. | A better shape and a dry line |
| decor:hurdle | hurdle | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:kitefly | kitefly | 7 | 7 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:ladderlean | ladderlean | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:lamp | lamp | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:longtable | longtable | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:minecart | minecart | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:mushrooms | mushrooms | 6.5 | 6.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:nets | nets | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:orrery | orrery | 7 | 7 | Lovely model. | A dry line when you look at it |
| decor:papers | papers | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:pew | pew | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:plantpot | plantpot | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:post | post | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:pots | pots | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:prop | prop | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:rack | rack | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:rail | rail | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:rails | rails | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:rampart | rampart | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:reeds | reeds | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:ropecoil | ropecoil | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:ropewalk | ropewalk | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:ropewall | ropewall | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:rowboat | rowboat | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:rug | rug | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:runner | runner | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:sack | sack | 5 | 5 | Plain block or lump. Says nothing when examined. | A better shape and a dry line |
| decor:sawhorse | sawhorse | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:scarecrow | scarecrow | 5.5 | 9 | "There is a patch on the back where somebody has rubbed one out." / "You wait. It does not move. You both know why you waited." | windsock also says "ten years" as fact |
| decor:scope | scope | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:scrolls | scrolls | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:shelf | shelf | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:sidetable | sidetable | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:sink | sink | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:skiff | skiff | 7 | 7 | Lovely model. | A dry line when you look at it |
| decor:skymap | skymap | 7 | 7 | Lovely model. | A dry line when you look at it |
| decor:stalagmite | stalagmite | 5 | 5 | Plain block or lump. Says nothing when examined. | A better shape and a dry line |
| decor:statue | statue | 6 | 6 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:stool | stool | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:strawbits | strawbits | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:table | table | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:target | target | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:topiary | topiary | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:torch | torch | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:vat | vat | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:vaultdoor | vaultdoor | 7 | 7 | Lovely model. | A dry line when you look at it |
| decor:veg | veg | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:wagon | wagon | 7 | 7 | Lovely model. | A dry line when you look at it |
| decor:wall | wall | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:walltower | walltower | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:washing | washing | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:washstand | washstand | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:weave | weave | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:well | well | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:woodpile | woodpile | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |
| decor:workbench | workbench | 5.5 | 5.5 | Looks right. Says nothing when examined. | A dry line when you look at it |

### Other models (44)
**Theirs:** Each thing has an outline you know at once.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| decor:stump | stump | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:rockout | rockout | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:trough | trough | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:hearth | hearth | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:mirror | mirror | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:loom | loom | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:millstone | millstone | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:chest | chest | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:counter | counter | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:lantern | lantern | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:board | board | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:vice | vice | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:humstone | humstone | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:orderbook | orderbook | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:cauldron | cauldron | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:feast | feast | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:tally | tally | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:olddoor | olddoor | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:watergate | watergate | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:barricade | barricade | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:grave | grave | 5 | 5 | Plain block or lump. Says nothing when examined. | A better shape and a dry line |
| decor:kitepole | kitepole | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:dummy | dummy | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:spread | spread | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:tuft | tuft | 5 | 5 | Plain block or lump. Says nothing when examined. | A better shape and a dry line |
| decor:cellhome | cellhome | 5 | 5 | Plain block or lump. Says nothing when examined. | A better shape and a dry line |
| decor:ladderdown | ladderdown | 5 | 5 | Plain block or lump. Says nothing when examined. | A better shape and a dry line |
| decor:ladderup | ladderup | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:hoard | hoard | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:hoardopen | hoardopen | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:mural | mural | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:stall | stall | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:stallveg | stallveg | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:stallcloth | stallcloth | 7 | 7 | Lovely model. | A dry line when you look at it |
| decor:stallfish | stallfish | 7 | 7 | Lovely model. | A dry line when you look at it |
| decor:stallgem | stallgem | 7 | 7 | Lovely model. | A dry line when you look at it |
| decor:stallpie | stallpie | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:stallflower | stallflower | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:stallrope | stallrope | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:stallsmoke | stallsmoke | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:stores | stores | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:circle | circle | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:greatvane | greatvane | 7 | 7 | Lovely model. | A dry line when you look at it |
| decor:exhibit | exhibit | 7 | 7 | Lovely model. | A dry line when you look at it |
| decor:windsock | Windsock | - | 9 | "There is a patch on the back where somebody has rubbed one out." / "You wait. It does not move. You both know why you waited." | windsock also says "ten years" as fact |
| decor:readtable | Reading table | - | 6 | New. “Four books, all open at the same page. It is blank.” | Not judged by fresh eyes yet |
| decor:raingauge | Rain gauge | - | 9 | "There is a patch on the back where somebody has rubbed one out." / "You wait. It does not move. You both know why you waited." | windsock also says "ten years" as fact |
| decor:shipwheel | Ship’s wheel | - | 6 | New. “You give it a small turn to the left. A long way below, something creaks.” | Not judged by fresh eyes yet |
| decor:figurehead | Figurehead | - | 6 | New. “She has the captain’s nose. The captain says it is the other way round.” | Not judged by fresh eyes yet |
| decor:hammock | Hammock | - | 6 | New. “It is swinging, just a little. There is no wind.” | Not judged by fresh eyes yet |
| decor:dentrow | Dented helmets | - | 6 | New. “Each has a label. “Goat.” “Goat.” “Low door.” “Goat, but he was asking for it.”” | Not judged by fresh eyes yet |
| decor:scales | Scales | - | 6 | New. “A heap of coins on one side, one button on the other. The button is winning.” | Not judged by fresh eyes yet |
| decor:clockwall | Clocks | - | 9 | "There is a patch on the back where somebody has rubbed one out." / "You wait. It does not move. You both know why you waited." | windsock also says "ten years" as fact |
| decor:gears | Gears | - | 6 | New. “Left over from putting a clock back together. The clock goes better without them.” | Not judged by fresh eyes yet |
| decor:umbrellas | Umbrella stand | - | 6 | New. “Five umbrellas, all waiting. One has moths. One is still in its paper.” | Not judged by fresh eyes yet |
| decor:marbles | Marbles | - | 6 | New. “The big one is winning.” | Not judged by fresh eyes yet |
| decor:scarf | Scarf | - | 6 | New. “It was going to be a scarf. She has not been able to find the end of it, and has stopped l” | Not judged by fresh eyes yet |
| decor:rainjars | Jars of rain | - | 6 | New. “Eighteen jars, all from the same cousin. Tuesday. Tuesday (worse). Thursday, with frog. Th” | Not judged by fresh eyes yet |
| decor:birdcage | Birdcage | - | 6 | New. “The door is wired open. There is fresh seed in the bowl, and one blue feather.” | Not judged by fresh eyes yet |
| decor:tinytown | A very small Stillwind | - | 6 | New. “Every house is in it, and Number 5 as well. You bend down to look in its window. Somebody ” | Not judged by fresh eyes yet |
| decor:cake | Cake | - | 6 | New. “Nine candles, never lit. The glass is dusted every week. The cake is not mentioned.” | Not judged by fresh eyes yet |
| decor:bunk | Bunk | - | 6 | New. “The top one has been won in a card game. Several times.” | Not judged by fresh eyes yet |
| decor:coatpegs | Coat pegs | - | 6 | New. “Five pegs and four coats. Nobody has hung anything on the middle one.” | Not judged by fresh eyes yet |
| decor:dipping | Candle rack | - | 6 | New. “Eighteen candles, by smell: beeswax, honey, rose, rain, and one that somebody has labelled” | Not judged by fresh eyes yet |
| decor:seedtrays | Seed trays | - | 6 | New. “Labelled YES, NO and WE SHALL SEE.” | Not judged by fresh eyes yet |
| decor:potswan | Hedge in a pot | - | 6 | New. “It is a swan. It is so much a swan that you feel you ought to give it bread.” | Not judged by fresh eyes yet |
| decor:bigcrate | Chained crate | - | 6 | New. “DO NOT OPEN. Under that: “I mean it, Dov.” There is a breathing hole.” | Not judged by fresh eyes yet |
| decor:sheeted | Something under a sheet | - | 6 | New. “It is as tall as you are. One stone foot sticks out. It was the left one yesterday.” | Not judged by fresh eyes yet |
| decor:kegs | Kegs | - | 6 | New. “Stout, ale, and one that says NOT YET.” | Not judged by fresh eyes yet |
| decor:bigfish | A very big fish | - | 6 | New. “The plaque says who caught it. The name has been crossed out, and another put in, and that” | Not judged by fresh eyes yet |
| decor:ingots | Bars | - | 6 | New. “Stacked while still warm. You can feel it on your shins.” | Not judged by fresh eyes yet |
| decor:dyelines | Dyed cloth | - | 6 | New. “Still dripping. The puddle underneath is a colour you do not have a name for.” | Not judged by fresh eyes yet |
| decor:netloom | Net | - | 6 | New. “There is a hole in it the size of a person. She is mending round it.” | Not judged by fresh eyes yet |
| decor:boatbed | Boat bed | - | 6 | New. “He says he cannot sleep on land. He has never been off it.” | Not judged by fresh eyes yet |
| decor:shells | Shells | - | 6 | New. “You hold one to your ear. It is not the sea. It is somebody humming.” | Not judged by fresh eyes yet |
| decor:lobsterpot | Lobster pot | - | 6 | New. “The lobster is a pet. It is called Dinner, so that nobody gets attached.” | Not judged by fresh eyes yet |
| decor:chalkline | Chalk line | - | 6 | New. “It goes across the floor, up the wall and over the ceiling. One sock lies across it, like ” | Not judged by fresh eyes yet |
| decor:pigbasket | Pig | - | 6 | New. “Asleep. It has the best place by the fire, and a blanket with its name on. The name is Mot” | Not judged by fresh eyes yet |
| decor:hens | Hens | - | 6 | New. “Five of them look at you, and then at each other, and one laughs.” | Not judged by fresh eyes yet |
| decor:pocketcoat | Coat of pockets | - | 6 | New. “Eight pockets on the outside. There is a carrot in one and a letter in another. Something ” | Not judged by fresh eyes yet |
| decor:kiterack | Kites | - | 6 | New. “Red, yellow, blue, purple. Every one of them has been mended in the same place.” | Not judged by fresh eyes yet |
| decor:kiteframe | Unfinished kite | - | 6 | New. “It wants its last corner. The silk for it is on the table, cut out, and there is dust on i” | Not judged by fresh eyes yet |
| decor:steamers | Steamers | - | 6 | New. “Six baskets. The lid lifts by itself, breathes out, and sits down again.” | Not judged by fresh eyes yet |
| decor:skittles | Skittle alley | - | 6 | New. “The house was built round it. There is a small sad hole in the end wall.” | Not judged by fresh eyes yet |
| decor:saddles | Saddles | - | 6 | "Three saddles and one horse." The point of that stable is that there is no horse | "Three saddles. No horse. Plod is an optimist." |
| decor:hides | Hides | - | 6 | New. “Two, stretched to dry. The smell introduces itself.” | Not judged by fresh eyes yet |
| decor:breadrack | Bread | - | 6 | New. “Still warm. You are being watched, somehow, by a loaf.” | Not judged by fresh eyes yet |
| decor:fruitladder | Picking ladder | - | 6 | New. “Three legs, so that it can stand up to a pear tree without asking for help.” | Not judged by fresh eyes yet |
| decor:fruitcrate | Crate of pears | - | 6 | New. “Every pear faces the same way. He has done that on purpose.” | Not judged by fresh eyes yet |
| decor:fruitpress | Cider press | - | 6 | New. “Big wooden screw, stone tub. The last drops smell of autumn, and slightly of shouting.” | Not judged by fresh eyes yet |
| decor:beehive | Beehive | - | 6 | New. “It hums, a bit flat. You put your ear to it, and it stops.” | Not judged by fresh eyes yet |
| decor:maptable | Table of maps | - | 6 | New. “The land from above, with little brass weights on it. One of the weights is a boot.” | Not judged by fresh eyes yet |
| decor:bridgemodel | Model bridge | - | 9 | "There is a patch on the back where somebody has rubbed one out." / "You wait. It does not move. You both know why you waited." | windsock also says "ten years" as fact |
| decor:parcels | Parcels | - | 6 | New. “Five, tied up with red string. They are all addressed to next week.” | Not judged by fresh eyes yet |
| decor:easel | Painting | - | 6 | New. “The view from the hill, half done. There is a small red figure in it. You look out of the ” | Not judged by fresh eyes yet |
| decor:faces | Vegetables on cushions | - | 6 | New. “Four of them, with faces. They grew like that. The Baron does not care for you.” | Not judged by fresh eyes yet |
| decor:bootrow | Boots | - | 6 | New. “Very big ones underneath, and on top the same boots, smaller.” | Not judged by fresh eyes yet |
| decor:stationwall | Weather station walls | 0 | 8 | Broken walls of split stone with a doorway, seen on the Heath | A fresh look from an artist |
| decor:stationmast | Weather station mast | 0 | 8 | Leaning mast with a stopped wind cup | A fresh look |
| decor:stationbed | The keeper’s bed | 0 | 8.5 | “There is a dent in the pillow. A fresh one.” | A fresh look |
| decor:stationdesk | The keeper’s desk | 0 | 8 | Desk with a log and a candle | A fresh look |

### Things you can use (80)
**Theirs:** Same.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| obj:whitebeam | Whitebeam | 7 | 7 | Half a joke, half "Level 10" | Put the level on its own small line |
| obj:galeash | Gale ash | 7 | 7 | Half a joke, half "Level 10" | Put the level on its own small line |
| obj:swaybough | Swaybough | 8 | 7 | Half a joke, half "Level 10" | Put the level on its own small line |
| obj:hornbeam | Hornbeam | 7 | 7 | Half a joke, half "Level 10" | Put the level on its own small line |
| obj:copperleaf | Copperleaf | 7 | 7 | Half a joke, half "Level 10" | Put the level on its own small line |
| obj:thunderoak | Thunder oak | 7 | 7 | Half a joke, half "Level 10" | Put the level on its own small line |
| obj:skyroot | Skyroot | 7 | 7 | Half a joke, half "Level 10" | Put the level on its own small line |
| obj:ruddle_rock | Ruddle rock | 7 | 7 | Half a joke, half "Level 10" | Put the level on its own small line |
| obj:kite_rock | Kitestone rock | 7 | 7 | Half a joke, half "Level 10" | Put the level on its own small line |
| obj:grey_rock | Greyvane rock | 7 | 7 | Half a joke, half "Level 10" | Put the level on its own small line |
| obj:hum_rock | Hum quartz rock | 8 | 7 | Half a joke, half "Level 10" | Put the level on its own small line |
| obj:salt_rock | Cloudsalt rock | 7 | 5.5 | "White crust: cloudsalt. Level 16." / "Good for twine." / "A signpost." | A line each |
| obj:hush_rock | Hushmetal rock | 7 | 7 | Half a joke, half "Level 10" | Put the level on its own small line |
| obj:sky_rock | Skyglass rock | 7 | 7 | Half a joke, half "Level 10" | Put the level on its own small line |
| obj:bellmint_p | Bellmint | 7 | 7 | “Bellmint. Little lilac bells. Safe.” | A second line when you look again |
| obj:nettle_p | Stoutnettle | 7 | 7 | “Stoutnettle. Jagged leaves. Hold it by the stalk.” | A second line when you look again |
| obj:dream_p | Dream parsley | 7 | 7 | “White flowers and SMOOTH stems. This is real dream parsley.” | A second line when you look again |
| obj:liar_p | Dream parsley? | 7 | 7 | “White flowers, but SPOTTED stems. Liar’s parsley. Poisonous!” | A second line when you look again |
| obj:honey_p | Honeybulb | 7 | 7 | “Honeybulb. The bees have already complained.” | A second line when you look again |
| obj:dusk_p | Duskberry bush | 7 | 7 | “Duskberry. Ripe, now that you have looked away.” | A second line when you look again |
| obj:wind_p | Windwort | 7 | 7 | “Windwort. Leaning into a wind that is not there.” | A second line when you look again |
| obj:lily_p | Sorrow lily | 7 | 7 | “Sorrow lily. Try not to make eye contact.” | A second line when you look again |
| obj:moss_p | Starmoss | 7 | 7 | “Starmoss. Only grows in craters.” | A second line when you look again |
| obj:vine_p | Creeping vine | 7 | 5.5 | "White crust: cloudsalt. Level 16." / "Good for twine." / "A signpost." | A line each |
| obj:sprat_f | Pond sprats | 7 | 7 | “Something small is thinking about something small.” | A second line when you look again |
| obj:minnow_f | Wisp minnows | 7 | 7 | “Wisp minnows, level 1. A line or kite rod will do. No bait needed.” | A second line when you look again |
| obj:herring_f | Drift herring | 7 | 7 | “Drift herring, level 4. Needs a kite rod and dough bait.” | A second line when you look again |
| obj:skate_f | Cloud skate | 7 | 7 | “Cloud skate, level 10. Needs a kite rod and dough bait.” | A second line when you look again |
| obj:eel_f | Lantern eels | 7 | 7 | “Lantern eels, level 15. They only fall for feathers.” | A second line when you look again |
| obj:pike_f | Gale pike | 7 | 7 | “Gale pike, level 20. Bait with a feather. Keep your fingers.” | A second line when you look again |
| obj:moonfin_f | Moonfin | 7 | 7 | “Moonfin, level 24. Bait with a feather. Whisper.” | A second line when you look again |
| obj:furnace | Furnace | 6.5 | 6.5 | “Hot enough to have opinions.” | A second line when you look again |
| obj:anvil | Anvil | 6.5 | 6.5 | “Dented in all the right places.” | A second line when you look again |
| obj:trough | Quenching trough | 6.5 | 6.5 | “Hisses when it is happy.” | A second line when you look again |
| obj:hearth | Hearth | 6.5 | 6.5 | “Something is always nearly burning here.” | A second line when you look again |
| obj:loom | Binding loom | 6.5 | 6.5 | “For tying protective charms. The knots do most of the work.” | A second line when you look again |
| obj:millstone | Millstone | 6.5 | 6.5 | “Turns barley into flour, when the mill is turning.” | A second line when you look again |
| obj:bankbox | Bank chest | 6.5 | 6.5 | “Deep enough to lose a cousin in.” | A second line when you look again |
| obj:counter | Counter | 6.5 | 6.5 | “Polished by elbows.” | A second line when you look again |
| obj:lantern | Lantern Stone | 7.5 | 7.5 | “Warm. When you lose a fight, you wake up here. Nobody remembers lighting it.” | A second line when you look again |
| obj:mirror | Tall mirror | 6.5 | 6.5 | “Perrin says it adds nothing. Perrin is being kind.” | A second line when you look again |
| obj:sign | Signpost | 6.5 | 5.5 | "White crust: cloudsalt. Level 16." / "Good for twine." / "A signpost." | A line each |
| obj:windarm | Windmill arm | 6.5 | 6.5 | “One great arm has snapped clean through.” | A second line when you look again |
| obj:vice | Bending post | 6.5 | 6.5 | “Clamp a log in and lean on it. That is the whole test.” | A second line when you look again |
| obj:humstone | Humming stone | 6.5 | 6.5 | “It hums when the wind crosses it.” | A second line when you look again |
| obj:seam | Sealed seam | 6.5 | 6.5 | “A wall of rock, bricked up from the outside. The hum is loudest here.” | A second line when you look again |
| obj:orderbook | Order book | 5.5 | 5.5 | “Bram’s order book. Forty years of nails, and one sword.” | Its own shape: four books and two tally walls share models |
| obj:cauldron | Sorrel’s cauldron | 6.5 | 6.5 | “Bubbling in a language you almost speak.” | A second line when you look again |
| obj:feast | Feast table | 6.5 | 7 | vane states "It has pointed south for ten years" as plain fact | "The sign says ten years. The sign has been corrected." |
| obj:noticeboard | Noticeboard | 6.5 | 6.5 | “Mostly lost kites.” | A second line when you look again |
| obj:tally | Tally wall | 5.5 | 5.5 | “Thousands of little scratches, in fives.” | Its own shape: four books and two tally walls share models |
| obj:celldoor | The old cell door | 7.5 | 7.5 | “A cell door, bolted to the guardhouse floor and used as a rug-holder. It is locked.” | A second line when you look again |
| obj:watergate | The Water Gate | 6.5 | 6.5 | “Shut since the river left. Whichever side the water is on, it is not this one.” | A second line when you look again |
| obj:barricade | Road barricade | 6.5 | 6.5 | “Closed by order of the council. Something about the bridge.” | A second line when you look again |
| obj:arrivals | Book of arrivals | 5.5 | 5.5 | “The newest line is yours. The ink is still wet.” | Its own shape: four books and two tally walls share models |
| obj:grave | Small stone | 6.5 | 6.5 | “A small stone.” | A second line when you look again |
| obj:kitepole | Kite pole | 6.5 | 6.5 | “No wind down here, so somebody has nailed the kite up.” | A second line when you look again |
| obj:scratches | Scratched names | 5.5 | 5.5 | “Centuries of names. Some are crossed out. One just says “AGAIN?”” | Its own shape: four books and two tally walls share models |
| obj:portal | Council circle | 6.5 | 6.5 | “The mages stand here to send you out. Nobody has ever been sent in.” | A second line when you look again |
| obj:stall_veg | Vegetable stall | 6.5 | 6.5 | “Everything on it was in the ground this morning.” | A second line when you look again |
| obj:stall | Bread stall | 6.5 | 6.5 | “Smells of flatbread and gossip.” | A second line when you look again |
| obj:stall_cloth | Cloth stall | 6.5 | 6.5 | “Every colour, and one that has not been named.” | A second line when you look again |
| obj:stall_fish | Fish stall | 6.5 | 6.5 | “They are all looking at you.” | A second line when you look again |
| obj:stall_gem | Charm stall | 6.5 | 6.5 | “It twinkles. So does Isolde, until you touch something.” | A second line when you look again |
| obj:stall_pie | Pie stall | 6.5 | 6.5 | “Every pie has a face. Some of the faces are worried.” | A second line when you look again |
| obj:stall_flower | Flower stall | 6.5 | 6.5 | “It smells of spring, and slightly of wasp.” | A second line when you look again |
| obj:stall_rope | Rope stall | 6.5 | 6.5 | “Forty kinds of string. The sign says forty-one.” | A second line when you look again |
| obj:stall_smoke | Smoked fish stall | 6.5 | 6.5 | “You will smell of this until Thursday.” | A second line when you look again |
| obj:vane | The Great Vane | 7.5 | 7 | vane states "It has pointed south for ten years" as plain fact | "The sign says ten years. The sign has been corrected." |
| obj:exhibit | Glass case | 6.5 | 6.5 | “Something that fell. Do not lean on the glass.” | A second line when you look again |
| obj:ledger | Open book | 5.5 | 5.5 | “Somebody left it open at the good bit.” | Its own shape: four books and two tally walls share models |
| obj:stores | Pim’s stores | 6.5 | 6.5 | “One of everything, and a form to go with it.” | A second line when you look again |
| obj:altar | Altar | 6.5 | 6.5 | ““For whoever is up there.” Someone has crossed out “whoever”.” | A second line when you look again |
| obj:mural | Old painting | 6.5 | 6.5 | “Very old paint. Somebody has been back to touch up the eyes.” | A second line when you look again |
| obj:hoard | River chest | 6.5 | 6.5 | “Whatever the river was saving up for.” | A second line when you look again |
| obj:gate | Gate | 6.5 | 6.5 | “It opens when you are ready. It is a very judgemental gate.” | A second line when you look again |
| obj:ladder_down | Ladder | 6.5 | 6.5 | “Dark, and smelling of hot metal.” | A second line when you look again |
| obj:ladder_up | Ladder | 6.5 | 6.5 | “Daylight, at the top.” | A second line when you look again |
| obj:range | Kitchen range | 6.5 | 6.5 | “Big enough to cook a cow, or to lose one.” | A second line when you look again |
| obj:dummy | Straw dummy | 6.5 | 6.5 | “It has seen things. Mostly sticks.” | A second line when you look again |
| obj:pear_tree | Pear tree | - | 6 | New. “Ripe since the wind stopped. Nothing here has ever dropped. You have to go and ask.” | Not judged by fresh eyes yet |
| obj:oldpost | The empty post | - | 6 | New. “A field post with nobody on it. The ground round it has been kept weeded.” | Not judged by fresh eyes yet |
| obj:book | Something to read | - | 7 | vane states "It has pointed south for ten years" as plain fact | "The sign says ten years. The sign has been corrected." |
| obj:odd_grate | Iron grating | - | 8.5 | Text only; short, sharp, none explains itself | Hold |
| obj:odd_warmbench | Bench | - | 8.5 | Text only; short, sharp, none explains itself | Hold |
| obj:odd_two | Brass plate | - | 8.5 | Text only; short, sharp, none explains itself | Hold |
| obj:odd_lump | Lump under a blanket | - | 8.5 | Text only; short, sharp, none explains itself | Hold |
| obj:odd_candle | Candle | - | 8.5 | Text only; short, sharp, none explains itself | Hold |
| obj:odd_pear | Leaning pear tree | - | 8.5 | Text only; short, sharp, none explains itself | Hold |
| obj:odd_mabels | Hedge, clipped | - | 8.5 | Text only; short, sharp, none explains itself | Hold |
| obj:odd_handgap | Gap in the woven wall | - | 8.5 | Text only; short, sharp, none explains itself | Hold |
| obj:odd_holechair | A chair | - | 8.5 | Text only; short, sharp, none explains itself | Hold |
| obj:odd_smalldoor | Very small door | - | 9 | Seen. "If found, you have found my shoe. Fitch." It says "in the long grass"; it lies on bare path | Move the shoe |
| obj:odd_fitchshoe | A shoe | - | 9 | Seen. "If found, you have found my shoe. Fitch." It says "in the long grass"; it lies on bare path | Move the shoe |
| obj:odd_fieldman | Scarecrow | - | 8.5 | Text only; short, sharp, none explains itself | Hold |
| obj:namebench | The bench with your name on it | 0 | 8 | Appears by the Lantern Stone once you have paid Hollis 750 coins | Somebody sitting on it now and then |

### The world going about its business
**Theirs:** The world does not need you. Things happen on their own.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| life:day | Day and night | 8 | 8 | Lovely nights, lit windows. People go home a little. | Conversations about the hour |
| life:star | Falling sparks | 7.5 | 7.5 | Now and then something falls and people deny it. | Fine |
| life:cart | The travelling seller | 7.5 | 7.5 | Different goods every day. | Fine |
| life:events | Small events | 4 | 4 | Only the two above. | A dozen: a hen loose, an argument, a kite nobody flew |
| life:animals | Hens, cats, sheep | 6.5 | 6.5 | They wander. You can’t examine or pet them. | Noises, lines, a pat |
| life:walk | People walking about | 7 | 7 | Ada, Reed, Muddle and others have rounds. | They stop and talk to each other |
| life:empty | Empty or pointless space | 6 | 6 | Southbank, the Heath and the Orchard. | A reason in each |
| life:landmark | Finding your way without the map | 7.5 | 7.5 | Mill, vane, woods, gate. | Fine |
| life:map | Two maps joined for good | 7 | 7 | No way back to the Cradle (decided). | Fine |


## Graphics

### The picture
**Theirs:** Plain, readable, all one style. You could draw any of it from memory.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| gfx:style | One matching style | 8 | 8 | Bright, outlined, painted. | Fine |
| gfx:ground | Ground and grass | 8 | 8 | Best part of the picture. | Fine |
| gfx:edge | The edge of the land | 5.5 | 5.5 | Looks like torn paper from above, with white scraps. | Real cliffs of rock and hanging roots |
| gfx:water | Water | 6.5 | 6.5 | Ponds only. Bright. | Ripples when you fish |
| gfx:sky | Sky and clouds | 7 | 7 | Good on the title. Flat below the cliffs. | Cloud tops with depth |
| gfx:light | Light and shadow | 8 | 8 | Warm, soft. | Fine |
| gfx:night | Night | 8 | 8 | Best-looking time. | Fine |
| gfx:cave | Caves | 7 | 7 | Purple rock, torch pools. Big flat rock faces in the way. | See through rock in front of you |
| gfx:trees | Trees | 8 | 8 | Seven outlines. | Fine |
| gfx:rocks | Ore rocks | 8 | 8 | Each its own shape. | Fine |
| gfx:plants | Herbs | 7.5 | 7.5 | Clear. | Fine |
| gfx:houses | Houses from outside | 7.5 | 7.5 | Six styles, mossy tiles. Some roofs shout. | Calmer yellows |
| gfx:rooms | Rooms from above | 7.5 | 7.5 | Clean cut-away. | More mess |
| gfx:icons | Item pictures | 6.5 | 6.5 | Good metal and charms. Too many share a picture (stars, bowls, fish, bread). | No two alike |
| gfx:low | Low graphics | 7 | 7 | Plain but whole. | Fine |
| gfx:fx | Effects | 7.5 | 7.5 | Sparks, light pillars, comet. | Fine |
| gfx:outline | Outlines | 7.5 | 7.5 | Read well at phone size. | Fine |


## Characters and animation

### How people look
**Theirs:** You choose from many looks, and everything you wear shows.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| chr:choice | Character maker | 7.5 | 7.5 | Hundreds of choices, "Surprise me". Boy and Girl look alike in the same clothes. | A clearly different shape and stance |
| chr:face | Faces | 6 | 6 | Better, still long and stern; portraits never move. | Expressions |
| chr:skin | Dark skin in shade | 6 | 6 | Face detail vanishes at game distance (seen with the darkest tone). | A little more light on faces |
| chr:hair | Hair | 7 | 7 | 24 styles. Some clip sleeves. | Fine |
| chr:gear | Gear showing on you | 8 | 8 | All of it, by tier. | Fine |
| chr:town | Telling townsfolk apart | 7.5 | 7.5 | By hat, tool and stance. | Fine |
| chr:kids | Children | 7 | 7 | Pell, Kip, Minnow. | They play real games |
| chr:rags | What you fall in | 7.5 | 7.5 | Good. | Fine |

### Movements (56)
**Theirs:** Stiff but honest: you can tell what anybody is doing from across the street, and the sound lands with the move.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| clip:walk | walk | 7.5 | 7.5 | Feet placed, never skate. Weight shifts. | Lean into corners |
| clip:run | run | 7.5 | 7.5 | Feet placed, never skate. Weight shifts. | Lean into corners |
| clip:idle | idle | 7 | 7 | Breathing, small shifts. | A few habits of the player’s own |
| clip:chop | chop | 7.5 | 7.5 | Big wind-up, whole body turns. | A bite when it lands, then a tug to free it |
| clip:mine | mine | 7.5 | 7.5 | Big wind-up, whole body turns. | A bite when it lands, then a tug to free it |
| clip:smith | smith | 7 | 7 | Clear strike. | Sparks follow the rhythm |
| clip:fish | fish | 6.5 | 6.5 | Stands holding the line. | Small tugs, watching the kite |
| clip:castline | castline | 7.5 | 7.5 | Big, clear. | Fine |
| clip:reel | reel | 7.5 | 7.5 | Big, clear. | Fine |
| clip:pick | pick | 7 | 7 | Kneels. | The plant comes up in the hand |
| clip:cook | cook | 6 | 6 | Bent over, hands circling. In stills these six are hard to tell apart. | The thing being made is in the hands |
| clip:fry | fry | 6 | 6 | Bent over, hands circling. In stills these six are hard to tell apart. | The thing being made is in the hands |
| clip:craft | craft | 6 | 6 | Bent over, hands circling. In stills these six are hard to tell apart. | The thing being made is in the hands |
| clip:talk | talk | 5 | 5 | One small hand movement for every mood, hidden behind the talk box. | Happy, cross, sad, sly and frightened versions |
| clip:listen | listen | 2 | 2 | Nobody listens. The player stands like a post while being spoken to. | Nods, folded arms, looking away when bored |
| clip:ready | ready | 7 | 7 | Breathing, small shifts. | A few habits of the player’s own |
| clip:make | make | 6 | 6 | Bent over, hands circling. In stills these six are hard to tell apart. | The thing being made is in the hands |
| clip:lift | lift | 7.5 | 7.5 | Clear in outline. | Fine |
| clip:swing | swing | 7.5 | 7.5 | Big wind-up, whole body turns. | A bite when it lands, then a tug to free it |
| clip:backhand | backhand | 7.5 | 7.5 | Big wind-up, whole body turns. | A bite when it lands, then a tug to free it |
| clip:smash | smash | 7.5 | 7.5 | Big wind-up, whole body turns. | A bite when it lands, then a tug to free it |
| clip:hew | hew | 7.5 | 7.5 | Big wind-up, whole body turns. | A bite when it lands, then a tug to free it |
| clip:jab | jab | 7 | 7 | Clear. | Fine |
| clip:cross | cross | 7 | 7 | Clear. | Fine |
| clip:shoot | shoot | 7.5 | 7.5 | Clear outline, good follow-through. | Fine |
| clip:cast | cast | 7.5 | 7.5 | Clear outline, good follow-through. | Fine |
| clip:parry | parry | 7 | 7 | A flinch and a block layered on the stance, seen in fights. | Different by how hard it was |
| clip:hit | hit | 7 | 7 | A flinch and a block layered on the stance, seen in fights. | Different by how hard it was |
| clip:die | die | 7 | 7 | Crumples to the knees. | Falls all the way |
| clip:steal | steal | 7 | 7 | Leans and dips a hand. | Fine |
| clip:dazed | dazed | 8 | 8 | Funny and clear in outline. | Fine |
| clip:tumble | tumble | 8 | 8 | Funny and clear in outline. | Fine |
| clip:sit | sit | 7.5 | 7.5 | Clear in outline. | Fine |
| clip:wave | wave | 7.5 | 7.5 | Clear in outline. | Fine |
| clip:cheer | cheer | 8 | 8 | Funny and clear in outline. | Fine |
| clip:eat | eat | 7 | 7 | Hand to mouth. | The food is in the hand |
| clip:climb | climb | 7.5 | 7.5 | Clear in outline. | Fine |
| clip:vanish | vanish | 8 | 8 | Funny and clear in outline. | Fine |
| clip:float | float | 8 | 8 | Funny and clear in outline. | Fine |
| clip:bow | bow | 7.5 | 7.5 | Clear in outline. | Fine |
| clip:proud | proud | 6 | 6 | So small they are lost at game distance. | Twice as big |
| clip:sip | sip | 6 | 6 | So small they are lost at game distance. | Twice as big |
| clip:write | write | 6 | 6 | Bent over, hands circling. In stills these six are hard to tell apart. | The thing being made is in the hands |
| clip:hoe | hoe | 7 | 7 | Clear. | Fine |
| clip:pitch | pitch | 7 | 7 | Clear. | Fine |
| clip:gaze | gaze | 5.5 | 5.5 | Three different habits that all look like one hand to the brow. | Each clear from its outline |
| clip:yawn | yawn | 6 | 6 | So small they are lost at game distance. | Twice as big |
| clip:scratch | scratch | 5.5 | 5.5 | Three different habits that all look like one hand to the brow. | Each clear from its outline |
| clip:hawk | hawk | 5.5 | 5.5 | Three different habits that all look like one hand to the brow. | Each clear from its outline |
| clip:sort | sort | 6 | 6 | Bent over, hands circling. In stills these six are hard to tell apart. | The thing being made is in the hands |
| clip:skip | skip | 7.5 | 7.5 | Clear in outline. | Fine |
| clip:wring | wring | 6 | 6 | So small they are lost at game distance. | Twice as big |
| clip:praise | praise | 6 | 6 | So small they are lost at game distance. | Twice as big |
| clip:peer | peer | 7 | 7 | Clear. | Fine |
| clip:shrug | shrug | 7 | 7 | Clear. | Fine |
| clip:thump | thump | 6 | 6 | So small they are lost at game distance. | Twice as big |
| clip:talkHappy | Talking, happy | 1 | 7 | New: there was one talking movement for every mood. Seen while talking to people in town. | A reviewer to look at it |
| clip:talkCross | Talking, cross | 1 | 7 | New: there was one talking movement for every mood. Seen while talking to people in town. | A reviewer to look at it |
| clip:talkSad | Talking, sad | 1 | 7 | New: there was one talking movement for every mood. Seen while talking to people in town. | A reviewer to look at it |
| clip:talkSly | Talking, sly | 1 | 7 | New: there was one talking movement for every mood. Seen while talking to people in town. | A reviewer to look at it |
| clip:talkScared | Talking, scared | 1 | 7 | New: there was one talking movement for every mood. Seen while talking to people in town. | A reviewer to look at it |
| clip:listenFold | Listening, arms folded | 1 | 7 | New: there was one talking movement for every mood. Seen while talking to people in town. | A reviewer to look at it |
| clip:listenChin | Listening, hand on chin | 1 | 7 | New: there was one talking movement for every mood. Seen while talking to people in town. | A reviewer to look at it |


## Interface

### Every screen and part
**Theirs:** Eight small tabs always in the same place. Not pretty, never confusing.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| ui:title | Title | 8 | 8 | Strong name, painted island. | Fine |
| ui:login | Log in and account | 7 | 7 | Works on this phone only, and says so. | A server one day |
| ui:maker | Arrivals book | 7 | 7 | Parchment, clear. | Preview turns to show what you change |
| ui:quest | Quest box | 5 | 5 | In town a stray "!" has a line to itself. "Catch 6 fish: 6/6" is finished before you begin. | Two clean lines about one thing |
| ui:tabs | Tab buttons | 7.5 | 7.5 | Big, clear, red dot for news. The dots never seem to go out. | Dots only when it matters |
| ui:bag | Bag | 7.5 | 7.5 | See-through, tidy, big enough. | Drag to arrange |
| ui:gear | Worn things | 7.5 | 7.5 | Your own figure in the middle. | Fine |
| ui:skills | Skills | 7.5 | 7.5 | Twelve medals with rings. | Fine |
| ui:style | Fighting styles | 7 | 7 | Clear. | Fine |
| ui:spells | Spells | 7 | 7 | Clear. | Fine |
| ui:quests | Quests | 7.5 | 7.5 | Faces, "Start here". | A place for lore beside it |
| ui:finds | Book of Finds | 7.5 | 7.5 | Good. | Fine |
| ui:shop | Shop | 6 | 6 | The keeper’s face is lovely. Names are tiny and cut by price tags; eight things show at once. | Bigger names, more on show |
| ui:bank | Bank | 6.5 | 6.5 | Two grids. | Sort, put all |
| ui:make | Making | 6.5 | 6.5 | Clear. Red says what you lack. Four rows at a time. | What you can make comes first |
| ui:map | Drawn map | 6 | 6 | Charming drawn map. The pop-up card covered it and the key under it is cut off. | Whole, nothing on top |
| ui:mini | Little map | 7.5 | 7.5 | Bronze ring, arrow. | Fine |
| ui:orbs | Health and motes | 7.5 | 7.5 | Clear. | Low-health warning |
| ui:log | Messages | 6.5 | 6.5 | Parchment, plain. | Fine |
| ui:toast | Cards that pop up | 4 | 4 | One card sat on top of the bank, shop, map, settings, compare and skill screens in turn. With the bag open it was squashed one word wide. | Waits its turn, never covers what you are using |
| ui:float | Words over heads | 6.5 | 6.5 | "Flat as you like!" was sliced off by the quest box. | Kept inside the open part of the screen |
| ui:names | Names over heads | 7 | 7 | Fewer now. | Fine |
| ui:settings | Settings | 6.5 | 6.5 | All there. Half needs scrolling. | Two tidy pages |
| ui:font | Lettering | 8 | 8 | Chunky headings, clear body. | Fine |
| ui:size | Button size | 7.5 | 7.5 | 44 points or more. | Fine |
| ui:icons | Button pictures | 7.5 | 7.5 | Our own. | Fine |
| ui:hold | Hold menu | 7.5 | 7.5 | Clear. | Fine |
| ui:area | Place names | 8 | 8 | Handsome. | Fine |
| ui:defeat | Defeat screen | 7.5 | 7.5 | Has a joke. | Fine |
| ui:done | Quest finished screen | 8 | 8 | Wax seal, parchment, "Lovely". | Fine |


## Sound and music

### Tunes (17). I cannot hear; judged from the notes and from sound pictures
**Theirs:** Short tunes you still hum twenty years later. A list to collect them in.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| tune:cradle | cradle | 7 | 7 | Own tune and own instruments. | A stronger hook, and a page that collects tunes you have heard |
| tune:town | town | 7 | 7 | Own tune and own instruments. | A stronger hook, and a page that collects tunes you have heard |
| tune:woods | woods | 7 | 7 | Own tune and own instruments. | A stronger hook, and a page that collects tunes you have heard |
| tune:quarry | quarry | 7 | 7 | Own tune and own instruments. | A stronger hook, and a page that collects tunes you have heard |
| tune:cliff | cliff | 7.5 | 7.5 | Own tune and own instruments. | A stronger hook, and a page that collects tunes you have heard |
| tune:meadow | meadow | 6.5 | 6.5 | Own tune and own instruments. | A stronger hook, and a page that collects tunes you have heard |
| tune:fields | fields | 7 | 7 | Own tune and own instruments. | A stronger hook, and a page that collects tunes you have heard |
| tune:hill | hill | 7 | 7 | Own tune and own instruments. | A stronger hook, and a page that collects tunes you have heard |
| tune:gate | gate | 6.5 | 6.5 | Own tune and own instruments. | A stronger hook, and a page that collects tunes you have heard |
| tune:patch | patch | 7.5 | 7.5 | Own tune and own instruments. | A stronger hook, and a page that collects tunes you have heard |
| tune:high | high | 6.5 | 6.5 | Own tune and own instruments. | A stronger hook, and a page that collects tunes you have heard |
| tune:harbour | harbour | 7 | 7 | Own tune and own instruments. | A stronger hook, and a page that collects tunes you have heard |
| tune:west | west | 6.5 | 6.5 | Own tune and own instruments. | A stronger hook, and a page that collects tunes you have heard |
| tune:heath | heath | 6.5 | 6.5 | Own tune and own instruments. | A stronger hook, and a page that collects tunes you have heard |
| tune:deep | deep | 6.5 | 6.5 | Own tune and own instruments. | A stronger hook, and a page that collects tunes you have heard |
| tune:sky | sky | 7 | 7 | Own tune and own instruments. | A stronger hook, and a page that collects tunes you have heard |
| tune:boss | boss | 7 | 7 | Own tune and own instruments. | A stronger hook, and a page that collects tunes you have heard |

### Sounds (39)
**Theirs:** Every action has its own small, dry noise.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| fx:tap | tap | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:open | open | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:close | close | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:chop | chop | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:mine | mine | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:smith | smith | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:fall | fall | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:pop | pop | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:fish | fish | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:pick | pick | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:get | get | 6.5 | 6.5 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:cook | cook | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:hiss | hiss | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:swing | swing | 6.5 | 6.5 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:shoot | shoot | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:cast | cast | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:crit | crit | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:hit | hit | 6.5 | 6.5 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:block | block | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:miss | miss | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:ouch | ouch | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:die | die | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:windup | windup | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:slam | slam | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:glint | glint | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:eat | eat | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:coin | coin | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:equip | equip | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:drop | drop | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:level | level | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:quest | quest | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:starfall | starfall | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:pet | pet | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:rare | rare | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:badge | badge | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:gate | gate | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:death | death | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:whoosh | whoosh | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:boom | boom | 7 | 7 | Made in code, varies a little each time. | Checked on a real phone speaker |
| fx:talk | People’s voices | 2 | 2 | Silence when anybody speaks. | A soft mumble in each person’s own pitch |
| fx:creature | Creature noises | 4 | 4 | Shared "die" and "hit". | A squeak, a rustle, a drip of their own |
| fx:place | Sounds of a place | 6 | 6 | Wind (there is none), birds, market. | Fire, hammer, hens as you walk past |


## Reasons to keep playing

### Goals
**Theirs:** There is always a next level, a next quest, a next piece of gear, and something silly to collect.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| goal:short | Something for the next five minutes | 7.5 | 7.5 | Paths and quests. | Fine |
| goal:mid | Something for this evening | 6.5 | 6.5 | Greyvane gear, seven quests. | Bounties, tunes, lore pages |
| goal:long | Something for this month | 5.5 | 5.5 | Level 100 list, but no content past 26. | Needs later regions; collections meanwhile |
| goal:book | Book of Finds | 7.5 | 7.5 | Over 110 things. | Fine |
| goal:show | Showing off | 5 | 5 | Pets and capes. No one to see them. | Townsfolk react |

### Path goals (22)
**Theirs:** Small tasks with rewards that teach you the land.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| path:hands0 | Path of Hands: Chop 10 logs | 6.5 | 6.5 | Counts by itself, pays coins. | A person who cares that you did it |
| path:hands1 | Path of Hands: Mine 8 ruddle ore | 6.5 | 6.5 | Counts by itself, pays coins. | A person who cares that you did it |
| path:hands2 | Path of Hands: Smelt 4 ruddle bars | 6.5 | 6.5 | Counts by itself, pays coins. | A person who cares that you did it |
| path:hands3 | Path of Hands: Forge a ruddle axe | 6.5 | 6.5 | Counts by itself, pays coins. | A person who cares that you did it |
| path:hands4 | Path of Hands: Reach Mining 8 | 6 | 6 | Counts by itself, pays coins. | A person who cares that you did it |
| path:line0 | Path of the Line: Catch 6 fish | 6.5 | 6.5 | Counts by itself, pays coins. | A person who cares that you did it |
| path:line1 | Path of the Line: Cook 5 fish | 6.5 | 6.5 | Counts by itself, pays coins. | A person who cares that you did it |
| path:line2 | Path of the Line: Put something in the bank | 6.5 | 6.5 | Counts by itself, pays coins. | A person who cares that you did it |
| path:line3 | Path of the Line: Reach Fishing 5 | 6 | 6 | Counts by itself, pays coins. | A person who cares that you did it |
| path:line4 | Path of the Line: Reach Cooking 8 | 6 | 6 | Counts by itself, pays coins. | A person who cares that you did it |
| path:blade0 | Path of the Blade: Defeat 5 nibblers | 6.5 | 6.5 | Counts by itself, pays coins. | A person who cares that you did it |
| path:blade1 | Path of the Blade: Defeat 5 chafflings | 6.5 | 6.5 | Counts by itself, pays coins. | A person who cares that you did it |
| path:blade2 | Path of the Blade: Find what the river left behind | 6.5 | 6.5 | Counts by itself, pays coins. | A person who cares that you did it |
| path:blade3 | Path of the Blade: Defeat 6 driplings | 6.5 | 6.5 | Counts by itself, pays coins. | A person who cares that you did it |
| path:blade4 | Path of the Blade: Reach Fighting Level 10 | 6 | 6 | Counts by itself, pays coins. | A person who cares that you did it |
| path:nose0 | Path of the Nose: Talk to 10 people | 6.5 | 6.5 | Counts by itself, pays coins. | A person who cares that you did it |
| path:nose1 | Path of the Nose: Finish a quest | 6.5 | 6.5 | Counts by itself, pays coins. | A person who cares that you did it |
| path:nose2 | Path of the Nose: Look at the old painting | 6.5 | 6.5 | Counts by itself, pays coins. | A person who cares that you did it |
| path:nose3 | Path of the Nose: Bind a charm | 6.5 | 6.5 | Counts by itself, pays coins. | A person who cares that you did it |
| path:nose4 | Path of the Nose: Finish four quests | 6.5 | 6.5 | Counts by itself, pays coins. | A person who cares that you did it |
| path:nose5 | Path of the Nose: Pick 20 pockets | 6.5 | 6.5 | Counts by itself, pays coins. | A person who cares that you did it |
| path:nose6 | Path of the Nose: Rob three kinds of stall | 6.5 | 6.5 | Counts by itself, pays coins. | A person who cares that you did it |

### Feats (33)
**Theirs:** A page of silly achievements.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| feat:logs | Mostly Splinters | 7 | 7 | Chop 100 logs. | Fine |
| feat:ore | Rock Bottom | 7 | 7 | Mine 100 ores and stones. | Fine |
| feat:fish | The One That Did Not | 7 | 7 | Catch 60 fish. | Fine |
| feat:cook | Chef of Sorts | 7 | 7 | Cook 50 things that are still food. | Fine |
| feat:burn | A Bit Well Done | 7 | 7 | Burn 10 dinners. | Fine |
| feat:forge | Ringing in the Ears | 7 | 7 | Forge 30 things at an anvil. | Fine |
| feat:charm | Fit to Be Tied | 7 | 7 | Bind 10 charms. | Fine |
| feat:glint | Eye for a Glint | 7 | 7 | Catch 25 glints. | Fine |
| feat:swing | In the Swing | 7 | 7 | Fill your swing: five glints without letting one go. | Fine |
| feat:dodge | Not There Any More | 7 | 7 | Step out of the way of 15 big blows. | Fine |
| feat:nib | Pest Control | 7 | 7 | Defeat 50 nibblers. | Fine |
| feat:chaff | The Last Straw | 7 | 7 | Defeat 30 chafflings. | Fine |
| feat:drip | Mopping Up | 7 | 7 | Defeat 25 driplings. | Fine |
| feat:crow | No Strings | 7 | 7 | Defeat 25 crowkites. | Fine |
| feat:gloam | Lights Out | 7 | 7 | Defeat 25 gloamlings. | Fine |
| feat:hog | Hedge Trimming | 7 | 7 | Defeat 20 bramble hogs. | Fine |
| feat:stone | Heavy Going | 7 | 7 | Defeat 15 stonebacks. | Fine |
| feat:pocket | Light Fingers | 7 | 7 | Pick 50 pockets. | Fine |
| feat:stall | Nothing to See Here | 7 | 7 | Steal from all five kinds of stall. | Fine |
| feat:coins | Heavy Trousers | 7 | 7 | Carry 5,000 coins at once. | Fine |
| feat:talk | Local Celebrity | 7 | 7 | Talk to 30 people in Stillwind. | Fine |
| feat:quests | Seven Good Deeds | 7 | 7 | Finish all seven quests. | Fine |
| feat:ten | A Bit of Everything | 7 | 7 | Reach level 10 in every skill. | Fine |
| feat:one | One Thing Well | 7 | 7 | Reach level 25 in any skill. | Fine |
| feat:die | Practice for Later | 7 | 7 | Lose a fight and wake at the Lantern Stone. | Fine |
| feat:eat | Growing Star | 7 | 7 | Eat 60 times. | Fine |
| feat:spark | Finders Keepers | 7 | 7 | Pick up 5 cooling sparks before anybody official does. | Fine |
| feat:cart | Never Seen Before or Since | 7 | 7 | Buy something from the traveller by the south road. | Fine |
| feat:dress | Dressed for It | 7 | 7 | Wear something in all nine places at once. | Fine |
| feat:night | Cannot Sleep Either | 7 | 7 | Stand by the Lantern Stone at midnight. | Fine |
| feat:book | Completely Normal Interest | 7 | 7 | Put 60 things in this book. | Fine |
| feat:book2 | It Is Not Hoarding | 7 | 7 | Put 110 things in this book. | Fine |
| feat:pal | Not Alone | 7 | 7 | Be followed home by something. | Fine |
| feat:watch | Deputised | - | 6 | New. “Do 10 jobs for the Watch. Ask Warden Ilse or Sergeant Brisk.” | Not judged by fresh eyes yet |
| feat:round | A drink for everybody | 0 | 8 | One of the small goals; a round bought in an inn earns it | A picture of its own |
| feat:bench | A place to sit | 0 | 8 | Earned by paying for the bench | A picture of its own |
| feat:pat | Patting the animals | 0 | 8 | Earned by patting one | Hold |
| feat:pat2 | Patting all of them | 0 | 8 | Earned by patting every named animal | Hold |
| feat:caught | Catching what got loose | 0 | 8 | Earned by catching a runaway | Hold |
| feat:returned | Returning what was lost | 0 | 8 | Earned by taking a found thing home | Hold |

### Followers (9)
**Theirs:** Rare, useless, adored.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| pal:crumb | Crumb | 8 | 8 | Hiding behind a bigger nibbler. | Townsfolk talk to it |
| pal:stubble | Stubble | 8 | 8 | Left over when a chaffling comes apart. | Townsfolk talk to it |
| pal:scrap | Scrap | 8 | 8 | Tangled in a crowkite’s tail. | Townsfolk talk to it |
| pal:puddle | Puddle | 8 | 8 | It comes up on the line and will not go back. | Townsfolk talk to it |
| pal:dusk | Dusk | 8 | 8 | A shadow that has lost its shadow. | Townsfolk talk to it |
| pal:thistle | Thistle | 8 | 8 | Asleep in the roots of something you were chopping. | Townsfolk talk to it |
| pal:pebble | Pebble | 8 | 8 | You are sure it was just a rock. | Townsfolk talk to it |
| pal:henrietta | Henrietta | 8 | 8 | Finish all four Paths. She likes people who finish things. | Townsfolk talk to it |
| pal:bishop | Bishop | 8 | 8 | Earn 20 feats. He has been keeping count too. | Townsfolk talk to it |

### Badges (9)
**Theirs:** (ours)

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| badge:hobb | Boot badge | 7.5 | 7.5 | Found your legs. | Fine |
| badge:pim | Button badge | 7.5 | 7.5 | Got dressed. | Fine |
| badge:ash | Leaf badge | 7.5 | 7.5 | Chopped and fished. | Fine |
| badge:marl | Skillet badge | 7.5 | 7.5 | Cooked a sprat. | Fine |
| badge:maud | Quill badge | 7.5 | 7.5 | Signed the records. | Fine |
| badge:gritta | Hammer badge | 7.5 | 7.5 | Forged a sword. | Fine |
| badge:brock | Whisker badge | 7.5 | 7.5 | Beat the rats. | Fine |
| badge:tibb | Key badge | 7.5 | 7.5 | Used the bank. | Fine |
| badge:wren | Paper badge | 7.5 | 7.5 | Cast a spell. | Fine |

### Pockets (5 kinds)
**Theirs:** What is in a pocket tells you about the person.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| mark:villager | Villagers | 6.5 | 6.5 | Level 1. Coins and scraps. | One odd thing in each person’s pocket |
| mark:farmhand | Farm and craft folk | 6.5 | 6.5 | Level 6. Coins and scraps. | One odd thing in each person’s pocket |
| mark:trader | Shopkeepers and traders | 6.5 | 6.5 | Level 12. Coins and scraps. | One odd thing in each person’s pocket |
| mark:scholar | Scholars and clerks | 6.5 | 6.5 | Level 18. Coins and scraps. | One odd thing in each person’s pocket |
| mark:warden | The Watch | 6.5 | 6.5 | Level 24. Coins and scraps. | One odd thing in each person’s pocket |


## First ten minutes

### The start
**Theirs:** You are doing something silly within a minute and nobody explains more than they must.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| first:fall | The fall | 8.5 | 8.5 | "There is also a ground." | Fine |
| first:maker | Making yourself | 7.5 | 7.5 | Fast, or as long as you like. | Fine |
| first:minute | Fun in the first minute | 7 | 7 | Funny, but eight talk boxes come before your first step. | Move sooner |
| first:text | Too much text | 6 | 6 | 64 talk boxes in 28 steps, 8 of them before your first step. | Cut a third, make the rest earn it |
| first:lost | Getting lost | 8.5 | 8.5 | Never. | Fine |
| first:farewell | The farewell | 8.5 | 8.5 | Nine badges circle you, everyone waves. | Fine |
| first:arrive | Arriving in Stillwind | 7 | 7 | Big market, nobody expecting you except Posy. | A small scene that makes you want to stay |
| first:next | Knowing what next | 7 | 7 | "Bram Tuck needs help". | Three people with three different hooks in sight |


## Technical

### Under the bonnet
**Theirs:** It runs on anything, saves all the time, and nothing is lost.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| tech:fps | Speed | 7 | 7 | 450,000 triangles in the market, 800,000 on shadow frames. Never run on a real iPhone. | Proved on the owner’s phone |
| tech:load | Loading | 7.5 | 7.5 | One page of 2.5 MB. | Fine |
| tech:save | Saving | 8.5 | 8.5 | Constant, survives reopening, old saves open. | Fine |
| tech:mid | Closing halfway | 8 | 8 | Tested every 400 beats. | Mid-talk too |
| tech:battery | Battery | 6 | 6 | Unmeasured. | A calmer mode when idle |
| tech:dup | Two people, one identity | 3 | 3 | Both Tibbs share the id "tibb", so meeting one counts as meeting the other. | Fixed, with a test |
| tech:tests | Automatic tests | 8 | 8 | 63 pass. | Tests for speech and lore |
| tech:offline | Playing without signal | 7 | 7 | One page with everything inside it. | Installable later |

