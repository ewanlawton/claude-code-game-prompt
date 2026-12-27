# Full audit

Everything in the playable test run, one line each: **1216 things**. The brief is `full-game-audit-prompt.md`. The standard ("Theirs") is the best-loved old-school RPG, for how it plays. We never copy what is in it.

**Scores:** 1 to 3 missing, broken or confusing. 4 to 5 prototype. 6 to 7 decent but behind. 8 close. 9 as good, one small thing left. 10 as good or better.
**How each was judged:** the tutorial by finger taps in the real build from a new character; the seven quests by a robot player in the real build, photographed at every step; every item, creature, face, model, building, room, movement and menu from a picture taken for this audit; words quoted from the game. **Not proven:** sound and music (I cannot hear them, so those are judged from the notes and earlier sound pictures), and anything that needs a real iPhone.
**Averages:** each group inside a category counts once, so 140 items cannot drown one big fault.
**Rounds:** a fresh reviewer scores what changed. The lower score stands.

| Category | Things | Average, start | Average, now |
|---|---|---|---|
| Movement and controls | 19 | 6.9 | 8.5 |
| The rhythm | 5 | 7.0 | 8.8 |
| Skills and levels | 26 | 6.6 | 8.3 |
| Combat | 44 | 7.2 | 8.6 |
| Quests | 13 | 6.5 | 9.0 |
| Items, drops and shops | 182 | 6.6 | 8.4 |
| Speech and characters | 98 | 5.1 | 8.9 |
| Lore and secrets | 38 | 5.6 | 8.8 |
| The world | 500 | 6.4 | 8.7 |
| Graphics | 17 | 7.4 | 8.6 |
| Characters and animation | 73 | 6.6 | 8.7 |
| Interface | 30 | 7.0 | 8.7 |
| Sound and music | 59 | 6.8 | 8.0 |
| Reasons to keep playing | 96 | 6.8 | 8.6 |
| First ten minutes | 8 | 7.5 | 8.6 |
| Technical | 8 | 6.9 | 7.6 |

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
| ctl:tap | Tap response | 7.5 | 7 | In town I set off the moment I tapped. In the Cradle tunnels at (80,47), facing east, EVERY tap on the view was dead: "You cannot get out that way" (p6_n1) | Fix the dead view (see Broken 1) |
| ctl:mark | Where you tapped | 7.5 | 9 | Yellow square on the floor where I tapped (p6_e4); the thing I am using gets an outline | A stronger first flash on pale stone |
| ctl:refuse | A tap that cannot work | 6 | 7 | "needs level 6" in red in the hold menu; "Your bag is full (52)"; but tapping a recipe you cannot make in the Hearth shows nothing, because the message list is hidden behind the window (j6) | say the refusal inside the open window |
| ctl:route | Finding the way | 8 | 8.5 | Tapped far floor and the little map: a sensible path each time; long quest walks through woods never jammed | Same tunnel fix |
| ctl:doors | Going into houses | 7.5 | 9 | Walked into the Vault, the Bird Tower and Tooke's shop by tapping; roofs and walls melt away | nothing named |
| ctl:run | Running | 7.5 | 9 | Near tap walks, far tap runs, taught in one step, no energy bar to nurse | nothing named |
| ctl:walk | Walking one or two tiles | 7.5 | 9 | Near tap walks, far tap runs, taught in one step, no energy bar to nurse | nothing named |
| ctl:crowd | Tapping in a crowd | 6 | 9 | Hold in the market gave ten choices for two people and a kite pole in two columns (p6_k1) | It hides the people you are choosing between; group choices by person |
| ctl:follow | Talking to somebody who is walking | 7 | 8 | reached and talked to several people who move about; the talk camera frames both faces | only lightly tested |
| ctl:queue | Doing one thing then another | 7 | 9 | "then" button beside every choice while busy, and "Next: Read noticeboard." in the log | Show the queue on screen, not only in the log |

### Camera and menu
**Theirs:** You spin the view with one finger and hold for a list of every option, each with a plain verb. Nothing is hidden.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| ctl:spin | Turning the view | 7.5 | 8 | Drag turned the view; taught in step 3 | At a cave edge half the screen is black void (p6_n2) |
| ctl:pinch | Zooming | 7.5 | 7.5 | Two fingers, smooth. | Remember your favourite distance indoors and out |
| ctl:compass | Compass | 7.5 | 9 | One tap brings north back | nothing named |
| ctl:hold | Hold for options | 6.5 | 9 | Menus on people, stalls, trees, the bag. Pickpocket, Steal and Look all there | Add Compare to gear in the bag |
| ctl:looks | Examining the scenery | 2 | 9 | "Falls over if you are short with it", plus the skill needed with a tick | nothing named |
| ctl:left | Left-handed layout | 7.5 | 9.5 | One switch mirrors map, panels, orbs and quest box cleanly (p6_z4) | nothing named |
| ctl:portrait | Phone held upright | 7 | 8.5 | Held upright, the whole game turns sideways and stays complete and usable (p5_n1) | A one-time "turn your phone" hint |
| ctl:minitap | Tapping the little map | 7.5 | 9 | Tap on the little map set a flag and a route (p6_e5); it even freed me from the tunnel bug | nothing named |
| ctl:pc | Mouse and keys | 7 | 8 | D turns the view, B opens the bag, the wheel zooms, left click walks, right click opens the menu | Show the keys somewhere; the I key did nothing |


## The rhythm

### The beat
**Theirs:** Everything lands on one steady beat of 0.6 seconds. Good timing wins fights and speeds up skills, but nobody has to bother.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| beat:tick | The 0.6 s beat | 8 | 9 | Swings, chops and warning dots share one count | nothing named |
| beat:glint | Glints while gathering | 7.5 | 9 | Caught one: extra log, first swing light, +5% XP (p6_x3) | A louder cue for people not looking |
| beat:relax | Half-watching | 7 | 8.5 | “One good rock at a time, and a place to sit.” / “Gust costs one mote. Gust all afternoon.” And the townsfolk talk over your head while you work. | Short overheard scenes near the best rock and the best fishing spot, so that waiting is worth it. |
| beat:focus | Concentrating | 6 | 8.5 | The same page gives the busy way: “Tailwind, then your hardest spell, six times, quickly.” Written with wit and true. | Only on the Skills page. Let the person who teaches the skill say it. |
| beat:queue | Eating and swapping between blows | 6.5 | 9 | "then" chains jobs | nothing named |


## Skills and levels

### The twelve skills
**Theirs:** Each skill has a ladder of unlocks, a lazy way and a fast way, and something another skill needs. Early levels take seconds, later ones take evenings, and each level is announced to the world.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| skill:might | Might | 7 | 9 | Level 2 said "Best hit 4"; the change is felt | nothing named |
| skill:guard | Guard | 6.5 | 8 | ladders with next goal in orange | - |
| skill:aim | Aim | 6.5 | 9 | First arrow hit for 23 at the gale crow; arrows come back | nothing named |
| skill:spellcraft | Spellcraft | 7 | 9 | Level 9: "Your eyebrows are warm"; 10 spells, 6 of them not for fighting | nothing named |
| skill:vigour | Vigour | 6.5 | 8 | “Not today: A blow that should finish you leaves you on 1 health.”; “Whose is that pie?” | It grows by itself, so it has no choice in it. |
| skill:woodcutting | Woodcutting | 7 | 9 | Level 3 opened the ruddle axe, shown on the banner | nothing named |
| skill:mining | Mining | 7 | 8 | rocks shown by colour, taught underground | tutorial only |
| skill:fishing | Fishing | 7.5 | 8.5 | “Somebody else’s kite: Now and then you reel in a ribbon with a name on it.” A knack that touches the story. | More like that one. |
| skill:thieving | Thieving | 7 | 9 | Garrick's pocket held "a river chart, folded so that it makes a very good pillow". Caught, stunned, chased, cuffed, fined 60 | nothing named |
| skill:smithing | Smithing | 6 | 8 | dial for good timing or let it run | count bug |
| skill:cooking | Cooking | 6.5 | 7.5 | same dial, funny level lines | recipe card layout, count bug |
| skill:binding | Binding | 5.5 | 8 | charms, clothes, bows in one place | list shows every charm twice (p7p_95) |

### How it feels to gain
**Theirs:** Each skill has a ladder of unlocks, a lazy way and a fast way, and something another skill needs. Early levels take seconds, later ones take evenings, and each level is announced to the world.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| xp:drops | XP drops | 7.5 | 9 | One clean number at a time rising by the skill | nothing named |
| xp:bar | Skill bar while training | 7.5 | 7.5 | Shows "56 to go", very useful. After EVERY fight it says Vigour, not the weapon skill I was training (p6_f6, f4, h2, h5). Its lower half is cut off by the bag while forging (seen, picture since replaced) | Show the skill you chose; move it clear of the bag |
| xp:levelup | Level-up | 7 | 9 | Banner, joke, what opened, rings and confetti (p6_f0) | nothing named |
| xp:early | Early levels | 7.5 | 9 | Might 2 on the first nibbler; Woodcutting 3 in a few trees | nothing named |
| xp:late | Late levels | 5 | 8 | Guides run to 100, but only 25 or so can be used today; later lines are marked as still to come | More real things to do past 25 |
| xp:feed | Skills feeding each other | 6.5 | 9 | Logs to arrows, bristle to leather, straw to boots, gloam to robes | nothing named |
| xp:guide | Skill guide | 6 | 9.5 | "Best for you now", "Taking it easy" and "Both thumbs" for every skill (p6_v1) | nothing named |

### Making things (53 recipes)
**Theirs:** Pick a thing, pick how many, watch it happen, hear it happen.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| rec:furnace | Smelting: 3 bars | 6.5 | 7.5 | Pour dial, All | "All" with ore for 3 bars says "98 to go" (i2) |
| rec:swords | Forging swords and maces: 6 | 6.5 | 8 | Strike dial, sword in seconds | when the dial goes, a late tap walks you out of the forge (i7, i8) |
| rec:armour | Forging armour: 12 | 6 | 7.5 | by metal, clear levels | card text order |
| rec:tools | Forging axes, pickaxes, arrows, rod: 10 | 6.5 | 7.5 | by metal, clear levels | card text order |
| rec:fish | Cooking fish: 7 | 6.5 | 7 | health, XP, needed fish shown | "Level [heart] 9 20 XP / 4. 1 raw drift herring (none)" (j4) is a jumble; same wrong count |
| rec:meals | Bread, dough, broth, cakes, pies, cordial, flour: 7 | 7 | 8 | Several with short-lived powers | The power is not on the card I saw |
| rec:charms | Binding charms: 8 | 5.5 | 8.5 | The power is written on the card | Two sizes of card; only one and a half rows fit |


## Combat

### Fighting
**Theirs:** Splats show the damage, colours show a miss, and every weapon has a speed. Food, gear, style and position all matter, and the last hit is always worth watching.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| cmb:splat | Hits and misses | 7.5 | 9 | Red hit, blue 0, orange best hit (23 on Old Tatter) | Loot names print through the last number (p6_f6, f4, f5) |
| cmb:hp | Health and danger | 7 | 9 | Name, level, bar, "22/34" and weakness at the top; the heart orb is also the eat button | nothing named |
| cmb:triangle | Swords, bows, magic | 7.5 | 9 | Drawn on the Style page; weakness shown in every fight | nothing named |
| cmb:style | Fighting styles | 6.5 | 8 | Style panel explains the weapon's own trick (Riposte, Weather), swings in seconds, a "beats" ring | "Even" with a staff spills out of its box and is cut (e6); show the best hit of each style |
| cmb:food | Eating in a fight | 7 | 9 | Tap the heart to eat; meals give short powers | nothing named |
| cmb:tells | Red ground to dodge | 8 | 9 | Red squares, countdown dots, what to do, then "Wide open!" | The red banner sits ON the creature (Old Tatter p6_h1, long shadow p6_h7) |
| cmb:safespot | Shooting over fences | 7.5 | 9 | Taught in the tutorial: shoot the rat from outside the cage | nothing named |
| cmb:loot | Loot on the ground | 7 | 7 | names on the ground, coins picked up by themselves, "then" queue | tapping the words "Barley x 3" attacked the nibbler beside it (d5); barley on barley is invisible without its label |
| cmb:death | Losing | 7 | 9.5 | Portrait of the long shadow, "It folded you up like a napkin", exact list of what was dropped, 15 minutes, gold arrow | nothing named |
| cmb:reason | A reason to fight each creature | 6 | 8 | nibbler, chaffling, crowkite, gloamling, hog each have own drops, weakness, feat, creature-book page | a flying kite "weak to swords" needs one line of why |
| cmb:multi | Being ganged up on | 6.5 | 7 | a second gloamling right beside the one I fought, and it stayed readable (l6) | only lightly tested; warn when a second one joins in |

### What weapons are good at
**Theirs:** Weapons differ in speed and habit, and people have favourites.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| quirk:sword | Sword: Riposte | 7.5 | 9 | Riposte showed over nibblers and hogs | nothing named |
| quirk:mace | Mace: Stagger | 7.5 | 8.5 | “Half your heaviest hits ring its bell, and it loses its turn finding out which way is up.” Rule and joke in one line. | A word in the fight itself when it happens: “Staggered” is there; make it bigger. |
| quirk:bow | Bow: First arrow | 7 | 9 | First arrow 14 and 23 | nothing named |
| quirk:staff | Staff: Weather | 7.5 | 9 | "Chilled" from Hailburst | nothing named |
| quirk:axe | Axe: Bite | 6.5 | 9 | “Hits wood and straw nearly half as hard again. It has a history with both.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| quirk:pick | Pickaxe: Crack | 6.5 | 9 | “Hits stone nearly half as hard again. The stone knows why.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| quirk:fists | Fists | 6.5 | 8.5 | “Nothing up your sleeve: Fast, free, and always with you.” Best name of the seven. | A reason to choose them, once. |

### Spells
**Theirs:** A small book of clear pictures. Teleports change how you use the map.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| spell:gust | Gust | 7 | 8.5 | Flattened a paper bird; killed a chaffling | nothing named |
| spell:needle | Needlewind | 7 | 8 | Read and seen in the list | nothing named |
| spell:hail | Hailburst | 7.5 | 9 | 23 on Old Tatter, with chill | nothing named |
| spell:thunder | Thunderclap | 7.5 | 8 | Read and seen in the list | nothing named |
| spell:home | Homeward | 7.5 | 8 | seen in the book only: clear cost, level and use | I did not cast them |
| spell:mend | Mending Breeze | 7 | 8 | seen in the book only: clear cost, level and use | I did not cast them |
| spell:fleet | Tailwind | 7 | 8 | seen in the book only: clear cost, level and use | I did not cast them |
| spell:fetch | Come Here | - | 8 | "The wind shrugs" when nothing is about | Its description and Cast button are cut off (p6_z1) |
| spell:warm | Warm Hands | - | 9 | "You hold the raw drift herring and think about summer" | nothing named |
| spell:listen | Listening Wind | - | 8 | seen in the book only: clear cost, level and use | I did not cast them |

### Creatures (16)
**Theirs:** Each has a look, a noise, a habit and one thing you hope it drops.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| mob:cagerat | Cage rat | 7.5 | 8.5 | p7a_m1, p7a_b6: buck teeth, notched ear, shackle | fine |
| mob:paperbird | Paper bird | 8 | 9 | p7a_m1: folded wings, little hat | nothing much |
| mob:nibbler | Nibbler | 8 | 9 | Fat, eating, charming; killed in 14 beats at level 1 | nothing named |
| mob:chaffling | Chaffling | 7.5 | 8.5 | p7a_m1, p7a_f3: scowling sheaf, red scarf; gold on gold in the barley | darker body or longer scarf |
| mob:crowkite | Crowkite | 7.5 | 9 | Kite wings, dives in a line, open after | nothing named |
| mob:gloamling | Gloamling | 7 | 9 | p7a_m1, p7a_a6: hood, white eyes, claws | nothing much |
| mob:dripling | Dripling | 8 | 9 | Ghostly blue drop beside a stranded boat | nothing named |
| mob:bramblehog | Bramble hog | 7.5 | 9 | Charges; killed me | nothing named |
| mob:stoneback | Stoneback | 8 | 9 | A garden on legs; rears up | nothing named |
| mob:wharfrat | Wharf rat | 7.5 | 9 | It has a hat | Dies in two arrows at level 9 |
| mob:galecrow | Gale crow | 7 | 8.5 | p7a_m1, p7a_a4: patched kite wings | heavier in the air |
| mob:thornback | Thornback hog | 6.5 | 9 | p7a_m1, p7a_w1: back is a hedge with berries | nothing much |
| mob:mossback | Mossback | 7.5 | 9 | p7a_m1, p7a_or3: walking garden; best creature | nothing much |
| mob:longshade | Long shadow | 7 | 9 | Crown, white eyes, 16 in one blow | nothing named |
| mob:tatter | Old Tatter (boss) | 8 | 9 | Speaks, changes attack halfway, rakes twice | nothing named |
| mob:doorkeeper | The Doorkeeper (boss) | 8 | 9 | r3_z_door2: a walking padlock, wonderful idea (art critic 3) | metal looks soft and out of focus beside the crisp hero |


## Quests

### The seven quests and the tutorial
**Theirs:** Short, odd, funny stories that go somewhere you did not expect, with choices, puzzles and a thing you will use for weeks. The world remembers.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| quest:cradle | The Cradle (tutorial) | 7.5 | 9 | Pim handing out names: "Boots, tools, tunic. Sign here. You can't remember your name? Draw a duck." | Fewer people explaining at once in the yard |
| quest:mill | The Mill That Stopped | 7 | 9.5 | You tie the new arm on and something tugs it. “Tug back. Twice.” “...Tug.” Then Tamsin: “It always does one more. When I was little I thought that was Granny. Granny was in the kitchen.” The files now let Gunnel lend you the axe. | Chop a whitebeam, a gale ash, then four swayboughs, then back: two trips to the same wood could be one. |
| quest:stones | Ringing Stones | 7.5 | 8.5 | “It’s STOPPED. I asked you to find out what it WAS! I never asked you to STOP it!” “I trod on one.” And the carving: “They are not falling down. They are being pulled UP.” The best clue in the game. | Before that: listen at 3 rocks, 5 ore, buy a pick, 3 kitestones, hand them in, then a three-stop trail. Cut one ore fetch and let Dorrit lend her pick. |
| quest:blade | A Blade for Nobody | 8.5 | 9.5 | “It isn’t the hand. The customer is me.” “...Hm. You’re late.” The blade wants something warm from you first; then: “Forty years I’ve been telling people who it’s for. Turns out I was right.” | The order book said “Tunic green” to someone standing there in a white shirt and khaki dungarees. Take the colour you can see. |
| quest:clouds | Fishing the Clouds | 6 | 9 | "I have caught one minnow, and I have grown fond of him. Lend a hand?" and the supper itself | Hollis's smile is promised; let the player be told to look |
| quest:soup | Bitter Soup | 7.5 | 9 | “What was on the other side?” “...It was knocking, dear.” And Fitch with his bucket: “I had to be SURE.” then “He’ll spill it. No. He won’t, will he. Not that one.” Teaching him gently is a real choice. | Bellmint, then nettles, before anything happens. Let Fitch turn up at the first patch. |
| quest:tatter | Something in the Grain | 7.5 | 9.5 | "I thought, it's only straw. I thought, it's only straw." and "Do I put another one up?" | Played, it might be a 10 |
| quest:cell | The Empty Cell | 8 | 9.5 | "The knocking was still coming. From the DOOR." Scrap ends "They will look the sa-". Hammer route has its own lines all the way | Bram's and Fitch's lines after it (weakest 2 and 3) |

### Quests as a whole
**Theirs:** Same.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| qst:choice | Choices | 2 | 9 | "Read her the top half, and stop." The paper fold makes it physical | Everybody must respect both choices |
| qst:after | What changes afterwards | 4 | 9.5 | Tug the arm twice and Tamsin says later: “I tried it! TWICE! And then I ran and hid behind the flour before it could do the other one!” Shut the hollow and Dorrit finds the one missing brick “ON THE STEP, when I turned round”. Signs and noticeboards change too. | One choice that costs you something you can feel. |
| qst:log | Quest list and notes | 7.5 | 9 | Short, clear, one job each; changes with the hammer ("Hit the hinges...") | "Look inside the door" could tease |
| qst:reward | Rewards | 7 | 8.5 | Each quest gives its own thing: a swaybough bow from the offcuts, Dorrit’s lampcap, the blade itself, Sorrel’s hood, Tatter’s hat. All said aloud by the giver. | Coins are nearly the same each time (120 to 140), so they say nothing. |
| qst:arrow | Arrows and hints | 7 | 8.5 | Box top left says what and where (“deep in the woods, past the black pond”), an arrow on the small map and paces to go; the first person to see is named too (“Tamsin Vane needs somebody’s help. About 35 paces north-east”). | At “Mend the windmill arm” the mark floats by the mill door, not on the arm you must tap. |


## Items, drops and shops

