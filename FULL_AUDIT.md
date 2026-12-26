# Full audit

Everything in the playable test run, one line each: **1152 things**. The brief is `full-game-audit-prompt.md`. The standard ("Theirs") is the best-loved old-school RPG, for how it plays. We never copy what is in it.

**Scores:** 1 to 3 missing, broken or confusing. 4 to 5 prototype. 6 to 7 decent but behind. 8 close. 9 as good, one small thing left. 10 as good or better.
**How each was judged:** the tutorial by finger taps in the real build from a new character; the seven quests by a robot player in the real build, photographed at every step; every item, creature, face, model, building, room, movement and menu from a picture taken for this audit; words quoted from the game. **Not proven:** sound and music (I cannot hear them, so those are judged from the notes and earlier sound pictures), and anything that needs a real iPhone.
**Averages:** each group inside a category counts once, so 140 items cannot drown one big fault.
**Rounds:** a fresh reviewer scores what changed. The lower score stands.

| Category | Things | Average, start | Average, now |
|---|---|---|---|
| Movement and controls | 19 | 6.9 | 8.0 |
| The rhythm | 5 | 7.0 | 7.6 |
| Skills and levels | 26 | 6.6 | 8.1 |
| Combat | 44 | 7.2 | 8.0 |
| Quests | 13 | 6.5 | 8.4 |
| Items, drops and shops | 176 | 6.6 | 7.9 |
| Speech and characters | 97 | 5.1 | 8.0 |
| Lore and secrets | 38 | 5.6 | 8.3 |
| The world | 450 | 6.4 | 7.7 |
| Graphics | 17 | 7.4 | 8.4 |
| Characters and animation | 72 | 6.6 | 8.3 |
| Interface | 30 | 7.0 | 7.7 |
| Sound and music | 59 | 6.8 | 6.8 |
| Reasons to keep playing | 90 | 6.8 | 7.3 |
| First ten minutes | 8 | 7.5 | 8.6 |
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
| ctl:tap | Tap response | 7.5 | 8.5 | Every tap on ground, stall or person was taken at once; yellow tile and little-map flag appear | Hard to fault; see ctl:crowd |
| ctl:mark | Where you tapped | 7.5 | 9 | Yellow tile, white outline on the thing tapped, flag on the little map (pa_dg_2, pa_ch1) | Stay visible under trees and roofs |
| ctl:refuse | A tap that cannot work | 6 | 6.5 | No axe: she walks to the tree, stands there, and one small line says "You need an axe for that" bottom left (pa_ch0). It is invisible if messages were muted (see Broken 1) | Say it over her head, with a head-shake |
| ctl:route | Finding the way | 8 | 7.5 | Long walks across the market and round house walls never stuck. But the Map's "Furnace" button walks you behind the smithy (pa_fu2, pa_fz) | Shortcuts must end where you can use the thing |
| ctl:doors | Going into houses | 7.5 | 9 | Roofs melt, doors open by themselves, furnace reached through the smithy door in one tap | Nothing much |
| ctl:run | Running | 7.5 | 8 | Always runs, no stamina to nurse. Pleasant on a phone, but one less decision | Give running some small choice or reward |
| ctl:walk | Walking one or two tiles | 7.5 | 8.5 | One and two tile steps land exactly, even in a dodge | - |
| ctl:crowd | Tapping in a crowd | 6 | 7 | "Which one? Cook hearth / Talk to Hollis Grudge" is excellent (pa_ck). But I vanished behind Nettie's stall crowd (pa_fu1), and tapping a stall when I meant the ground opened a shop (pa_gc) | Show your own outline through people and stalls |
| ctl:follow | Talking to somebody who is walking | 7 | 9 | Tapped Constable Reed while he was walking; I caught him and he stopped to talk (pa_re) | - |
| ctl:queue | Doing one thing then another | 7 | 7 | Hold, then "then". Nobody is told about it. | Teach it once, in passing |

### Camera and menu
**Theirs:** You spin the view with one finger and hold for a list of every option, each with a plain verb. Nothing is hidden.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| ctl:spin | Turning the view | 7.5 | 8.5 | Drag turns and tilts; compass snaps back to north | - |
| ctl:pinch | Zooming | 7.5 | 7.5 | Two fingers, smooth. | Remember your favourite distance indoors and out |
| ctl:compass | Compass | 7.5 | 8.5 | Drag turns and tilts; compass snaps back to north | - |
| ctl:hold | Hold for options | 6.5 | 9 | Garrick at a stall gives Talk, Pickpocket, Look at, Trade, Steal (needs level 3), Look over, Walk here (pa_zc). Better than the standard on a phone | Fix the odd highlight on item menus: "Look **at**" (pa_co1) |
| ctl:looks | Examining the scenery | 2 | 9 | "Awake, technically." "Hisses when it is happy." | Same line shows twice at once, top card and message box (pa_k3) |
| ctl:left | Left-handed layout | 7.5 | 8 | Everything flips properly (pa_lg1-5) | Settings text squashes to four lines with larger text (pa_lh1) |
| ctl:portrait | Phone held upright | 7 | 7 | Turns the picture round. | Fine |
| ctl:minitap | Tapping the little map | 7.5 | 8 | It set me walking | - |
| ctl:pc | Mouse and keys | 7 | 7 | Works, hover text shown. | Not the main game |


## The rhythm

### The beat
**Theirs:** Everything lands on one steady beat of 0.6 seconds. Good timing wins fights and speeds up skills, but nobody has to bother.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| beat:tick | The 0.6 s beat | 8 | 9 | Wind-ups, swings and gathering all count in the same beats; the dodge is a fair 3 to 4 beats | - |
| beat:glint | Glints while gathering | 7.5 | 5.5 | The idea is great: "Perfect timing! You find a bit extra", +5% streak. But on ruddle, the first rock everyone mines, I could not see it. Four pictures inside the window show nothing (pa_gm1-4); one shows a few pale specks (pa_gl1) | A big, bright glint that reads on orange, plus a sound |
| beat:relax | Half-watching | 7 | 8.5 | Mining hops rock to rock until the bag is full | Pears stop dead after three with no word (pa_or3). Hop to the next tree |
| beat:focus | Concentrating | 6 | 8.5 | Dodge, then "wide open! Hit it now!", then a 13 (pa_bu1) | See the glint |
| beat:queue | Eating and swapping between blows | 6.5 | 6.5 | Works, but nothing teaches it or shows it worked. | A tiny flash when you act on the beat |


## Skills and levels

### The twelve skills
**Theirs:** Each skill has a ladder of unlocks, a lazy way and a fast way, and something another skill needs. Early levels take seconds, later ones take evenings, and each level is announced to the world.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| skill:might | Might | 7 | 8.5 | Clear unlocks; perks such as "Follow-through: one blow in twenty lands twice" | Fix "Best hit of 5 before your weapon add to it" |
| skill:guard | Guard | 6.5 | 8.5 | Clear unlocks; perks such as "Follow-through: one blow in twenty lands twice" | Fix "Best hit of 5 before your weapon add to it" |
| skill:aim | Aim | 6.5 | 8.5 | Clear unlocks; perks such as "Follow-through: one blow in twenty lands twice" | Fix "Best hit of 5 before your weapon add to it" |
| skill:spellcraft | Spellcraft | 7 | 8.5 | Clear unlocks; perks such as "Follow-through: one blow in twenty lands twice" | Fix "Best hit of 5 before your weapon add to it" |
| skill:vigour | Vigour | 6.5 | 8.5 | Clear unlocks; perks such as "Follow-through: one blow in twenty lands twice" | Fix "Best hit of 5 before your weapon add to it" |
| skill:woodcutting | Woodcutting | 7 | 8.5 | Six trees to level 20, an axe step about every ten levels, perks to 96 | - |
| skill:mining | Mining | 7 | 8.5 | 1 to 4 in one bag of ore, rocks refill fast | Visible glint |
| skill:fishing | Fishing | 7.5 | 8.5 | Name and red "level 20" over each spot in the clouds (pa_fi1); bait matters | A livelier bite |
| skill:thieving | Thieving | 7 | 8 | Good ladder of pockets and stalls; being watched matters | Hold, then menu, for every single pocket. A second tap should repeat |
| skill:smithing | Smithing | 6 | 8 | Tabs per metal, red for what you lack | The recipe never says how much XP it gives |
| skill:cooking | Cooking | 6.5 | 8 | Hearth list with Fish and Other food tabs (pa_ck2) | - |
| skill:binding | Binding | 5.5 | 7.5 | Long, useful list | Its guide shows seven charms twice (Broken 4) |

### How it feels to gain
**Theirs:** Each skill has a ladder of unlocks, a lazy way and a fast way, and something another skill needs. Early levels take seconds, later ones take evenings, and each level is announced to the world.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| xp:drops | XP drops | 7.5 | 7 | Icons and numbers float up, but three at once pile into an unreadable knot by the target panel (pa_il6, pa_f10) | Stack them in a column |
| xp:bar | Skill bar while training | 7.5 | 9 | "Mining 3, 3 to go, +5%" exactly when wanted | - |
| xp:levelup | Level-up | 7 | 7.5 | Rays, sparks and a dry joke. But in a fight the card sits on the target and my head for about two seconds (pa_f5, pa_f8, pa_f12). I read "Somebody, somewhere, updates a ledger" for Mining, Might, Aim and Vigour in one sitting | Move it aside in combat; a fresh line per skill |
| xp:early | Early levels | 7.5 | 9 | A new level every few minutes in everything | - |
| xp:late | Late levels | 5 | 7.5 | Read, not played. Level 20 needs 15,944 XP and new things in this land stop in the mid twenties | More to do at 20 to 25 |
| xp:feed | Skills feeding each other | 6.5 | 9 | Ore to bar to pickaxe to better ore; whitebeam log for arrows; pears to tarts | - |
| xp:guide | Skill guide | 6 | 8 | Shows perks to 96 and "The road to 100", honest that later lands are closed. Superb content | Two narrow columns, words over five lines, "Next" printed on top of the name (pa_sk, pa_dg0) |

### Making things (53 recipes)
**Theirs:** Pick a thing, pick how many, watch it happen, hear it happen.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| rec:furnace | Smelting: 3 bars | 6.5 | 8.5 | 21 ore to a sword, axe and pickaxe within minutes | Show XP; she stirs the furnace with a frying pan (pa_fu5) |
| rec:swords | Forging swords and maces: 6 | 6.5 | 8.5 | 21 ore to a sword, axe and pickaxe within minutes | Show XP; she stirs the furnace with a frying pan (pa_fu5) |
| rec:armour | Forging armour: 12 | 6 | 8.5 | 21 ore to a sword, axe and pickaxe within minutes | Show XP; she stirs the furnace with a frying pan (pa_fu5) |
| rec:tools | Forging axes, pickaxes, arrows, rod: 10 | 6.5 | 8.5 | 21 ore to a sword, axe and pickaxe within minutes | Show XP; she stirs the furnace with a frying pan (pa_fu5) |
| rec:fish | Cooking fish: 7 | 6.5 | 6.5 | All cooked fish are the same orange fish. | Each plate its own dish |
| rec:meals | Bread, dough, broth, cakes, pies, cordial, flour: 7 | 7 | 8.5 | Pear tart taught by Wilmot | - |
| rec:charms | Binding charms: 8 | 5.5 | 5.5 | Numbers go up, nothing else changes. | A real choice between them |


## Combat

### Fighting
**Theirs:** Splats show the damage, colours show a miss, and every weapon has a speed. Food, gear, style and position all matter, and the last hit is always worth watching.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| cmb:splat | Hits and misses | 7.5 | 9 | Red hits, blue 0, orange big hits. Reads at a glance | - |
| cmb:hp | Health and danger | 7 | 8.5 | Name, level, bar, "weak to magic", red outline | Panel covers a tall enemy |
| cmb:triangle | Swords, bows, magic | 7.5 | 8.5 | Taught in one sentence; weakness always shown | - |
| cmb:style | Fighting styles | 6.5 | 8 | Forceful, Even, Careful, each with its XP | The bottom row is cut off on opening the panel (pa_r10) |
| cmb:food | Eating in a fight | 7 | 7 | Costs a beat. | Show the heal over your head |
| cmb:tells | Red ground to dodge | 8 | 9 | Tatter: red grid, "Tap clear ground!", dodge, opening (pa_bt_1-4). Better taught than in the standard | Ordinary creatures lack that banner. The hog's red tiles hide under the hog and me, and the warning is a small line in the corner (pa_dg_1) |
| cmb:safespot | Shooting over fences | 7.5 | 9 | The rat cage lesson: "That is not cheating. That is being the one who goes home." | - |
| cmb:loot | Loot on the ground | 7 | 7 | Coins jump to you. But barley dropped in a barley field cannot be seen (pa_f7) | A name or glow on anything dropped |
| cmb:death | Losing | 7 | 6.5 | Lost 6 of my 68 coins, kept everything, woke at full health with a feat (pa_de1). Friendly, but it is a free ride home | A small real cost, such as going back to fetch something |
| cmb:reason | A reason to fight each creature | 6 | 9 | Hog dropped a Harrier cap on its first death; the Watch pays for gloamlings | - |
| cmb:multi | Being ganged up on | 6.5 | 7 | Two hogs and two gloamlings came at once, but overlapping bodies made it hard to see who was hitting me | Mark every attacker |

### What weapons are good at
**Theirs:** Weapons differ in speed and habit, and people have favourites.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| quirk:sword | Sword: Riposte | 7.5 | 9 | "Riposte" flashes and hits | - |
| quirk:mace | Mace: Stagger | 7.5 | 7.5 | Can cost them a turn. | Fine |
| quirk:bow | Bow: First arrow | 7 | 8.5 | "First arrow", 6 damage | - |
| quirk:staff | Staff: Weather | 7.5 | 9 | "Shoved" pushes them off; the best feeling weapon | - |
| quirk:axe | Axe: Bite | 6.5 | 6.5 | Good against wood and straw. | Say so in the fight |
| quirk:pick | Pickaxe: Crack | 6.5 | 6.5 | Good against stone. | Say so in the fight |
| quirk:fists | Fists | 6.5 | 6.5 | You can punch a turtle. | People comment |