### Every item (140)
**Theirs:** Every thing has a clear little picture, a dry examine line, a price somebody will pay and a job in some skill. Even junk is wanted by someone.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| item:ruddle_ore | Ruddle ore | 7 | 8.5 | “Rusty red and soft. It comes off on everything, and then on everybody.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:ruddle_bar | Ruddle bar | 6 | 8 | made, bought or used; arrows can be picked up again | - |
| item:ruddle_sword | Ruddle sword | 6.5 | 8 | “Goes the colour of a sunset if you forget to oil it.” | Its power (Riposte) is not in the words. |
| item:ruddle_mace | Ruddle mace | 6.5 | 8 | “Slow, but it makes its point.” A pun you have heard. | A fresher line. |
| item:ruddle_helm | Ruddle helm | 6.5 | 8.5 | “Keeps your thoughts in. Smells of somebody else’s.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:ruddle_plate | Ruddle plate | 6.5 | 8 | “Heavy, and worth it. You may not be able to sit.” | Good, but the shape of the joke is familiar: tie it to one person or place here. |
| item:ruddle_greaves | Ruddle greaves | 6.5 | 8.5 | “They clank when you think about sneaking.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:ruddle_shield | Ruddle shield | 6.5 | 9 | “Hilda says it is for hitting with. Brock says it is for hiding behind. It has dents from both.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:ruddle_axe | Ruddle axe | 6.5 | 8 | made, bought or used; arrows can be picked up again | - |
| item:ruddle_pick | Ruddle pickaxe | 6.5 | 8.5 | “Pointed at both ends, for indecisive miners.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:ruddle_arrow | Ruddle arrow | 6.5 | 8 | “Red, so that you can find them again. Three in five come back.” | Useful and clear, not yet a joke. |
| item:greyvane_ore | Greyvane ore | 7 | 8.5 | “Always points the way the wind is going.” With no wind, that is a clue. | It says “going”; the bar says “faces south”. Make the ore as exact. |
| item:greyvane_bar | Greyvane bar | 7 | 9 | “Put it down and it turns to face the wind. It faces south.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:greyvane_sword | Greyvane sword | 6.5 | 8.5 | “It wants to be pointing at something. Give it something.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:greyvane_mace | Greyvane mace | 6.5 | 8.5 | “All the weight is at the clever end.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:greyvane_helm | Greyvane helm | 6.5 | 8 | “a slot to see through and a dent to be proud of.” | Good, but the shape of the joke is familiar: tie it to one person or place here. |
| item:greyvane_plate | Greyvane plate | 6.5 | 8.5 | “Polished until it shows you what you look like. Sorry.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:greyvane_greaves | Greyvane greaves | 6.5 | 9 | “Stand still in them and they turn, a little, to face where the wind was.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:greyvane_shield | Greyvane shield | 6.5 | 9 | “Somebody has scratched “THIS WAY OUT” on the back.” Funny, and it belongs to this story. | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:greyvane_axe | Greyvane axe | 6.5 | 8.5 | “You are really just there to hold it.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:greyvane_pick | Greyvane pickaxe | 6.5 | 8.5 | “Dorrit says it listens. She says you should, too.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:greyvane_arrow | Greyvane arrow | 6.5 | 9 | “It keeps its nose to the west wind, which is not there.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:hush_ore | Hushmetal ore | 7 | 8.5 | “Tap it. Nothing. It eats the sound.” | Fine; loses only to the bar. |
| item:hush_bar | Hushmetal bar | 6 | 9 | “You put it down. You are fairly sure you put it down.” Perfect. | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:hush_sword | Hushmetal sword | 6.5 | 9 | “It does not ring. People look down, and are surprised.” Dark and dry. | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:hush_mace | Hushmetal mace | 6.5 | 9 | “The loudest thing about it is the other person.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:hush_helm | Hushmetal helm | 6.5 | 9 | “Inside it you can hear yourself blink.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:hush_plate | Hushmetal plate | 6.5 | 9 | “You could fall down a flight of stairs in this and wake nobody.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:hush_greaves | Hushmetal greaves | 6.5 | 9 | “You will keep checking that you are walking.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:hush_shield | Hushmetal shield | 6.5 | 9 | “Things hit it, and you have to look to find out.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:hush_axe | Hushmetal axe | 6.5 | 8.5 | “The tree does not hear it coming. Neither does the squirrel.” | The squirrel is one joke too many. |
| item:hush_pick | Hushmetal pickaxe | 6.5 | 9 | “the only sound is the rock changing its mind.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:hush_arrow | Hushmetal arrow | 6.5 | 9 | “You only know that you have shot it because it is gone.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:worn_axe | Worn axe | 7 | 8.5 | “Older than you. Then again, you cannot be sure.” Uses the lost memory. | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:worn_pick | Worn pickaxe | 7 | 8.5 | given and taught one at a time, each used at once | staff can be sold by accident for 17 |
| item:line_rod | Line rod | 7 | 8.5 | given and taught one at a time, each used at once | staff can be sold by accident for 17 |
| item:kite_rod | Kite rod | 7 | 8.5 | “The kite carries the hook out to the clouds.” Explains the game’s best idea. | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:gale_rod | Gale rod | 7 | 8.5 | “for the kind of fish that has other plans for you.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:council_blade | Cradle blade | 8 | 8.5 | “Council property. They will not want it back.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:nobody_blade | Nobody’s Blade | 8.5 | 9.5 | “Forty years late. It fits your hand exactly.” After that quest the words land hard. | Let the text carry the name you had cut. |
| item:ash_bow | Ash bow | 7 | 8.5 | given and taught one at a time, each used at once | staff can be sold by accident for 17 |
| item:sway_bow | Swaybough bow | 7 | 9 | “The tree bowed to somebody for eighty years. You will do, for now.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:horn_bow | Hornbeam bow | 7 | 9 | “Pulls like a door with somebody on the other side.” In this story that is a chill. | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:wind_staff | Windfall staff | 7 | 8.5 | given and taught one at a time, each used at once | staff can be sold by accident for 17 |
| item:kite_staff | Kitestone staff | 7 | 8.5 | “It hums if you hold it wrong. It always hums.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:mote | Air mote | 7 | 8.5 | “A pinch of bottled breeze.” In a land with no wind, that is a sad thing to burn. | Someone should say so when you buy fifty. |
| item:ember_mote | Ember mote | 7 | 7.5 | “Dust thinks they all came off one fire.” | Nobody in the game is called Dust. Say Sable, or Maggs. |
| item:larkhide_head | Larkhide cap | 6.5 | 8.5 | “Soft as an ear. It used to have two of its own.” Grim and good. | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:larkhide_body | Larkhide jerkin | 6.5 | 8 | “Check before you go out.” | Good, but the shape of the joke is familiar: tie it to one person or place here. |
| item:larkhide_legs | Larkhide trousers | 6.5 | 8 | “They give at the knee, and at nothing else.” | Good, but the shape of the joke is familiar: tie it to one person or place here. |
| item:harrier_head | Harrier cap | 6.5 | 8 | “cut so that you can see them first.” | Good, but the shape of the joke is familiar: tie it to one person or place here. |
| item:harrier_body | Harrier jerkin | 6.5 | 8.5 | “Stitched for people who prefer to be elsewhere.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:harrier_legs | Harrier trousers | 6.5 | 9 | “Eight pockets. You will find the eighth one next week.” | Put something in the eighth pocket. |
| item:kiteweave_head | Kiteweave hat | 6.5 | 8.5 | “The point was a kite’s nose. It still tries to go up.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:kiteweave_body | Kiteweave robe | 6.5 | 8.5 | “Made of old kites. Flaps when excited.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:kiteweave_legs | Kiteweave skirts | 6.5 | 9 | “Somebody unpicked it, and then sewed it back.” A whole story in ten words. | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:duskweave_head | Duskweave hat | 6.5 | 8.5 | “a little darker inside than it ought to be.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:duskweave_body | Duskweave robe | 6.5 | 9 | “It has a pocket that is deeper than the robe.” | Put something in the pocket. |
| item:duskweave_legs | Duskweave skirts | 6.5 | 9 | “They finish slightly after you do.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:newcomer_tunic | Newcomer’s tunic | 7 | 8.5 | “Cut just as you drew it in the arrivals book.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:landing_boots | Landing boots | 7 | 8.5 | “Thick soles, for people who arrive from above.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:strider_boots | Strider boots | 7 | 8 | good aims in shops and on a path | seen in shops only |
| item:wool_cape | Wool cape | 7 | 8.5 | cape shows on you at once, +1 to three defences | - |
| item:patch_cape | Patchwork cape | 7 | 8 | good aims in shops and on a path | seen in shops only |
| item:night_cape | Nightblue cape | 7 | 9 | “the exact colour of the sky you fell from.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:poppy_cape | Poppy cape | 7 | 8.5 | “People will see you coming. That is the point.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:drown_cape | Drownlands cape | - | 8 | good aims in shops and on a path | seen in shops only |
| item:bundle | Your bundle | - | 8.5 | “Nobody has been through it. Probably.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:miner_lamp | Lampcap | 8 | 8.5 | “The candle is real, so do not nod.” | Should help in the dark, and say so. |
| item:forager_hood | Sorrel’s hood | 6 | 9 | “Smells of soup, and of somewhere else.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:tatter_hat | Old Tatter’s hat | 8 | 9 | “Still has some straw in it. The straw twitches.” Perrin comments when you wear it. | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:twig_charm | Twig charm | 7 | 9 | “Two sticks holding hands. Your first blow in any fight always lands.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:nettle_charm | Nettle charm | 7 | 9 | “Hold it by the string. By the STRING.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:kitestone_charm | Kitestone ward | 7 | 8.5 | “Pulls gently upwards. One spell in four costs no motes.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:honey_charm | Honeybulb charm | 7 | 8.5 | “Slowly attracts bees. Mends you as you go.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:hum_charm | Hum charm | 7 | 9 | “It knows your name but will not say it.” Fits the lost name. | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:salt_charm | Cloudsalt ward | 7 | 9 | “Lick it, and you remember a sea you have never been to.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:lily_charm | Sorrow charm | 7 | 9 | “It cries at night so you do not have to.” and a power that suits it. | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:sky_charm | Skyglass ward | 7 | 8.5 | “Look through it and the stars are closer.” | “A little more often” is vague for the best charm. |
| item:beam_log | Whitebeam log | 7 | 9 | “The rolling pins, the ladders, the stocks and the stage are all made of this. So was the turnip cart.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:gale_log | Gale ash log | 7 | 8.5 | “Snaps if you insult it.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:sway_log | Swaybough log | 7 | 8.5 | “Bends like it is bowing to you.” Ties to the mill quest. | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:horn_log | Hornbeam log | 5 | 8.5 | “Blunts axes for fun. Makes a bow that will not be told.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:copper_log | Copperleaf log | 5 | 8.5 | “Warm to the touch, even at midnight.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:thunder_log | Thunder oak log | 5 | 8.5 | “Struck by lightning so often it stopped noticing.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:sky_log | Skyroot log | 5 | 8.5 | “Its roots grow up.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:kitestone | Kitestone | 7 | 9 | “Put it down gently. It takes a moment to make up its mind.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:hum_quartz | Hum quartz | 7 | 8.5 | “Hold it to your ear. Somebody is muttering.” It is a clue. | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:cloudsalt | Cloudsalt | 7 | 8.5 | “Clouds, once they settle down.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:skyglass | Skyglass | 7 | 8.5 | “A window with no house.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:bellmint | Bellmint | 7 | 8 | “Rings very faintly when picked.” | It should, in sound. |
| item:nettle | Stoutnettle | 7 | 9 | “Sorrel picks them bare-handed. The nettles let her.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:honeybulb | Honeybulb | 7 | 8.5 | “Two bees will follow you home and wait outside.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:dreamparsley | Dream parsley | 7 | 9 | “Smooth stems. Smells of a house you do not know.” Helps the quest and hurts a bit. | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:liarparsley | Liar’s parsley | 7 | 9 | “It is lying about being parsley.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:duskberry | Duskberry | 7 | 8.5 | “Only ripe when nobody is watching.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:windwort | Windwort | 7 | 8.5 | “Grows sideways out of spite.” | The hog bristle now ends on “out of spite” too. Change one. |
| item:sorrowlily | Sorrow lily | 6 | 8.5 | “It droops because it knows.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:starmoss | Starmoss | 7 | 8.5 | “Glows where something once landed.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:twine | Vine twine | 7 | 8.5 | “Holds charms together. And trousers.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:barley | Barley | 6 | 7.5 | drops with uses | hard to see on the ground |
| item:flour | Barley flour | 7 | 6.5 | “The mill has not run for years, and still Tamsin sneezes white.” Untrue the moment you grind this very bag, because you mended the mill. It also says “years” where Posy says “last Monday”. | “It gets everywhere. Tamsin found some in a boiled egg.” |
| item:cloth_bolt | Bolt of cloth | 5 | 9 | “Osric calls this colour “Embarrassed Plum”. It wants to be a sleeve.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:dough | Dough bait | 7 | 8 | “Fish adore it. So does Pell.” | Good, but the shape of the joke is familiar: tie it to one person or place here. |
| item:feather | Crowkite feather | 7 | 7.5 | drops with uses | hard to see on the ground |
| item:straw | Enchanted straw | 4 | 7.5 | drops with uses | hard to see on the ground |
| item:hide | Hog bristle | 5 | 8.5 | “The hog is growing more, out of spite.” | “out of spite” is also how the windwort grows. |
| item:gloam | Gloam dust | 4 | 8.5 | “What is left when a shadow gives up.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:raw_sprat | Raw cistern sprat | 7 | 8.5 | “Small, grey and resigned.” In the game it is a Pond sprat; only the scoring list says cistern. | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:sprat | Cistern sprat | 6 | 8.5 | “Small, brown and still resigned.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:raw_minnow | Raw wisp minnow | 7 | 8 | “Mostly fog, with a face.” | Good, but the shape of the joke is familiar: tie it to one person or place here. |
| item:minnow | Wisp minnow | 6 | 8.5 | “Now mostly toast, with a face.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:raw_herring | Raw drift herring | 7 | 9 | “One goes, and they all go. Morrow says herring commit.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:herring | Drift herring | 6 | 8.5 | “Inside, it still tastes of being up high.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:raw_skate | Raw cloud skate | 6 | 9 | “It looks up at you with both eyes, from the same side.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:skate | Cloud skate | 6 | 9 | “The only dinner you could post under a door.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:raw_eel | Raw lantern eel | 7 | 9 | “Lights up when it is embarrassed.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:eel | Lantern eel | 6 | 8.5 | “It has stopped glowing. You will, a bit.” Then you do notice glints. | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:raw_pike | Raw gale pike | 7 | 9 | “It has half a kite in it, and it would like the other half.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:pike | Gale pike | 6 | 8.5 | “It is your turn to bite.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:raw_moonfin | Raw moonfin | 7 | 8.5 | “Only seen when the moon looks away.” Same shape as duskberry. | Different joke for one of the two. |
| item:moonfin | Moonfin | 6 | 9 | “It feels like getting away with something.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:burnt | Burnt offering | 6 | 9 | “It was food. It has moved on. There are hens who are not proud.” And hens do take it. | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:bread | Flatbread | 6 | 8.5 | “Flat on purpose.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:broth | Nettle broth | 6 | 8.5 | “It looks at you as if it were YOUR medicine. It is.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:honeycake | Honey cake | 6 | 8.5 | “Heals 13, and most sulks.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:skypie | Sky pie | 6 | 8.5 | “Fish, flour and altitude.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:duskwine | Duskberry cordial | 6 | 8.5 | “Nobody ever drinks just one.” Calls itself a cordial for the phone. | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:star_fragment | “Genuine” star fragment | 7 | 9 | “Painted gravel. The paint is still wet.” with Corvin’s “Don’t touch, they’re drying.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:starglass | Fallen glimmer | 5 | 9 | “A real one. Corvin must never find out.” | Something to do with it but sell it. |
| item:spark | Cooling spark | 5 | 9 | “It fell a long way to be in your pocket. Tap it to cup it in your hands.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:straw_heart | Straw heart | 5 | 9 | “Warm, and beating very slowly.” With a hidden use in the field. | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:kite_ribbon | Lost kite ribbon | 5 | 9 | “Somebody’s name is written on it, smudged.” Ivo knows whose. | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:hum_note | Hum rubbing | 7 | 9 | “Small people in a row, all going the same way. Turn it round. No. It was right the first time.” The clue is now on the card. | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:star_blank | Unfinished sword | 7 | 8.5 | “Bram has dusted it every day for forty years.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:hot_blank | Glowing sword | 7 | 8.5 | “White hot! Bram says a sword is only soft once. The anvil, quick!” In play the “You are given something” card lies on top of the “Cooling” bar. | Keep the card off the bar. |
| item:drawn_blank | Shaped sword | 7 | 8.5 | “The right shape, and cross about it. Into the trough, before it changes its mind!” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:memory_soup | Memory soup | 6 | 9 | “Do not drink it. You have little enough to remember.” And at the end you are given the choice to. | If you did drink it, change the words on the empty cup. |
| item:tally_page | Odda’s first page | 7 | 9 | “Line one has a number, but no tick and no name.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:hum_core | Tuned quartz | 6 | 9 | item2: quest things look important at any size | nothing pressing |
| item:cell_key | Humming key | 7 | 9 | item2: quest things look important at any size | nothing pressing |
| item:page_scrap | Scrap of a page | 6 | 9 | “They will look the sa—” and then it is torn. | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:copper_bow | Copperleaf bow | - | 8.5 | “It says that is the arrow’s fault.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:thunder_bow | Thunder bow | - | 8.5 | “You hear it a moment after you see it.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:sky_staff | Skyroot staff | - | 9 | “Let go, and it falls up. Hold on to it.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:gloam_arrow | Gloam arrow | - | 8.5 | “It goes round armour rather than through it.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:hook_arrow | Hook arrow | - | 9 | “Half arrow, half lead for a dog.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:stillpear | Stillpear | - | 9 | “A pear that never fell. It is a little proud of it.” The stopped wind in a pear. | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:peartart | Pear tart | - | 9 | “Six slices, perfectly straight.” That is Wilmot in a tart. | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:carrot | Pointing carrot | - | 9 | “It is always pointing at somebody. Hettie says it is never wrong.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:whelks | Jar of whelks | - | 9 | “One of them is a button. Morrow will not say which.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:hardtack | Ship’s biscuit | - | 9 | “Baked for a voyage. It is still waiting, and so is the ship.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:daypie | Pie of the day | - | 8.5 | “Magda shouts a different day each time you ask.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| item:smokecheese | Smoked cheese | - | 9 | “Only one of them learned anything.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| item:starbun | Dropped bun | - | 9 | “Una drops every one from the top step, for luck.” | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |

### Shops (20)
**Theirs:** A shop has a person, a speciality and a reason to walk there. Stock runs out and prices move.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| shop:general | Hask’s Honest Goods | 7.5 | 7.5 | Hask's face, patter, bargain, upgrade arrows, sell 1/5/25/all | card and Buy button scroll away (66-68); buy-back is always last, out of sight |
| shop:tools | Tooke’s Tools | 6.5 | 9 | Red "Lv 3" tags on what I could not use (p6_q2) | nothing named |
| shop:smith | Tuck’s Smithy | 7 | 9 | Prices, green arrows for better gear, what he buys lit in my bag | Tapping buys at once; numbers only if you hold |
| shop:food | Crumb’s Stall | 6.5 | 8 | Stock read; stalls seen in the street. Several have one thing nobody else sells | The keeper says nothing new in the window; stock never runs out or changes except the cart |
| shop:clothes | Stitch and Sons (no Sons) | 6.5 | 8 | Stock read; stalls seen in the street. Several have one thing nobody else sells | The keeper says nothing new in the window; stock never runs out or changes except the cart |
| shop:bows | The Long Shot | 6.5 | 8 | Stock read; stalls seen in the street. Several have one thing nobody else sells | The keeper says nothing new in the window; stock never runs out or changes except the cart |
| shop:magic | Mote and Candle | 7 | 8 | red level flags, green arrows for better gear | last row half hidden, same scrolling fault |
| shop:veg | Barrow’s Barrow | 6.5 | 8 | Stock read; stalls seen in the street. Several have one thing nobody else sells | The keeper says nothing new in the window; stock never runs out or changes except the cart |
| shop:cloth | Weft’s Cloth | 6.5 | 8 | Stock read; stalls seen in the street. Several have one thing nobody else sells | The keeper says nothing new in the window; stock never runs out or changes except the cart |
| shop:fish | Low Tide Fish | 6.5 | 8 | Stock read; stalls seen in the street. Several have one thing nobody else sells | The keeper says nothing new in the window; stock never runs out or changes except the cart |
| shop:cart | Anything, Once | 7.5 | 8 | Stock read; stalls seen in the street. Several have one thing nobody else sells | The keeper says nothing new in the window; stock never runs out or changes except the cart |
| shop:armour | Dent and Daughters | 6.5 | 8 | Stock read; stalls seen in the street. Several have one thing nobody else sells | The keeper says nothing new in the window; stock never runs out or changes except the cart |
| shop:ship | The Becalmed Ship | 6.5 | 8 | Stock read; stalls seen in the street. Several have one thing nobody else sells | The keeper says nothing new in the window; stock never runs out or changes except the cart |
| shop:pie | Suet’s Pies | 6.5 | 8 | Stock read; stalls seen in the street. Several have one thing nobody else sells | The keeper says nothing new in the window; stock never runs out or changes except the cart |
| shop:flower | Bloom’s Blooms | 6.5 | 8 | Stock read; stalls seen in the street. Several have one thing nobody else sells | The keeper says nothing new in the window; stock never runs out or changes except the cart |
| shop:rope | The Loose End | 6.5 | 8 | Stock read; stalls seen in the street. Several have one thing nobody else sells | The keeper says nothing new in the window; stock never runs out or changes except the cart |
| shop:smoke | Brine’s Smokery | 6.5 | 8 | Stock read; stalls seen in the street. Several have one thing nobody else sells | The keeper says nothing new in the window; stock never runs out or changes except the cart |
| shop:foundry | Cinder Yard | 6.5 | 8 | Stock read; stalls seen in the street. Several have one thing nobody else sells | The keeper says nothing new in the window; stock never runs out or changes except the cart |
| shop:bakery | The Second Oven | 6.5 | 8 | Stock read; stalls seen in the street. Several have one thing nobody else sells | The keeper says nothing new in the window; stock never runs out or changes except the cart |
| shop:gems | The Bright Tray | 6.5 | 8 | Stock read; stalls seen in the street. Several have one thing nobody else sells | The keeper says nothing new in the window; stock never runs out or changes except the cart |

### Bank, bag and money
**Theirs:** One tap puts things away. You arrange your bank like a drawer you love.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| itm:bag | Bag of 28 | 7.5 | 9 | 28 spaces, Tidy, Drop, spaces left always shown | Add Compare to the hold menu |
| itm:bank | Bank | 6.5 | 8.5 | Two sisters, one room behind every door, and “Don’t tell her which chest you prefer.” The story of the bank and the way it works are the same thing. | A line when you first take something out of the other sister’s branch. |
| itm:prices | Prices | 6.5 | 8 | Prices on the tile, one “today” bargain, and Juno: “Going cheap. It rattles, and I’m tired.” | Quests pay 120 to 140 coins each and a bench is 750: say early what money is for. |
| itm:rare | Rare drops | 7 | 8 | Straw heart, glimmer, ribbon and nine followers at about 1 in 220 to 1,100, each with a story. | Tell the player once that something rare exists on that creature. |
| itm:compare | Better or worse arrows on gear | 7 | 9.5 | Every number side by side with green and red (p6_b2) | Reach it from shops too |
| itm:death | What you lose | 7 | 9 | Bundle fetched: "Somebody has refolded it" | nothing named |
| itm:sinks | Things to spend on | 5.5 | 8 | A round for the inn, a bench with your name, Juno’s one-offs, an 2,400 coin cape that is always damp. | One big silly thing to save for that everyone can see. |


## Speech and characters

### Everybody (86)
**Theirs:** The best characters have a voice you know with the name covered, change their tune when you have done something, and hide jokes for people who ask twice.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| npc:odda | Odda Fenn, innkeeper | 7 | 9.5 | "I think you're 4,112. I think you're the one who laid my table. Now sit down, you're letting the still in." | Nothing but one more visit |
| npc:bram | Bram Tuck, smith | 7 | 9.5 | “...Hm. You’re late.” / “Forty years I’ve been telling people who it’s for. Turns out I was right.” / “The helm would stop a pigeon. The mace would start one. Good.” | One plain, dull answer among the good ones, so that we believe the rest. |
| npc:pell | Pell, aged ten | 6.5 | 9.5 | "I've told four hundred and six! The one with the ladder, the one who cried..." | More of the letters, later |
| npc:sorrel | Mother Sorrel, forager | 7.5 | 9 | "I've done a lot of weeding. Come and look, it's frightening." | Second-visit greeting less herb-joke |
| npc:juno | Juno Farthing, traveller with things to sell | 7 | 9 | “And every one of them asked me the same question. You’ve not asked it yet.” A real hook, and she keeps it back. “Lovely people. Terrible floors.” | Let her say one thing that is not a sales line or a riddle: just tired, or just hungry. |
| npc:corvin | Corvin Hask, shopkeeper | 7 | 9 | "What coins? Those are... that's the float! That is the shop's FLOAT!" | Trim one of three panics |
| npc:ilse | Warden Ilse, guard captain | 7 | 9.5 | "One. Two. Three. All right." / "You fold paper very neatly." | More after you hide the bad half |
| npc:tamsin | Tamsin Vane, miller | 5.5 | 9 | "Straight in, feet first, sat down in the hopper, and asked me what a mill was. I was in my nightie." | nothing named |
| npc:dorrit | Dorrit Slate, quarrywoman | 7.5 | 9 | “You can’t go telling people a hill talked your ear off.” / “YOU SHOULD HAVE MET MY HUSBAND.” / end of the stones: “I asked you to find out what it WAS! I never asked you to STOP it!” And later: “There was one ON THE STEP, when I turned round.” | Capitals wear out over a long talk. Let a whole answer go by quietly, once. |
| npc:wick | Wick Marrow, cloud fisher | 7.5 | 9.5 | "Not stopped, Wick. Been stopped." and "They can hear you being impatient." | nothing named |
| npc:jory | Jory Stook, farmer | 7 | 9.5 | "First week he was a scarecrow. Second week I said goodnight, for a joke. Third week I waited for the answer." | nothing named |
| npc:nettie | Nettie Crumb, food seller | 5.5 | 9 | "She just stood there and said 'well, that's gone, then.' Like she'd practised." | See it land in play |
| npc:perrin | Perrin Stitch, tailor | 5.5 | 9 | "Is that Old Tatter's hat? Take it off. Put it back on. Hm. Annoyingly, yes." | nothing named |
| npc:gunnel | Gunnel Tooke, toolseller | 5.5 | 9 | “Lean closer. Closer. ...She likes you. She doesn’t do that.” / “Hello, Susan.” / “Nobody says hello. Have five coins off a spade. In principle.” | One plain, dull answer among the good ones, so that we believe the rest. |
| npc:quill | Abacus Quill, banker | 5.5 | 9 | “We have counted them. Twice. We enjoyed it.” The one voice that says “we”, and it always sounds like a bank. | The number jokes are nearly all “twice”. One wrong sum, just once, would land harder. |
| npc:lumen | Brother Lumen, star-worshipper | 7 | 9 | "Then that one will need it more than anybody." | nothing named |
| npc:grudge | Hollis Grudge, sick of all this | 7.5 | 9.5 | "He got the cat down. Then the branch went... it was somebody's CAT. That'll do me." | His scrap topic must fit the hidden scrap |
| npc:fitch | Fitch, Starfallen no. 4,098 | 7.5 | 9 | "You looked at the ground, when you said that. I do that when I've broken something." | "The scrap says one of us does something BAD?" breaks this very scene |
| npc:posy | Posy Larch, official welcomer | 6.5 | 9 | "I have a wave for returning visitors. It is this one, but slower." | nothing named |
| npc:aldo | Aldo Finn, ferryman, resting | 5.5 | 9.5 | "You sit. A duck goes past, walking. After a while he gives you the coin back." | nothing named |
| npc:mabel | Mabel Fenn, gardener | 5.5 | 9 | "Beak. Neck. That's the wing. That's the other wing. That's a mistake." | nothing named |
| npc:tobin | Tobin Rusk, bridge inspector | 5.5 | 9 | "Monday." and all the letters headed First Reminder | nothing named |
| npc:winna | Winna Sedge, keeps the chapel | 5.5 | 9 | "All thirty-one of them. You get so you can feel it coming." | nothing named |
| npc:kip | Kip, aged eight | 5.5 | 8.5 | “Pell has never fallen off ANYTHING.” He rubs out his own mark on the height post. A real eight-year-old. | He, Pell and Minnow all shout and all play at you. Give Kip the unanswerable questions. |
| npc:hettie | Hettie Barrow, vegetable seller | 5.5 | 9 | "It's five months old and it hasn't gone off. It hasn't DARED." | nothing named |
| npc:osric | Osric Weft, cloth merchant | 5.5 | 8.5 | “Now you have felt it, you have to buy it. That’s the law. My law.” / “I’ll take the sleeve.” “Eighty! It’s attached to a tax problem!” | He is all patter. The blue cape he will not sell is the way in: let him go quiet for it sooner. |
| npc:morrow | Morrow Pike, fishmonger | 5.5 | 9 | “You fall like a herring. That’s a compliment. Herring commit.” / the skate: “It’s like eating a letter.” | One plain, dull answer among the good ones, so that we believe the rest. |
| npc:isolde | Isolde Bright, charm seller | 5.5 | 9 | "I once sold a charm against falling. The customer was very disappointed, briefly." | nothing named |
| npc:nock | Tamar Nock, bowyer | 5.5 | 8.5 | Asked how to shoot: “You’re trying to hit it. Don’t. Look at it until. There’s nothing else. Then let it be hit.” Say it is nonsense and “Behind her the arrow has already arrived. — Yes.” Here the broken sentence means something. | Keep the break for when she would be aiming. In the shop and shouting it is only punctuation (“Who’s got my. Good string?”). |
| npc:sable | Sable Wickham, candle witch | 5.5 | 9.5 | "It got in by itself, and it turned round twice, like a cat. I've two hundred and one." | Her street cry still counts 200, 199 afterwards |
| npc:reed | Constable Reed, of the Watch | 5.5 | 9 | “You see somebody rob a stall, you shout. If it’s you, shout louder. Saves me walking.” And the gravedigger’s boy with the kites behind it. | Keep “Keeps ME guessing” out of more than one place. |
| npc:muddle | Constable Muddle, of the Watch | 5.5 | 9 | "Then it isn't lost. It's only late. I can DO late!" | Journal says she "asked everybody"; she says she is waiting to hear the name |
| npc:ada | Ada Penn, has errands | 5.5 | 9.5 | "There isn't one yet. It's a blue one. It's got nobody else's boots behind it." | nothing named |
| npc:garrick | Garrick Moss, between jobs | 5.5 | 9 | "Woke up. ...Something on my face. ...A draught. ...I thought, well, hello." | nothing named |
| npc:lettie | Lettie Crane, washes everything | 5.5 | 9 | “Do you know how long a sheet takes to dry with no WIND?” and the sheet with moss on it. The stopped wind told by the one person it ruins. | A small thing: she is also the town gossip; let her get one fact wrong. |
| npc:barnaby | Old Barnaby, remembers it differently | 5.5 | 9.5 | "It said, 'You always do that.' And went the right way." | nothing named |
| npc:col | Col Harrow, field hand | 5.5 | 9 | “Can barley really hear?” “It’s got ears.” “...That’s terrible.” “His shoulders shake for some time without a sound.” Then the grains with faces: “That one’s Jory.” | One plain, dull answer among the good ones, so that we believe the rest. |
| npc:bess | Bess Tiller, field hand | 5.5 | 9 | “I can carry two sacks. Three, if somebody is watching.” Then the cradle up in the hay loft. The turn is earned. | Let somebody else in the fields know about the loft, once. |
| npc:ferrow | Doctor Ferrow, studies the falling | 5.5 | 9 | "Something takes the rest of it, and I want to know where it PUTS it." | nothing named |
| npc:almira | Almira Stand, Keeper of the Weather | 6.5 | 9 | "It would be so embarrassing, if it came back and nobody had a pencil." | nothing named |
| npc:fallow | Tibb Fallow, Clerk of Fog | 4.5 | 9 | “We decided what people didn’t need to see... Somebody crying by the river, for as long as it took...” Fog as a kindness: a lovely turn on a joke job. | The trailing “...” ends nearly every speech. Halve it. |
| npc:maudie | Maudie Gust, Clerk of Gusts | 7 | 9 | "I was married for six. I know which one I'd know on the stairs." | nothing named |
| npc:cuthbert | Cuthbert Moll, Clerk of Drizzle | 5.5 | 9.5 | Lists eleven words; "You COUNTED. The twelfth is 'bletherspit'." | nothing named |
| npc:ottilie | Ottilie Spine, librarian | 5.5 | 9 | “Shh. Oh, you were not talking. That one was free. Keep it for later.” and “a very precise moth”. | “Hollis owes me nine hundred coins. I admire that, really.” is the real her: give one more like it. |
| npc:basil | Basil Knapp, keeper of fallen things | 5.5 | 9 | "I did three and it did three, and then I did four and it stopped, and I have felt dreadful ever since." | nothing named |
| npc:hilda | Dame Hilda Dent, armourer | 5.5 | 9 | “I have seen bigger things in a sock! Well done! AGAIN!” and then the roll of names that stops: “And… Pauline.” | The exclamation marks are earned here, so take them from Magda and Brisk instead. |
| npc:ambrose | Ambrose Tick, clockmaker | 5.5 | 9 | "I heard them NOT tick. It is a very large sound." | nothing named |
| npc:orla | Captain Orla Becalm, keeps the Becalmed Ship | 7 | 8.5 | “Mind the anchor, that’s where we keep the coats.” / “Then she might float. Don’t get my hopes up. Up they go.” | Close to Brannagh and Aldo: three people making the no-water joke. Give Orla fewer of those and more crew. |
| npc:magda | Magda Suet, pie seller | 5.5 | 8.5 | “LOVE!” / “CRUST! LOOK, a BIRD!” and then: “If I know, I’ll say it. I can’t keep my voice down. You see the trouble.” The shouting has a reason. | Her first line is a stock pie seller’s. Open with the trouble she has keeping quiet. |
| npc:fenwick | Fenwick Bloom, flower seller | 5.5 | 8.5 | “One for your enemy? I do both. The enemy one has a wasp.” and he puts leftovers on grave number one. | “That’s X, that is” is shared with Dov, Ned, Maggs and Hettie. Take it off him. |
| npc:decimal | Decimal Quill, banker, the smaller branch | 5.5 | 9 | "Oh, that's people's SAVINGS.' And he sat down." | nothing named |
| npc:brisk | Sergeant Brisk, of the Wall Watch | 5.5 | 8.5 | “You did not come in by a gate. Technically you have not arrived. I will allow it.” Also “It’s me, Brian!” | Shouts like Hilda in the first line. The quiet rule-following half is better; lead with it. |
| npc:dobbs | Constable Dobbs, of the Watch | 5.5 | 9 | “I’m guarding the vane. It hasn’t tried anything.” / “No. But it’s got a hat.” Gentle and unlike the other Watch. | None needed beyond a line about the night shift. |
| npc:hedley | Hedley Moss-Bramwell, gardener | 5.5 | 8.5 | “Got away from me. Had to square it off.” “You don’t make mistakes.” “I made one once. I’m stood under it.” Dry, short, and sad about a hedge. | “Fenwick talks to tulips” is the only time he is funny about anyone else. One more. |
| npc:perpetua | Lady Perpetua Vale, takes the air | 5.5 | 9 | "They stop talking and look. I had always supposed it was admiration." | nothing named |
| npc:oswin | Oswin Tape, measures things | 5.5 | 9 | "There were eight doors, and washing out. Somebody said 'evening'." | nothing named |
| npc:brannagh | Salt Brannagh, harbourmaster | 5.5 | 9 | "She's only turned her back, I'll fetch her." | nothing named |
| npc:twyla | Twyla Knot, rope seller | 5.5 | 9 | "She said it was for 'getting up to somewhere people don't want you'." | nothing named |
| npc:ned | Ned Brine, smokes fish | 5.5 | 8.5 | “That was my dad’s hat. I didn’t like to say. He’d finished it by then.” A silly joke that turns round and hurts. | Lines before that are one joke (he smokes things). |
| npc:maggs | Cinder Maggs, runs the foundry | 5.5 | 9 | The lump that fell through her roof: “NOW he’s out of the furnace, and he’s WARM! I put a blanket on him! I don’t KNOW why I put a blanket on him!” | Fewer capitals before that line, so that it stands alone. |
| npc:willa | Willa Madder, dyer | 5.5 | 9 | "I open it at Still Supper, count to three, and shut it." | nothing named |
| npc:tansy | Big Tansy, keeps the Dry Dock | 5.5 | 9.5 | "He's off his stout, he leaves a drop.' So now I don't leave a drop." | nothing named |
| npc:dov | Dov Hawser, docker | 5.5 | 9 | “The box and I have an understanding.” / “There was never a Two.” Deadpan, and you believe him. | One plain, dull answer among the good ones, so that we believe the rest. |
| npc:nan | Nan Tarry, mends nets | 7 | 10 | "You never fill it. You only make it so nothing falls through." | Earned |
| npc:sizzle | Osbert Sizzle, fries things | 5.5 | 8.5 | “Why are you whispering?” “Hot oil. Any loud noise and it jumps. You learn that once.” “What happened?” “I sneezed. — You both look up at the ceiling. It is a very interesting colour.” The files now give him a quiet hello; the build I played still had him shouting it. | The old chat lines (“I’ll fry anything. I fried a letter once.”) are not whispered yet. |
| npc:minnow | Minnow, aged nine, dock pirate | 5.5 | 9 | "She came RUNNING. She had potato on her hands." | nothing named |
| npc:plod | Hob Plod, stablehand | 5.5 | 9 | "That's very good. I wish he'd been here for that." | nothing named |
| npc:una | Una Crust, baker | 5.5 | 9.5 | "It was only ever a lend... It's warm. I've looked after it." | nothing named |
| npc:stint | Crispin Stint, collects | - | 9.5 | You: "Is there a due on questions?" Stint: "Yes. You are at two." | nothing named |
| npc:ivo | Ivo Loft, kite maker | 5.5 | 9.5 | "Birthdays! Sundays! ...Those aren't for sale. Don't touch the ribbons, if you wouldn't mind." | nothing named |
| npc:thimble | Granny Thimble, owns the chickens | 5.5 | 9 | "WHO'S BRUSHING HER?" | nothing named |
| npc:wilmot | Wilmot Harrowgate, farmer | 5.5 | 8.5 | “Get orf my... oh. You’re ON the path. Well. Carry on. I had a whole speech.” / “Oh. They’re all STRAIGHT.” His pear job repeated for ever in the build I played; the files now have “How many pears was it?” | He shouts at everything alike. Something he is gentle with, besides the wonky tree. |
| cnpc:hobb | Guard Hobb, looks after the straw | 7.5 | 9 | “It’s a WELCOME CENTRE. With bars, for the... for the ivy.” / “It’s a welcoming spear. You should’ve seen it before the ribbon.” / cell one: “There isn’t one. They go two, three, four.” | One moment where he nearly tells you, and does not. |
| cnpc:maud | Councillor Maud, of the council | 5.5 | 9 | "(scared) Was I? They're very... there are two of them. Good. We like there to be two." | nothing named |
| cnpc:pim | Quartermaster Pim, hands out trousers | 7 | 9 | "They try it out. Out loud. A couple of times. I always listen for that bit." | nothing named |
| cnpc:ash | Trainer Ash, trees and fish | 5 | 9 | “They were asked to be a wall. Nobody asked if they wanted to. When I put my hand on them they are holding their breath.” / “Do you trust the council?” “I trust that pine.” | Let one of those walls come back after you leave. |
| cnpc:gritta | Trainer Gritta, mining and smithing | 5 | 8.5 | “Not ONE’s come back for a sharpen. Either they’re the best swords ever made or... pass me that bucket.” The files now give her one loud voice from the first line (“Oh, there was soup everywhere!”); in the build I played the hello was somebody drier. | “You would be amazed how many saviours of the world can’t find the hot end” is still the old, dry Gritta. |
| cnpc:marl | Trainer Marl, cooking | 5 | 9 | "The bowl comes back clean, and washed, and I've never once seen who brings it." | nothing named |
| cnpc:brock | Trainer Brock, fighting | 7.5 | 9 | "He moves his left foot four inches. It is the most graceful thing you have seen since you landed." | nothing named |
| cnpc:tibb | Clerk Tibb, vault clerk | 4 | 9 | “He works in Fog. We shared a bedroom for sixteen years, and I never once knew whether he was in it.” And the journal: “There are two Tibbs. Their mother was tired.” | He explains nothing in capitals a little too often. |
| cnpc:wren | Mage Wren, grew the walls, folds the birds | 7 | 9 | "I asked the trees so nicely. It took ten days, and I sang to them." | nothing named |
| cnpc:new1 | Dob, newcomer | 5 | 8.5 | “They said my chopping had “character”. The guard I hit said something else.” “Was it “timber”?” “It was AFTER!” Then the smell of hot dust and “mind your fingers”. | “for an hour” is said by about eight people. |
| cnpc:new2 | Una, newcomer | 5 | 8.5 | “It’s got a crease in it, like it’s been somebody else’s. I don’t mind. It’s been worn in.” About her own name. Superb. | Only two things to ask her. She deserves a third. |
| cnpc:new3 | Osk, newcomer | 5 | 9 | “I say “Little No” and ALL of them look, but he looks the NICEST.” and “What if it’s me? I’d have to do it in front of people.” | Let the rat turn up once more after you leave. |
| cnpc:new4 | Tansel, newcomer | 6.5 | 8.5 | “You’re a cushion.” “A good one, though!” And: “Mossop’s watched four hundred go through. He waves. Then he sits down, and he counts something on his fingers. He says “postage”.” | Let him turn up in town once, by accident. |
| cnpc:new5 | Birdie, newcomer | 5 | 9 | "I said 'hello', and she said 'not yet'." | - |
| cnpc:new6 | Old Mossop, never left | 7 | 9.5 | "Go before you're ready. If you wait until you're ready, there's a chair." | - |

### Talking as a whole
**Theirs:** Click through, pick a reply, and the replies are half the fun.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| say:replies | What you can say | 3 | 9 | "The boots were free." / "How much for the disappointment?" / "You're un-hinged." | Kind, blunt and cheeky are often guessable |
| say:repeat | Hearing it again | 3 | 9 | "Remind me of something." and "again" lines per person (about 180 of them) | nothing named |
| say:notice | Noticing you | 3 | 9 | Hat, death, wealth and quests all noticed; often the *second* visit, so the same-day news can come late | Let fresh news beat a first hello |
| say:gossip | Gossip | 4 | 9 | People know what you told others (Fitch reads your face) | nothing named |
| say:each | People talking to each other | 1 | 9 | Name hidden I could still place Nock, Garrick, Basil, Isolde, Bram, Magda, Stint, Quill | Kip and Minnow; Almira and Cuthbert; Quill and Tobin sit close |
| say:mob | Creatures making themselves heard | 3 | 8.5 | When you lose: “A mouse. With an umbrella hat. We shall say it was dark.” Tatter: “Night-night,” says the straw. The files now give them words in the fight too: “Oi! On my BREAK?” / “Clocking... off...” (not in the build I played, so judged by reading). | Check that they do not all speak at once in the barley. |
| say:face | Portrait while talking | 6 | 8.5 | Big, framed, lit, with name and trade beside it, and the mood of a line changes the face. It is easy to know who is speaking. | The change of mood is small at this size. Push it further for (scared) and (sad). |
| say:box | Talk box | 6 | 9 | Clear box, name, job, big portrait, replies marked by colour | Two-line limit is well kept |
| say:turn | Turning to face you, gestures | 6 | 8 | Both turn and the view comes in close (seen with Quill, Hilda, Dov). Stage directions do a lot: “His shoulders shake for some time without a sound.” | You stand there with a drawn sword pointed at them every time, and in a crowd another body can hide the speaker (Mabel stood behind Lettie). Put the sword away and step the camera round. |
| say:leave | Leaving | 7.5 | 8.5 | “Goodbye” is always last, always there, and each person calls something after you. | If you have a quest running, let Goodbye be “I’m off to the woods, then”. |
| say:near | Remarks as you pass | 5 | 9 | Dry Dock at night: "Bed, Minnow." "Pirates don't HAVE beds." | nothing named |


## Lore and secrets

### Signs, stones and books you can read (28 kinds)
**Theirs:** Hundreds of books and signs, written by people with a reason to write, many of them wrong.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| sign:sign_high | signpost: high | 7 | 7.5 | p7a_s10: clean wooden arrow; scribble for writing; arm points right as on every other post | one painted word or badge, arm turned to the place |
| sign:sign_south2 | signpost: south2 | 7 | 7.5 | p7a_s10: clean wooden arrow; scribble for writing; arm points right as on every other post | one painted word or badge, arm turned to the place |
| sign:sign_west | signpost: west | 7 | 7 | p7a_s10: same post, same arm, same scribble; the arrow does not point at the place named | turn each arm; a leaf, a flower, a thistle, a cottage painted on |
| sign:sign_downs | signpost: downs | 7 | 6.5 | p7a_s10, p7a_sg4: tucked under the cut stone and lost in it | move it to the path, turn it |
| sign:sign_heath | signpost: heath | 7 | 7 | p7a_s10: same post, same arm, same scribble; the arrow does not point at the place named | turn each arm; a leaf, a flower, a thistle, a cottage painted on |
| sign:board2 | board2 | 7 | 9 | "LOST: Gerald. If found, tell him supper is ready. There are dozens of these, all the same handwriting." Later: "Gerald. There is herring now. N." | nothing named |
| sign:board3 | board3 | 7.5 | 9 | "LOST: Gerald. If found, tell him supper is ready. There are dozens of these, all the same handwriting." Later: "Gerald. There is herring now. N." | nothing named |
| sign:vane | vane | 7 | 9 | "WHEN IT TURNS, SO WILL WE." later "It has not moved. It has thought about it." | nothing named |
| sign:ex_boot | museum: boot | 7.5 | 9 | "The right boot has written to us, but will not visit." | nothing named |
| sign:ex_spoon | museum: spoon | 7 | 9 | "The right boot has written to us, but will not visit." | nothing named |
| sign:ex_hat | museum: hat | 7.5 | 9 | "The right boot has written to us, but will not visit." | nothing named |
| sign:ex_cup | museum: cup | 8 | 9 | "The right boot has written to us, but will not visit." | nothing named |
| sign:ex_empty | museum: empty | 8 | 9.5 | "There is a smudge on the INSIDE." | nothing named |
| sign:forecast | forecast | 8 | 9 | "Wind did not stop. Wind was STOPPED." "There is no Day 10." | nothing named |
| sign:unfinished | unfinished | 8 | 9 | "Wind did not stop. Wind was STOPPED." "There is no Day 10." | nothing named |
| sign:station | station | 8 | 9 | "Wind did not stop. Wind was STOPPED." "There is no Day 10." | nothing named |
| sign:sign_town | signpost: town | 7 | 9 | "WE DID SINGING HERE." Below, a constable's: "without a permit." | nothing named |
| sign:sign_woods | signpost: woods | 7 | 7 | p7a_s10: same post, same arm, same scribble; the arrow does not point at the place named | turn each arm; a leaf, a flower, a thistle, a cottage painted on |
| sign:sign_quarry | signpost: quarry | 7 | 9 | "WE DID SINGING HERE." Below, a constable's: "without a permit." | nothing named |
| sign:sign_cliff | signpost: cliff | 7 | 9 | "WE DID SINGING HERE." Below, a constable's: "without a permit." | nothing named |
| sign:sign_meadow | signpost: meadow | 7 | 7 | p7a_s10: same post, same arm, same scribble; the arrow does not point at the place named | turn each arm; a leaf, a flower, a thistle, a cottage painted on |
| sign:sign_field | signpost: field | 7 | 9 | "WE DID SINGING HERE." Below, a constable's: "without a permit." | nothing named |
| sign:sign_south | signpost: south | 7 | 9 | "WE DID SINGING HERE." Below, a constable's: "without a permit." | nothing named |
| sign:board | board | 7 | 9 | "LOST: Gerald. If found, tell him supper is ready. There are dozens of these, all the same handwriting." Later: "Gerald. There is herring now. N." | nothing named |
| sign:grave1 | grave1 | 7 | 9 | "Here lies number 311. He saved a cat." / "Number 1. We are sorry." | nothing named |
| sign:grave2 | grave2 | 8 | 9 | "Here lies number 311. He saved a cat." / "Number 1. We are sorry." | nothing named |
| sign:sign_sink | signpost: sink | 7 | 7 | p7a_s10: by the ladder; nothing warns of a hole | tilt it, point it down, a lantern |
| sign:crater | crater | 8 | 9 | "one perfect bootprint, pointing up" | nothing named |