### Spells
**Theirs:** A small book of clear pictures. Teleports change how you use the map.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| spell:gust | Gust | 7 | 8.5 | Cheap, knocks back, mote counter on screen | - |
| spell:needle | Needlewind | 7 | 7 | Finds gaps. | Louder look |
| spell:hail | Hailburst | 7.5 | 7.5 | Slows. | Fine |
| spell:thunder | Thunderclap | 7.5 | 7.5 | Stuns. | Fine |
| spell:home | Homeward | 7.5 | 7.5 | To the Lantern Stone. | Fine |
| spell:mend | Mending Breeze | 7 | 7 | Heals 12. | Fine |
| spell:fleet | Tailwind | 7 | 8 | "The wind gets behind your elbow. Six quick blows." | Show the blows left |
| spell:fetch | Come Here | - | 6 | New. “Whatever is lying about nearby blows into your bag.” | Not judged by fresh eyes yet |
| spell:warm | Warm Hands | - | 8 | Refuses clearly with nothing raw, costs nothing | - |
| spell:listen | Listening Wind | - | 9 | "The wind leans north. Not far", pointing at something that had just fallen. Lovely | - |

### Creatures (16)
**Theirs:** Each has a look, a noise, a habit and one thing you hope it drops.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| mob:cagerat | Cage rat | 7.5 | 9 | Original, funny, clear outline (ac_mobs). Wharf rat's striped cap is a delight | - |
| mob:paperbird | Paper bird | 8 | 8.5 | Good first targets | - |
| mob:nibbler | Nibbler | 8 | 9 | Original, funny, clear outline (ac_mobs). Wharf rat's striped cap is a delight | - |
| mob:chaffling | Chaffling | 7.5 | 9 | Original, funny, clear outline (ac_mobs). Wharf rat's striped cap is a delight | - |
| mob:crowkite | Crowkite | 7.5 | 9 | Original, funny, clear outline (ac_mobs). Wharf rat's striped cap is a delight | - |
| mob:gloamling | Gloamling | 7 | 7.5 | Great from the front; from behind a smooth purple lump (ac_M_gloamling, ac_v5) | See weakest no. 9 |
| mob:dripling | Dripling | 8 | 8.5 | Cute drop with floating beads | More see-through |
| mob:bramblehog | Bramble hog | 7.5 | 9 | Original, funny, clear outline (ac_mobs). Wharf rat's striped cap is a delight | - |
| mob:stoneback | Stoneback | 8 | 9 | Original, funny, clear outline (ac_mobs). Wharf rat's striped cap is a delight | - |
| mob:wharfrat | Wharf rat | 7.5 | 9 | Original, funny, clear outline (ac_mobs). Wharf rat's striped cap is a delight | - |
| mob:galecrow | Gale crow | 7 | 9 | Original, funny, clear outline (ac_mobs). Wharf rat's striped cap is a delight | - |
| mob:thornback | Thornback hog | 6.5 | 9.5 | Walking garden; purple boar in flowering thorns | - |
| mob:mossback | Mossback | 7.5 | 9.5 | Walking garden; purple boar in flowering thorns | - |
| mob:longshade | Long shadow | 7 | 7.5 | Great from the front; from behind a smooth purple lump (ac_M_gloamling, ac_v5) | See weakest no. 9 |
| mob:tatter | Old Tatter (boss) | 8 | 8 | Seen from behind only: good straw and hat | Not scored from the front |
| mob:doorkeeper | The Doorkeeper (boss) | 8 | 8 | A lock with legs, three acts. | Uses what the soup and the blade taught you |


## Quests

### The seven quests and the tutorial
**Theirs:** Short, odd, funny stories that go somewhere you did not expect, with choices, puzzles and a thing you will use for weeks. The world remembers.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| quest:cradle | The Cradle (tutorial) | 7.5 | 8 | Hobb's book of clothes and "4,112" set the joke at once | Fewer lines that only teach |
| quest:mill | The Mill That Stopped | 7 | 7 | "Look over three different kinds of tree", buy axe, chop, return. Ending choice (brake or clatter) is the best part | Put the "somebody stopped it" find in the middle |
| quest:stones | Ringing Stones | 7.5 | 7 | The same errand in rock. Dorrit carries it | One thing goes wrong because of me |
| quest:blade | A Blade for Nobody | 8.5 | 8.5 | Heat, three hammer blows, quench before it cools. I dawdled and got "gone sulky. Heat it again." | No sign of time left (pa_k2). Let the blade or a bar fade from white to red |
| quest:clouds | Fishing the Clouds | 6 | 8.5 | The body is catch 3, buy dough, catch 4, cook 6. The feast is wonderful: the table fills, neighbours walk over with forks, Hollis smiles, you choose the toast (pa_fe2-4, pa_fg1) | A twist in the middle |
| quest:soup | Bitter Soup | 7.5 | 8.5 | "There was a door. And we locked it behind us." / "...It was knocking, dear." Then who drinks the last cup | Hold |
| quest:tatter | Something in the Grain | 7.5 | 8.5 | "Night-night," says the straw. But Jory explains it flat: "It must have soaked something up. All those people, lying there, trying to remember" | Cut the explanation |
| quest:cell | The Empty Cell | 8 | 9 | "The last hinge says, quite clearly, 'sorry'." / reading Ilse only the good half: "You fold paper very neatly." | "(quiet)" is in the middle of the best line of that ending |

### Quests as a whole
**Theirs:** Same.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| qst:choice | Choices | 2 | 9 | Toast, scarecrow post: small, personal | - |
| qst:after | What changes afterwards | 4 | 9 | The feast table stays laid (pa_cr3); Wilmot grumbles about "that racket", then admits he likes the mill | - |
| qst:log | Quest list and notes | 7.5 | 8.5 | Portrait, "Teaches Woodcutting", one bold next step (pa_x5) | Side jobs are missing |
| qst:reward | Rewards | 7 | 8.5 | XP, coins, pies, hat; clear card | Wax seal covers the title: "[seal]shing the Clouds" (pa_fg3) |
| qst:arrow | Arrows and hints | 7 | 8.5 | Trail, edge arrow and star never lost me | Watch and pear jobs get neither |


## Items, drops and shops

### Every item (140)
**Theirs:** Every thing has a clear little picture, a dry examine line, a price somebody will pay and a job in some skill. Even junk is wanted by someone.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| item:ruddle_ore | Ruddle ore | 7 | 9 | Colour and shape both change by metal | - |
| item:ruddle_bar | Ruddle bar | 6 | 9 | Colour and shape both change by metal | - |
| item:ruddle_sword | Ruddle sword | 6.5 | 8.5 | Its own picture (ic.png). “Quick and honest. Goes the colour of a sunset if you forget to oil it.” | A second use, or a story |
| item:ruddle_mace | Ruddle mace | 6.5 | 8.5 | Its own picture (ic.png). “Slow, but it makes its point.” | A second use, or a story |
| item:ruddle_helm | Ruddle helm | 6.5 | 9 | Colour and shape both change by metal | - |
| item:ruddle_plate | Ruddle plate | 6.5 | 9 | Colour and shape both change by metal | - |
| item:ruddle_greaves | Ruddle greaves | 6.5 | 9 | Colour and shape both change by metal | - |
| item:ruddle_shield | Ruddle shield | 6.5 | 9 | Colour and shape both change by metal | - |
| item:ruddle_axe | Ruddle axe | 6.5 | 8.5 | Its own picture (ic.png). “For trees. Mostly.” | A second use, or a story |
| item:ruddle_pick | Ruddle pickaxe | 6.5 | 9 | Colour and shape both change by metal | - |
| item:ruddle_arrow | Ruddle arrow | 6.5 | 8 | Its own picture (ic.png). “Pointy end first. Three in five come back.” Used in 1 thing you can make. | Shape that differs more from its neighbours |
| item:greyvane_ore | Greyvane ore | 7 | 9 | Colour and shape both change by metal | - |
| item:greyvane_bar | Greyvane bar | 7 | 9 | Colour and shape both change by metal | - |
| item:greyvane_sword | Greyvane sword | 6.5 | 8.5 | Its own picture (ic.png). “It wants to be pointing at something. Give it something.” | A second use, or a story |
| item:greyvane_mace | Greyvane mace | 6.5 | 8.5 | Its own picture (ic.png). “All the weight is at the clever end.” | A second use, or a story |
| item:greyvane_helm | Greyvane helm | 6.5 | 9 | Colour and shape both change by metal | - |
| item:greyvane_plate | Greyvane plate | 6.5 | 9 | Colour and shape both change by metal | - |
| item:greyvane_greaves | Greyvane greaves | 6.5 | 9 | Colour and shape both change by metal | - |
| item:greyvane_shield | Greyvane shield | 6.5 | 9 | Colour and shape both change by metal | - |
| item:greyvane_axe | Greyvane axe | 6.5 | 8.5 | Its own picture (ic.png). “It finds the grain by itself. You are really just there to hold it.” | A second use, or a story |
| item:greyvane_pick | Greyvane pickaxe | 6.5 | 9 | Colour and shape both change by metal | - |
| item:greyvane_arrow | Greyvane arrow | 6.5 | 8 | Its own picture (ic.png). “Flies straight. Straighter than you do. Three in five come back.” Used in 1 thing you can make. | Shape that differs more from its neighbours |
| item:hush_ore | Hushmetal ore | 7 | 9 | Colour and shape both change by metal | - |
| item:hush_bar | Hushmetal bar | 6 | 9 | Colour and shape both change by metal | - |
| item:hush_sword | Hushmetal sword | 6.5 | 8.5 | Its own picture (ic.png). “It does not ring. People look down, and are surprised.” | A second use, or a story |
| item:hush_mace | Hushmetal mace | 6.5 | 8.5 | Its own picture (ic.png). “The loudest thing about it is the other person.” | A second use, or a story |
| item:hush_helm | Hushmetal helm | 6.5 | 9 | Colour and shape both change by metal | - |
| item:hush_plate | Hushmetal plate | 6.5 | 9 | Colour and shape both change by metal | - |
| item:hush_greaves | Hushmetal greaves | 6.5 | 9 | Colour and shape both change by metal | - |
| item:hush_shield | Hushmetal shield | 6.5 | 9 | Colour and shape both change by metal | - |
| item:hush_axe | Hushmetal axe | 6.5 | 8.5 | Its own picture (ic.png). “The tree does not hear it coming. Neither does the squirrel.” | A second use, or a story |
| item:hush_pick | Hushmetal pickaxe | 6.5 | 9 | Colour and shape both change by metal | - |
| item:hush_arrow | Hushmetal arrow | 6.5 | 8 | Its own picture (ic.png). “Nobody hears it leave. Three in five come back, just as quietly.” | Shape that differs more from its neighbours |
| item:worn_axe | Worn axe | 7 | 8.5 | Its own picture (ic.png). “Older than you. Then again, you cannot be sure.” | A second use, or a story |
| item:worn_pick | Worn pickaxe | 7 | 9 | Colour and shape both change by metal | - |
| item:line_rod | Line rod | 7 | 8.5 | Its own picture (ic.png). “A stick, a string and some patience.” | A second use, or a story |
| item:kite_rod | Kite rod | 7 | 8.5 | Its own picture (ic.png). “The kite carries the hook out to the clouds.” | A second use, or a story |
| item:gale_rod | Gale rod | 7 | 8.5 | Its own picture (ic.png). “Braced with greyvane. Does not mind a storm.” | A second use, or a story |
| item:council_blade | Cradle blade | 8 | 8 | Its own picture (ic.png). “Council property. They will not want it back.” | Shape that differs more from its neighbours |
| item:nobody_blade | Nobody’s Blade | 8.5 | 9 | "Two sticks holding hands." / "A window with no house." / "It was food. It has moved on." | Hold |
| item:ash_bow | Ash bow | 7 | 8.5 | Its own picture (ic.png). “Creaks when it is thinking.” | A second use, or a story |
| item:sway_bow | Swaybough bow | 7 | 8.5 | Its own picture (ic.png). “It bends and bends and never breaks.” | A second use, or a story |
| item:horn_bow | Hornbeam bow | 7 | 8.5 | Its own picture (ic.png). “Pulls like a stubborn door.” | A second use, or a story |
| item:wind_staff | Windfall staff | 7 | 8 | Heads differ | - |
| item:kite_staff | Kitestone staff | 7 | 8 | Heads differ | - |
| item:mote | Air mote | 7 | 8 | Its own picture (ic.png). “A pinch of bottled breeze. The Windfall staff burns these.” | Shape that differs more from its neighbours |
| item:ember_mote | Ember mote | 7 | 8 | Its own picture (ic.png). “The last warm bit of a very old fire. The Kitestone staff burns these.” | Shape that differs more from its neighbours |
| item:larkhide_head | Larkhide cap | 6.5 | 8.5 | Clear sets | Trousers are four recolours |
| item:larkhide_body | Larkhide jerkin | 6.5 | 8.5 | Clear sets | Trousers are four recolours |
| item:larkhide_legs | Larkhide trousers | 6.5 | 8.5 | Clear sets | Trousers are four recolours |
| item:harrier_head | Harrier cap | 6.5 | 8.5 | Clear sets | Trousers are four recolours |
| item:harrier_body | Harrier jerkin | 6.5 | 8.5 | Clear sets | Trousers are four recolours |
| item:harrier_legs | Harrier trousers | 6.5 | 8.5 | Clear sets | Trousers are four recolours |
| item:kiteweave_head | Kiteweave hat | 6.5 | 8.5 | Clear sets | Trousers are four recolours |
| item:kiteweave_body | Kiteweave robe | 6.5 | 8.5 | Clear sets | Trousers are four recolours |
| item:kiteweave_legs | Kiteweave skirts | 6.5 | 8.5 | Clear sets | Trousers are four recolours |
| item:duskweave_head | Duskweave hat | 6.5 | 8.5 | Clear sets | Trousers are four recolours |
| item:duskweave_body | Duskweave robe | 6.5 | 8.5 | Clear sets | Trousers are four recolours |
| item:duskweave_legs | Duskweave skirts | 6.5 | 8.5 | Clear sets | Trousers are four recolours |
| item:newcomer_tunic | Newcomer’s tunic | 7 | 8 | Its own picture (ic.png). “Cut just as you drew it in the arrivals book.” | Shape that differs more from its neighbours |
| item:landing_boots | Landing boots | 7 | 9 | Capes recolours, but clean | - |
| item:strider_boots | Strider boots | 7 | 9 | Capes recolours, but clean | - |
| item:wool_cape | Wool cape | 7 | 9 | Capes recolours, but clean | - |
| item:patch_cape | Patchwork cape | 7 | 9 | Capes recolours, but clean | - |
| item:night_cape | Nightblue cape | 7 | 9 | Capes recolours, but clean | - |
| item:poppy_cape | Poppy cape | 7 | 9 | Capes recolours, but clean | - |
| item:drown_cape | Drownlands cape | - | 9 | Capes recolours, but clean | - |
| item:bundle | Your bundle | - | 8 | New. Seen on the ground with its name, a clock in the quest box and an arrow | Play a real walk back to one under pressure |
| item:miner_lamp | Lampcap | 8 | 9 | Capes recolours, but clean | - |
| item:forager_hood | Sorrel’s hood | 6 | 9 | Capes recolours, but clean | - |
| item:tatter_hat | Old Tatter’s hat | 8 | 9 | Capes recolours, but clean | - |
| item:twig_charm | Twig charm | 7 | 9 | Nine different pendants | - |
| item:nettle_charm | Nettle charm | 7 | 9 | Nine different pendants | - |
| item:kitestone_charm | Kitestone ward | 7 | 9 | Nine different pendants | - |
| item:honey_charm | Honeybulb charm | 7 | 9 | Nine different pendants | - |
| item:hum_charm | Hum charm | 7 | 9 | Nine different pendants | - |
| item:salt_charm | Cloudsalt ward | 7 | 9 | Nine different pendants | - |
| item:lily_charm | Sorrow charm | 7 | 9 | Nine different pendants | - |
| item:sky_charm | Skyglass ward | 7 | 9 | Nine different pendants | - |
| item:beam_log | Whitebeam log | 7 | 9 | Seven different barks | - |
| item:gale_log | Gale ash log | 7 | 9 | Seven different barks | - |
| item:sway_log | Swaybough log | 7 | 9 | Seven different barks | - |
| item:horn_log | Hornbeam log | 5 | 9 | Seven different barks | - |
| item:copper_log | Copperleaf log | 5 | 9 | Seven different barks | - |
| item:thunder_log | Thunder oak log | 5 | 9 | Seven different barks | - |
| item:sky_log | Skyroot log | 5 | 9 | Seven different barks | - |
| item:kitestone | Kitestone | 7 | 8.5 | Its own picture (ic.png). “Lighter than it should be.” Used in 3 things you can make. | A second use, or a story |
| item:hum_quartz | Hum quartz | 7 | 8.5 | Its own picture (ic.png). “Hold it to your ear. Somebody is muttering.” Used in 2 things you can make. | A second use, or a story |
| item:cloudsalt | Cloudsalt | 7 | 8.5 | Its own picture (ic.png). “Clouds, once they settle down.” Used in 2 things you can make. | A second use, or a story |
| item:skyglass | Skyglass | 7 | 9 | "Two sticks holding hands." / "A window with no house." / "It was food. It has moved on." | Hold |
| item:bellmint | Bellmint | 7 | 8 | Its own picture (ic.png). “Rings very faintly when picked.” Used in 1 thing you can make. | Shape that differs more from its neighbours |
| item:nettle | Stoutnettle | 7 | 8 | Its own picture (ic.png). “Rude to touch. Lovely in broth.” Used in 2 things you can make. | Shape that differs more from its neighbours |
| item:honeybulb | Honeybulb | 7 | 8.5 | Its own picture (ic.png). “Sweet, sticky and full of opinions about bees.” Used in 2 things you can make. | A second use, or a story |
| item:dreamparsley | Dream parsley | 7 | 8 | Its own picture (ic.png). “Smooth stems. Smells of a house you do not know.” | Shape that differs more from its neighbours |
| item:liarparsley | Liar’s parsley | 7 | 8 | Its own picture (ic.png). “Spotted stems. It is lying about being parsley.” | Shape that differs more from its neighbours |
| item:duskberry | Duskberry | 7 | 8.5 | Its own picture (ic.png). “Only ripe when nobody is watching.” Used in 4 things you can make. | A second use, or a story |
| item:windwort | Windwort | 7 | 8.5 | Its own picture (ic.png). “Grows sideways out of spite.” Used in 4 things you can make. | A second use, or a story |
| item:sorrowlily | Sorrow lily | 6 | 8.5 | Its own picture (ic.png). “It droops because it knows.” Used in 1 thing you can make. | A second use, or a story |
| item:starmoss | Starmoss | 7 | 8.5 | Its own picture (ic.png). “Glows where something once landed.” Used in 1 thing you can make. | A second use, or a story |
| item:twine | Vine twine | 7 | 8 | Its own picture (ic.png). “Holds charms together. And trousers.” Used in 19 things you can make. | Shape that differs more from its neighbours |
| item:barley | Barley | 6 | 8.5 | Its own picture (ic.png). “Whiskery.” Used in 1 thing you can make. | A second use, or a story |
| item:flour | Barley flour | 7 | 8 | Its own picture (ic.png). “It gets everywhere. It is already in your ears.” Used in 5 things you can make. | Shape that differs more from its neighbours |
| item:cloth_bolt | Bolt of cloth | 5 | 8.5 | Its own picture (ic.png). “Good cloth. A loom turns it into something with sleeves.” Used in 14 things you can make. | A second use, or a story |
| item:dough | Dough bait | 7 | 8 | Its own picture (ic.png). “Fish adore it. So does Pell.” | Shape that differs more from its neighbours |
| item:feather | Crowkite feather | 7 | 8.5 | Its own picture (ic.png). “Half feather, half paper.” Used in 3 things you can make. | A second use, or a story |
| item:straw | Enchanted straw | 4 | 8.5 | Its own picture (ic.png). “Still trying to walk off. Stuff it in your boots and let it.” Used in 1 thing you can make. | A second use, or a story |
| item:hide | Hog bristle | 5 | 8 | Its own picture (ic.png). “Tougher than thread. Good for sewing hide, and for brushes, and for regrets.” Used in 10 things you can make. | Shape that differs more from its neighbours |
| item:gloam | Gloam dust | 4 | 8.5 | Its own picture (ic.png). “What is left when a shadow gives up. Cloth soaks it up and goes dark.” Used in 5 things you can make. | A second use, or a story |
| item:raw_sprat | Raw cistern sprat | 7 | 9 | Outline changes each time | - |
| item:sprat | Cistern sprat | 6 | 8.5 | Its own picture (ic.png). “Small, brown and still resigned. Heals 4.” | A second use, or a story |
| item:raw_minnow | Raw wisp minnow | 7 | 9 | Outline changes each time | - |
| item:minnow | Wisp minnow | 6 | 8.5 | Its own picture (ic.png). “Now mostly toast, with a face. Heals 6.” | A second use, or a story |
| item:raw_herring | Raw drift herring | 7 | 9 | Outline changes each time | - |
| item:herring | Drift herring | 6 | 8.5 | Its own picture (ic.png). “Crisp outside. Inside, it still tastes of being up high. Heals 9.” | A second use, or a story |
| item:raw_skate | Raw cloud skate | 6 | 9 | Outline changes each time | - |
| item:skate | Cloud skate | 6 | 8.5 | Its own picture (ic.png). “The only dinner you could post under a door. Heals 12.” | A second use, or a story |
| item:raw_eel | Raw lantern eel | 7 | 9 | Outline changes each time | - |
| item:eel | Lantern eel | 6 | 8.5 | Its own picture (ic.png). “It has stopped glowing. You will, a bit. Heals 15.” You notice twice as many glints for three minutes. | A second use, or a story |
| item:raw_pike | Raw gale pike | 7 | 9 | Outline changes each time | - |
| item:pike | Gale pike | 6 | 8.5 | Its own picture (ic.png). “It is your turn to bite. Heals 18.” Hit harder for two minutes. | A second use, or a story |
| item:raw_moonfin | Raw moonfin | 7 | 9 | Outline changes each time | - |
| item:moonfin | Moonfin | 6 | 8.5 | Its own picture (ic.png). “Eat it quietly. It feels like getting away with something. Heals 22.” Hit straighter for two minutes, and notice more glints. | A second use, or a story |
| item:burnt | Burnt offering | 6 | 9 | "Two sticks holding hands." / "A window with no house." / "It was food. It has moved on." | Hold |
| item:bread | Flatbread | 6 | 8.5 | Its own picture (ic.png). “Flat on purpose. Heals 5.” | A second use, or a story |
| item:broth | Nettle broth | 6 | 8.5 | Its own picture (ic.png). “Green, and good for you. Heals 10.” Warm all the way through: better armour for a minute. | A second use, or a story |
| item:honeycake | Honey cake | 6 | 8.5 | Its own picture (ic.png). “Heals 13, and most sulks.” Glints turn up twice as often for two minutes. | A second use, or a story |
| item:skypie | Sky pie | 6 | 8.5 | Its own picture (ic.png). “Fish, flour and altitude. Heals 20.” Better armour for two minutes. | A second use, or a story |
| item:duskwine | Duskberry cordial | 6 | 8.5 | Its own picture (ic.png). “Heals 16. Nobody ever drinks just one.” Hit harder and straighter for two minutes. | A second use, or a story |
| item:star_fragment | “Genuine” star fragment | 7 | 8.5 | Its own picture (ic.png). “Painted gravel. The paint is still wet.” | A second use, or a story |
| item:starglass | Fallen glimmer | 5 | 8 | Its own picture (ic.png). “A real one. Corvin must never find out.” | Shape that differs more from its neighbours |
| item:spark | Cooling spark | 5 | 8.5 | Its own picture (ic.png). “It fell a long way to be in your pocket. Tap it to cup it in your hands.” | A second use, or a story |
| item:straw_heart | Straw heart | 5 | 9 | "Two sticks holding hands." / "A window with no house." / "It was food. It has moved on." | Hold |
| item:kite_ribbon | Lost kite ribbon | 5 | 8.5 | Its own picture (ic.png). “Somebody’s name is written on it, smudged.” | A second use, or a story |
| item:hum_note | Hum rubbing | 7 | 8 | Its own picture (ic.png). “A rubbing of the carving in the sealed seam.” | Shape that differs more from its neighbours |
| item:star_blank | Unfinished sword | 7 | 8 | Its own picture (ic.png). “Bram has dusted it every day for forty years.” | Shape that differs more from its neighbours |
| item:hot_blank | Glowing sword | 7 | 8 | Its own picture (ic.png). “White hot. Get it to the anvil!” | Shape that differs more from its neighbours |
| item:drawn_blank | Shaped sword | 7 | 8 | Its own picture (ic.png). “Shaped and still hot. Quench it!” | Shape that differs more from its neighbours |
| item:memory_soup | Memory soup | 6 | 8.5 | Its own picture (ic.png). “Do not drink it. You have little enough to remember.” | A second use, or a story |
| item:tally_page | Odda’s first page | 7 | 8 | Its own picture (ic.png). “Line one has a number, but no tick and no name.” | Shape that differs more from its neighbours |
| item:hum_core | Tuned quartz | 6 | 8.5 | Its own picture (ic.png). “Dorrit tuned it by shouting at it.” | A second use, or a story |
| item:cell_key | Humming key | 7 | 8.5 | Its own picture (ic.png). “It pulls towards the guardhouse.” | A second use, or a story |
| item:page_scrap | Scrap of a page | 6 | 8 | Its own picture (ic.png). ““They will look the sa—” and then it is torn.” | Shape that differs more from its neighbours |
| item:copper_bow | Copperleaf bow | - | 8.5 | Its own picture (ic.png). “The string sings a little flat. It says that is the arrow’s fault.” | A second use, or a story |
| item:thunder_bow | Thunder bow | - | 8.5 | Its own picture (ic.png). “You hear it a moment after you see it.” | A second use, or a story |
| item:sky_staff | Skyroot staff | - | 8 | Heads differ | - |
| item:gloam_arrow | Gloam arrow | - | 8.5 | Its own picture (ic.png). “Very quiet. It goes round armour rather than through it.” | A second use, or a story |
| item:hook_arrow | Hook arrow | - | 8.5 | Its own picture (ic.png). “Twine on one end, regret on the other. Whatever it hits comes on slower.” | A second use, or a story |
| item:stillpear | Stillpear | - | 9 | Twelve pears, 60 coins, two tarts and a recipe | - |
| item:peartart | Pear tart | - | 9 | Twelve pears, 60 coins, two tarts and a recipe | - |

### Shops (20)
**Theirs:** A shop has a person, a speciality and a reason to walk there. Stock runs out and prices move.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| shop:general | Hask’s Honest Goods | 7.5 | 7.5 | 10 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:tools | Tooke’s Tools | 6.5 | 6.5 | 9 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:smith | Tuck’s Smithy | 7 | 7 | 11 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:food | Crumb’s Stall | 6.5 | 9 | Portrait, buy 1/5/25, prices go red, sell badges in your own bag (pa_z1) | - |
| shop:clothes | Stitch and Sons (no Sons) | 6.5 | 6.5 | 11 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:bows | The Long Shot | 6.5 | 6.5 | 9 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:magic | Mote and Candle | 7 | 7 | 9 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:veg | Barrow’s Barrow | 6.5 | 9 | Portrait, buy 1/5/25, prices go red, sell badges in your own bag (pa_z1) | - |
| shop:cloth | Weft’s Cloth | 6.5 | 6.5 | 6 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:fish | Low Tide Fish | 6.5 | 6.5 | 7 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:cart | Anything, Once | 7.5 | 8.5 | Bright wagon and spread of goods (ac_q_juno) | The goods blanket is cut through by grass |
| shop:armour | Dent and Daughters | 6.5 | 6.5 | 10 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:ship | The Becalmed Ship | 6.5 | 6.5 | 6 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:pie | Suet’s Pies | 6.5 | 6.5 | 5 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:flower | Bloom’s Blooms | 6.5 | 6.5 | 6 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:rope | The Loose End | 6.5 | 6.5 | 7 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:smoke | Brine’s Smokery | 6.5 | 6.5 | 6 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:foundry | Cinder Yard | 6.5 | 6.5 | 6 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:bakery | The Second Oven | 6.5 | 6.5 | 5 things for sale. Names are cut in half by the price tag at phone size. | Whole names, and one thing only this shop sells |
| shop:gems | The Bright Tray | 6.5 | 9 | Portrait, buy 1/5/25, prices go red, sell badges in your own bag (pa_z1) | - |