### The deep story
**Theirs:** You piece it together from people who disagree, and the wiki has arguments about it.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| lore:history | History you can uncover | 4 | 9 | Great-great-gran: "I started at two, and I cut the two DEEP, so that somebody would ask." | nothing named |
| lore:prophecy | The prophecy | 5 | 9.5 | "They will look the sa-" | nothing named |
| lore:fallen | How people feel about the Fallen | 5 | 9 | 4,112; four hundred walked out; eleven hid in town | One clue blurred by Tansel's eleven |
| lore:books | Real books and letters | 3 | 9.5 | Nettie's flatbread: "4. Shout about it all day... 5. Look suprised when she thanks you." | nothing named |
| lore:journal | Somewhere to keep what you learn | 1 | 9 | 245 notes under eight headings, each with who said it, so liars sit side by side with honest ones: “There are two Tibbs. Their mother was tired.” | Empty at first, with one line of help. Put one note in it on the first day so people see what it is for. |
| lore:region | The other three regions | 4 | 9 | Wick: "He let down a mile of line off the cliff. It came back wet." Juno: a chair by every door in the Drownlands that nobody sits in. "Not yet." | nothing named |
| lore:secret | Secrets nobody points to | 4 | 9 | Grating behind the vane: "It breathes in. All night. Never out." | nothing named |
| lore:daily | Daily life: food, feast days, burial, games, swearing | 4 | 9 | Candles for each landing, pay “by the river”, Monday that will not end, broken never cut, burial of number 311. | A swear word of their own. I did not meet one that stuck. |
| lore:proof | Things in the world that prove the stories | 5 | 9 | The tide chalk with no tide, the smudge on the INSIDE of the empty case, “Going up to the Cradle to ask” and no Day 10. | Nothing to mend in the words. For a 10, what it says should also happen once in the game. |
| lore:examine | Examine lines on things | 4 | 9.5 | “You count the chairs. You count the people. You decide not to.” / “It leans on the wind. There is no wind. Nobody has liked to tell it.” / the wagon “says “Pike and Daughter”. The daughter is on a kite.” | A few in a row all end on the same quiet twist. Let one in five simply describe. |


## The world

### Areas (27)
**Theirs:** You know where you are from one landmark. Every place has a job, a tune and a story.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| area:The Vault | The Vault | 7 | 9 | Deposit walls, grilles, rope line (a6_c_vault) | One open box to peer into |
| area:The Records House | The Records House | 7 | 9 | Wall of faces, books, globes (a6_c_records) | Busier desk |
| area:The Landing House | The Landing House | 8 | 9 | Haystack, long table, banners (a6_c_landing) | Lands well already; a hole in the roof you can see |
| area:The Bird Tower | The Bird Tower | 8 | 7.5 | p7a_b1, p7a_h1: purple bell roof is unmistakable, pretty grounds, but it is a squat square house, not a tower | make it twice as tall, with perches, nests and paper birds round the top |
| area:Pond Camp | Pond Camp | 7 | 9 | Bright pond, fire, fellow newcomers (a6_c_camp) | Tents or packs, so it is a camp |
| area:The Kitchen Garden | The Kitchen Garden | 7 | 9 | Big cook, red tiles, cabbage beds (a6_c_kitchen) | Steam |
| area:The Council Circle | The Council Circle | 8 | 8.5 | p7a_b2: white dais, purple thrones, banners, statue, clipped trees | light from the dais when you come near |
| area:Newcomers’ Green | Newcomers’ Green | 7 | 9 | Three cottages round a fountain (a6_c_green, a6_c_green2) | It stays day when set to night |
| area:The Old Workings | The Old Workings | 7 | 7.5 | p7a_b3: torch light on violet rock is lovely; mid-floor is bare, walls end in flat navy nothing | props on the empty floor, a dark rock roof edge |
| area:The Rat Pit | The Rat Pit | 7.5 | 9 | Straw pen, fat purple rats, two trainers (a6_cu_2) | Onlookers' benches |
| area:The Whisper Woods | The Whisper Woods | 7.5 | 8.5 | p7a_w1-w3, p7a_or1: willow, orange, blue and pine trees, glowing caps, boars half hidden; best mood of the wild areas | crowns hide the player and go to dots (p7a_low2); wind whispers you can see |
| area:Cloud’s Edge | Cloud’s Edge | 8 | 8.5 | p7a_c1-c3, p7a_seam1: jetty over a sea of cloud, sunset superb | badge pile-up; sky seam looking west |
| area:The West End | The West End | 6.5 | 9 | Kites, coloured doors, washing (a6_west) | More going on at the kite mast |
| area:The Heath | The Heath | 6 | 9 | Purple heather, kite skeleton, ring stone, ruined station (a6_d_station, a6_d_kitebones) | One tall silhouette to steer by |
| area:The Old Town | The Old Town | 8 | 9.5 | Market, lantern well, striped stalls, crowd (a6_town0, a6_far_town) | Nothing big: fewer people stacked round the well |
| area:Sorrel’s Meadow | Sorrel’s Meadow | 7 | 9 | Swing oak, sheep, flowers (a6_meadow, a6_d_swingoak) | More bees and butterflies by day |
| area:The Water Gate road | The Water Gate road | 6.5 | 8 | p7a_a5: big blue gate, broken wheels, orange cliffs; gate goes wholly see-through blue when you stand by it | fade only the part over the player |
| area:Stillwind Quarry | Stillwind Quarry | 8 | 8 | p7a_q1-q3, p7a_or2: each ore has its own colour and shape, hoist, rails, glowing stone at night | ores sit like ornaments on a flat floor: ledges, dust, cart ruts, dug steps |
| area:The Downs | The Downs | 7.5 | 7.5 | p7a_a2, p7a_or3: chalk kite on the hill, big sky; clouds bite through the floating island leaving its trees hanging | stop the clouds cutting the island; more to find on the bare green |
| area:Mill Hill | Mill Hill | 8 | 9 | Twin mills over the town (a6_mill, a6_dawn_mill) | Sails cut off by the camera at the quest spot |
| area:The Harbour | The Harbour | 7 | 9.5 | Boats floating on cloud off tall stilts (a6_far_harb) | Boats could bob and creak more visibly |
| area:High Town | High Town | 8 | 9 | Weather vane plaza, gold dome, wind rose, first dent (a6_nt_high, a6_far_high) | The vane's letter boards cover the hero from the usual camera (a6_high) |
| area:Southbank | Southbank | 6.5 | 8.5 | p7a_a3, p7a_ho4: boat on trestles, rope walk, lamps | fine |
| area:The Barley Fields | The Barley Fields | 7.5 | 9 | Gold rows, mice, straw men, town wall behind (a6_barley, a6_dusk_barley) | Barley that parts as you walk |
| area:The Far Orchard | The Far Orchard | 5 | 8 | p7a_a4: neat rows, pears, kite crows | rows too even; ladders, baskets, a gap or two |
| area:The Walled Patch | The Walled Patch | 7.5 | 9 | Scarecrow boss, pumpkins, crows on a rail (a6_d_scare, a6_d_boss) | Darker mood as you step in |
| area:The Sinkhole | The Sinkhole | 7.5 | 7.5 | p7a_u1, p7a_u2, p7a_or4: sun shaft on the ladder is a joy, blue blobs, mural; pillars stop in black discs, left half of the picture can be plain navy | join pillars to a roof edge, faint far rock in the void |

### Buildings and rooms (68)
**Theirs:** Few, but each one is for something, and small oddities reward nosing about.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| house:c_landing | The Landing House | 8 | 9 | See the areas above (a6_Sc1) | Small moving things: steam, a cat, a ticking clock |
| house:c_kitchen | Marl’s kitchen | 7 | 9 | See the areas above (a6_Sc1) | Small moving things: steam, a cat, a ticking clock |
| house:c_records | The Records House | 7 | 9 | See the areas above (a6_Sc1) | Small moving things: steam, a cat, a ticking clock |
| house:c_vault | The Vault | 7.5 | 9 | See the areas above (a6_Sc1) | Small moving things: steam, a cat, a ticking clock |
| house:c_tower | The Bird Tower | 8 | 7.5 | p7a_h1, p7a_b1: great roof, wrong height | see the area |
| house:c_cot1 | Newcomers’ cottage | 5.5 | 9 | Bunks with quilts, armchair and stove (a6_c_green2) | nothing named |
| house:c_cot2 | Newcomers’ cottage | 5.5 | 9 | Bunks with quilts, armchair and stove (a6_c_green2) | nothing named |
| house:c_cot3 | The Second Pillow | 6 | 9 | Bunks with quilts, armchair and stove (a6_c_green2) | nothing named |
| house:w_inn | The Last Landing | 7 | 9 | Bar, clock, brick hearth, set tables (a6_r_inn) | Guests on the benches by day |
| house:w_general | Hask’s Honest Goods | 7 | 9 | Goods on the walls tell you the shop at once (a6_Sr0, a6_Sr1) | nothing named |
| house:w_bank | Stillwind Bank | 7.5 | 9 | Round vault door; lock-box walls and rope line (a6_r_bank, a6_r_bank2) | nothing named |
| house:w_smithy | Tuck’s Smithy | 8 | 9 | Bottle kiln, anvil, armour, ingots (a6_r_smithy, a6_r_foundry) | Glow and smoke from the kiln mouth |
| house:w_tools | Tooke’s Tools | 6.5 | 9 | Goods on the walls tell you the shop at once (a6_Sr0, a6_Sr1) | nothing named |
| house:w_clothes | Stitch and Sons | 7.5 | 9 | Goods on the walls tell you the shop at once (a6_Sr0, a6_Sr1) | nothing named |
| house:w_guard | Guardhouse | 6.5 | 9 | Spears and tunics; bunks and a card game (a6_r_guard, a6_r_barracks) | nothing named |
| house:w_hut | Sorrel’s hut | 6.5 | 9 | Herbs, green cauldron, quilt (a6_r_hut) | nothing named |
| house:w_chapel | The Still Chapel | 6.5 | 9.5 | Stained glass, purple runner, candles (a6_r_chapel) | Coloured light on the floor |
| house:w_cottage | Crumb cottage | 6 | 9 | Bread racks, dough, clay oven (a6_r_cottage, a6_r_bakery) | nothing named |
| house:w_cottage2 | Fenn cottage | 6 | 9 | Growth chart, swan pot, green chair (a6_r_cottage2) | nothing named |
| house:w_bows | The Long Shot | 6.5 | 9 | Goods on the walls tell you the shop at once (a6_Sr0, a6_Sr1) | nothing named |
| house:w_magic | Mote and Candle | 7 | 9 | Tall violet tower room, crystal ball, globe (a6_r_magic) | nothing named |
| house:w_rusk | Rusk cottage | 5.5 | 9 | Bridge model and stone samples (a6_r_rusk) | nothing named |
| house:w_verger | Penn cottage | 5.5 | 9 | Unposted parcels; small stone home with a box bed (a6_r_verger, a6_r_harrow) | nothing named |
| house:w_moss | Moss cottage | 5 | 9 | Easel and small portraits (a6_r_moss) | nothing named |
| house:w_harrow | Harrow cottage | 5 | 9 | Unposted parcels; small stone home with a box bed (a6_r_verger, a6_r_harrow) | nothing named |
| house:w_weather | The Weather House | 8 | 9.5 | Pillars, gold orrery, sky maps, map table (a6_r_weather) | Outside, sawtooth floor pattern in its doorway (a6_x7) |
| house:w_weatherw | Office of Wind | 6 | 9 | Card index and windsock; rain jars and gauge (a6_Sr2) | Slightly bare floors |
| house:w_weathere | Office of Rain (and Drizzle) | 6 | 9 | Card index and windsock; rain jars and gauge (a6_Sr2) | Slightly bare floors |
| house:w_towerw | West Weather Tower | 5.5 | 9 | Barometer and sheeted shape; telescope and bed (a6_Sr2) | nothing named |
| house:w_towere | East Weather Tower | 5.5 | 9 | Barometer and sheeted shape; telescope and bed (a6_Sr2) | nothing named |
| house:w_library | The Unfinished Library | 7 | 9 | Bookcases, ladders, reading table (a6_r_library) | Wide empty floor at the front |
| house:w_museum | The House of Fallen Things | 7.5 | 9 | Glass cases, armour (a6_r_museum) | Exhibits too small to read from the usual camera |
| house:w_trades | The Trades Hall | 7.5 | 8.5 | p7a_ho1, p7a_h1: loom, table, rug, tools, flags within | outside is one more brown house: hang trade signs |
| house:w_becalmed | The Becalmed Ship | 5 | 9.5 | Ship's wheel, hammock, figurehead (a6_r_becalmed) | nothing named |
| house:w_armoury | Dent and Daughters | 6 | 9 | Row of suits, dent chart; wall of clocks and gears (a6_Sr3) | nothing named |
| house:w_bank2 | Stillwind Bank, Smaller Branch | 7 | 9 | Round vault door; lock-box walls and rope line (a6_r_bank, a6_r_bank2) | nothing named |
| house:w_clock | The Clockmaker’s | 4.5 | 9 | Row of suits, dent chart; wall of clocks and gears (a6_Sr3) | nothing named |
| house:w_bank_a | Number 1, Riverside | 5.5 | 9.5 | Marbles, endless scarf, birdcage, toy town, cake: six homes and no two alike (a6_Sr3, a6_Sr4) | nothing named |
| house:w_bank_b | Number 2, Riverside | 5.5 | 9.5 | Marbles, endless scarf, birdcage, toy town, cake: six homes and no two alike (a6_Sr3, a6_Sr4) | nothing named |
| house:w_bank_c | Number 3, Riverside | 5.5 | 9.5 | Marbles, endless scarf, birdcage, toy town, cake: six homes and no two alike (a6_Sr3, a6_Sr4) | nothing named |
| house:w_bank_d | Number 4, Riverside | 5.5 | 9.5 | Marbles, endless scarf, birdcage, toy town, cake: six homes and no two alike (a6_Sr3, a6_Sr4) | nothing named |
| house:w_bank_e | Number 5, Riverside | 5.5 | 9.5 | Marbles, endless scarf, birdcage, toy town, cake: six homes and no two alike (a6_Sr3, a6_Sr4) | nothing named |
| house:w_bank_f | Number 7, Riverside | 5.5 | 9.5 | Marbles, endless scarf, birdcage, toy town, cake: six homes and no two alike (a6_Sr3, a6_Sr4) | nothing named |
| house:w_barracks | The Wall Watch | 5.5 | 9 | Spears and tunics; bunks and a card game (a6_r_guard, a6_r_barracks) | nothing named |
| house:w_candle | Wax and Wane | 5 | 9 | Candle table; giant marrow on show (a6_Sr4) | nothing named |
| house:w_gardener | The Gardener’s Lodge | 5.5 | 9 | Candle table; giant marrow on show (a6_Sr4) | nothing named |
| house:w_wares | Warehouse One | 6 | 8 | p7a_ho2: plank walls, blue door, hoist by it | a wide loading door |
| house:w_wares2 | Warehouse Three (There Is No Two) | 6 | 8.5 | p7a_ho3: racks, strongbox, joke sign on the gap next door | fine |
| house:w_drydock | The Dry Dock | 4.5 | 9 | Mounted fish, kegs; pink and green vats (a6_Sr5) | nothing named |
| house:w_ropes | The Loose End | 7.5 | 9 | p7a_ho4: long low shape, rope walk down the middle | nothing much |
| house:w_foundry | Cinder Yard | 7 | 9 | Bottle kiln, anvil, armour, ingots (a6_r_smithy, a6_r_foundry) | Glow and smoke from the kiln mouth |
| house:w_dyer | Madder and Woad | 7.5 | 9 | Mounted fish, kegs; pink and green vats (a6_Sr5) | nothing named |
| house:w_net_a | Netmender’s cottage | 5.5 | 9 | Net loom, boat for a bed, bath with duck, chalk line dividing one room, pig in a basket (a6_Sr5, a6_Sr6) | w_net_b's front is half hidden by a tree |
| house:w_net_b | Tar cottage | 5.5 | 9 | Net loom, boat for a bed, bath with duck, chalk line dividing one room, pig in a basket (a6_Sr5, a6_Sr6) | w_net_b's front is half hidden by a tree |
| house:w_net_c | Barnacle cottage | 5.5 | 9 | Net loom, boat for a bed, bath with duck, chalk line dividing one room, pig in a basket (a6_Sr5, a6_Sr6) | w_net_b's front is half hidden by a tree |
| house:w_net_d | The Lodgers | 5.5 | 9 | Net loom, boat for a bed, bath with duck, chalk line dividing one room, pig in a basket (a6_Sr5, a6_Sr6) | w_net_b's front is half hidden by a tree |
| house:w_net_e | Low cottage | 5.5 | 9 | Net loom, boat for a bed, bath with duck, chalk line dividing one room, pig in a basket (a6_Sr5, a6_Sr6) | w_net_b's front is half hidden by a tree |
| house:w_cook2 | The Fry House | 6.5 | 9 | Fryers, menu board (a6_r_cook2) | Steam and spit |
| house:w_west_a | Thimble cottage | 5.5 | 9 | Hens on shelves, coat of pockets, kite rack, steamers, skittles (a6_Sr6) | nothing named |
| house:w_west_b | Pocket cottage | 5.5 | 9 | Hens on shelves, coat of pockets, kite rack, steamers, skittles (a6_Sr6) | nothing named |
| house:w_west_c | The Kite Loft | 4.5 | 9 | Hens on shelves, coat of pockets, kite rack, steamers, skittles (a6_Sr6) | nothing named |
| house:w_west_d | Dumpling cottage | 5.5 | 9 | Hens on shelves, coat of pockets, kite rack, steamers, skittles (a6_Sr6) | nothing named |
| house:w_west_e | Long cottage | 5.5 | 9 | Hens on shelves, coat of pockets, kite rack, steamers, skittles (a6_Sr6) | nothing named |
| house:w_stables | Plod’s Stables | 5.5 | 8 | p7a_ho5: hay, tack, stall; walled like a cottage | open half-doors, a horse or donkey you can see |
| house:w_tannery | Hyde and Seeker | 5 | 9 | Stretched hides and tan vats (a6_r_tannery) | nothing named |
| house:w_bakery | The Second Oven | 6.5 | 9 | Bread racks, dough, clay oven (a6_r_cottage, a6_r_bakery) | nothing named |
| house:w_barn | Stook’s barn | 7 | 9 | Hay loft and ladder; big quilt bed and boots in a row (a6_Sr7) | nothing named |
| house:w_farmhouse | Harrowgate Farm | 5 | 9 | Hay loft and ladder; big quilt bed and boots in a row (a6_Sr7) | nothing named |