### Bank, bag and money
**Theirs:** One tap puts things away. You arrange your bank like a drawer you love.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| itm:bag | Bag of 28 | 7.5 | 9 | One tap to wield, Tidy, bulk Drop | - |
| itm:bank | Bank | 6.5 | 8 | 1, 5, 10, All, "Put it all in". Very quick (pa_ba) | No search, tabs or chosen amount. "Put it all in" gives no way to keep your tools |
| itm:prices | Prices | 6.5 | 8 | Shops say who will buy a thing: "Tooke's Tools would buy it" | - |
| itm:rare | Rare drops | 7 | 8.5 | Purple "Rare find" card with the item turning (pa_dg0) | It covered the panel I was reading |
| itm:compare | Better or worse arrows on gear | 7 | 9.5 | Two items side by side, every number with +1 or =, "Turns you to shooting", Wield button (pa_co4). Beats the standard | - |
| itm:death | What you lose | 7 | 6 | See cmb:death | - |
| itm:sinks | Things to spend on | 5.5 | 6.5 | By the feast I had 450 to 1,000 coins and nothing I ached for | One dear, desirable thing on show early |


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
| area:The Vault | The Vault | 7 | 8.5 | Blue runner, vault door, chests, symmetrical and grand (ac_c4) | More stacked wealth |
| area:The Records House | The Records House | 7 | 7.5 | Good desk and shelves, but furniture hugs the walls round a big bare floor (ac_c2) | Reading tables, stacks and a queue rail in the middle |
| area:The Landing House | The Landing House | 8 | 9 | Hay heap, banners, hearth, Hobb: one instantly readable opening set (ac_fall1-4) | You stand with your feet inside the hay after landing; move the standing spot one tile out |
| area:The Bird Tower | The Bird Tower | 8 | 8.5 | Purple round windows, crystal ball, scope: clearly a mage's (ac_c8) | Nests or birds inside |
| area:Pond Camp | Pond Camp | 7 | 7.5 | Pretty, but the pond is a flat sheet with a straight-cut edge (ac_c13) | See weakest no. 2 |
| area:The Kitchen Garden | The Kitchen Garden | 7 | 8 | Chequered floor, range, hedged veg plot with scarecrow (ac_c3, ac_c7) | The tables are tiny discs on posts; one big scrubbed work table |
| area:The Council Circle | The Council Circle | 8 | 8 | The farewell. | Fine |
| area:Newcomers’ Green | Newcomers’ Green | 7 | 8 | Beds, bunting, well, cat (ac_c9) | More personal litter by each bed |
| area:The Old Workings | The Old Workings | 7 | 7.5 | Lovely orange forge light; walls are paper-flat folded sheets (ac_c11, ac_c17) | Real rock forms |
| area:The Rat Pit | The Rat Pit | 7.5 | 7.5 | Lovely orange forge light; walls are paper-flat folded sheets (ac_c11, ac_c17) | Real rock forms |
| area:The Whisper Woods | The Whisper Woods | 7.5 | 8.5 | Thick canopy, glowing split trunks, moody at night (ac_H_nw) | Forest floor needs roots, ferns, fallen trees |
| area:Cloud’s Edge | Cloud’s Edge | 8 | 8 | Fishing off the end of the world. | A windy story of its own |
| area:The West End | The West End | 6.5 | 7.5 | Pleasant lane, but the plainest district: two houses, a tree, long lawns (ac_t5) | Front gardens, washing, a landmark of its own |
| area:The Heath | The Heath | 6 | 8.5 | Autumn trees, cliff edge, ruined weather station with bed and window still standing (ac_v5) | Nothing big |
| area:The Old Town | The Old Town | 8 | 9.5 | Dense, colourful, busy market; you can name each stall from its awning (ac_t0, ac_t1) | Repeated roof patchwork |
| area:Sorrel’s Meadow | Sorrel’s Meadow | 7 | 9 | Herb garden with distinct flowers, cauldron, sheep, pond (ac_v6, ac_y2) | - |
| area:The Water Gate road | The Water Gate road | 6.5 | 9.5 | Broken bridge, blue gate, chasm of cloud (ac_x6) | Nothing big |
| area:Stillwind Quarry | Stillwind Quarry | 8 | 7.5 | Every ore readable at a glance, but it is a flat paved oval, not a quarry (ac_u5) | Cut terraces, a face, a crane, spoil heaps |
| area:The Downs | The Downs | 7.5 | 7.5 | Fine hills and pines, few made features (ac_u6, ac_r5) | One landmark on the skyline |
| area:Mill Hill | Mill Hill | 8 | 8 | The mill reads from far off (ac_r8) | Mill stump is very plain close up |
| area:The Harbour | The Harbour | 7 | 9 | Jetties and skiffs over cloud: the most original view in the game (ac_t8) | Bigger ship silhouette at the end |
| area:High Town | High Town | 8 | 9 | Great Vane, statues, clipped trees, gold dome: a strong landmark square (ac_t3, ac_t4) | Side lawns are blank |
| area:Southbank | Southbank | 6.5 | 8 | Trade yards are clear; wide empty grass between them (ac_t7) | Yard clutter outside each door |
| area:The Barley Fields | The Barley Fields | 7.5 | 9 | Wavy furrows, giant mice, red barn, wall behind (ac_u2) | Barley is one flat yellow |
| area:The Far Orchard | The Far Orchard | 5 | 8.5 | White-limed trunks, crates, ladder, hives, big farmhouse (ac_u3) | More visible fruit |
| area:The Walled Patch | The Walled Patch | 7.5 | 8.5 | Empty post and a walking scarecrow behind a low wall (ac_x1) | Crows, dead stalks on the bare soil |
| area:The Sinkhole | The Sinkhole | 7.5 | 6 | Block-paved flat walls, green chips, holes to navy (ac_u7, ac_u8) | See weakest no. 1 |

### Buildings and rooms (68)
**Theirs:** Few, but each one is for something, and small oddities reward nosing about.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| house:c_landing | The Landing House | 8 | 9 | Hay heap, banners, hearth, Hobb: one instantly readable opening set (ac_fall1-4) | You stand with your feet inside the hay after landing; move the standing spot one tile out |
| house:c_kitchen | Marl’s kitchen | 7 | 8 | Chequered floor, range, hedged veg plot with scarecrow (ac_c3, ac_c7) | The tables are tiny discs on posts; one big scrubbed work table |
| house:c_records | The Records House | 7 | 7.5 | Good desk and shelves, but furniture hugs the walls round a big bare floor (ac_c2) | Reading tables, stacks and a queue rail in the middle |
| house:c_vault | The Vault | 7.5 | 8.5 | Blue runner, vault door, chests, symmetrical and grand (ac_c4) | More stacked wealth |
| house:c_tower | The Bird Tower | 8 | 8.5 | Purple round windows, crystal ball, scope: clearly a mage's (ac_c8) | Nests or birds inside |
| house:c_cot1 | Newcomers’ cottage | 5.5 | 8 | Beds, bunting, well, cat (ac_c9) | More personal litter by each bed |
| house:c_cot2 | Newcomers’ cottage | 5.5 | 5.5 | Two beds and a drawer. | Signs that people stopped waiting |
| house:c_cot3 | The Second Pillow | 6 | 6 | A counter. | Fine |
| house:w_inn | The Last Landing | 7 | 5.5 | The town's main inn has two small tables, one chair, loose stools, no casks, half bare floor; guests sit on air at night (ac_i_inn, ac_z) | See weakest no. 3 |
| house:w_general | Hask’s Honest Goods | 7 | 7.5 | Counter, rope, sack, but generic shelves (ac_i_gen) | Hask's fake stars on show |
| house:w_bank | Stillwind Bank | 7.5 | 8.5 | Vault door, desk, candles, chequer floor (ac_i_bank) | - |
| house:w_smithy | Tuck’s Smithy | 8 | 6 | Woodpile, broom, glass-topped box, furnace jammed in the front corner; no wall of tools (ac_i_smith) | See weakest no. 4 |
| house:w_tools | Tooke’s Tools | 6.5 | 7 | Weapon rack and shelves; no tools on show beyond that (ac_i_tools) | Tool wall, handles in a barrel |
| house:w_clothes | Stitch and Sons | 7.5 | 8 | Loom, mirror, hats, dummy (ac_i_cloth) | The dummy wears plate armour; dress it in cloth |
| house:w_guard | Guardhouse | 6.5 | 7 | Armour, banner, bench, small and sparse (ac_i_guard) | Table with cards, spears |
| house:w_hut | Sorrel’s hut | 6.5 | 8 | Green bed, pots, broom (ac_i_hut) | Hanging herbs from beams |
| house:w_chapel | The Still Chapel | 6.5 | 9 | Coloured glass, pews, purple runner (ac_i_chap) | Candle light on the floor |
| house:w_cottage | Crumb cottage | 6 | 6 | Bed, drawers, fire, rug. | Something only this person would own |
| house:w_cottage2 | Fenn cottage | 6 | 6 | Bed, drawers, fire, rug. | Something only this person would own |
| house:w_bows | The Long Shot | 6.5 | 6.5 | Target, racks. | A trophy with a lie on its label |
| house:w_magic | Mote and Candle | 7 | 7 | Tiny, purple, globe. | Fine |
| house:w_rusk | Rusk cottage | 5.5 | 5.5 | Bed, basket, stove sunk into the front wall. | Something only this person would own |
| house:w_verger | Penn cottage | 5.5 | 5.5 | Bed, basket, stove sunk into the front wall. | Something only this person would own |
| house:w_moss | Moss cottage | 5 | 5 | Nearly empty: a bed or drawers, a table, and a stove half inside the front wall. | Furnish it, and say who lives here |
| house:w_harrow | Harrow cottage | 5 | 5 | Nearly empty: a bed or drawers, a table, and a stove half inside the front wall. | Furnish it, and say who lives here |
| house:w_weather | The Weather House | 8 | 9.5 | Columns, orrery, star maps, globes: best room in the game (ac_i_weath, ac_w3) | - |
| house:w_weatherw | Office of Wind | 6 | 6 | Exact twins: Wind and Rain have the same room. | One bone dry and one dripping |
| house:w_weathere | Office of Rain (and Drizzle) | 6 | 6 | Exact twins: Wind and Rain have the same room. | One bone dry and one dripping |
| house:w_towerw | West Weather Tower | 5.5 | 5.5 | Exact twins, two bookcases each. | A telescope pointing somewhere worrying |
| house:w_towere | East Weather Tower | 5.5 | 5.5 | Exact twins, two bookcases each. | A telescope pointing somewhere worrying |
| house:w_library | The Unfinished Library | 7 | 9 | Free-standing stacks, papers on the floor, ladder, globes (ac_i_lib, ac_r6) | Show "unfinished": bare rafters, a missing shelf |
| house:w_museum | The House of Fallen Things | 7.5 | 8.5 | Five lit cases round a rug (ac_i_mus) | Case contents too small to read |
| house:w_trades | The Trades Hall | 7.5 | 8 | Loom, bench, long table, guild banners (ac_i_trad) | - |
| house:w_becalmed | The Becalmed Ship | 5 | 9 | Figurehead, wheel, plank walls (ac_i_bec, ac_r7) | - |
| house:w_armoury | Dent and Daughters | 6 | 7.5 | Dented helmets are a nice joke; rest thin (ac_i_arm) | A real display of armour |
| house:w_bank2 | Stillwind Bank, Smaller Branch | 7 | 7 | Smaller vault. | Fine |
| house:w_clock | The Clockmaker’s | 4.5 | 6.5 | The clocks hang on a side wall, seen edge-on, and float when that wall fades (ac_i_clk, ac_q_ambrose) | Put them on the back wall |
| house:w_bank_a | Number 1, Riverside | 5.5 | 8 | Each has its own oddity: umbrellas and marbles, jars of rain, giant hens, nets, globe and bunks (ac_i4) | All share one layout: corner bed, rug, round table, two stools |
| house:w_bank_b | Number 2, Riverside | 5.5 | 5.5 | Riverside row: the same bed, fire, rug and table in six colours. | Each one tells you who lives there |
| house:w_bank_c | Number 3, Riverside | 5.5 | 8 | Each has its own oddity: umbrellas and marbles, jars of rain, giant hens, nets, globe and bunks (ac_i4) | All share one layout: corner bed, rug, round table, two stools |
| house:w_bank_d | Number 4, Riverside | 5.5 | 5.5 | Riverside row: the same bed, fire, rug and table in six colours. | Each one tells you who lives there |
| house:w_bank_e | Number 5, Riverside | 5.5 | 5.5 | Riverside row: the same bed, fire, rug and table in six colours. | Each one tells you who lives there |
| house:w_bank_f | Number 7, Riverside | 5.5 | 5.5 | Riverside row: the same bed, fire, rug and table in six colours. | Each one tells you who lives there |
| house:w_barracks | The Wall Watch | 5.5 | 6.5 | One bunk, one rack, large bare floor (ac_k_f) | Three more bunks, table, boots, kit |
| house:w_candle | Wax and Wane | 5 | 7 | One dipping rack, tiny room (ac_j_cand) | Lit candles everywhere |
| house:w_gardener | The Gardener’s Lodge | 5.5 | 5.5 | A cottage. | Seeds, a prize marrow |
| house:w_wares | Warehouse One | 6 | 5.5 | One big crate in an empty hall (ac_k_h) | Fill it, stacked to the ceiling |
| house:w_wares2 | Warehouse Three (There Is No Two) | 6 | 6 | Crates and sacks. The joke is on the sign (there is no Two). | A crate addressed to Warehouse Two |
| house:w_drydock | The Dry Dock | 4.5 | 9 | Kegs, big fish, tables, chairs: this is what an inn should look like (ac_j_dry) | - |
| house:w_ropes | The Loose End | 7.5 | 9 | A full rope-walk down the room (ac_t7) | - |
| house:w_foundry | Cinder Yard | 7 | 7.5 | Furnace, bars, sheeted lump (ac_j_fnd) | Glow and soot |
| house:w_dyer | Madder and Woad | 7.5 | 7 | Vats and hung cloth are lovely; a workbench stands across both vats (ac_j_dye) | Slide the bench two tiles |
| house:w_net_a | Netmender’s cottage | 5.5 | 8 | Each has its own oddity: umbrellas and marbles, jars of rain, giant hens, nets, globe and bunks (ac_i4) | All share one layout: corner bed, rug, round table, two stools |
| house:w_net_b | Tar cottage | 5.5 | 5.5 | Bed, fire, rug, table again. | Each one tells you who lives there |
| house:w_net_c | Barnacle cottage | 5.5 | 5.5 | Bed, fire, rug, table again. | Each one tells you who lives there |
| house:w_net_d | The Lodgers | 5.5 | 8 | Each has its own oddity: umbrellas and marbles, jars of rain, giant hens, nets, globe and bunks (ac_i4) | All share one layout: corner bed, rug, round table, two stools |
| house:w_net_e | Low cottage | 5.5 | 5.5 | Bed, fire, rug, table again. | Each one tells you who lives there |
| house:w_cook2 | The Fry House | 6.5 | 5.5 | A painted wagon is parked through its front corner (ac_j_cook) | Move the wagon; add fryers |
| house:w_west_a | Thimble cottage | 5.5 | 8 | Each has its own oddity: umbrellas and marbles, jars of rain, giant hens, nets, globe and bunks (ac_i4) | All share one layout: corner bed, rug, round table, two stools |
| house:w_west_b | Pocket cottage | 5.5 | 5.5 | Bed, fire, rug, table again. | Each one tells you who lives there |
| house:w_west_c | The Kite Loft | 4.5 | 8 | Kites on the wall, one half built (ac_j_loft) | A loft's worth of kites, not four |
| house:w_west_d | Dumpling cottage | 5.5 | 5.5 | Bed, fire, rug, table again. | Each one tells you who lives there |
| house:w_west_e | Long cottage | 5.5 | 5.5 | Bed, fire, rug, table again. | Each one tells you who lives there |
| house:w_stables | Plod’s Stables | 5.5 | 7.5 | Straw, saddles, ladder; no stalls (the "no horses" joke needs empty stalls) (ac_j_plod) | Three stalls with name plates |
| house:w_tannery | Hyde and Seeker | 5 | 5 | A tannery with no hides. | Hides on frames, and use for hog bristle |
| house:w_bakery | The Second Oven | 6.5 | 8 | Loaded bread rack, brick oven (ac_j_bak) | Weapon rack in a bakery: remove |
| house:w_barn | Stook’s barn | 7 | 7 | Straw, bales. | Fine |
| house:w_farmhouse | Harrowgate Farm | 5 | 7.5 | Cosy but generic (ac_k_g) | Pears, crocks, muddy boots |