### Scenery and furniture (98)
**Theirs:** Simple shapes you can name at once. Every one of them answers when you examine it.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| decor:altar | altar | 5.5 | 9 | Chapel and weather house (a6_r_chapel, a6_r_weather) | Statue is a plain grey figure |
| decor:depthpost | Depth post | 0 | 9 | A river that left, told in objects (a6_d_buoy, a6_d_depthpost, a6_d_mend) | They stand far apart on bare shingle: group them |
| decor:drychair | Chair on the mud | 0 | 9 | A river that left, told in objects (a6_d_buoy, a6_d_depthpost, a6_d_mend) | They stand far apart on bare shingle: group them |
| decor:buoy | Buoy on its side | 0 | 9 | A river that left, told in objects (a6_d_buoy, a6_d_depthpost, a6_d_mend) | They stand far apart on bare shingle: group them |
| decor:toyfleet | Toy boats | 0 | 9 | A river that left, told in objects (a6_d_buoy, a6_d_depthpost, a6_d_mend) | They stand far apart on bare shingle: group them |
| decor:armour | armour | 5.5 | 9 | Shops readable from the door (a6_Sr0, a6_Sr3) | nothing named |
| decor:banner | banner | 5.5 | 9 | Chapel and weather house (a6_r_chapel, a6_r_weather) | Statue is a plain grey figure |
| decor:barrel | barrel | 5.5 | 8.5 | p7a_d1/d2: bulging staves and iron bands, braced crate with a paper label, stitched and patched sack; all read at once | rounder outline on the sack and barrel (corners show close up) |
| decor:basket | basket | 5.5 | 7.5 | p7a_d1: nice handle, but the body is a smooth orange tub with one carved diamond; no weave | woven bands and a wicker rim |
| decor:bed | bed | 5.5 | 9 | Bright quilts, four true shapes (a6_Sr4, a6_Sr6) | nothing named |
| decor:bench | bench | 5.5 | 9 | Chunky, laid with real meals (a6_r_inn, a6_Sr5) | The round stool is everywhere: one more stool shape |
| decor:bigtree | bigtree | 7 | 9 | Bench round the oak, lanterns in the swing tree (a6_r_cottage, a6_d_swingoak, a6_d_windtree) | nothing named |
| decor:bones | bones | 5 | 8.5 | p7a_d1: horned skull, ribs and stacked long bones, good outline | a little earth or moss so they look left there |
| decor:bookcase | bookcase | 5.5 | 9 | Library, records, weather house (a6_Sr2, a6_c_records) | nothing named |
| decor:bookpile | bookpile | 5.5 | 9 | Library, records, weather house (a6_Sr2, a6_c_records) | nothing named |
| decor:boulder | boulder | 5.5 | 8 | p7a_d1: faceted rock with a leaf tuft and little stones | moss that hugs the rock; the leaf tuft sits on it like a hat |
| decor:bridge | bridge | 5.5 | 9 | Ruined waterworks with deck chairs under it (a6_low_gate, a6_d_gatecamp) | Bridge in the dry river is plain |
| decor:broom | broom | 5.5 | 8 | p7a_d1: bristles, red binding, thin shaft | thicker shaft: nearly vanishes at normal zoom |
| decor:bunting | bunting | 6.5 | 9 | Lively, all about wind (a6_west, a6_d_mend) | More sway |
| decor:bush | bush | 5.5 | 9 | Maze garden, High Town pots (a6_d_fountain, a6_d_rose) | Topiary balls are very plain |
| decor:candles | candles | 5.5 | 9 | Chapel and weather house (a6_r_chapel, a6_r_weather) | Statue is a plain grey figure |
| decor:cart | cart | 5.5 | 9 | Striped awnings make the squares (a6_town0, a6_nt_high) | nothing named |
| decor:chair | chair | 5.5 | 9 | Chunky, laid with real meals (a6_r_inn, a6_Sr5) | The round stool is everywhere: one more stool shape |
| decor:clock | clock | 6 | 9 | (a6_Sr0, a6_Sr2) | nothing named |
| decor:coil | coil | 5.5 | 8.5 | p7a_d1/d2: twisted strands show, whipped red end | less even layers |
| decor:column | column | 5.5 | 9 | Chapel and weather house (a6_r_chapel, a6_r_weather) | Statue is a plain grey figure |
| decor:counterlong | counterlong | 5.5 | 9 | Chunky, laid with real meals (a6_r_inn, a6_Sr5) | The round stool is everywhere: one more stool shape |
| decor:crane | crane | 7 | 9 | Quarry line and crane (a6_d_puddle, a6_quarry) | nothing named |
| decor:crate | crate | 5 | 8.5 | p7a_d1/d2: bulging staves and iron bands, braced crate with a paper label, stitched and patched sack; all read at once | rounder outline on the sack and barrel (corners show close up) |
| decor:crystalball | crystalball | 7 | 9 | Seen in place (a6_Sr1, a6_Sr4, a6_Sr5) | Shop boards are scribble when near |
| decor:crystals | crystals | 6.5 | 9 | They light the caves (a6_Sc2) | nothing named |
| decor:deadlog | deadlog | 5.5 | 9 | Bench round the oak, lanterns in the swing tree (a6_r_cottage, a6_d_swingoak, a6_d_windtree) | nothing named |
| decor:desk | desk | 5.5 | 9 | Library, records, weather house (a6_Sr2, a6_c_records) | nothing named |
| decor:dresser | dresser | 5.5 | 9 | Crisp and useful looking (a6_Sr3-Sr6) | nothing named |
| decor:fireplace | fireplace | 5.5 | 8 | p7a_d1: brick chimney, stone surround, wooden shelf | fire is three flat orange shards; make it soft and layered |
| decor:flower | flower | 5 | 9 | Maze garden, High Town pots (a6_d_fountain, a6_d_rose) | Topiary balls are very plain |
| decor:fountain | fountain | 6 | 9 | Lively, all about wind (a6_west, a6_d_mend) | More sway |
| decor:fpost | fpost | 5.5 | 6 | p7a_d1: one bare brown log with nothing on it | chamfered top, wire or rope marks, moss at the foot |
| decor:gatehouse | gatehouse | 7 | 8.5 | p7a_d1: twin blue spires, banners, portcullis teeth, gold crest; proper landmark | some age: ivy, darker foot, worn stones |
| decor:globe | globe | 7 | 9 | Library, records, weather house (a6_Sr2, a6_c_records) | nothing named |
| decor:handloom | handloom | 5.5 | 9 | Every trade has its own machine (a6_Sr5, a6_Sr7) | nothing named |
| decor:hanging | hanging | 5.5 | 9 | Chapel and weather house (a6_r_chapel, a6_r_weather) | Statue is a plain grey figure |
| decor:hatstand | hatstand | 5.5 | 9 | Crisp and useful looking (a6_Sr3-Sr6) | nothing named |
| decor:hay | hay | 5.5 | 9 | (a6_barley, a6_r_stables) | nothing named |
| decor:haystack | haystack | 5.5 | 9 | (a6_barley, a6_r_stables) | nothing named |
| decor:hedge | hedge | 5 | 9 | Maze garden, High Town pots (a6_d_fountain, a6_d_rose) | Topiary balls are very plain |
| decor:hurdle | hurdle | 5.5 | 8 | p7a_d1: uneven woven rails | brush weave between the rails |
| decor:kitefly | kitefly | 7 | 9 | Lively, all about wind (a6_west, a6_d_mend) | More sway |
| decor:ladderlean | ladderlean | 5.5 | 9 | (a6_Sr0, a6_Sr2) | nothing named |
| decor:lamp | lamp | 5.5 | 9 | Own bent-pole shape, good light pools (a6_nt_high) | Pole often stands across the hero |
| decor:longtable | longtable | 5.5 | 9 | Chunky, laid with real meals (a6_r_inn, a6_Sr5) | The round stool is everywhere: one more stool shape |
| decor:minecart | minecart | 5.5 | 9 | Quarry line and crane (a6_d_puddle, a6_quarry) | nothing named |
| decor:mushrooms | mushrooms | 6.5 | 9 | Bench round the oak, lanterns in the swing tree (a6_r_cottage, a6_d_swingoak, a6_d_windtree) | nothing named |
| decor:glowcaps | lampcaps in the woods | 5 | 7 | p7a_d1: turquoise caps are pretty, but the fern beside them is a flat card cut off in a straight line at the ground | round the fern off, add gills and a soft light pool |
| decor:cavepillar | stone pillar underground | 5 | 7.5 | p7a_d1: waisted stone column with a foot pool; top ends in a flat dark disc | blend the top into the roof, wet streaks |
| decor:highseat | council seat | - | 8.5 | p7a_d1: purple back with key emblem, brass knobs, stone step | fine |
| decor:lamprack | rack of ship’s lamps | - | 9 | p7a_d1: twelve lamps, some lit, all tagged; tells a story | glow from the lit ones on the shelf |
| decor:palletrack | warehouse racking | - | 8.5 | p7a_d1: sacks, barrels, tagged crates on two levels | break the exact repeat between the two shelves |
| decor:hoist | hoist | - | 8.5 | p7a_d1: pulley, rope tied off, hung crate | sway |
| decor:chalkring | chalk line round a crate | - | 7.5 | p7a_d1: broken chalk line, does its joke | smudges; too neat |
| decor:oldstump | old stump in the woods | 5 | 9 | p7a_d1: roots, shelf fungus, moss, hollow | nothing much |
| decor:nets | nets | 5.5 | 8 | p7a_d1: sagging net with red and white floats | thicker cord so it does not shimmer |
| decor:orrery | orrery | 7 | 9.5 | Each is a small story you want to walk up to (a6_Sr3, a6_Sr6, a6_d_strand, a6_d_windhorn, a6_d_kitebones) | nothing named |
| decor:papers | papers | 5.5 | 9 | Library, records, weather house (a6_Sr2, a6_c_records) | nothing named |
| decor:pew | pew | 5.5 | 9 | Chunky, laid with real meals (a6_r_inn, a6_Sr5) | The round stool is everywhere: one more stool shape |
| decor:plantpot | plantpot | 5.5 | 7.5 | p7a_d1: clear, but sharp dark blades like an agave made of paper | curved leaves, soil |
| decor:post | post | 5.5 | 6.5 | p7a_d1: bare lashed cross on a flat striped ring; reads like a grave | see obj:oldpost |
| decor:moorpost | Mooring post | - | 8.5 | p7a_d1: water marks, iron band, rope | wet green foot |
| decor:depositwall | Deposit boxes | - | 9 | Both banks (a6_r_bank, a6_c_vault) | nothing named |
| decor:grille | Iron bars | - | 9 | Both banks (a6_r_bank, a6_c_vault) | nothing named |
| decor:pillowcup | Pillow cupboard | - | 9 | Cradle rooms (a6_c_records, a6_c_kitchen, a6_c_green2) | nothing named |
| decor:welcome | Welcome table | - | 8.5 | p7a_d1: books, bun, note, flowers, runner | fine |
| decor:homedrawing | A drawing of home | - | 9 | Cradle rooms (a6_c_records, a6_c_kitchen, a6_c_green2) | nothing named |
| decor:rootbench | Sorrel’s bench | - | 9 | p7a_d2: bottles, roots, mortar, drawers, dropped leaves | nothing much |
| decor:hayloft | Hay loft | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:growthpost | Fenn doorframe | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:barometer | Barometer | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:tinycounter | Very small counter | - | 9 | Chunky, laid with real meals (a6_r_inn, a6_Sr5) | The round stool is everywhere: one more stool shape |
| decor:queuerope | Rope for the queue | - | 9 | Both banks (a6_r_bank, a6_c_vault) | nothing named |
| decor:pots | pots | 5.5 | 8.5 | p7a_d2: painted amphorae with dots | one chipped |
| decor:prop | prop | 5.5 | 7 | p7a_d2: three plain beams | wedges, lashings, a hung lamp |
| decor:rack | rack | 5.5 | 9 | Shops readable from the door (a6_Sr0, a6_Sr3) | nothing named |
| decor:rail | rail | 5.5 | 6.5 | p7a_d2: two bent planks, clean cut, all one brown | knots, split ends, nails |
| decor:rails | rails | 5.5 | 9 | Quarry line and crane (a6_d_puddle, a6_quarry) | nothing named |
| decor:rampart | rampart | 5.5 | 7.5 | p7a_d2: ivy leaves are separate green blobs stuck on | trailing ivy with stems |
| decor:reeds | reeds | 5.5 | 9 | Maze garden, High Town pots (a6_d_fountain, a6_d_rose) | Topiary balls are very plain |
| decor:ropecoil | ropecoil | 5.5 | 8.5 | p7a_d1/d2: twisted strands show, whipped red end | less even layers |
| decor:ropewalk | ropewalk | 5.5 | 9 | Every trade has its own machine (a6_Sr5, a6_Sr7) | nothing named |
| decor:ropewall | ropewall | 5.5 | 9 | Every trade has its own machine (a6_Sr5, a6_Sr7) | nothing named |
| decor:rowboat | rowboat | 5.5 | 6.5 | p7a_d2: brown trough with square ends, no planking, oar crosses it like a stick; next to the skiff it looks like another game | planks, ribs, curved bow, painted rim, bench |
| decor:rug | rug | 5.5 | 9 | Own woven pattern, colour fits each home (a6_Sr0-Sr5) | The diamond pattern repeats in nearly every house |
| decor:runner | runner | 5.5 | 9 | Own woven pattern, colour fits each home (a6_Sr0-Sr5) | The diamond pattern repeats in nearly every house |
| decor:sack | sack | 5 | 8.5 | p7a_d1/d2: bulging staves and iron bands, braced crate with a paper label, stitched and patched sack; all read at once | rounder outline on the sack and barrel (corners show close up) |
| decor:sawhorse | sawhorse | 5.5 | 7 | p7a_d2: red handle stands apart from the saw blade; saw floats on edge | join handle and blade, sit it in a half-cut plank |
| decor:scarecrow | scarecrow | 5.5 | 9 | (a6_barley, a6_r_stables) | nothing named |
| decor:scope | scope | 5.5 | 9 | (a6_Sr0, a6_Sr2) | nothing named |
| decor:scrolls | scrolls | 5.5 | 9 | Library, records, weather house (a6_Sr2, a6_c_records) | nothing named |
| decor:shelf | shelf | 5.5 | 9 | Library, records, weather house (a6_Sr2, a6_c_records) | nothing named |
| decor:sidetable | sidetable | 5.5 | 9 | Crisp and useful looking (a6_Sr3-Sr6) | nothing named |
| decor:sink | sink | 5.5 | 9 | Cradle rooms (a6_c_records, a6_c_kitchen, a6_c_green2) | nothing named |
| decor:skiff | skiff | 7 | 9 | p7a_d2: curved hull, painted strakes, furled sail, rigging | nothing much |
| decor:skymap | skymap | 7 | 9 | Library, records, weather house (a6_Sr2, a6_c_records) | nothing named |
| decor:stalagmite | stalagmite | 5 | 7.5 | p7a_d2: ringed cones with bead drips and a flat puddle | banding, wet shine |
| decor:statue | statue | 6 | 9 | Chapel and weather house (a6_r_chapel, a6_r_weather) | Statue is a plain grey figure |
| decor:stool | stool | 5.5 | 9 | Chunky, laid with real meals (a6_r_inn, a6_Sr5) | The round stool is everywhere: one more stool shape |
| decor:strawbits | strawbits | 5.5 | 9 | (a6_barley, a6_r_stables) | nothing named |
| decor:table | table | 5.5 | 9 | Chunky, laid with real meals (a6_r_inn, a6_Sr5) | The round stool is everywhere: one more stool shape |
| decor:target | target | 5.5 | 9 | Shops readable from the door (a6_Sr0, a6_Sr3) | nothing named |
| decor:topiary | topiary | 5.5 | 9 | Maze garden, High Town pots (a6_d_fountain, a6_d_rose) | Topiary balls are very plain |
| decor:torch | torch | 5.5 | 9 | They light the caves (a6_Sc2) | nothing named |
| decor:vat | vat | 5.5 | 9 | Every trade has its own machine (a6_Sr5, a6_Sr7) | nothing named |
| decor:vaultdoor | vaultdoor | 7 | 9 | Both banks (a6_r_bank, a6_c_vault) | nothing named |
| decor:veg | veg | 5.5 | 9 | Maze garden, High Town pots (a6_d_fountain, a6_d_rose) | Topiary balls are very plain |
| decor:wagon | wagon | 7 | 9 | Striped awnings make the squares (a6_town0, a6_nt_high) | nothing named |
| decor:wall | wall | 5.5 | 7 | p7a_d2: rough grey blocks, no accent or life | capstones, moss, a missing stone here and there |
| decor:walltower | walltower | 5.5 | 8.5 | p7a_d2: blue spire, battlement, banner | age |
| decor:washing | washing | 5.5 | 9 | Lively, all about wind (a6_west, a6_d_mend) | More sway |
| decor:washstand | washstand | 5.5 | 9 | Crisp and useful looking (a6_Sr3-Sr6) | nothing named |
| decor:weave | weave | 5.5 | 9 | p7a_d2: layered leaves, twisted roots, hollow; the best tree card work | trunk to leaf join is abrupt |
| decor:well | well | 5.5 | 9 | Lively, all about wind (a6_west, a6_d_mend) | More sway |
| decor:woodpile | woodpile | 5.5 | 9 | (a6_Sr0, a6_Sr2) | nothing named |
| decor:workbench | workbench | 5.5 | 8.5 | p7a_d2: vice, saw, shavings, tool shelf | fine |