### Scenery and furniture (98)
**Theirs:** Simple shapes you can name at once. Every one of them answers when you examine it.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| decor:altar | altar | 5.5 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:armour | armour | 5.5 | 7 | Good, but the same white stand is in the tailor's, both smithies, guardhouse and museum | Per-room versions |
| decor:banner | banner | 5.5 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:barrel | barrel | 5.5 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:basket | basket | 5.5 | 8.5 | Clear shape in the catalogue pictures (k1–k3). Says “Somebody has been collecting pegs.” | A second look at it that says something new |
| decor:bed | bed | 5.5 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:bench | bench | 5.5 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:bigtree | bigtree | 7 | 7 | Lovely model. | A dry line when you look at it |
| decor:bones | bones | 5 | 7.5 | Readable, but plain (k1–k3). Says “Too big for a sheep. You decide it was a big sheep.” | More shape, and a second line |
| decor:bookcase | bookcase | 5.5 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:bookpile | bookpile | 5.5 | 8 | Clear shape in the catalogue pictures (k1–k3). Says “Halfway through all of them.” | More shape, and a second line |
| decor:boulder | boulder | 5.5 | 8 | Clear shape in the catalogue pictures (k1–k3). Says “It is a boulder. You prod it. Good.” | More shape, and a second line |
| decor:bridge | bridge | 5.5 | 9 | Clear, characterful, right size | Small polish |
| decor:broom | broom | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “It has seen this floor through some difficult times.” | More shape, and a second line |
| decor:bunting | bunting | 6.5 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:bush | bush | 5.5 | 8.5 | Clear shape in the catalogue pictures (k1–k3). Says “Something in there has stopped moving because you are here.” | A second look at it that says something new |
| decor:candles | candles | 5.5 | 9 | "There is a patch on the back where somebody has rubbed one out." / "You wait. It does not move. You both know why you waited." | windsock also says "ten years" as fact |
| decor:cart | cart | 5.5 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:chair | chair | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “Still warm. There is nobody here.” | More shape, and a second line |
| decor:clock | clock | 6 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:coil | coil | 5.5 | 8 | Clear shape in the catalogue pictures (k1–k3). Says “It used to hold a ship. It is holding a coil.” | More shape, and a second line |
| decor:column | column | 5.5 | 9 | Clear, characterful, right size | Small polish |
| decor:counterlong | counterlong | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “Polished by elbows and small change.” | More shape, and a second line |
| decor:crane | crane | 7 | 7 | Lovely model. | A dry line when you look at it |
| decor:crate | crate | 5 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:crystalball | crystalball | 7 | 7 | Lovely model. | A dry line when you look at it |
| decor:crystals | crystals | 6.5 | 8.5 | Clear shape in the catalogue pictures (k1–k3). Says “They ring when you breathe on them.” | A second look at it that says something new |
| decor:deadlog | deadlog | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “It came down on the Still Night. There was no wind to push it.” | More shape, and a second line |
| decor:desk | desk | 5.5 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:dresser | dresser | 5.5 | 8.5 | Clear shape in the catalogue pictures (k1–k3). Says “The good plates. They are for a visitor who has not said when.” | A second look at it that says something new |
| decor:fireplace | fireplace | 5.5 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:flower | flower | 5 | 7.5 | Readable, but plain (k1–k3). Says “They hold very still. They have had practice.” | More shape, and a second line |
| decor:fountain | fountain | 6 | 8 | Clear shape in the catalogue pictures (k1–k3). Says “Dry since that Monday. There is a ring of sand in the bowl, and it is sea sand.” | More shape, and a second line |
| decor:fpost | fpost | 5.5 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:gatehouse | gatehouse | 7 | 9 | Clear, characterful, right size | Small polish |
| decor:globe | globe | 7 | 9 | Clear, characterful, right size | Small polish |
| decor:handloom | handloom | 5.5 | 8.5 | Clear shape in the catalogue pictures (k1–k3). Says “Halfway through something blue.” | A second look at it that says something new |
| decor:hanging | hanging | 5.5 | 8 | Clear shape in the catalogue pictures (k1–k3). Says “Woven by somebody with a great deal of time and one colour.” | More shape, and a second line |
| decor:hatstand | hatstand | 5.5 | 8 | Clear shape in the catalogue pictures (k1–k3). Says “Three hats, two pegs, one argument.” | More shape, and a second line |
| decor:hay | hay | 5.5 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:haystack | haystack | 5.5 | 9 | Clear, characterful, right size | Small polish |
| decor:hedge | hedge | 5 | 8.5 | Clear shape in the catalogue pictures (k1–k3). Says “It rustles, then it does not, and then it is embarrassed.” | A second look at it that says something new |
| decor:hurdle | hurdle | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “The sheep count to eleven behind it.” | More shape, and a second line |
| decor:kitefly | kitefly | 7 | 7.5 | Readable, but plain (k1–k3). Says “It hangs by its string, straight down. It turns to follow you a little.” | More shape, and a second line |
| decor:ladderlean | ladderlean | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “It leans on nothing much, with great confidence.” | More shape, and a second line |
| decor:lamp | lamp | 5.5 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:longtable | longtable | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “Set for more people than ever come.” | More shape, and a second line |
| decor:minecart | minecart | 5.5 | 8.5 | Clear shape in the catalogue pictures (k1–k3). Says “The wheels are rusted solid. There are fresh tracks behind it.” | A second look at it that says something new |
| decor:mushrooms | mushrooms | 6.5 | 8.5 | Clear shape in the catalogue pictures (k1–k3). Says “They were not here yesterday. They are not sorry.” | A second look at it that says something new |
| decor:nets | nets | 5.5 | 8 | Clear shape in the catalogue pictures (k1–k3). Says “There is one hole left in every one, on purpose. It is so there is a way home.” | More shape, and a second line |
| decor:orrery | orrery | 7 | 9 | Clear, characterful, right size | Small polish |
| decor:papers | papers | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “Bills, mostly. One poem.” | More shape, and a second line |
| decor:pew | pew | 5.5 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:plantpot | plantpot | 5.5 | 8.5 | Clear shape in the catalogue pictures (k1–k3). Says “It leans toward the window. The window leans away.” | A second look at it that says something new |
| decor:post | post | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “Chalk marks, one a day, each a finger higher than the last.” | More shape, and a second line |
| decor:pots | pots | 5.5 | 8 | Clear shape in the catalogue pictures (k1–k3). Says “The big one has been mended with a smaller one.” | More shape, and a second line |
| decor:prop | prop | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “Dorrit has written on it: “NOT YET”.” | More shape, and a second line |
| decor:rack | rack | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “Everything on it is sharp, except for the sign.” | More shape, and a second line |
| decor:rail | rail | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “Good fence. Ned has been at the far end of it.” | More shape, and a second line |
| decor:rails | rails | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “They go into the rock and carry on.” | More shape, and a second line |
| decor:rampart | rampart | 5.5 | 9 | Clear, characterful, right size | Small polish |
| decor:reeds | reeds | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “They still lean the way the river went.” | More shape, and a second line |
| decor:ropecoil | ropecoil | 5.5 | 8 | Clear shape in the catalogue pictures (k1–k3). Says “Coiled the way Twyla does it: like something asleep.” | More shape, and a second line |
| decor:ropewalk | ropewalk | 5.5 | 9 | Clear, characterful, right size | Small polish |
| decor:ropewall | ropewall | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “A hundred and twelve knots on show. Two have a cloth over them.” | More shape, and a second line |
| decor:rowboat | rowboat | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “High and dry. Somebody still bails it out every morning.” | More shape, and a second line |
| decor:rug | rug | 5.5 | 8.5 | Clear shape in the catalogue pictures (k1–k3). Says “It has been beaten for less than you have.” | A second look at it that says something new |
| decor:runner | runner | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “Worn down the middle by people who were not looking at it.” | More shape, and a second line |
| decor:sack | sack | 5 | 8 | Clear shape in the catalogue pictures (k1–k3). Says “Barley. The top few have faces drawn on them.” | More shape, and a second line |
| decor:sawhorse | sawhorse | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “It looks at you with one end.” | More shape, and a second line |
| decor:scarecrow | scarecrow | 5.5 | 9 | "There is a patch on the back where somebody has rubbed one out." / "You wait. It does not move. You both know why you waited." | windsock also says "ten years" as fact |
| decor:scope | scope | 5.5 | 8.5 | Clear shape in the catalogue pictures (k1–k3). Says “It is pointing up. Not at a star. At a gap.” | A second look at it that says something new |
| decor:scrolls | scrolls | 5.5 | 8.5 | Clear shape in the catalogue pictures (k1–k3). Says “Weather, rolled up tight so that it cannot get out.” | A second look at it that says something new |
| decor:shelf | shelf | 5.5 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:sidetable | sidetable | 5.5 | 6 | Small discs on a post; stools and tables look the same from above | Square and long tables, benches, cloths |
| decor:sink | sink | 5.5 | 8 | Clear shape in the catalogue pictures (k1–k3). Says “One bowl in it, very clean. Nobody has seen who washes it.” | More shape, and a second line |
| decor:skiff | skiff | 7 | 7 | Lovely model. | A dry line when you look at it |
| decor:skymap | skymap | 7 | 9 | Clear, characterful, right size | Small polish |
| decor:stalagmite | stalagmite | 5 | 7 | Readable, but plain (k1–k3). Says “It took ten thousand years to get this tall. Do not lean on it.” | More shape, and a second line |
| decor:statue | statue | 6 | 9 | Clear, characterful, right size | Small polish |
| decor:stool | stool | 5.5 | 6 | Small discs on a post; stools and tables look the same from above | Square and long tables, benches, cloths |
| decor:strawbits | strawbits | 5.5 | 7 | Readable, but plain (k1–k3). Says “Some of it is yours, by now.” | More shape, and a second line |
| decor:table | table | 5.5 | 6 | Small discs on a post; stools and tables look the same from above | Square and long tables, benches, cloths |
| decor:target | target | 5.5 | 8.5 | Clear shape in the catalogue pictures (k1–k3). Says “Somebody is very good. Somebody else hit the shed.” | A second look at it that says something new |
| decor:topiary | topiary | 5.5 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:torch | torch | 5.5 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:vat | vat | 5.5 | 8.5 | Clear shape in the catalogue pictures (k1–k3). Says “Tuesday’s blue. It is looking back.” | A second look at it that says something new |
| decor:vaultdoor | vaultdoor | 7 | 7 | Lovely model. | A dry line when you look at it |
| decor:veg | veg | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “Coming along nicely, and they know it.” | More shape, and a second line |
| decor:wagon | wagon | 7 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:wall | wall | 5.5 | 8 | Clear shape in the catalogue pictures (k1–k3). Says “Dry stone. Not one of them is holding a grudge. That is Hollis.” | More shape, and a second line |
| decor:walltower | walltower | 5.5 | 9 | Clear, characterful, right size | Small polish |
| decor:washing | washing | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “Hanging dead straight. One of the socks has moss on it.” | More shape, and a second line |
| decor:washstand | washstand | 5.5 | 8.5 | Clear shape in the catalogue pictures (k1–k3). Says “The water in the jug is dead flat. All water is, here.” | A second look at it that says something new |
| decor:weave | weave | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “Living trees, plaited like a loaf. They tighten a little when you touch them.” | More shape, and a second line |
| decor:well | well | 5.5 | 8.5 | Clear shape in the catalogue pictures (k1–k3). Says “You drop a stone in. You are still waiting.” | A second look at it that says something new |
| decor:woodpile | woodpile | 5.5 | 8.5 | Clear shape in the catalogue pictures (k1–k3). Says “Stacked by somebody who was thinking about something else.” | A second look at it that says something new |
| decor:workbench | workbench | 5.5 | 7.5 | Readable, but plain (k1–k3). Says “Every tool has a painted shape to go home to. One shape is empty.” | More shape, and a second line |

### Other models (44)
**Theirs:** Each thing has an outline you know at once.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| decor:stump | stump | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:rockout | rockout | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:trough | trough | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:hearth | hearth | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:mirror | mirror | 7 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:loom | loom | 7 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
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
| decor:grave | grave | 5 | 7.5 | Readable, but plain (k1–k3). It is something you use, so its words are on the thing itself. | More shape, and a second line |
| decor:kitepole | kitepole | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:dummy | dummy | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:spread | spread | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:tuft | tuft | 5 | 7 | Readable, but plain (k1–k3). It is something you use, so its words are on the thing itself. | More shape, and a second line |
| decor:cellhome | cellhome | 5 | 7 | Readable, but plain (k1–k3). It is something you use, so its words are on the thing itself. | More shape, and a second line |
| decor:ladderdown | ladderdown | 5 | 7.5 | Readable, but plain (k1–k3). It is something you use, so its words are on the thing itself. | More shape, and a second line |
| decor:ladderup | ladderup | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:hoard | hoard | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:hoardopen | hoardopen | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:mural | mural | 7 | 5.5 | A grey slab standing off the cave wall with a flat pasted star and door (ac_x3) | Paint it on the rock itself, larger, cracked, lit |
| decor:stall | stall | 7 | 9 | Told apart by awning and goods | - |
| decor:stallveg | stallveg | 7 | 9 | Told apart by awning and goods | - |
| decor:stallcloth | stallcloth | 7 | 9 | Told apart by awning and goods | - |
| decor:stallfish | stallfish | 7 | 9 | Told apart by awning and goods | - |
| decor:stallgem | stallgem | 7 | 9 | Told apart by awning and goods | - |
| decor:stallpie | stallpie | 7 | 9 | Told apart by awning and goods | - |
| decor:stallflower | stallflower | 7 | 9 | Told apart by awning and goods | - |
| decor:stallrope | stallrope | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:stallsmoke | stallsmoke | 7 | 9 | Told apart by awning and goods | - |
| decor:stores | stores | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:circle | circle | 7 | 7 | Reads at once at phone size (model sheet). | A second look rewards you |
| decor:greatvane | greatvane | 7 | 9 | Clear, characterful, right size | Small polish |
| decor:exhibit | exhibit | 7 | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:windsock | Windsock | - | 9 | "There is a patch on the back where somebody has rubbed one out." / "You wait. It does not move. You both know why you waited." | windsock also says "ten years" as fact |
| decor:readtable | Reading table | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Four books, all open at the same page. It is blank.” | Something small to do with it, or a second look |
| decor:raingauge | Rain gauge | - | 9 | "There is a patch on the back where somebody has rubbed one out." / "You wait. It does not move. You both know why you waited." | windsock also says "ten years" as fact |
| decor:shipwheel | Ship’s wheel | - | 9 | Clear, characterful, right size | Small polish |
| decor:figurehead | Figurehead | - | 9 | Clear, characterful, right size | Small polish |
| decor:hammock | Hammock | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “It is swinging, just a little. There is no wind.” | Something small to do with it, or a second look |
| decor:dentrow | Dented helmets | - | 8 | Reads at a glance (catalogue pictures k1–k3). Says “Each has a label. “Goat.” “Goat.” “Low door.” “Goat, but he was asking for it.”” | Something small to do with it, or a second look |
| decor:scales | Scales | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “A heap of coins on one side, one button on the other. The button is winning.” | Something small to do with it, or a second look |
| decor:clockwall | Clocks | - | 5.5 | Edge-on and floating | Back wall |
| decor:gears | Gears | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Left over from putting a clock back together. The clock goes better without them.” | Something small to do with it, or a second look |
| decor:umbrellas | Umbrella stand | - | 9 | Clear, characterful, right size | Small polish |
| decor:marbles | Marbles | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “The big one is winning.” | Something small to do with it, or a second look |
| decor:scarf | Scarf | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “It was going to be a scarf. She has not been able to find the end of it, and has stopped looking.” | Something small to do with it, or a second look |
| decor:rainjars | Jars of rain | - | 9 | Clear, characterful, right size | Small polish |
| decor:birdcage | Birdcage | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “The door is wired open. There is fresh seed in the bowl, and one blue feather.” | Something small to do with it, or a second look |
| decor:tinytown | A very small Stillwind | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Every house is in it, and Number 5 as well. You bend down to look in its window. Somebody ought to dust in there.” | Something small to do with it, or a second look |
| decor:cake | Cake | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Six candles, never lit. The glass is dusted every week. The cake is not mentioned.” | Something small to do with it, or a second look |
| decor:bunk | Bunk | - | 8 | Solid, matching style | Two or three versions of each; the bottle shelf is in almost every shop |
| decor:coatpegs | Coat pegs | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Five pegs and four coats. Nobody has hung anything on the middle one.” | Something small to do with it, or a second look |
| decor:dipping | Candle rack | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Eighteen candles, by smell: beeswax, honey, rose, rain, and one that somebody has labelled “Tuesday”.” | Something small to do with it, or a second look |
| decor:seedtrays | Seed trays | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Labelled YES, NO and WE SHALL SEE.” | Something small to do with it, or a second look |
| decor:potswan | Hedge in a pot | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “It is a swan. It is so much a swan that you feel you ought to give it bread.” | Something small to do with it, or a second look |
| decor:bigcrate | Chained crate | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “DO NOT OPEN. Under that: “I mean it, Dov.” There is a breathing hole.” | Something small to do with it, or a second look |
| decor:sheeted | Something under a sheet | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “It is as tall as you are. One stone foot sticks out. It was the left one yesterday.” | Something small to do with it, or a second look |
| decor:kegs | Kegs | - | 9 | Clear, characterful, right size | Small polish |
| decor:bigfish | A very big fish | - | 9 | Clear, characterful, right size | Small polish |
| decor:ingots | Bars | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Stacked while still warm. You can feel it on your shins.” | Something small to do with it, or a second look |
| decor:dyelines | Dyed cloth | - | 9 | Clear, characterful, right size | Small polish |
| decor:netloom | Net | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “There is a hole in it the size of a person. She is mending round it.” | Something small to do with it, or a second look |
| decor:boatbed | Boat bed | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “He says he cannot sleep on land. He has never been off it.” | Something small to do with it, or a second look |
| decor:shells | Shells | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “You hold one to your ear. It is not the sea. It is somebody humming.” | Something small to do with it, or a second look |
| decor:lobsterpot | Lobster pot | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “The lobster is a pet. It is called Dinner, so that nobody gets attached.” | Something small to do with it, or a second look |
| decor:chalkline | Chalk line | - | 7.5 | Reads at a glance (catalogue pictures k1–k3). Says “It goes across the floor, up the wall and over the ceiling. One sock lies across it, like an army.” | Something small to do with it, or a second look |
| decor:pigbasket | Pig | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Asleep. It has the best place by the fire, and a blanket with its name on. The name is Mother.” | Something small to do with it, or a second look |
| decor:hens | Hens | - | 9 | Clear, characterful, right size | Small polish |
| decor:pocketcoat | Coat of pockets | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Eight pockets on the outside. There is a carrot in one and a letter in another. Something in the third is asleep.” | Something small to do with it, or a second look |
| decor:kiterack | Kites | - | 9 | Clear, characterful, right size | Small polish |
| decor:kiteframe | Unfinished kite | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “It wants its last corner. The silk for it is on the table, cut out, and there is dust on it.” | Something small to do with it, or a second look |
| decor:steamers | Steamers | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Six baskets. The lid lifts by itself, breathes out, and sits down again.” | Something small to do with it, or a second look |
| decor:skittles | Skittle alley | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “The house was built round it. There is a small sad hole in the end wall.” | Something small to do with it, or a second look |
| decor:saddles | Saddles | - | 6 | "Three saddles and one horse." The point of that stable is that there is no horse | "Three saddles. No horse. Plod is an optimist." |
| decor:hides | Hides | - | 8 | Reads at a glance (catalogue pictures k1–k3). Says “Two, stretched to dry. The smell introduces itself.” | Something small to do with it, or a second look |
| decor:breadrack | Bread | - | 9 | Clear, characterful, right size | Small polish |
| decor:fruitladder | Picking ladder | - | 8 | Reads at a glance (catalogue pictures k1–k3). Says “Three legs, so that it can stand up to a pear tree without asking for help.” | Something small to do with it, or a second look |
| decor:fruitcrate | Crate of pears | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Every pear faces the same way. He has done that on purpose.” | Something small to do with it, or a second look |
| decor:fruitpress | Cider press | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Big wooden screw, stone tub. The last drops smell of autumn, and slightly of shouting.” | Something small to do with it, or a second look |
| decor:beehive | Beehive | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “It hums, a bit flat. You put your ear to it, and it stops.” | Something small to do with it, or a second look |
| decor:maptable | Table of maps | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “The land from above, with little brass weights on it. One of the weights is a boot.” | Something small to do with it, or a second look |
| decor:bridgemodel | Model bridge | - | 9 | "There is a patch on the back where somebody has rubbed one out." / "You wait. It does not move. You both know why you waited." | windsock also says "ten years" as fact |
| decor:parcels | Parcels | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Five, tied up with red string. They are all addressed to next week.” | Something small to do with it, or a second look |
| decor:easel | Painting | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “The view from the hill, half done. There is a small red figure in it. You look out of the window. There is not.” | Something small to do with it, or a second look |
| decor:faces | Vegetables on cushions | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Four of them, with faces. They grew like that. The Baron does not care for you.” | Something small to do with it, or a second look |
| decor:bootrow | Boots | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Very big ones underneath, and on top the same boots, smaller.” | Something small to do with it, or a second look |
| decor:stationwall | Weather station walls | 0 | 8 | Broken walls of split stone with a doorway, seen on the Heath | A fresh look from an artist |
| decor:stationmast | Weather station mast | 0 | 8 | Leaning mast with a stopped wind cup | A fresh look |
| decor:stationbed | The keeper’s bed | 0 | 8.5 | “There is a dent in the pillow. A fresh one.” | A fresh look |
| decor:stationdesk | The keeper’s desk | 0 | 8 | Desk with a log and a candle | A fresh look |
| decor:tavtable | Tavern table | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Four places, two suppers, and a hand of cards that nobody is winning.” | Something small to do with it, or a second look |
| decor:settle | Settle | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “High at the back, to keep the draught off and the gossip in.” | Something small to do with it, or a second look |
| decor:bellows | Bellows | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “It breathes out when you lean on it. So does Bram.” | Something small to do with it, or a second look |
| decor:coalheap | Coal heap | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “It was a forest once. It is having a hard time.” | Something small to do with it, or a second look |
| decor:quench | Quenching trough | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “The water goes in blue and comes out brown and cross.” | Something small to do with it, or a second look |
| decor:manger | Manger | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Full, in case he changes his mind about accountancy.” | Something small to do with it, or a second look |
| decor:cardtable | Card table | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Three hands dealt. Two chairs. The Watch takes turns at being short.” | Something small to do with it, or a second look |
| decor:footlocker | Footlocker | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Socks, a bun, and a whistle with a cork in it.” | Something small to do with it, or a second look |
| decor:cargo | Cargo | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Roped, labelled, and going nowhere until there is a river.” | Something small to do with it, or a second look |
| decor:bladewall | Wall of blades | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Six of them, not sharpened yet. The last one is still warm.” | Something small to do with it, or a second look |
| decor:cookery | Worktop | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Somebody has stopped in the middle of a carrot.” | Something small to do with it, or a second look |
| decor:larder | Onions and herbs | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “You sneeze. The garlic does not care.” | Something small to do with it, or a second look |
| decor:chopblock | Chopping block | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Half a pumpkin and a cleaver. The pumpkin has given up.” | Something small to do with it, or a second look |
| decor:piebench | Pies, cooling | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Six pies and a gap. Marl knows. Marl always knows.” | Something small to do with it, or a second look |
| decor:facewall | Faces | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “One scrap of paper for every person who came through. Red wool from each to where they landed.” | Something small to do with it, or a second look |
| decor:cardindex | Little drawers | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “One for everybody. The open one has a name on the front and nothing inside.” | Something small to do with it, or a second look |
| decor:lectern | The big book | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Today’s page has one line on it, and it is you.” | Something small to do with it, or a second look |
| decor:spears | Spears | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Polished on Tuesdays. Never once pointed at anybody.” | Something small to do with it, or a second look |
| decor:cot | Iron bed | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “It squeaks when you look at it.” | Something small to do with it, or a second look |
| decor:stove | Stove | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “The kettle is nearly there. It has been nearly there since you came in.” | Something small to do with it, or a second look |
| decor:supper | Table for two | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Two plates. One of them never needs washing.” | Something small to do with it, or a second look |
| decor:windrose | The Wind Garden | - | 8 | Reads at a glance (catalogue pictures k1–k3). Says “Four socks on four poles, one for each wind. All four winds are out.” | Something small to do with it, or a second look |
| decor:firstdent | The First Dent | - | 8 | Reads at a glance (catalogue pictures k1–k3). Says “The plate says: “HERE LANDED THE FIRST.” Underneath, small and scratched: “or a cow”.” | Something small to do with it, or a second look |
| decor:handles | Barrel of handles | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Forty handles and no heads. Somewhere there is a barrel of heads.” | Something small to do with it, or a second look |
| decor:kitemast | The Mast | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Every kite in the West End used to go up from here. Ivo still oils the pulley, every morning.” | Something small to do with it, or a second look |
| decor:trunk | Trunk | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Half packed. Or half unpacked. There is dust on both halves.” | Something small to do with it, or a second look |
| decor:boxbed | Box bed | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “A bed in a cupboard. Warm, dark, and nobody can see you not getting up.” | Something small to do with it, or a second look |
| decor:gallery | Pictures | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Six small views. Every one has the river in it, with the water still there.” | Something small to do with it, or a second look |
| decor:spinwheel | Spinning wheel | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “It goes round once by itself, to be polite.” | Something small to do with it, or a second look |
| decor:armchair | Armchair | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “It has taken the shape of somebody who is not you.” | Something small to do with it, or a second look |
| decor:bigbed | Bed for two | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Only one side of it is ever slept in.” | Something small to do with it, or a second look |
| decor:foldscreen | Folding screen | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “A sunrise, painted by somebody who gets up late.” | Something small to do with it, or a second look |
| decor:tub | Tin bath | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Still warm. The duck is not pleased to see you.” | Something small to do with it, or a second look |
| decor:toolwall | Wall of tools | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Every tool has a painted shadow to go home to. One shadow is empty. It says FITCH.” | Something small to do with it, or a second look |
| decor:showcase | Glass case | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Everything in it has its own cushion. You do not have your own cushion.” | Something small to do with it, or a second look |
| decor:mannequin | Tailor’s dummy | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Half a coat, and more pins than a hedgehog.” | Something small to do with it, or a second look |
| decor:bowwall | Bows on pegs | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Four bows, longest first, and a card on the empty peg: BACK SOON. The card is dusty.” | Something small to do with it, or a second look |
| decor:arrowtub | Tub of arrows | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Points down. You check twice.” | Something small to do with it, or a second look |
| decor:herbline | Drying herbs | - | 8 | Reads at a glance (catalogue pictures k1–k3). Says “Sleep, sneeze, soup, and one that nobody has labelled.” | Something small to do with it, or a second look |
| decor:candletable | Lit candles | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Fifteen on the go, to see which gives up first. There is a chart.” | Something small to do with it, or a second look |
| decor:marrow | Prize marrow | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “FIRST PRIZE, nine years running. The other entry was a slightly smaller marrow, from the same garden.” | Something small to do with it, or a second look |
| decor:menuboard | Menu | - | 8 | Reads at a glance (catalogue pictures k1–k3). Says “FISH. FISH, LARGE. PEAR (IN BATTER). Two more have been crossed out, and one of them was SOUP.” | Something small to do with it, or a second look |
| decor:fryers | Fryers | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “It hisses at you. Osbert says that it hisses at everybody.” | Something small to do with it, or a second look |
| decor:tanframe | Stretched hide | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Pulled so flat that you could play it. Somebody has.” | Something small to do with it, or a second look |
| decor:tanvat | Tanning vat | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “You look in. You will not be doing that again.” | Something small to do with it, or a second look |
| decor:oven | The second oven | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Brick, hot, and very well behaved. That is because of what happened to the first one.” | Something small to do with it, or a second look |
| decor:dough | Rising dough | - | 8 | Reads at a glance (catalogue pictures k1–k3). Says “It is under a cloth. It is not under control.” | Something small to do with it, or a second look |
| decor:cutface | Cut stone | - | 8 | Reads at a glance (catalogue pictures k1–k3). Says “They took the hill away in slices, like a cake. The ferns are putting it back.” | Something small to do with it, or a second look |
| decor:spoil | Spoil heap | - | 8 | Reads at a glance (catalogue pictures k1–k3). Says “What is left when you take the useful bits out of a hill.” | Something small to do with it, or a second look |
| decor:blockstack | Dressed stone | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “Cut, squared and paid for. Nobody ever came to collect the wall.” | Something small to do with it, or a second look |
| decor:windhorn | The Ear | - | 8.5 | Reads at a glance (catalogue pictures k1–k3). Says “The Weather House built it to listen for wind. Put your own ear to the small end and you can hear breathing. It stops when you do.” | Something small to do with it, or a second look |