### Other models (44)
**Theirs:** Each thing has an outline you know at once.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| decor:stump | stump | 7 | 9 | Bench round the oak, lanterns in the swing tree (a6_r_cottage, a6_d_swingoak, a6_d_windtree) | nothing named |
| decor:rockout | rockout | 7 | 7.5 | p7a_d2: smooth lumps with moss | layers and a crack |
| decor:trough | trough | 7 | 9 | (a6_Sr0, a6_Sr2) | nothing named |
| decor:hearth | hearth | 7 | 8 | p7a_d2/o1: great pot, ring of stones; flames are three hard orange shards | softer, layered flame with embers |
| decor:mirror | mirror | 7 | 9 | Crisp and useful looking (a6_Sr3-Sr6) | nothing named |
| decor:loom | loom | 7 | 9 | Every trade has its own machine (a6_Sr5, a6_Sr7) | nothing named |
| decor:millstone | millstone | 7 | 8.5 | p7a_d2/o1: grooved stones, flour, handle, tub | the flour dollops look like cream |
| decor:chest | chest | 7 | 9 | Both banks (a6_r_bank, a6_c_vault) | nothing named |
| decor:counter | counter | 7 | 9 | Chunky, laid with real meals (a6_r_inn, a6_Sr5) | The round stool is everywhere: one more stool shape |
| decor:lantern | lantern | 7 | 9 | Own bent-pole shape, good light pools (a6_nt_high) | Pole often stands across the hero |
| decor:board | board | 7 | 9 | Lively, all about wind (a6_west, a6_d_mend) | More sway |
| decor:vice | vice | 7 | 8.5 | p7a_d2: screw, handle, stump | fine |
| decor:humstone | humstone | 7 | 8 | p7a_d2/o1: purple slab with glowing ring; the ring is a flat sticker | carve the ring in, let light spill on the stone |
| decor:orderbook | orderbook | 7 | 9 | p7a_d2: turned stand, open pages, ribbon, quill | nothing much |
| decor:cauldron | cauldron | 7 | 9 | Seen in place (a6_Sr1, a6_Sr4, a6_Sr5) | Shop boards are scribble when near |
| decor:feast | feast | 7 | 7 | p7a_d2/o1: long table with two vases and one small plate; no feast on it | pies, jugs, bread, stools: it is called a feast |
| decor:tally | tally | 7 | 9 | p7a_d2/o2: board of bones and sticks in fives; original and clear | nothing much |
| decor:olddoor | olddoor | 7 | 7.5 | p7a_d2: iron-strapped trapdoor; from the side, a tray | stone frame, more height contrast |
| decor:watergate | watergate | 7 | 9 | Ruined waterworks with deck chairs under it (a6_low_gate, a6_d_gatecamp) | Bridge in the dry river is plain |
| decor:barricade | barricade | 7 | 8.5 | p7a_d3: CLOSED sign readable | fine |
| decor:grave | grave | 5 | 9 | p7a_d3/o2: carved wheel, moss, flowers; quiet and good | nothing much |
| decor:kitepole | kitepole | 7 | 9 | Lively, all about wind (a6_west, a6_d_mend) | More sway |
| decor:dummy | dummy | 7 | 9 | p7a_d3/o2: cross eyes, scowl, target, straw; funny | nothing much |
| decor:spread | spread | 7 | 8.5 | p7a_d3: patchwork rug with wares | fine |
| decor:tuft | tuft | 5 | 6.5 | p7a_d3: fat faceted blades, like a cut leek | thinner curved blades, colour fade at the tips |
| decor:cellhome | cellhome | 5 | 8.5 | p7a_d3: white shingles, window box, doormat, lit window | fine |
| decor:ladderdown | ladderdown | 5 | 8 | p7a_d3/o2: stone kerb and dark hole read well | hole is a flat navy square; fade it |
| decor:ladderup | ladderup | 7 | 6.5 | p7a_d3/o2: a thin plain ladder and nothing else | something to lean on, daylight from above, frayed lashings |
| decor:hoard | hoard | 7 | 8 | p7a_d3: purple chest, brass straps, big lock | studs, scratches; brass is flat yellow |
| decor:hoardopen | hoardopen | 7 | 9 | p7a_d3: heaped coin, goblet, gems; feels like a win | sparkle |
| decor:mural | mural | 7 | 8 | p7a_d3/o2: falling people, red one on a ladder, SORRY scratched below; strong idea, but the sky is loose blue rectangles | paint strokes in place of rectangles |
| decor:stall | stall | 7 | 9 | Striped awnings make the squares (a6_town0, a6_nt_high) | nothing named |
| decor:stallveg | stallveg | 7 | 9 | Striped awnings make the squares (a6_town0, a6_nt_high) | nothing named |
| decor:stallcloth | stallcloth | 7 | 9 | Striped awnings make the squares (a6_town0, a6_nt_high) | nothing named |
| decor:stallfish | stallfish | 7 | 9 | Striped awnings make the squares (a6_town0, a6_nt_high) | nothing named |
| decor:stallgem | stallgem | 7 | 9 | Striped awnings make the squares (a6_town0, a6_nt_high) | nothing named |
| decor:stallpie | stallpie | 7 | 9 | Striped awnings make the squares (a6_town0, a6_nt_high) | nothing named |
| decor:stallflower | stallflower | 7 | 9 | Striped awnings make the squares (a6_town0, a6_nt_high) | nothing named |
| decor:stallrope | stallrope | 7 | 9 | Striped awnings make the squares (a6_town0, a6_nt_high) | nothing named |
| decor:stallsmoke | stallsmoke | 7 | 9 | Striped awnings make the squares (a6_town0, a6_nt_high) | nothing named |
| decor:stores | stores | 7 | 8.5 | p7a_d3: striped awning, cloth, goods | fuller table |
| decor:circle | circle | 7 | 8 | p7a_d3/o2: white and gold dais with glowing disc | markings too thin to read; carve them bigger |
| decor:greatvane | greatvane | 7 | 9 | High Town plaza (a6_d_rose, a6_d_dent) | nothing named |
| decor:exhibit | exhibit | 7 | 9 | (a6_Sr0, a6_Sr2) | nothing named |
| decor:windsock | Windsock | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:readtable | Reading table | - | 9 | Library, records, weather house (a6_Sr2, a6_c_records) | nothing named |
| decor:raingauge | Rain gauge | - | 9 | (a6_Sr0, a6_Sr2) | nothing named |
| decor:shipwheel | Ship’s wheel | - | 9.5 | Each is a small story you want to walk up to (a6_Sr3, a6_Sr6, a6_d_strand, a6_d_windhorn, a6_d_kitebones) | nothing named |
| decor:figurehead | Figurehead | - | 9.5 | Each is a small story you want to walk up to (a6_Sr3, a6_Sr6, a6_d_strand, a6_d_windhorn, a6_d_kitebones) | nothing named |
| decor:hammock | Hammock | - | 9.5 | Each is a small story you want to walk up to (a6_Sr3, a6_Sr6, a6_d_strand, a6_d_windhorn, a6_d_kitebones) | nothing named |
| decor:dentrow | Dented helmets | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:scales | Scales | - | 9 | Both banks (a6_r_bank, a6_c_vault) | nothing named |
| decor:clockwall | Clocks | - | 9.5 | Each is a small story you want to walk up to (a6_Sr3, a6_Sr6, a6_d_strand, a6_d_windhorn, a6_d_kitebones) | nothing named |
| decor:gears | Gears | - | 7 | p7a_d3: flat plates in plain orange and yellow, toy-like | metal shine, spokes, bevels |
| decor:umbrellas | Umbrella stand | - | 9 | (a6_Sr0, a6_Sr2) | nothing named |
| decor:marbles | Marbles | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:scarf | Scarf | - | 9.5 | Each is a small story you want to walk up to (a6_Sr3, a6_Sr6, a6_d_strand, a6_d_windhorn, a6_d_kitebones) | nothing named |
| decor:rainjars | Jars of rain | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:birdcage | Birdcage | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:tinytown | A very small Stillwind | - | 9.5 | Each is a small story you want to walk up to (a6_Sr3, a6_Sr6, a6_d_strand, a6_d_windhorn, a6_d_kitebones) | nothing named |
| decor:cake | Cake | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:bunk | Bunk | - | 9 | Bright quilts, four true shapes (a6_Sr4, a6_Sr6) | nothing named |
| decor:coatpegs | Coat pegs | - | 9 | Crisp and useful looking (a6_Sr3-Sr6) | nothing named |
| decor:dipping | Candle rack | - | 9 | Every trade has its own machine (a6_Sr5, a6_Sr7) | nothing named |
| decor:seedtrays | Seed trays | - | 9 | Seen in place (a6_Sr1, a6_Sr4, a6_Sr5) | Shop boards are scribble when near |
| decor:potswan | Hedge in a pot | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:bigcrate | Chained crate | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:sheeted | Something under a sheet | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:kegs | Kegs | - | 9 | Seen in place (a6_Sr1, a6_Sr4, a6_Sr5) | Shop boards are scribble when near |
| decor:bigfish | A very big fish | - | 9 | Seen in place (a6_Sr1, a6_Sr4, a6_Sr5) | Shop boards are scribble when near |
| decor:ingots | Bars | - | 8 | p7a_d3: clean stack of two metals | stamps, shine |
| decor:dyelines | Dyed cloth | - | 9 | Every trade has its own machine (a6_Sr5, a6_Sr7) | nothing named |
| decor:netloom | Net | - | 9 | Every trade has its own machine (a6_Sr5, a6_Sr7) | nothing named |
| decor:boatbed | Boat bed | - | 9.5 | Each is a small story you want to walk up to (a6_Sr3, a6_Sr6, a6_d_strand, a6_d_windhorn, a6_d_kitebones) | nothing named |
| decor:shells | Shells | - | 8.5 | p7a_d3: many kinds of shell | fine |
| decor:lobsterpot | Lobster pot | - | 9 | Seen in place (a6_Sr1, a6_Sr4, a6_Sr5) | Shop boards are scribble when near |
| decor:chalkline | Chalk line | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:pigbasket | Pig | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:hens | Hens | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:pocketcoat | Coat of pockets | - | 9.5 | Each is a small story you want to walk up to (a6_Sr3, a6_Sr6, a6_d_strand, a6_d_windhorn, a6_d_kitebones) | nothing named |
| decor:kiterack | Kites | - | 9 | Every trade has its own machine (a6_Sr5, a6_Sr7) | nothing named |
| decor:kiteframe | Unfinished kite | - | 9 | Every trade has its own machine (a6_Sr5, a6_Sr7) | nothing named |
| decor:steamers | Steamers | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:skittles | Skittle alley | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:saddles | Saddles | - | 9 | (a6_barley, a6_r_stables) | nothing named |
| decor:hides | Hides | - | 9 | Every trade has its own machine (a6_Sr5, a6_Sr7) | nothing named |
| decor:breadrack | Bread | - | 9 | Seen in place (a6_Sr1, a6_Sr4, a6_Sr5) | Shop boards are scribble when near |
| decor:fruitladder | Picking ladder | - | 9 | (a6_d_press, a6_d_beehive) | Bees |
| decor:fruitcrate | Crate of pears | - | 9 | (a6_d_press, a6_d_beehive) | Bees |
| decor:fruitpress | Cider press | - | 9 | (a6_d_press, a6_d_beehive) | Bees |
| decor:beehive | Beehive | - | 9 | (a6_d_press, a6_d_beehive) | Bees |
| decor:maptable | Table of maps | - | 9 | Library, records, weather house (a6_Sr2, a6_c_records) | nothing named |
| decor:bridgemodel | Model bridge | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:parcels | Parcels | - | 8 | p7a_d3: tied boxes; all plain card | string bows, labels, one squashed |
| decor:easel | Painting | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:faces | Vegetables on cushions | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:bootrow | Boots | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:stationwall | Weather station walls | 0 | 9 | Ring stone; a bed and desk with no house (a6_d_singstone, a6_d_station) | nothing named |
| decor:stationmast | Weather station mast | 0 | 9 | Ring stone; a bed and desk with no house (a6_d_singstone, a6_d_station) | nothing named |
| decor:stationbed | The keeper’s bed | 0 | 9 | Ring stone; a bed and desk with no house (a6_d_singstone, a6_d_station) | nothing named |
| decor:stationdesk | The keeper’s desk | 0 | 9 | Ring stone; a bed and desk with no house (a6_d_singstone, a6_d_station) | nothing named |
| decor:tavtable | Tavern table | - | 9 | Chunky, laid with real meals (a6_r_inn, a6_Sr5) | The round stool is everywhere: one more stool shape |
| decor:settle | Settle | - | 9 | Chunky, laid with real meals (a6_r_inn, a6_Sr5) | The round stool is everywhere: one more stool shape |
| decor:bellows | Bellows | - | 8.5 | p7a_d3: folds, nozzle, frame | fine |
| decor:coalheap | Coal heap | - | 8 | p7a_d3: faceted lumps with a shovel handle; the blade is hidden so it reads as a stick | show the blade |
| decor:quench | Quenching trough | - | 8 | p7a_d3: sword in a barrel | visible water and steam |
| decor:manger | Manger | - | 9 | (a6_barley, a6_r_stables) | nothing named |
| decor:cardtable | Card table | - | 9 | Seen in place (a6_Sr1, a6_Sr4, a6_Sr5) | Shop boards are scribble when near |
| decor:footlocker | Footlocker | - | 9 | Crisp and useful looking (a6_Sr3-Sr6) | nothing named |
| decor:cargo | Cargo | - | 8.5 | p7a_d3: arrow marks, one upside down: good joke | fine |
| decor:bladewall | Wall of blades | - | 9 | Shops readable from the door (a6_Sr0, a6_Sr3) | nothing named |
| decor:cookery | Worktop | - | 9 | p7a_d3: hung pans, bowl, jar, carrot on board | the pan rail floats with nothing holding it |
| decor:larder | Onions and herbs | - | 9 | Crisp and useful looking (a6_Sr3-Sr6) | nothing named |
| decor:chopblock | Chopping block | - | 9 | p7a_d3: pumpkin, cleaver, hams | nothing much |
| decor:piebench | Pies, cooling | - | 9 | Cradle rooms (a6_c_records, a6_c_kitchen, a6_c_green2) | nothing named |
| decor:facewall | Faces | - | 9 | Cradle rooms (a6_c_records, a6_c_kitchen, a6_c_green2) | nothing named |
| decor:cardindex | Little drawers | - | 9 | Library, records, weather house (a6_Sr2, a6_c_records) | nothing named |
| decor:lectern | The big book | - | 9 | Library, records, weather house (a6_Sr2, a6_c_records) | nothing named |
| decor:spears | Spears | - | 9 | Shops readable from the door (a6_Sr0, a6_Sr3) | nothing named |
| decor:cot | Iron bed | - | 9 | Bright quilts, four true shapes (a6_Sr4, a6_Sr6) | nothing named |
| decor:stove | Stove | - | 8.5 | p7a_d3: kettle, pipe, grate glow | fine |
| decor:supper | Table for two | - | 9 | Chunky, laid with real meals (a6_r_inn, a6_Sr5) | The round stool is everywhere: one more stool shape |
| decor:windrose | The Wind Garden | - | 9 | High Town plaza (a6_d_rose, a6_d_dent) | nothing named |
| decor:firstdent | The First Dent | - | 9 | High Town plaza (a6_d_rose, a6_d_dent) | nothing named |
| decor:handles | Barrel of handles | - | 8 | p7a_d4: clear | show one finished tool among them |
| decor:kitemast | The Mast | - | 9 | Lively, all about wind (a6_west, a6_d_mend) | More sway |
| decor:trunk | Trunk | - | 9 | Crisp and useful looking (a6_Sr3-Sr6) | nothing named |
| decor:boxbed | Box bed | - | 9 | Bright quilts, four true shapes (a6_Sr4, a6_Sr6) | nothing named |
| decor:gallery | Pictures | - | 9 | Crisp and useful looking (a6_Sr3-Sr6) | nothing named |
| decor:spinwheel | Spinning wheel | - | 9 | Crisp and useful looking (a6_Sr3-Sr6) | nothing named |
| decor:armchair | Armchair | - | 9 | Chunky, laid with real meals (a6_r_inn, a6_Sr5) | The round stool is everywhere: one more stool shape |
| decor:bigbed | Bed for two | - | 9 | Bright quilts, four true shapes (a6_Sr4, a6_Sr6) | nothing named |
| decor:foldscreen | Folding screen | - | 9 | Crisp and useful looking (a6_Sr3-Sr6) | nothing named |
| decor:tub | Tin bath | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:toolwall | Wall of tools | - | 9 | Shops readable from the door (a6_Sr0, a6_Sr3) | nothing named |
| decor:showcase | Glass case | - | 9 | Shops readable from the door (a6_Sr0, a6_Sr3) | nothing named |
| decor:mannequin | Tailor’s dummy | - | 9 | Shops readable from the door (a6_Sr0, a6_Sr3) | nothing named |
| decor:bowwall | Bows on pegs | - | 9 | Shops readable from the door (a6_Sr0, a6_Sr3) | nothing named |
| decor:arrowtub | Tub of arrows | - | 9 | Shops readable from the door (a6_Sr0, a6_Sr3) | nothing named |
| decor:herbline | Drying herbs | - | 9 | Seen in place (a6_Sr1, a6_Sr4, a6_Sr5) | Shop boards are scribble when near |
| decor:candletable | Lit candles | - | 9 | Chapel and weather house (a6_r_chapel, a6_r_weather) | Statue is a plain grey figure |
| decor:marrow | Prize marrow | - | 9 | Read at a glance in their rooms (a6_Sr1-Sr7) | A few could move or react when tapped |
| decor:menuboard | Menu | - | 9 | Seen in place (a6_Sr1, a6_Sr4, a6_Sr5) | Shop boards are scribble when near |
| decor:fryers | Fryers | - | 8.5 | p7a_d4: hood, baskets, chips in oil | steam |
| decor:tanframe | Stretched hide | - | 9 | Every trade has its own machine (a6_Sr5, a6_Sr7) | nothing named |
| decor:tanvat | Tanning vat | - | 9 | Every trade has its own machine (a6_Sr5, a6_Sr7) | nothing named |
| decor:oven | The second oven | - | 7.5 | p7a_d4: lovely brick dome, but the black mouth hangs below the arch as a spike | trim the mouth to the arch |
| decor:dough | Rising dough | - | 9 | Seen in place (a6_Sr1, a6_Sr4, a6_Sr5) | Shop boards are scribble when near |
| decor:aqueduct | Old waterway | - | 9 | Ruined waterworks with deck chairs under it (a6_low_gate, a6_d_gatecamp) | Bridge in the dry river is plain |
| decor:deadwheel | Water wheel | - | 9 | Ruined waterworks with deck chairs under it (a6_low_gate, a6_d_gatecamp) | Bridge in the dry river is plain |
| decor:gatecamp | Waiting place | - | 9 | Ruined waterworks with deck chairs under it (a6_low_gate, a6_d_gatecamp) | Bridge in the dry river is plain |
| decor:crookgate | Crooked gate | - | 9 | The patch looks wrong in the right way (a6_d_boss, a6_d_patchgate) | nothing named |
| decor:deadbed | Old bed | - | 9 | The patch looks wrong in the right way (a6_d_boss, a6_d_patchgate) | nothing named |
| decor:coldframe | Cold frame | - | 9 | Maze garden, High Town pots (a6_d_fountain, a6_d_rose) | Topiary balls are very plain |
| decor:crowrail | Crows on a rail | - | 9 | The patch looks wrong in the right way (a6_d_boss, a6_d_patchgate) | nothing named |
| decor:kitebones | The Old Lady | - | 9.5 | Each is a small story you want to walk up to (a6_Sr3, a6_Sr6, a6_d_strand, a6_d_windhorn, a6_d_kitebones) | nothing named |
| decor:singstone | Singing stone | - | 9 | Ring stone; a bed and desk with no house (a6_d_singstone, a6_d_station) | nothing named |
| decor:windtree | Leaning tree | - | 9 | Bench round the oak, lanterns in the swing tree (a6_r_cottage, a6_d_swingoak, a6_d_windtree) | nothing named |
| decor:wagonway | Wagon way | - | 9 | Quarry line and crane (a6_d_puddle, a6_quarry) | nothing named |
| decor:puddle | Puddle | - | 7 | p7a_d4: hard rings of flat blue | sky shine, ripple |
| decor:rubble | Rubble | - | 6.5 | p7a_d4: a few grey boxes | broken edges, dust, a plank |
| decor:chalkheap | Chalk | - | 6.5 | p7a_d4: cream mound with knobs, looks like a pudding | sharp broken blocks, white dust ring |
| decor:flints | Flints | - | 6.5 | p7a_d4: cream lumps with black spots, like eggs | glassy black broken faces, sharp edges |
| decor:mendboat | The Nearly | - | 9 | A river that left, told in objects (a6_d_buoy, a6_d_depthpost, a6_d_mend) | They stand far apart on bare shingle: group them |
| decor:strandbarge | The Patience | - | 9.5 | Each is a small story you want to walk up to (a6_Sr3, a6_Sr6, a6_d_strand, a6_d_windhorn, a6_d_kitebones) | nothing named |
| decor:swingoak | Sorrel’s oak | - | 9 | Bench round the oak, lanterns in the swing tree (a6_r_cottage, a6_d_swingoak, a6_d_windtree) | nothing named |
| decor:cutface | Cut stone | - | 8.5 | p7a_d4: ledges, tool grooves, hanging green | fine |
| decor:spoil | Spoil heap | - | 7 | p7a_d4: the same mound as the chalk with round pebbles | show it as dug earth, with a barrow |
| decor:blockstack | Dressed stone | - | 9 | Quarry line and crane (a6_d_puddle, a6_quarry) | nothing named |
| decor:windhorn | The Ear | - | 9.5 | Each is a small story you want to walk up to (a6_Sr3, a6_Sr6, a6_d_strand, a6_d_windhorn, a6_d_kitebones) | nothing named |

### Things you can use (80)
**Theirs:** Same.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| obj:whitebeam | Whitebeam | 7 | 9 | Different crowns and trunks (a6_low_heath, a6_nt_woods, a6_W) | nothing named |
| obj:galeash | Gale ash | 7 | 9 | Different crowns and trunks (a6_low_heath, a6_nt_woods, a6_W) | nothing named |
| obj:swaybough | Swaybough | 8 | 9 | Different crowns and trunks (a6_low_heath, a6_nt_woods, a6_W) | nothing named |
| obj:hornbeam | Hornbeam | 7 | 9 | Different crowns and trunks (a6_low_heath, a6_nt_woods, a6_W) | nothing named |
| obj:copperleaf | Copperleaf | 7 | 9 | Copper cone and blue weeping crown, unmistakable even at night (a6_nt_woods) | nothing named |
| obj:thunderoak | Thunder oak | 7 | 9 | Different crowns and trunks (a6_low_heath, a6_nt_woods, a6_W) | nothing named |
| obj:skyroot | Skyroot | 7 | 9 | Copper cone and blue weeping crown, unmistakable even at night (a6_nt_woods) | nothing named |
| obj:ruddle_rock | Ruddle rock | 7 | 9.5 | Hot lumps, gold shards, violet spikes, ink columns, a pale blue blade: best ore set I have seen at this size (a6_d_puddle, a6_d_skyrock) | nothing named |
| obj:kite_rock | Kitestone rock | 7 | 9.5 | Hot lumps, gold shards, violet spikes, ink columns, a pale blue blade: best ore set I have seen at this size (a6_d_puddle, a6_d_skyrock) | nothing named |
| obj:grey_rock | Greyvane rock | 7 | 9.5 | Hot lumps, gold shards, violet spikes, ink columns, a pale blue blade: best ore set I have seen at this size (a6_d_puddle, a6_d_skyrock) | nothing named |
| obj:hum_rock | Hum quartz rock | 8 | 9.5 | Hot lumps, gold shards, violet spikes, ink columns, a pale blue blade: best ore set I have seen at this size (a6_d_puddle, a6_d_skyrock) | nothing named |
| obj:salt_rock | Cloudsalt rock | 7 | 9.5 | Hot lumps, gold shards, violet spikes, ink columns, a pale blue blade: best ore set I have seen at this size (a6_d_puddle, a6_d_skyrock) | nothing named |
| obj:hush_rock | Hushmetal rock | 7 | 9.5 | Hot lumps, gold shards, violet spikes, ink columns, a pale blue blade: best ore set I have seen at this size (a6_d_puddle, a6_d_skyrock) | nothing named |
| obj:sky_rock | Skyglass rock | 7 | 9.5 | Hot lumps, gold shards, violet spikes, ink columns, a pale blue blade: best ore set I have seen at this size (a6_d_puddle, a6_d_skyrock) | nothing named |
| obj:bellmint_p | Bellmint | 7 | 9 | p7a_o1: pink bells on arching stems | nothing much |
| obj:nettle_p | Stoutnettle | 7 | 8 | p7a_o1: toothed leaves, buds; thin | denser at normal zoom |
| obj:dream_p | Dream parsley | 7 | 9 | obj1: the same plant but for the spots, which is exactly the puzzle | spots must survive on a phone; a little larger |
| obj:liar_p | Dream parsley? | 7 | 9 | obj1: the same plant but for the spots, which is exactly the puzzle | spots must survive on a phone; a little larger |
| obj:honey_p | Honeybulb | 7 | 9 | p7a_o1: golden bulbs with bees; unique | nothing much |
| obj:dusk_p | Duskberry bush | 7 | 8.5 | p7a_o1: big leaves, shiny berries | more berries |
| obj:wind_p | Windwort | 7 | 8 | p7a_o1: bent by wind; good idea, thin | thicker heads |
| obj:lily_p | Sorrow lily | 7 | 9 | p7a_o1: drooping bells dropping tears | nothing much |
| obj:moss_p | Starmoss | 7 | 7.5 | p7a_o1: blue pebbles with pins; not moss | soft fuzzy cushions, glow |
| obj:vine_p | Creeping vine | 7 | 7 | p7a_o1: a scribble of stem with one loose tendril | leaves, a curl that reads |
| obj:sprat_f | Pond sprats | 7 | 7.5 | p7a_b5: rings and glints on a lovely pond; fish hard to see | show two or three fish turning just under the surface |
| obj:minnow_f | Wisp minnows | 7 | 6.5 | p7a_fs1-3, p7a_sky5: every kind is the same white disc with a pale smudge; only the round badge tells them apart; badges and names pile up at the jetty (p7a_c1); from low down the discs hang in mid-air against the cliff | own look per spot: skate shadow, glowing eel, leaping pike, silver moonfin; hide all but the nearest names; seat the discs in the cloud |
| obj:herring_f | Drift herring | 7 | 6.5 | p7a_fs1-3, p7a_sky5: every kind is the same white disc with a pale smudge; only the round badge tells them apart; badges and names pile up at the jetty (p7a_c1); from low down the discs hang in mid-air against the cliff | own look per spot: skate shadow, glowing eel, leaping pike, silver moonfin; hide all but the nearest names; seat the discs in the cloud |
| obj:skate_f | Cloud skate | 7 | 6.5 | p7a_fs1-3, p7a_sky5: every kind is the same white disc with a pale smudge; only the round badge tells them apart; badges and names pile up at the jetty (p7a_c1); from low down the discs hang in mid-air against the cliff | own look per spot: skate shadow, glowing eel, leaping pike, silver moonfin; hide all but the nearest names; seat the discs in the cloud |
| obj:eel_f | Lantern eels | 7 | 6.5 | p7a_fs1-3, p7a_sky5: every kind is the same white disc with a pale smudge; only the round badge tells them apart; badges and names pile up at the jetty (p7a_c1); from low down the discs hang in mid-air against the cliff | own look per spot: skate shadow, glowing eel, leaping pike, silver moonfin; hide all but the nearest names; seat the discs in the cloud |
| obj:pike_f | Gale pike | 7 | 6.5 | p7a_fs1-3, p7a_sky5: every kind is the same white disc with a pale smudge; only the round badge tells them apart; badges and names pile up at the jetty (p7a_c1); from low down the discs hang in mid-air against the cliff | own look per spot: skate shadow, glowing eel, leaping pike, silver moonfin; hide all but the nearest names; seat the discs in the cloud |
| obj:moonfin_f | Moonfin | 7 | 6.5 | p7a_fs1-3, p7a_sky5: every kind is the same white disc with a pale smudge; only the round badge tells them apart; badges and names pile up at the jetty (p7a_c1); from low down the discs hang in mid-air against the cliff | own look per spot: skate shadow, glowing eel, leaping pike, silver moonfin; hide all but the nearest names; seat the discs in the cloud |
| obj:furnace | Furnace | 6.5 | 9 | (a6_r_smithy) | Furnace mouth is dull by day |
| obj:anvil | Anvil | 6.5 | 9 | (a6_r_smithy) | Furnace mouth is dull by day |
| obj:trough | Quenching trough | 6.5 | 9 | (a6_r_smithy) | Furnace mouth is dull by day |
| obj:hearth | Hearth | 6.5 | 8 | p7a_d2/o1: great pot, ring of stones; flames are three hard orange shards | softer, layered flame with embers |
| obj:loom | Binding loom | 6.5 | 9 | (a6_r_clothes, a6_r_bank) | Books on the floor look like small coloured slabs |
| obj:millstone | Millstone | 6.5 | 8.5 | p7a_d2/o1: grooved stones, flour, handle, tub | the flour dollops look like cream |
| obj:bankbox | Bank chest | 6.5 | 9 | (a6_r_clothes, a6_r_bank) | Books on the floor look like small coloured slabs |
| obj:counter | Counter | 6.5 | 9 | (a6_r_clothes, a6_r_bank) | Books on the floor look like small coloured slabs |
| obj:lantern | Lantern Stone | 7.5 | 8.5 | p7a_o1: roofed shrine with lamp and ivy | brighter lamp by day |
| obj:mirror | Tall mirror | 6.5 | 9 | (a6_r_clothes, a6_r_bank) | Books on the floor look like small coloured slabs |
| obj:sign | Signpost | 6.5 | 8.5 | p7a_o1: arrow board, stones at foot | fine |
| obj:windarm | Windmill arm | 6.5 | 9 | (a6_mill) | nothing named |
| obj:vice | Bending post | 6.5 | 9 | (a6_r_smithy) | Furnace mouth is dull by day |
| obj:humstone | Humming stone | 6.5 | 8 | p7a_d2/o1: purple slab with glowing ring; the ring is a flat sticker | carve the ring in, let light spill on the stone |
| obj:seam | Sealed seam | 6.5 | 7.5 | p7a_o1: wall with three purple lines; lines look drawn on | light leaking from real cracks |
| obj:orderbook | Order book | 5.5 | 9 | (a6_r_clothes, a6_r_bank) | Books on the floor look like small coloured slabs |
| obj:cauldron | Sorrel’s cauldron | 6.5 | 9 | p7a_o1: green soup, ladle, rings, fire | nothing much |
| obj:feast | Feast table | 6.5 | 7 | p7a_d2/o1: long table with two vases and one small plate; no feast on it | pies, jugs, bread, stools: it is called a feast |
| obj:noticeboard | Noticeboard | 6.5 | 9 | p7a_o1: roofed board, pinned papers with seals | nothing much |
| obj:tally | Tally wall | 5.5 | 9 | p7a_d2/o2: board of bones and sticks in fives; original and clear | nothing much |
| obj:celldoor | The old cell door | 7.5 | 9 | Second and third looks are clues (story critic 3) | - |
| obj:watergate | The Water Gate | 6.5 | 9 | Blue planks, gold straps, ring seal (a6_low_gate) | Let us meet it from the front |
| obj:barricade | Road barricade | 6.5 | 9 | Second and third looks are clues (story critic 3) | - |
| obj:arrivals | Book of arrivals | 5.5 | 9 | Second and third looks are clues (story critic 3) | - |
| obj:grave | Small stone | 6.5 | 9 | p7a_d3/o2: carved wheel, moss, flowers; quiet and good | nothing much |
| obj:kitepole | Kite pole | 6.5 | 8.5 | p7a_o2: red and white kite with bow tail | flutter |
| obj:scratches | Scratched names | 5.5 | 9 | Second and third looks are clues (story critic 3) | - |
| obj:portal | Council circle | 6.5 | 8 | p7a_d3/o2: white and gold dais with glowing disc | markings too thin to read; carve them bigger |
| obj:stall_veg | Vegetable stall | 6.5 | 9 | Tell goods by colour from far off (a6_far_town, a6_far_high) | nothing named |
| obj:stall | Bread stall | 6.5 | 9 | Tell goods by colour from far off (a6_far_town, a6_far_high) | nothing named |
| obj:stall_cloth | Cloth stall | 6.5 | 9 | Tell goods by colour from far off (a6_far_town, a6_far_high) | nothing named |
| obj:stall_fish | Fish stall | 6.5 | 9 | Tell goods by colour from far off (a6_far_town, a6_far_high) | nothing named |
| obj:stall_gem | Charm stall | 6.5 | 9 | Tell goods by colour from far off (a6_far_town, a6_far_high) | nothing named |
| obj:stall_pie | Pie stall | 6.5 | 9 | Tell goods by colour from far off (a6_far_town, a6_far_high) | nothing named |
| obj:stall_flower | Flower stall | 6.5 | 9 | Tell goods by colour from far off (a6_far_town, a6_far_high) | nothing named |
| obj:stall_rope | Rope stall | 6.5 | 9 | Tell goods by colour from far off (a6_far_town, a6_far_high) | nothing named |
| obj:stall_smoke | Smoked fish stall | 6.5 | 9 | Tell goods by colour from far off (a6_far_town, a6_far_high) | nothing named |
| obj:vane | The Great Vane | 7.5 | 9 | The town's best landmark (a6_high) | See-through when it hides you |
| obj:exhibit | Glass case | 6.5 | 8 | p7a_o2: spoons on green cloth; no sign of glass | a glass sheen |
| obj:ledger | Open book | 5.5 | 9 | (a6_r_clothes, a6_r_bank) | Books on the floor look like small coloured slabs |
| obj:stores | Pim’s stores | 6.5 | 9 | Second and third looks are clues (story critic 3) | - |
| obj:altar | Altar | 6.5 | 8.5 | p7a_o2: star cloth, gold cup, candles | candle flames are solid cones |
| obj:mural | Old painting | 6.5 | 8 | p7a_d3/o2: falling people, red one on a ladder, SORRY scratched below; strong idea, but the sky is loose blue rectangles | paint strokes in place of rectangles |
| obj:hoard | River chest | 6.5 | 9 | Second and third looks are clues (story critic 3) | - |
| obj:gate | Gate | 6.5 | 8.5 | p7a_o2: braced gate, hinges, caps | fine |
| obj:ladder_down | Ladder | 6.5 | 8 | p7a_d3/o2: stone kerb and dark hole read well | hole is a flat navy square; fade it |
| obj:ladder_up | Ladder | 6.5 | 6.5 | p7a_d3/o2: a thin plain ladder and nothing else | something to lean on, daylight from above, frayed lashings |
| obj:range | Kitchen range | 6.5 | 8 | p7a_o2: stepped brick range with pan; embers are balls | real coals and flame |
| obj:dummy | Straw dummy | 6.5 | 9 | p7a_d3/o2: cross eyes, scowl, target, straw; funny | nothing much |
| obj:pear_tree | Pear tree | - | 9 | White trunk, yellow pears (a6_d_press) | nothing named |
| obj:oldpost | The empty post | - | 6.5 | p7a_o2: bare cross of wood on a flat ring; reads as a grave, not a missing scarecrow | straw at the foot, a dropped hat, a coat peg |
| obj:book | Something to read | - | 9 | (a6_r_clothes, a6_r_bank) | Books on the floor look like small coloured slabs |
| obj:odd_grate | Iron grating | - | 8 | p7a_o2: round stone kerb, bars | depth and drip below |
| obj:odd_warmbench | Bench | - | 9 | "Then somebody else in there kicks it." (story critic 3) | - |
| obj:odd_two | Brass plate | - | 9 | "Then somebody else in there kicks it." (story critic 3) | - |
| obj:odd_lump | Lump under a blanket | - | 9 | obj2: tartan over something dark, the new candle, the leaning tree; each asks a question | the lump shows more metal than blanket |
| obj:odd_candle | Candle | - | 9 | obj2: tartan over something dark, the new candle, the leaning tree; each asks a question | the lump shows more metal than blanket |
| obj:odd_pear | Leaning pear tree | - | 9 | obj2: tartan over something dark, the new candle, the leaning tree; each asks a question | the lump shows more metal than blanket |
| obj:odd_mabels | Hedge, clipped | - | 9 | "Then somebody else in there kicks it." (story critic 3) | - |
| obj:odd_handgap | Gap in the woven wall | - | 9 | "Then somebody else in there kicks it." (story critic 3) | - |
| obj:odd_holechair | A chair | - | 9 | "Then somebody else in there kicks it." (story critic 3) | - |
| obj:odd_smalldoor | Very small door | - | 9 | "Then somebody else in there kicks it." (story critic 3) | - |
| obj:odd_ring | The bench in Wilmot's ring of trees | - | 8.5 | Seen in the game: a ring of trees round a bench; he only ever says "Nettles" | a fresh reviewer has not seen it |
| obj:odd_boots | A pair of landing boots behind the flour | - | 8.5 | Seen in the game: landing boots tucked behind the flour sacks in the bakery | a fresh reviewer has not seen it |
| obj:odd_sleeve | One sleeve under a sheet | - | 8.5 | Seen in the game, in the tailor's shop | a fresh reviewer has not seen it |
| obj:odd_hoofs | Hoofprints on top of the Downs | - | 8.5 | Seen in the game: five prints on the bare top of the hill; the last one goes up | a fresh reviewer has not seen it |
| obj:odd_peg | Peg with a string | - | 8.5 | Seen in the game: a peg and its string running off across the chalk kite | a fresh reviewer has not seen it |
| obj:odd_bandage | Tree with a bandage | - | 8.5 | Seen in the game: a pale tree by the pond in the woods, with a white bow round the trunk | a fresh reviewer has not seen it |
| obj:odd_toadstools | Row of toadstools | - | 8.5 | Seen in the game: six colours in a row among the leaves, each with a label | a fresh reviewer has not seen it |
| obj:odd_ear | Very small fence | - | 8.5 | Seen in the game: one ear of barley in a white fence at the edge of the field | a fresh reviewer has not seen it |
| obj:odd_fitchshoe | A shoe | - | 9 | "Then somebody else in there kicks it." (story critic 3) | - |
| obj:odd_fieldman | Scarecrow | - | 8.5 | p7a_o2: straw hat, blue coat with a hole through the chest; odd in the right way | face is blank smudge |
| obj:namebench | The bench with your name on it | 0 | 9 | p7a_o2: brass plate and red bow | nothing much |

### The world going about its business
**Theirs:** The world does not need you. Things happen on their own.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| life:day | Day and night | 8 | 9 | At 20.6 fourteen people had come to the Inn, seven to the Dry Dock | nothing named |
| life:star | Falling sparks | 7.5 | 8.5 | p7a_star1-3: gold streak, embers, glowing find; people comment | a mark on the ground if you miss it |
| life:cart | The travelling seller | 7.5 | 9 | p7a_mk2: striped wagon and rug of wares | nothing much |
| life:events | Small events | 4 | 8.5 | p7a_ev1: raining buttons, "It’s raining COATS! Just the shut-y bits!" | buttons are hard to spot |
| life:animals | Hens, cats, sheep | 6.5 | 9 | "Best stables in Stillwind. No horses. It keeps them ever so clean." and named hens with grudges | nothing named |
| life:walk | People walking about | 7 | 8 | p7a_t1-t3: busy square with gestures; much standing at posts | more crossing the square with loads |
| life:empty | Empty or pointless space | 6 | 7.5 | p7a_a2, p7a_a8, p7a_a6, p7a_a11: bare green at the Downs, behind the Walled Patch and below Southbank | one find in each |
| life:landmark | Finding your way without the map | 7.5 | 9 | The Old Lady: "Nineteen people flew her. All nineteen let go at once." | nothing named |
| life:map | Two maps joined for good | 7 | 8.5 | p7a_map1, p7a_map2: parchment and cloud edge; cave drawn as well | thinner route line |


## Graphics

### The picture
**Theirs:** Plain, readable, all one style. You could draw any of it from memory.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| gfx:style | One matching style | 8 | 9 | One hand made all of it: inked outline, painted light, rich colour, in every picture | Own-hair dot bug gone, so the hero is as clean as the world |
| gfx:ground | Ground and grass | 8 | 9 | Paths, cobbles and grass meet in ragged, walked-on edges (a6_far_town, a6_d_mend) | Dry river and quarry floor are one texture over a wide area; break them up |
| gfx:edge | The edge of the land | 5.5 | 9 | The cliff, stilts and cloud sea at the harbour (a6_far_harb) are the best view in the game | A little movement or detail on the bare rock faces |
| gfx:water | Water | 6.5 | 8.5 | p7a_b5, p7a_sg7: caustic lines, sparkle, reeds, sandy edge | soft reflection of the bank |
| gfx:sky | Sky and clouds | 7 | 8 | p7a_seam1-3, p7a_c1: cloud sea and sunset are share-worthy; one hard vertical cut in the clouds due west; far clouds stretched into teeth | mend the join, flatten the far clouds |
| gfx:light | Light and shadow | 8 | 9 | Dusk in town throws long warm light and cool shadow (a6_dusk_town) | Give the open country the same drama |
| gfx:night | Night | 8 | 8 | p7a_t3, p7a_h3, p7a_f3 (fields): town lamps and lit windows excellent; away from lamps everything is one strong ultramarine and the cloud sea stays bright blue | darker, greyer blue, a moon side, more small lights in woods and fields |
| gfx:cave | Caves | 7 | 7.5 | see The Sinkhole and Old Workings | see there |
| gfx:trees | Trees | 8 | 9 | Each kind has its own shape and colour, thins out politely when in the way (a6_nt_woods, a6_orch) | Trunks and leaf clumps repeat in the same few turns |
| gfx:rocks | Ore rocks | 8 | 9 | Seven ores told apart by shape alone (a6_d_puddle, a6_d_chalk) | Plain boulders are ordinary next to them |
| gfx:plants | Herbs | 7.5 | 9 | Heather, barley, bluebells and flowers, all thick (a6_low_heath) | A few taller, rarer ones as finds |
| gfx:houses | Houses from outside | 7.5 | 9 | Roof colour, timber and stone differ house to house (a6_Sr4, a6_far_high) | See the sawtooth floor behind open doors, below |
| gfx:rooms | Rooms from above | 7.5 | 9.5 | 60 of 60 rooms say who lives there | Night light inside |
| gfx:icons | Item pictures | 6.5 | 9 | p7a_icons2: white-rimmed, clear, each its own shape | star fragment looks like copper ore; honey cake is a muddle |
| gfx:low | Low graphics | 7 | 8 | p7a_low1-3: still handsome; dots where things turn see-through are coarse | smoother fade |
| gfx:fx | Effects | 7.5 | 8 | p7a_f2, p7a_f7, p7a_star2: swing arc, puff, hit stars, falling spark with embers; level-up burst is hidden behind its own card | move the card up or aside |
| gfx:outline | Outlines | 7.5 | 8.5 | p7a_sg1, p7a_t1: thin dark line lifts people off the busy ground | a little heavy on small far figures (p7a_pit) |


## Characters and animation

### How people look
**Theirs:** You choose from many looks, and everything you wear shows.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| chr:choice | Character maker | 7.5 | 9 | p7a_n4-n9, p7a_v0-v2: floating rock at sunset, pictures of every choice, six pages | with a gown on, all ten Legs pictures are the same; heads cut off on the Legs page; adults are called Boy and Girl |
| chr:face | Faces | 6 | 8 | p7a_f2, p7a_f3 in shots: painted eyes, scars, wrinkles, beards; real variety; but many women share a long nose and heavy jaw (Odda, Sorrel, Winna, Almira), and a smile hardly shows at rest | softer jaws and fuller lips for some, wider mouths, blinks and brows that move |
| chr:skin | Dark skin in shade | 6 | 9 | Ten good tones (a6_mk1) | nothing named |
| chr:hair | Hair | 7 | 9 | p7a_hair: 24 clear shapes on both bodies, strands and ties | curls read as brown stones |
| chr:gear | Gear showing on you | 8 | 9 | p7a_gear2, p7a_fi0: seven sets with their own outline; the top metal looks frightening | the first metal set is plain next to the others |
| chr:town | Telling townsfolk apart | 7.5 | 9.5 | Each person has a shape, a dress and a tool of their own (a6_town0, a6_far_town) | nothing named |
| chr:kids | Children | 7 | 8.5 | p7a_newg: right proportions, patches, flower, eyepatch | faces a bit grown-up |
| chr:rags | What you fall in | 7.5 | 8.5 | p7a_newg, p7a_n2: torn hems, rope belt, bare feet, own colour each | the waist flares like a skirt |

### Movements (56)
**Theirs:** Stiff but honest: you can tell what anybody is doing from across the street, and the sound lands with the move.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| clip:walk | walk | 7.5 | 8.5 | p7a_c1, c6: heel, swing, coat moves | more hip |
| clip:run | run | 7.5 | 8 | p7a_c1, c6: knees and pumping arms | lean in more; upright |
| clip:idle | idle | 7 | 8 | p7a_c1: slow breath and look | a shift of weight |
| clip:chop | chop | 7.5 | 9 | Long wind-up over the shoulder, body drops into the blow, chips fly (a6_A1, a6_W) | The tool is not dotted away when you face the camera |
| clip:mine | mine | 7.5 | 9 | Long wind-up over the shoulder, body drops into the blow, chips fly (a6_A1, a6_W) | The tool is not dotted away when you face the camera |
| clip:smith | smith | 7 | 9 | Two-stage lift, sparks on the hit (a6_A1) | nothing named |
| clip:fish | fish | 6.5 | 9 | Small tugs, a true cast, a full-body haul (a6_A1) | Line hard to see |
| clip:castline | castline | 7.5 | 9 | Small tugs, a true cast, a full-body haul (a6_A1) | Line hard to see |
| clip:reel | reel | 7.5 | 9 | Small tugs, a true cast, a full-body haul (a6_A1) | Line hard to see |
| clip:pick | pick | 7 | 8.5 | p7a_c1: kneels, gathers, lifts to look | fine |
| clip:cook | cook | 6 | 8.5 | p7a_c6: stirs, leans in | fine |
| clip:fry | fry | 6 | 8.5 | p7a_c1: toss and catch | fine |
| clip:craft | craft | 6 | 8 | p7a_c6: hammer up, down, checks | sharper stop |
| clip:talk | talk | 5 | 9 | Mood readable with the sound off (a6_A5) | Cross repeats one short jab |
| clip:listen | listen | 2 | 9 | Three ways to hear you out (a6_A5, a6_A6) | nothing named |
| clip:ready | ready | 7 | 9 | Four different blows with twist, step and recovery (a6_A3, a6_G2) | Blade dots out as it passes the camera (a6_A3, swing frames 1 and 4) |
| clip:make | make | 6 | 8 | p7a_c2: works with both hands, holds it up | small at normal zoom |
| clip:lift | lift | 7.5 | 8.5 | p7a_c2: arms out, feet hang, looks up | fine |
| clip:swing | swing | 7.5 | 9 | Four different blows with twist, step and recovery (a6_A3, a6_G2) | Blade dots out as it passes the camera (a6_A3, swing frames 1 and 4) |
| clip:backhand | backhand | 7.5 | 9 | Four different blows with twist, step and recovery (a6_A3, a6_G2) | Blade dots out as it passes the camera (a6_A3, swing frames 1 and 4) |
| clip:smash | smash | 7.5 | 9 | Four different blows with twist, step and recovery (a6_A3, a6_G2) | Blade dots out as it passes the camera (a6_A3, swing frames 1 and 4) |
| clip:hew | hew | 7.5 | 9 | Four different blows with twist, step and recovery (a6_A3, a6_G2) | Blade dots out as it passes the camera (a6_A3, swing frames 1 and 4) |
| clip:jab | jab | 7 | 9 | Hips turn, weight goes forward (a6_A3) | nothing named |
| clip:cross | cross | 7 | 9 | Hips turn, weight goes forward (a6_A3) | nothing named |
| clip:shoot | shoot | 7.5 | 7.5 | p7a_c5: draws and lets go, then holds one pose for half the clip | follow-through and lower the bow |
| clip:cast | cast | 7.5 | 9 | Staff goes back overhead, then thrusts (a6_A4) | nothing named |
| clip:parry | parry | 7 | 8.5 | p7a_c7: ducks behind the arm, recovers | fine |
| clip:hit | hit | 7 | 8 | p7a_c7: chest back, arm flung | head snap; feet never move |
| clip:die | die | 7 | 8.5 | p7a_c3: reel, knees, face down | a bounce at the end |
| clip:steal | steal | 7 | 9.5 | Looks, tiptoes, leans in, hides it: funny without words (a6_A2) | nothing named |
| clip:dazed | dazed | 8 | 8.5 | p7a_c3: hand to head, sways | fine |
| clip:tumble | tumble | 8 | 8 | p7a_c3: down on the seat, stays there | straw and dust, a shake of the head |
| clip:sit | sit | 7.5 | 8.5 | p7a_c3: leans on one hand, leg out | fine |
| clip:pat | crouch and pat an animal | 6 | 8.5 | shots/pat: down on one knee, hand on the head, up again | the animal leans into it |
| clip:wave | wave | 7.5 | 8.5 | p7a_c3: whole arm | fine |
| clip:cheer | cheer | 8 | 9 | Crouch, leap, fist (a6_A6) | nothing named |
| clip:eat | eat | 7 | 8.5 | p7a_c3: bite, chew | fine |
| clip:climb | climb | 7.5 | 9 | (a6_A6, a6_A7) | nothing named |
| clip:vanish | vanish | 8 | 9 | (a6_A6, a6_A7) | nothing named |
| clip:float | float | 8 | 9 | (a6_A6, a6_A7) | nothing named |
| clip:bow | bow | 7.5 | 8 | p7a_c4: hand to waist, bends | a foot back |
| clip:proud | proud | 6 | 7 | p7a_c4: hands move to hips, then nothing; hardly differs from idle | chest up, chin up, one rock on the heels |
| clip:sip | sip | 6 | 8.5 | p7a_c4, c7: lift, tip, lower | fine |
| clip:write | write | 6 | 7 | p7a_c4, c7, p7a_mk3: huge white quill held upright like a knife | quill a third the size, tipped over, nib on the page |
| clip:hoe | hoe | 7 | 9 | Whole-body farm work, fork over the head (a6_A7) | nothing named |
| clip:pitch | pitch | 7 | 9 | Whole-body farm work, fork over the head (a6_A7) | nothing named |
| clip:gaze | gaze | 5.5 | 9 | Townsfolk with habits (a6_A8) | nothing named |
| clip:yawn | yawn | 6 | 9 | Townsfolk with habits (a6_A8) | nothing named |
| clip:scratch | scratch | 5.5 | 9 | Townsfolk with habits (a6_A8) | nothing named |
| clip:hawk | hawk | 5.5 | 9 | Townsfolk with habits (a6_A8) | nothing named |
| clip:sort | sort | 6 | 8.5 | p7a_c4: takes from one side, sets on the other | fine |
| clip:skip | skip | 7.5 | 9 | Townsfolk with habits (a6_A8) | nothing named |
| clip:wring | wring | 6 | 9 | Townsfolk with habits (a6_A8) | nothing named |
| clip:praise | praise | 6 | 8.5 | p7a_c4: hands together, then wide to the sky | fine |
| clip:peer | peer | 7 | 8.5 | p7a_c5: hands behind back, bends | fine |
| clip:shrug | shrug | 7 | 8 | p7a_c5: open palms | shoulders up, head tilt |
| clip:thump | thump | 6 | 8.5 | p7a_c5: three uneven blows | fine |
| clip:talkHappy | Talking, happy | 1 | 9 | Mood readable with the sound off (a6_A5) | Cross repeats one short jab |
| clip:talkCross | Talking, cross | 1 | 9 | Mood readable with the sound off (a6_A5) | Cross repeats one short jab |
| clip:talkSad | Talking, sad | 1 | 9 | Mood readable with the sound off (a6_A5) | Cross repeats one short jab |
| clip:talkSly | Talking, sly | 1 | 9 | Mood readable with the sound off (a6_A5) | Cross repeats one short jab |
| clip:talkScared | Talking, scared | 1 | 9 | Mood readable with the sound off (a6_A5) | Cross repeats one short jab |
| clip:listenFold | Listening, arms folded | 1 | 9 | Three ways to hear you out (a6_A5, a6_A6) | nothing named |
| clip:listenChin | Listening, hand on chin | 1 | 9 | Three ways to hear you out (a6_A5, a6_A6) | nothing named |
| clip:seat | Sitting at a table | - | 7.5 | p7a_c7: skirt sticks out like a board from hip to shin | bend the skirt at the knee |


## Interface

### Every screen and part
**Theirs:** Eight small tabs always in the same place. Not pretty, never confusing.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| ui:title | Title | 8 | 9.5 | Drifting island, gold logo, one big button (p6_title) | nothing named |
| ui:login | Log in and account | 7 | 9.5 | r3_title (art critic 3) | Hold |
| ui:maker | Arrivals book | 7 | 8.5 | Ten skins, five tabs, Surprise me | The word "Boy" sits on the boots |
| ui:quest | Quest box | 5 | 9 | Ticks, counts, a hint; tap to open | nothing named |
| ui:tabs | Tab buttons | 7.5 | 9 | Eight big buttons; locked ones light up as taught | nothing named |
| ui:bag | Bag | 7.5 | 9 | See above | nothing named |
| ui:gear | Worn things | 7.5 | 9 | See above | nothing named |
| ui:skills | Skills | 7.5 | 9 | Twelve rings, readable | nothing named |
| ui:style | Fighting styles | 7 | 9 | One page says it all | nothing named |
| ui:spells | Spells | 7 | 7.5 | Clear grid | The card at the bottom fades out over long spells and takes the Cast button with it |
| ui:quests | Quests | 7.5 | 8.5 | Faces, "Start here" tag | Four rows at a time; seven later quests shown to somebody still in training |
| ui:finds | Book of Finds | 7.5 | 9 | Shadows of creatures "in order of how sorry you will be" | nothing named |
| ui:shop | Shop | 6 | 9 | Best I have seen on a phone | One tap spends money with no way back |
| ui:bank | Bank | 6.5 | 8.5 | See above | nothing named |
| ui:make | Making | 6.5 | 7 | tap a missing thing and it says where it comes from (i5) | wrong count "98 to go"; jumbled card text |
| ui:map | Drawn map | 6 | 9 | Drawn whole land with names, and Near me | nothing named |
| ui:mini | Little map | 7.5 | 9 | Icons, route, flag | nothing named |
| ui:orbs | Health and motes | 7.5 | 9 | Heart feeds you; motes shown when a staff is held | nothing named |
| ui:log | Messages | 6.5 | 7 | colours, repeats counted, funny | pinned open it covers the left of the screen, the fight and part of the quest box (l4, l6); it stayed open after I died |
| ui:toast | Cards that pop up | 4 | 6.5 | handsome, witty | a reward card already read in the panel opened over my first fight and hid it (c0-c2); level cards arrive long after the event and cover the mote counter |
| ui:float | Words over heads | 6.5 | 8 | Good yellow speech | "Oi! Star person!" stacked four times (p6_qu_mill_2); loot over hits |
| ui:names | Names over heads | 7 | 8.5 | Colours for traders and the Watch, an eye when you are watched | nothing named |
| ui:settings | Settings | 6.5 | 9 | Three sounds, left hand, larger text, trail, roofs | nothing named |
| ui:font | Lettering | 8 | 9 | Own style, always readable | nothing named |
| ui:size | Button size | 7.5 | 8.5 | Fingers fit everything | nothing named |
| ui:icons | Button pictures | 7.5 | 9 | Every item tells apart | nothing named |
| ui:hold | Hold menu | 7.5 | 9 | See ctl:hold | nothing named |
| ui:area | Place names | 8 | 9 | Big place names | nothing named |
| ui:defeat | Defeat screen | 7.5 | 9.5 | See cmb:death | nothing named |
| ui:done | Quest finished screen | 8 | 9 | Parchment, seal, "Lovely" | Level-up peeks out behind it |


## Sound and music

### Tunes (17). I cannot hear; judged from the notes and from sound pictures
**Theirs:** Short tunes you still hum twenty years later. A list to collect them in.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| tune:cradle | cradle | 7 | 8.5 | Music box in A minor, simple and homesick | nothing named |
| tune:town | town | 7 | 8.5 | Lilting G waltz, clear hook in bars 1-2, comes home | nothing named |
| tune:woods | woods | 7 | 8 | Dorian reed with gaps | Less singable |
| tune:quarry | quarry | 7 | 8 | Good work rhythm | Low lead, 22% kept on a phone |
| tune:cliff | cliff | 7.5 | 8 | Airy, pleasant | West is the least distinct melody |
| tune:meadow | meadow | 6.5 | 8.5 | The sudden E flat chord is the surprise you remember | nothing named |
| tune:fields | fields | 7 | 8.5 | Dances with their own beat; hill's flat seventh is a good fingerprint | nothing named |
| tune:hill | hill | 7 | 8.5 | Dances with their own beat; hill's flat seventh is a good fingerprint | nothing named |
| tune:gate | gate | 6.5 | 8.5 | One rising call each, answered lower | nothing named |
| tune:patch | patch | 7.5 | 8.5 | E against F, bars of silence: odd in the right way | nothing named |
| tune:high | high | 6.5 | 8.5 | Bourree-like, repeated notes stick | nothing named |
| tune:harbour | harbour | 7 | 8.5 | Dances with their own beat; hill's flat seventh is a good fingerprint | nothing named |
| tune:west | west | 6.5 | 8 | Airy, pleasant | West is the least distinct melody |
| tune:heath | heath | 6.5 | 8.5 | One rising call each, answered lower | nothing named |
| tune:deep | deep | 6.5 | 7.5 | Eight and ten bars of mood | Deep keeps 20% on a phone; sky needs one phrase that comes back later |
| tune:sky | sky | 7 | 7.5 | Eight and ten bars of mood | Deep keeps 20% on a phone; sky needs one phrase that comes back later |
| tune:boss | boss | 7 | 8 | Hammering E minor to F, steps up a key when it gets angry | A tune in it, not only a riff |