### Things you can use (80)
**Theirs:** Same.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| obj:whitebeam | Whitebeam | 7 | 8.5 | Thunder oak (split and glowing), blue skyroot, orange copperleaf excellent | Gale ash is just "a tree" |
| obj:galeash | Gale ash | 7 | 8.5 | Thunder oak (split and glowing), blue skyroot, orange copperleaf excellent | Gale ash is just "a tree" |
| obj:swaybough | Swaybough | 8 | 7 | Half a joke, half "Level 10" | Put the level on its own small line |
| obj:hornbeam | Hornbeam | 7 | 7 | Half a joke, half "Level 10" | Put the level on its own small line |
| obj:copperleaf | Copperleaf | 7 | 8.5 | Thunder oak (split and glowing), blue skyroot, orange copperleaf excellent | Gale ash is just "a tree" |
| obj:thunderoak | Thunder oak | 7 | 8.5 | Thunder oak (split and glowing), blue skyroot, orange copperleaf excellent | Gale ash is just "a tree" |
| obj:skyroot | Skyroot | 7 | 8.5 | Thunder oak (split and glowing), blue skyroot, orange copperleaf excellent | Gale ash is just "a tree" |
| obj:ruddle_rock | Ruddle rock | 7 | 9 | Colour AND shape differ (ac_u5) | - |
| obj:kite_rock | Kitestone rock | 7 | 9 | Colour AND shape differ (ac_u5) | - |
| obj:grey_rock | Greyvane rock | 7 | 9 | Colour AND shape differ (ac_u5) | - |
| obj:hum_rock | Hum quartz rock | 8 | 9 | Colour AND shape differ (ac_u5) | - |
| obj:salt_rock | Cloudsalt rock | 7 | 6.5 | Stacked white meringue and shiny blue pancakes; toy-like beside the rest (ac_w5) | Crystalline cubes; dark ribbed slabs with blue seams |
| obj:hush_rock | Hushmetal rock | 7 | 6.5 | Stacked white meringue and shiny blue pancakes; toy-like beside the rest (ac_w5) | Crystalline cubes; dark ribbed slabs with blue seams |
| obj:sky_rock | Skyglass rock | 7 | 9 | Colour AND shape differ (ac_u5) | - |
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
| obj:sprat_f | Pond sprats | 7 | 8 | Clear round fish signs | Little in the water itself |
| obj:minnow_f | Wisp minnows | 7 | 7 | “Wisp minnows, level 1. A line or kite rod will do. No bait needed.” | A second line when you look again |
| obj:herring_f | Drift herring | 7 | 8 | Clear round fish signs | Little in the water itself |
| obj:skate_f | Cloud skate | 7 | 7 | “Cloud skate, level 10. Needs a kite rod and dough bait.” | A second line when you look again |
| obj:eel_f | Lantern eels | 7 | 8 | Clear round fish signs | Little in the water itself |
| obj:pike_f | Gale pike | 7 | 8 | Clear round fish signs | Little in the water itself |
| obj:moonfin_f | Moonfin | 7 | 7 | “Moonfin, level 24. Bait with a feather. Whisper.” | A second line when you look again |
| obj:furnace | Furnace | 6.5 | 8.5 | Read instantly | - |
| obj:anvil | Anvil | 6.5 | 8.5 | Read instantly | - |
| obj:trough | Quenching trough | 6.5 | 6.5 | “Hisses when it is happy.” | A second line when you look again |
| obj:hearth | Hearth | 6.5 | 8.5 | Read instantly | - |
| obj:loom | Binding loom | 6.5 | 6.5 | “For tying protective charms. The knots do most of the work.” | A second line when you look again |
| obj:millstone | Millstone | 6.5 | 6.5 | “Turns barley into flour, when the mill is turning.” | A second line when you look again |
| obj:bankbox | Bank chest | 6.5 | 6.5 | “Deep enough to lose a cousin in.” | A second line when you look again |
| obj:counter | Counter | 6.5 | 6.5 | “Polished by elbows.” | A second line when you look again |
| obj:lantern | Lantern Stone | 7.5 | 9 | Strong shapes | - |
| obj:mirror | Tall mirror | 6.5 | 6.5 | “Perrin says it adds nothing. Perrin is being kind.” | A second line when you look again |
| obj:sign | Signpost | 6.5 | 5.5 | "White crust: cloudsalt. Level 16." / "Good for twine." / "A signpost." | A line each |
| obj:windarm | Windmill arm | 6.5 | 6.5 | “One great arm has snapped clean through.” | A second line when you look again |
| obj:vice | Bending post | 6.5 | 6.5 | “Clamp a log in and lean on it. That is the whole test.” | A second line when you look again |
| obj:humstone | Humming stone | 6.5 | 6.5 | “It hums when the wind crosses it.” | A second line when you look again |
| obj:seam | Sealed seam | 6.5 | 6.5 | “A wall of rock, bricked up from the outside. The hum is loudest here.” | A second line when you look again |
| obj:orderbook | Order book | 5.5 | 5.5 | “Bram’s order book. Forty years of nails, and one sword.” | Its own shape: four books and two tally walls share models |
| obj:cauldron | Sorrel’s cauldron | 6.5 | 8.5 | Read instantly | - |
| obj:feast | Feast table | 6.5 | 9 | As above | - |
| obj:noticeboard | Noticeboard | 6.5 | 6.5 | “Mostly lost kites.” | A second line when you look again |
| obj:tally | Tally wall | 5.5 | 5.5 | “Thousands of little scratches, in fives.” | Its own shape: four books and two tally walls share models |
| obj:celldoor | The old cell door | 7.5 | 7.5 | “A cell door, bolted to the guardhouse floor and used as a rug-holder. It is locked.” | A second line when you look again |
| obj:watergate | The Water Gate | 6.5 | 9 | Strong shapes | - |
| obj:barricade | Road barricade | 6.5 | 9 | Strong shapes | - |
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
| obj:vane | The Great Vane | 7.5 | 9 | Strong shapes | - |
| obj:exhibit | Glass case | 6.5 | 6.5 | “Something that fell. Do not lean on the glass.” | A second line when you look again |
| obj:ledger | Open book | 5.5 | 5.5 | “Somebody left it open at the good bit.” | Its own shape: four books and two tally walls share models |
| obj:stores | Pim’s stores | 6.5 | 6.5 | “One of everything, and a form to go with it.” | A second line when you look again |
| obj:altar | Altar | 6.5 | 6.5 | ““For whoever is up there.” Someone has crossed out “whoever”.” | A second line when you look again |
| obj:mural | Old painting | 6.5 | 5.5 | A grey slab standing off the cave wall with a flat pasted star and door (ac_x3) | Paint it on the rock itself, larger, cracked, lit |
| obj:hoard | River chest | 6.5 | 6.5 | “Whatever the river was saving up for.” | A second line when you look again |
| obj:gate | Gate | 6.5 | 6.5 | “It opens when you are ready. It is a very judgemental gate.” | A second line when you look again |
| obj:ladder_down | Ladder | 6.5 | 6.5 | “Dark, and smelling of hot metal.” | A second line when you look again |
| obj:ladder_up | Ladder | 6.5 | 6.5 | “Daylight, at the top.” | A second line when you look again |
| obj:range | Kitchen range | 6.5 | 8.5 | Read instantly | - |
| obj:dummy | Straw dummy | 6.5 | 6.5 | “It has seen things. Mostly sticks.” | A second line when you look again |
| obj:pear_tree | Pear tree | - | 8.5 | Thunder oak (split and glowing), blue skyroot, orange copperleaf excellent | Gale ash is just "a tree" |
| obj:oldpost | The empty post | - | 9 | Strong shapes | - |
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
| life:day | Day and night | 8 | 9.5 | Yellow windows, warm pools under lamps, fireflies, lit Weather House front (ac_hours) | Dawn and midday look alike |
| life:star | Falling sparks | 7.5 | 7.5 | Now and then something falls and people deny it. | Fine |
| life:cart | The travelling seller | 7.5 | 8.5 | Bright wagon and spread of goods (ac_q_juno) | The goods blanket is cut through by grass |
| life:events | Small events | 4 | 4 | Only the two above. | A dozen: a hen loose, an argument, a kite nobody flew |
| life:animals | Hens, cats, sheep | 6.5 | 8.5 | Black and white sheep, white hens, tabby and ginger cats (ac_y1, ac_y2) | Sheep legs are stubs when running |
| life:walk | People walking about | 7 | 9 | Streets always hold people doing things | People overlap when crowded |
| life:empty | Empty or pointless space | 6 | 7.5 | Rooms with bare middles, lawns between houses | See weakest list |
| life:landmark | Finding your way without the map | 7.5 | 9 | Vane, gold dome, mill, wall, lantern stone | A West End one |
| life:map | Two maps joined for good | 7 | 7 | No way back to the Cradle (decided). | Fine |


## Graphics

### The picture
**Theirs:** Plain, readable, all one style. You could draw any of it from memory.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| gfx:style | One matching style | 8 | 9 | One bright painted, inked style across people, land, houses and panels | Portrait shading is shinier than the world |
| gfx:ground | Ground and grass | 8 | 9 | Thick grass, flowers, ragged path edges | Bare lawns at normal zoom |
| gfx:edge | The edge of the land | 5.5 | 9 | Cliffs dropping into cloud (ac_x6, ac_t8) | - |
| gfx:water | Water | 6.5 | 6 | Hard polygon edge, flat squiggle pattern | See weakest no. 2 |
| gfx:sky | Sky and clouds | 7 | 8.5 | Fat clouds around and below the island | Clouds are faceted lumps close to |
| gfx:light | Light and shadow | 8 | 8.5 | Soft shadows, warm fires | Sunlit pale things burn to white |
| gfx:night | Night | 8 | 9.5 | Yellow windows, warm pools under lamps, fireflies, lit Weather House front (ac_hours) | Dawn and midday look alike |
| gfx:cave | Caves | 7 | 6 | Light is good, rock is not | See weakest no. 1 |
| gfx:trees | Trees | 8 | 8.5 | Layered leaf clumps, clear types | Leaves turn to dots when see-through |
| gfx:rocks | Ore rocks | 8 | 8.5 | - as above | - |
| gfx:plants | Herbs | 7.5 | 9 | Each herb has its own flower (ac_v6, ac_y2) | - |
| gfx:houses | Houses from outside | 7.5 | 8.5 | Beams, thatch, turrets, awnings, coloured roofs | Random square olive tiles look like a mistake; white hairline gaps in stonework |
| gfx:rooms | Rooms from above | 7.5 | 7.5 | Best rooms superb, weak rooms bare | See weakest list |
| gfx:icons | Item pictures | 6.5 | 9 | About 130 of 147 tell apart instantly (ac_icons) | See item lines |
| gfx:low | Low graphics | 7 | 8.5 | Still handsome (ac_l) | People and stalls lose all shadow and float |
| gfx:fx | Effects | 7.5 | 8.5 | Hit star, sparks, straw burst, fireflies | Few seen |
| gfx:outline | Outlines | 7.5 | 8.5 | Ink line keeps people clear on busy ground | A see-through bush leaves an empty drawn ring (ac_r1) |


## Characters and animation

### How people look
**Theirs:** You choose from many looks, and everything you wear shows.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| chr:choice | Character maker | 7.5 | 9 | Body, face, hair, top, legs, 10 skins, many cloth colours | - |
| chr:face | Faces | 6 | 8 | 17 portraits, all recognisable, good age and character (ac_faces) | One calm expression; eyes lost under brims |
| chr:skin | Dark skin in shade | 6 | 8.5 | Dark skin stays readable by day and lamp | Palest skin burns out white in the maker (ac_mk10) |
| chr:hair | Hair | 7 | 9 | Braids, tail, mohawk, quiff, wild curls | - |
| chr:gear | Gear showing on you | 8 | 9.5 | Six outfits, six outlines, good from behind too (ac_g2) | Braid lies over a cape |
| chr:town | Telling townsfolk apart | 7.5 | 9.5 | Hat, colour, prop and build separate everybody | - |
| chr:kids | Children | 7 | 9 | Kip and Pell have real child proportions | - |
| chr:rags | What you fall in | 7.5 | 8 | Patched and torn, barefoot | Reads as a skirt from far off |