### Sounds (39)
**Theirs:** Every action has its own small, dry noise.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| fx:tap | tap | 7 | 7.5 | Loudness 0.031, 0.025, 0.036: near the floor for a phone in a room | A touch louder and snappier |
| fx:open | open | 7 | 7.5 | Loudness 0.031, 0.025, 0.036: near the floor for a phone in a room | A touch louder and snappier |
| fx:close | close | 7 | 7.5 | Loudness 0.031, 0.025, 0.036: near the floor for a phone in a room | A touch louder and snappier |
| fx:chop | chop | 7 | 7 | 0.056, and only 16% gets out of a phone; the most repeated sound in the game is one of the weakest | More of the "tock" at 700-1500 Hz, twice the level |
| fx:mine | mine | 7 | 7.5 | 0.059, 31% kept | Lift the ring |
| fx:smith | smith | 7 | 8 | 0.068, 45% kept, every third blow lighter | nothing named |
| fx:fall | fall | 7 | 7.5 | 0.12 apart, 15% and 6% kept: mostly bass a phone drops | Add crack on top |
| fx:pop | pop | 7 | 8 | Rocket and crackle | nothing named |
| fx:fish | fish | 7 | 8 | 0.075, 0.151, 0.061, all clear of each other | get is timid beside pick |
| fx:pick | pick | 7 | 8 | 0.075, 0.151, 0.061, all clear of each other | get is timid beside pick |
| fx:get | get | 6.5 | 8 | 0.075, 0.151, 0.061, all clear of each other | get is timid beside pick |
| fx:cook | cook | 7 | 7 | 0.300 and 0.228: a frying pan is five times as loud as an axe | Bring both down by half |
| fx:hiss | hiss | 7 | 7 | 0.300 and 0.228: a frying pan is five times as loud as an axe | Bring both down by half |
| fx:swing | swing | 6.5 | 7.5 | 0.051 and 0.047, thin | nothing named |
| fx:shoot | shoot | 7 | 7.5 | 0.10 from the window-close sound | A stronger string twang |
| fx:cast | cast | 7 | 8 | A different one per spell | nothing named |
| fx:crit | crit | 7 | 7.5 | 0.104, barely over a plain hit | A bright second note above it |
| fx:hit | hit | 6.5 | 8 | 0.081, but a full table of weapon against stuff behind it (tools/hear.cjs hits) | On fur, sword and pick measure the same (0.03 apart) |
| fx:block | block | 7 | 6.5 | Measures the same as stroking a pet (0.09 apart) | A wooden or iron clank |
| fx:miss | miss | 7 | 7.5 | 0.051 and 0.047, thin | nothing named |
| fx:ouch | ouch | 7 | 8 | 0.084, your own voice | Close to crit (0.33) |
| fx:die | die | 7 | 8 | 0.099, smaller for small ones | nothing named |
| fx:windup | windup | 7 | 8.5 | 0.268 and 0.275: danger is louder than work, right choice | nothing named |
| fx:slam | slam | 7 | 8.5 | 0.268 and 0.275: danger is louder than work, right choice | nothing named |
| fx:glint | glint | 7 | 8 | Coins grow with the sum; metal and cloth differ | drop is faint |
| fx:eat | eat | 7 | 8 | Three crunches; drinks differ | nothing named |
| fx:coin | coin | 7 | 8 | Coins grow with the sum; metal and cloth differ | drop is faint |
| fx:equip | equip | 7 | 8 | Coins grow with the sum; metal and cloth differ | drop is faint |
| fx:drop | drop | 7 | 8 | Coins grow with the sum; metal and cloth differ | drop is faint |
| fx:level | level | 7 | 8.5 | Own call per skill, 0.319, bigger at tens | nothing named |
| fx:quest | quest | 7 | 8.5 | Eight-note fanfare in brass and bell | Its first part and the quest-start call measure 0.10 apart |
| fx:starfall | starfall | 7 | 8 | Long, shaped, different | gate keeps only 21% on a phone |
| fx:pet | pet | 7 | 7.5 | See block; soft enough | nothing named |
| fx:rare | rare | 7 | 8.5 | 0.409, the loudest reward, as it should be | nothing named |
| fx:badge | badge | 7 | 8 | Long, shaped, different | gate keeps only 21% on a phone |
| fx:gate | gate | 7 | 8 | Long, shaped, different | gate keeps only 21% on a phone |
| fx:death | death | 7 | 7.5 | Sad horn, 17% kept | Move it up an octave for phones |
| fx:whoosh | whoosh | 7 | 8 | Long, shaped, different | gate keeps only 21% on a phone |
| fx:boom | boom | 7 | 7.5 | 0.12 apart, 15% and 6% kept: mostly bass a phone drops | Add crack on top |
| fx:talk | People’s voices | 2 | 8.5 | Vowels pitched by age and mood, four voices measured | nothing named |
| fx:creature | Creature noises | 4 | 8 | 19 beasts, most well apart; thornback and mossback alike (0.17) | nothing named |
| fx:place | Sounds of a place | 6 | 8.5 | Far-off talk, hammer, drips, twigs, crickets, tower bell on the hour | Very soft (0.02-0.04) |


## Reasons to keep playing

### Goals
**Theirs:** There is always a next level, a next quest, a next piece of gear, and something silly to collect.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| goal:short | Something for the next five minutes | 7.5 | 9 | Always a box with a next thing | nothing named |
| goal:mid | Something for this evening | 6.5 | 9 | Always a box with a next thing | nothing named |
| goal:long | Something for this month | 5.5 | 7.5 | “The road to 100” for each skill, 20 feats for the cat who “knows the ending”, four Paths for a hen, 245 journal notes. | Much of the road is “in lands that are not open yet”. One long goal that starts and ends in Stillwind. |
| goal:book | Book of Finds | 7.5 | 9.5 | 141 finds, 245 notes, tunes, feats, followers | nothing named |
| goal:show | Showing off | 5 | 9 | Gear on you, a Picture button, a bench | nothing named |

### Path goals (22)
**Theirs:** Small tasks with rewards that teach you the land.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| path:door0 | The Doorframe: first mark | - | 8.5 | Page read on screen in the game: rung, words and prize all fit | nobody has climbed this far in play |
| path:door1 | The Doorframe: second mark | - | 8.5 | Page read on screen in the game: rung, words and prize all fit | nobody has climbed this far in play |
| path:door2 | The Doorframe: third mark | - | 8.5 | Page read on screen in the game: rung, words and prize all fit | nobody has climbed this far in play |
| path:door3 | The Doorframe: fourth mark | - | 8.5 | Page read on screen in the game: rung, words and prize all fit | nobody has climbed this far in play |
| path:door4 | The Doorframe: last mark | - | 8.5 | Page read on screen in the game: rung, words and prize all fit | nobody has climbed this far in play |
| path:hands0 | Path of Hands: Chop 10 logs | 6.5 | 9 | Done and claimed: "Harold's never done ten. Harold's an axe." | nothing named |
| path:hands1 | Path of Hands: Mine 8 ruddle ore | 6.5 | 8.5 | “That pick of yours is called Doreen. She says that you’re getting on.” | The task is a count. Fine for a first path. |
| path:hands2 | Path of Hands: Smelt 4 ruddle bars | 6.5 | 9 | “Bram said “Hm”. About you. I’ve waited nine years for a “Hm”.” | Nothing to mend. A 10 would be one of these followed up later by somebody in town. |
| path:hands3 | Path of Hands: Forge a ruddle axe | 6.5 | 9 | “I’ve turned Harold to face the wall. He doesn’t need to see this.” | Nothing to mend. A 10 would be one of these followed up later by somebody in town. |
| path:hands4 | Path of Hands: Reach Mining 8 | 6 | 8.5 | “There was dust on the box.” | Reach-a-level is a dull thing to ask: “show me a greyvane nugget” is the same goal with a scene. |
| path:line0 | Path of the Line: Catch 6 fish | 6.5 | 8.5 | “They talk to each other, and they count.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| path:line1 | Path of the Line: Cook 5 fish | 6.5 | 8.5 | “You ate them? Good. It’s ruder not to.” | He should know if you sold them. |
| path:line2 | Path of the Line: Put something in the bank | 6.5 | 8.5 | Now “Put a fish in the bank”, and Wick: “Never bank a fish. I did, once. They still open that drawer with a stick.” The task has become the joke. | Let Abacus Quill say something when you do it. |
| path:line3 | Path of the Line: Reach Fishing 5 | 6 | 8.5 | catch, cook, bank in a sensible order | - |
| path:line4 | Path of the Line: Reach Cooking 8 | 6 | 8.5 | catch, cook, bank in a sensible order | - |
| path:blade0 | Path of the Blade: Defeat 5 nibblers | 6.5 | 8.5 | “I have seen bigger things in a sock! AGAIN!” | One exact detail from this land (who, where, when) would make it the best of its row. |
| path:blade1 | Path of the Blade: Defeat 5 chafflings | 6.5 | 8.5 | “Most people have a little lie-down!” | One exact detail from this land (who, where, when) would make it the best of its row. |
| path:blade2 | Path of the Blade: Find what the river left behind | 6.5 | 8.5 | climbs with the creatures | - |
| path:blade3 | Path of the Blade: Defeat 6 driplings | 6.5 | 8.5 | “That is not a saying! It was just an observation!” | One exact detail from this land (who, where, when) would make it the best of its row. |
| path:blade4 | Path of the Blade: Reach Fighting Level 10 | 6 | 8.5 | climbs with the creatures | - |
| path:nose0 | Path of the Nose: Talk to 10 people | 6.5 | 8.5 | “Ten people? On purpose? I talked to one, and he arrested me.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| path:nose1 | Path of the Nose: Finish a quest | 6.5 | 8.5 | “I’ve got four things on the go, and I’ve lost two of them.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| path:nose2 | Path of the Nose: Look at the old painting | 6.5 | 9 | “I said sorry to it. I don’t know what for.” Sends you to the mural and makes you uneasy. | Nothing to mend. A 10 would be one of these followed up later by somebody in town. |
| path:nose3 | Path of the Nose: Bind a charm | 6.5 | 8.5 | “I bound my sleeve. It’s a very lucky sleeve now.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| path:nose4 | Path of the Nose: Finish four quests | 6.5 | 9 | odd aims, Strider boots at four quests | - |
| path:nose5 | Path of the Nose: Pick 20 pockets | 6.5 | 9 | “There was a button in there. I put it in specially.” | Nothing to mend. A 10 would be one of these followed up later by somebody in town. |
| path:nose6 | Path of the Nose: Rob three kinds of stall | 6.5 | 9 | “Then I saw her do it.” Fits Hettie’s own talk. | Nothing to mend. A 10 would be one of these followed up later by somebody in town. |

### Feats (33)
**Theirs:** A page of silly achievements.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| feat:logs | Mostly Splinters | 7 | 8.5 | “The forest has started saying your name. It is not a compliment.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| feat:ore | Rock Bottom | 7 | 8.5 | “You have moved a small hill into other people’s hats.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| feat:fish | The One That Did Not | 7 | 9 | “The One That Did Not” is a great name. | Nothing to mend. A 10 would be one of these followed up later by somebody in town. |
| feat:cook | Chef of Sorts | 7 | 8 | “Cook 50 things that are still food.” | Good, but the shape of the joke is familiar: tie it to one person or place here. |
| feat:burn | A Bit Well Done | 7 | 9 | “You are not allowed to call it “crispy” any more.” Rewards failing. | Nothing to mend. A 10 would be one of these followed up later by somebody in town. |
| feat:forge | Ringing in the Ears | 7 | 8.5 | “It is lunchtime. It is in your head.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| feat:charm | Fit to Be Tied | 7 | 8 | “You could tie up a horse, or a loose end.” | Good, but the shape of the joke is familiar: tie it to one person or place here. |
| feat:glint | Eye for a Glint | 7 | 8 | “You did not blink.” | Good, but the shape of the joke is familiar: tie it to one person or place here. |
| feat:swing | In the Swing | 7 | 8.5 | “For a moment the tree was helping.” A feat of skill, not of counting. | One exact detail from this land (who, where, when) would make it the best of its row. |
| feat:dodge | Not There Any More | 7 | 9 | “Fifteen things have hit the place where you were.” | Nothing to mend. A 10 would be one of these followed up later by somebody in town. |
| feat:nib | Pest Control | 7 | 8 | “Somewhere, a cheese sleeps soundly.” but a plain count of 50. | A twist, like Mopping Up has. |
| feat:chaff | The Last Straw | 7 | 8 | “You itch in places that have no name.” Plain count of 30. | A twist. |
| feat:drip | Mopping Up | 7 | 8.5 | “Ten, and not a drop on you. The mop would like to shake your hand.” Mended in the files. The build I played still praised you for a wrong number (seen for Mopping Up: “Twenty-five driplings”). | Check that the mended words are in the next build. |
| feat:crow | No Strings | 7 | 8.5 | “Fifteen, and you never let go of the string.” Mended in the files. The build I played still praised you for a wrong number (seen for Mopping Up: “Twenty-five driplings”). | Check that the mended words are in the next build. |
| feat:gloam | Lights Out | 7 | 8.5 | “Ten, in the dark, on purpose. Your own shadow has been very well behaved since.” Mended in the files. The build I played still praised you for a wrong number (seen for Mopping Up: “Twenty-five driplings”). | Check that the mended words are in the next build. |
| feat:hog | Hedge Trimming | 7 | 8.5 | “Three ways to trim one hedge.” Mended in the files. The build I played still praised you for a wrong number (seen for Mopping Up: “Twenty-five driplings”). | Check that the mended words are in the next build. |
| feat:stone | Heavy Going | 7 | 8.5 | “It took all day. It takes them all day to notice.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| feat:pocket | Light Fingers | 7 | 8.5 | “You know what this town carries, and why it is mostly string.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| feat:stall | Nothing to See Here | 7 | 8.5 | “the makings of a very odd dinner.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| feat:coins | Heavy Trousers | 7 | 8.5 | “You walk like a church bell.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| feat:talk | Local Celebrity | 7 | 9 | “Nearly all of them told you about the turnip.” | Nothing to mend. A 10 would be one of these followed up later by somebody in town. |
| feat:quests | Seven Good Deeds | 7 | 8.5 | “One of them is Bram, though he would deny it.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| feat:ten | A Bit of Everything | 7 | 8.5 | “you would be doing it badly by tonight.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| feat:one | One Thing Well | 7 | 8 | “You pretend that you have not noticed.” | Good, but the shape of the joke is familiar: tie it to one person or place here. |
| feat:die | Practice for Later | 7 | 9 | Earned: "It went dark, and then it went chapel" | nothing named |
| feat:eat | Growing Star | 7 | 8 | “Your trousers have asked for a word.” | Good, but the shape of the joke is familiar: tie it to one person or place here. |
| feat:spark | Finders Keepers | 7 | 9 | “would like them back, and does not know that you exist.” | Nothing to mend. A 10 would be one of these followed up later by somebody in town. |
| feat:cart | Never Seen Before or Since | 7 | 9 | “It fell apart, or it sang, or it followed you home.” | Nothing to mend. A 10 would be one of these followed up later by somebody in town. |
| feat:dress | Dressed for It | 7 | 8.5 | “you cannot scratch your nose.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| feat:night | Cannot Sleep Either | 7 | 8.5 | earned by waking at the Lantern Stone at midnight | - |
| feat:book | Completely Normal Interest | 7 | 8.5 | “It is only odd if you name them.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| feat:book2 | It Is Not Hoarding | 7 | 9 | “A hundred and ten things. You have named them.” Pays off the last one. | Nothing to mend. A 10 would be one of these followed up later by somebody in town. |
| feat:pal | Not Alone | 7 | 9 | “You did not pick it. It would like that made clear.” | Nothing to mend. A 10 would be one of these followed up later by somebody in town. |
| feat:watch | Deputised | - | 8.5 | “a page of your own, with a border.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| feat:round | A drink for everybody | 0 | 8.5 | In the game “On Me”: “It has a verse about your feet.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| feat:bench | A place to sit | 0 | 9 | In the game “Sat Here”: “A pigeon has already read it.” | Nothing to mend. A 10 would be one of these followed up later by somebody in town. |
| feat:pat | Patting the animals | 0 | 9 | “Popular With Hens”: “There is a queue, and some of it is geese.” | Nothing to mend. A 10 would be one of these followed up later by somebody in town. |
| feat:pat2 | Patting all of them | 0 | 9 | “Known to All Sheep”: “If the sheep had a mayor, you would be stood next to it.” | Nothing to mend. A 10 would be one of these followed up later by somebody in town. |
| feat:picture | Good Side | 0 | 8.5 | “The painter is very small and lives in your bag.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| feat:caught | Catching what got loose | 0 | 8.5 | “Quick Hands”: “Two of them were grateful, and one was cheese.” | One exact detail from this land (who, where, when) would make it the best of its row. |
| feat:returned | Returning what was lost | 0 | 9 | “Lost Property”: “Somebody has their teeth in because of you.” | Nothing to mend. A 10 would be one of these followed up later by somebody in town. |

### Followers (9)
**Theirs:** Rare, useless, adored.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| pal:crumb | Crumb | 8 | 8.5 | p7a_s9: round ears peeping by your boot | pals keep hiding behind your legs: walk beside you |
| pal:stubble | Stubble | 8 | 8.5 | p7a_s9: tiny angry sheaf | same |
| pal:scrap | Scrap | 8 | 8 | p7a_s9: mostly one striped wing seen | fly at shoulder height |
| pal:puddle | Puddle | 8 | 9 | p7a_s9: grumpy drop | same |
| pal:dusk | Dusk | 8 | 8.5 | p7a_s9: small ghost | same |
| pal:thistle | Thistle | 8 | 8.5 | p7a_s9: hedge piglet | same |
| pal:pebble | Pebble | 8 | 8.5 | p7a_s9: little tortoise with trees | same |
| pal:henrietta | Henrietta | 8 | 9 | "He sat on your map. That is where you are going now." | nothing named |
| pal:bishop | Bishop | 8 | 9 | "He sat on your map. That is where you are going now." | nothing named |

### Badges (9)
**Theirs:** (ours)

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| badge:hobb | Boot badge | 7.5 | 8.8 | Earned all nine; saw hobb, ash, marl and maud given | A last look at all nine together |
| badge:pim | Button badge | 7.5 | 8.8 | Earned all nine; saw hobb, ash, marl and maud given | A last look at all nine together |
| badge:ash | Leaf badge | 7.5 | 8.8 | Earned all nine; saw hobb, ash, marl and maud given | A last look at all nine together |
| badge:marl | Skillet badge | 7.5 | 8.8 | Earned all nine; saw hobb, ash, marl and maud given | A last look at all nine together |
| badge:maud | Quill badge | 7.5 | 8.8 | Earned all nine; saw hobb, ash, marl and maud given | A last look at all nine together |
| badge:gritta | Hammer badge | 7.5 | 8.8 | Earned all nine; saw hobb, ash, marl and maud given | A last look at all nine together |
| badge:brock | Whisker badge | 7.5 | 8.8 | Earned all nine; saw hobb, ash, marl and maud given | A last look at all nine together |
| badge:tibb | Key badge | 7.5 | 8.8 | Earned all nine; saw hobb, ash, marl and maud given | A last look at all nine together |
| badge:wren | Paper badge | 7.5 | 8.8 | Earned all nine; saw hobb, ash, marl and maud given | A last look at all nine together |

### Pockets (5 kinds)
**Theirs:** What is in a pocket tells you about the person.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| mark:villager | Villagers | 6.5 | 9 | See thieving | nothing named |
| mark:farmhand | Farm and craft folk | 6.5 | 8 | p7a_mk2, p7a_mk5, p7a_t1: gold name with a tiny picture of the ware; good, but the pictures are about 8 pixels | bigger picture |
| mark:trader | Shopkeepers and traders | 6.5 | 8 | p7a_mk2, p7a_mk5, p7a_t1: gold name with a tiny picture of the ware; good, but the pictures are about 8 pixels | bigger picture |
| mark:scholar | Scholars and clerks | 6.5 | 7.5 | p7a_mk1: dressed in blue and white robes, name plain white like anyone | a small book beside the name |
| mark:warden | The Watch | 6.5 | 8.5 | p7a_t1, p7a_mk3: blue name, silver plate and spear | fine |


## First ten minutes

### The start
**Theirs:** You are doing something silly within a minute and nobody explains more than they must.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| first:fall | The fall | 8.5 | 9 | A person drops out of the sky into a haystack, stars and all | nothing named |
| first:maker | Making yourself | 7.5 | 8 | Rich and clear. One tap on the big orange button signed me in as "Marrow" with nothing asked | Ask "Sign as Marrow?" when no name is typed |
| first:minute | Fun in the first minute | 7 | 9 | Laughing inside a minute: "nobody knows. That is question one AND question two" | nothing named |
| first:text | Too much text | 6 | 9 | Two to four short boxes a step | nothing named |
| first:lost | Getting lost | 8.5 | 7.5 | Box, arrow, trail and map all agree. In the tunnel all four pointed at rocks I could not tap, and the warning hid the arrow | Fix Broken 1 |
| first:farewell | The farewell | 8.5 | 8.5 | Nine badges, then the circle | nothing named |
| first:arrive | Arriving in Stillwind | 7 | 8.5 | Wide shot of the square with Stillwind in gold | "Mage Wren" floats over Hettie's stall in the film |
| first:next | Knowing what next | 7 | 9 | "Tamsin Vane needs somebody's help, about 35 paces north-east" | nothing named |


## Technical

### Under the bonnet
**Theirs:** It runs on anything, saves all the time, and nothing is lost.

| Key | What | Start | Now | Ours, with proof | To reach 10 |
|---|---|---|---|---|---|
| tech:fps | Speed | 7 | 7 | 450,000 triangles in the market, 800,000 on shadow frames. Never run on a real iPhone. | Proved on the owner’s phone |
| tech:load | Loading | 7.5 | 8.5 | Came back in seconds on a slow machine | nothing named |
| tech:save | Saving | 8.5 | 9.5 | Reloaded with a quest scroll open: same beat, same spot, same coins | nothing named |
| tech:mid | Closing halfway | 8 | 9 | As above | nothing named |
| tech:battery | Battery | 6 | 6 | Unmeasured. | A calmer mode when idle |
| tech:dup | Two people, one identity | 3 | 7 | See the twice-printed message and wrong name in the film | nothing named |
| tech:tests | Automatic tests | 8 | 8 | 63 pass. | Tests for speech and lore |
| tech:offline | Playing without signal | 7 | 6 | Nothing is kept on the phone for opening without signal (no such helper was registered). My offline test itself did not finish | Store the three files so it opens in a tunnel |