### Movements (56)
**Theirs:** Stiff but honest: you can tell what anybody is doing from across the street, and the sound lands with the move.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| clip:walk | walk | 7.5 | 8 | Good knee lift and lean (ac_a1, ac_w1) | The sword stands bolt upright while running |
| clip:run | run | 7.5 | 8 | Good knee lift and lean (ac_a1, ac_w1) | The sword stands bolt upright while running |
| clip:idle | idle | 7 | 6.5 | Arms pinned to the ribs, blade stuck out like a turnstile (ac_a1 row 2, ac_r1) | See weakest no. 6 |
| clip:chop | chop | 7.5 | 8.5 | Whole body works, right tool in hand for smith, fry and craft (ac_b1) | Smith's hammer looks oversized |
| clip:mine | mine | 7.5 | 8.5 | Whole body works, right tool in hand for smith, fry and craft (ac_b1) | Smith's hammer looks oversized |
| clip:smith | smith | 7 | 8.5 | Whole body works, right tool in hand for smith, fry and craft (ac_b1) | Smith's hammer looks oversized |
| clip:fish | fish | 6.5 | 6.5 | Stands holding the line. | Small tugs, watching the kite |
| clip:castline | castline | 7.5 | 7.5 | Big, clear. | Fine |
| clip:reel | reel | 7.5 | 7.5 | Big, clear. | Fine |
| clip:pick | pick | 7 | 8.5 | Whole body works, right tool in hand for smith, fry and craft (ac_b1) | Smith's hammer looks oversized |
| clip:cook | cook | 6 | 6 | Bent over, hands circling. In stills these six are hard to tell apart. | The thing being made is in the hands |
| clip:fry | fry | 6 | 8.5 | Whole body works, right tool in hand for smith, fry and craft (ac_b1) | Smith's hammer looks oversized |
| clip:craft | craft | 6 | 8.5 | Whole body works, right tool in hand for smith, fry and craft (ac_b1) | Smith's hammer looks oversized |
| clip:talk | talk | 5 | 5 | One small hand movement for every mood, hidden behind the talk box. | Happy, cross, sad, sly and frightened versions |
| clip:listen | listen | 2 | 2 | Nobody listens. The player stands like a post while being spoken to. | Nods, folded arms, looking away when bored |
| clip:ready | ready | 7 | 8.5 | Low, weighted stance | - |
| clip:make | make | 6 | 6 | Bent over, hands circling. In stills these six are hard to tell apart. | The thing being made is in the hands |
| clip:lift | lift | 7.5 | 7.5 | Clear in outline. | Fine |
| clip:swing | swing | 7.5 | 8 | Real twist through hips and shoulders in the frame I caught | Motion not judged |
| clip:backhand | backhand | 7.5 | 8 | Real twist through hips and shoulders in the frame I caught | Motion not judged |
| clip:smash | smash | 7.5 | 8 | Real twist through hips and shoulders in the frame I caught | Motion not judged |
| clip:hew | hew | 7.5 | 8 | Real twist through hips and shoulders in the frame I caught | Motion not judged |
| clip:jab | jab | 7 | 8 | Real twist through hips and shoulders in the frame I caught | Motion not judged |
| clip:cross | cross | 7 | 7 | Clear. | Fine |
| clip:shoot | shoot | 7.5 | 7.5 | Clear outline, good follow-through. | Fine |
| clip:cast | cast | 7.5 | 7.5 | Clear outline, good follow-through. | Fine |
| clip:parry | parry | 7 | 7 | A flinch and a block layered on the stance, seen in fights. | Different by how hard it was |
| clip:hit | hit | 7 | 7 | A flinch and a block layered on the stance, seen in fights. | Different by how hard it was |
| clip:die | die | 7 | 8.5 | Kneel, then face down | - |
| clip:steal | steal | 7 | 9 | 32 clips side by side and no two alike (ac_b1) | - |
| clip:dazed | dazed | 8 | 9 | 32 clips side by side and no two alike (ac_b1) | - |
| clip:tumble | tumble | 8 | 8 | Funny and clear in outline. | Fine |
| clip:sit | sit | 7.5 | 9 | 32 clips side by side and no two alike (ac_b1) | - |
| clip:wave | wave | 7.5 | 9 | 32 clips side by side and no two alike (ac_b1) | - |
| clip:cheer | cheer | 8 | 9 | 32 clips side by side and no two alike (ac_b1) | - |
| clip:eat | eat | 7 | 9 | 32 clips side by side and no two alike (ac_b1) | - |
| clip:climb | climb | 7.5 | 7.5 | Clear in outline. | Fine |
| clip:vanish | vanish | 8 | 8 | Funny and clear in outline. | Fine |
| clip:float | float | 8 | 8 | Funny and clear in outline. | Fine |
| clip:bow | bow | 7.5 | 9 | 32 clips side by side and no two alike (ac_b1) | - |
| clip:proud | proud | 6 | 9 | 32 clips side by side and no two alike (ac_b1) | - |
| clip:sip | sip | 6 | 6 | So small they are lost at game distance. | Twice as big |
| clip:write | write | 6 | 9 | 32 clips side by side and no two alike (ac_b1) | - |
| clip:hoe | hoe | 7 | 8.5 | Whole body works, right tool in hand for smith, fry and craft (ac_b1) | Smith's hammer looks oversized |
| clip:pitch | pitch | 7 | 8.5 | Whole body works, right tool in hand for smith, fry and craft (ac_b1) | Smith's hammer looks oversized |
| clip:gaze | gaze | 5.5 | 9 | 32 clips side by side and no two alike (ac_b1) | - |
| clip:yawn | yawn | 6 | 9 | 32 clips side by side and no two alike (ac_b1) | - |
| clip:scratch | scratch | 5.5 | 9 | 32 clips side by side and no two alike (ac_b1) | - |
| clip:hawk | hawk | 5.5 | 5.5 | Three different habits that all look like one hand to the brow. | Each clear from its outline |
| clip:sort | sort | 6 | 6 | Bent over, hands circling. In stills these six are hard to tell apart. | The thing being made is in the hands |
| clip:skip | skip | 7.5 | 7.5 | Clear in outline. | Fine |
| clip:wring | wring | 6 | 6 | So small they are lost at game distance. | Twice as big |
| clip:praise | praise | 6 | 9 | 32 clips side by side and no two alike (ac_b1) | - |
| clip:peer | peer | 7 | 9 | 32 clips side by side and no two alike (ac_b1) | - |
| clip:shrug | shrug | 7 | 9 | 32 clips side by side and no two alike (ac_b1) | - |
| clip:thump | thump | 6 | 6 | So small they are lost at game distance. | Twice as big |
| clip:talkHappy | Talking, happy | 1 | 9 | Moods show in the body | The face does not follow |
| clip:talkCross | Talking, cross | 1 | 9 | Moods show in the body | The face does not follow |
| clip:talkSad | Talking, sad | 1 | 7 | New: there was one talking movement for every mood. Seen while talking to people in town. | A reviewer to look at it |
| clip:talkSly | Talking, sly | 1 | 7 | New: there was one talking movement for every mood. Seen while talking to people in town. | A reviewer to look at it |
| clip:talkScared | Talking, scared | 1 | 9 | Moods show in the body | The face does not follow |
| clip:listenFold | Listening, arms folded | 1 | 9 | Moods show in the body | The face does not follow |
| clip:listenChin | Listening, hand on chin | 1 | 7 | New: there was one talking movement for every mood. Seen while talking to people in town. | A reviewer to look at it |
| clip:seat | Sitting at a table | - | 8 | New. People at the inn tables sit on the benches at night, seen on screen | More that people do while seated |


## Interface

### Every screen and part
**Theirs:** Eight small tabs always in the same place. Not pretty, never confusing.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| ui:title | Title | 8 | 9.5 | Strong logo; crash into hay is a great opening | - |
| ui:login | Log in and account | 7 | 7 | Works on this phone only, and says so. | A server one day |
| ui:maker | Arrivals book | 7 | 8 | Handsome book; the camera lets it down | See weakest no. 5 |
| ui:quest | Quest box | 5 | 8 | Tidy, shows Watch progress | See ui:quests on "what first" |
| ui:tabs | Tab buttons | 7.5 | 9 | Eight big buttons, red dots, unlocked one by one | - |
| ui:bag | Bag | 7.5 | 7.5 | See-through, tidy, big enough. | Drag to arrange |
| ui:gear | Worn things | 7.5 | 9 | Body, slots, numbers on one screen | - |
| ui:skills | Skills | 7.5 | 8.5 | Twelve at a glance, tap for the guide | - |
| ui:style | Fighting styles | 7 | 7 | Bottom row half cut (pa_r10) | Fit it without scrolling |
| ui:spells | Spells | 7 | 6.5 | Ten pictures with only a mote count; no names. One tap casts and spends at once. The description box is cut mid-line (pa_sp1) | Name under each; first tap reads, second casts |
| ui:quests | Quests | 7.5 | 8 | Quests, Paths, Finds, Journal together | Side jobs missing |
| ui:finds | Book of Finds | 7.5 | 9 | 134 things, silhouettes, "In order of how sorry you will be" | - |
| ui:shop | Shop | 6 | 9 | Portrait, big pictures, clear prices | - |
| ui:bank | Bank | 6.5 | 6.5 | Two grids. | Sort, put all |
| ui:make | Making | 6.5 | 8.5 | You see yourself working beside the list | XP per item |
| ui:map | Drawn map | 6 | 6.5 | Tap a shop to walk there is a brilliant idea. But the list is hidden below the fold and is 36 unsorted rows: "Hearth, Hearth, Bank chest, Furnace, Anvil" (pa_map2); the "Near me / Whole land" tabs scroll away | Pictures on the map itself, nearest first |
| ui:mini | Little map | 7.5 | 9 | Icons for shops, trail, heading | - |
| ui:orbs | Health and motes | 7.5 | 7.5 | Clear. | Low-health warning |
| ui:log | Messages | 6.5 | 4 | See Broken 1 | Fix |
| ui:toast | Cards that pop up | 4 | 7 | Pretty, but they cover fights, panels and names | One quiet place for all of them |
| ui:float | Words over heads | 6.5 | 6 | Names and speech print over each other: "Constable Mu...Oh, you are up." (pa_za, pa_sc, pa_net2) | Push labels apart; hide a name while its owner speaks |
| ui:names | Names over heads | 7 | 6 | Names and speech print over each other: "Constable Mu...Oh, you are up." (pa_za, pa_sc, pa_net2) | Push labels apart; hide a name while its owner speaks |
| ui:settings | Settings | 6.5 | 8.5 | Everything needed; larger text barely larger | - |
| ui:font | Lettering | 8 | 8 | Chunky headings, clear body. | Fine |
| ui:size | Button size | 7.5 | 9 | Buttons about 38 to 50 px; no mis-taps | - |
| ui:icons | Button pictures | 7.5 | 8.5 | Clear, except the look-alike tools | - |
| ui:hold | Hold menu | 7.5 | 7.5 | Clear. | Fine |
| ui:area | Place names | 8 | 7.5 | Handsome, but prints over open panels and over fights (pa_h1, pa_f1) | Wait its turn |
| ui:defeat | Defeat screen | 7.5 | 6 | I never saw a defeat screen in my pictures: just the town, a feat card and one line | A short, clear moment |
| ui:done | Quest finished screen | 8 | 7.5 | Seal over title | - |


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
| goal:short | Something for the next five minutes | 7.5 | 9 | Paths: "Cook 5 fish 3/5" | - |
| goal:mid | Something for this evening | 6.5 | 8.5 | Next tool, next tree, Watch jobs | - |
| goal:long | Something for this month | 5.5 | 8 | "The Water Gate wants Fighting Level 25 and 3 other skills at 25", and a star at 100. A great wall to push on | Land behind it is closed, so the climb ends |
| goal:book | Book of Finds | 7.5 | 9 | Finds, 234 journal notes, feats, friends | - |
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
| path:line0 | Path of the Line: Catch 6 fish | 6.5 | 8 | Good drip | Rewards are 25 to 120 coins; put one odd item in each path |
| path:line1 | Path of the Line: Cook 5 fish | 6.5 | 8 | Good drip | Rewards are 25 to 120 coins; put one odd item in each path |
| path:line2 | Path of the Line: Put something in the bank | 6.5 | 8 | Good drip | Rewards are 25 to 120 coins; put one odd item in each path |
| path:line3 | Path of the Line: Reach Fishing 5 | 6 | 8 | Good drip | Rewards are 25 to 120 coins; put one odd item in each path |
| path:line4 | Path of the Line: Reach Cooking 8 | 6 | 8 | Good drip | Rewards are 25 to 120 coins; put one odd item in each path |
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
| feat:watch | Deputised | - | 9 | Ilse's job: 9 gloamlings, 183 coins, a hint to bring a bow, and "Could I have a different job?" | Say where on the map |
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
| first:fall | The fall | 8.5 | 9.5 | Strong logo; crash into hay is a great opening | - |
| first:maker | Making yourself | 7.5 | 7.5 | Fast, or as long as you like. | Fine |
| first:minute | Fun in the first minute | 7 | 9 | Moving within a minute, badge within three | - |
| first:text | Too much text | 6 | 8.5 | Short lines | A few tutorial panels are covered by a talk box the moment they open |
| first:lost | Getting lost | 8.5 | 9.5 | Never lost once in 28 steps. Better than the standard | - |
| first:farewell | The farewell | 8.5 | 9.5 | Nine badges light up one by one, then the market from a beam of light (pa_au, pa_r2) | - |
| first:arrive | Arriving in Stillwind | 7 | 9.5 | Nine badges light up one by one, then the market from a beam of light (pa_au, pa_r2) | - |
| first:next | Knowing what next | 7 | 6 | Freed, I got three different "firsts": the box says Catch 6 fish, and "Bram Tuck needs help"; the quest list says "Start here" on the Mill; Posy says to look at Paths (pa_r7, pa_r8) | One voice, one first step |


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

