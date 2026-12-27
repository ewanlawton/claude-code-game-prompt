# How VICTRIX works

- **Heartbeat:** everything happens on a 0.6 second beat (`TICK_MS` in `src/config.ts`). Bodies walk along the tiles at a steady speed between beats, and the walk cycle follows the distance covered.
- **Name:** `GAME_NAME` in `src/config.ts` (also the title in `index.html`).
- **Skills (12):** Might, Guard, Aim, Spellcraft, Vigour, Woodcutting, Mining, Fishing, Thieving, Smithing, Cooking, Binding. Level 2 in about a minute, 10 in about 16 minutes, 50 in about 15 hours, 100 in about 200 hours. Check with `npm run xp`.
- **Triangle:** blades beat bows, bows beat magic, magic beats blades. Every enemy also has one weakness.
- **Stances:** Forceful (all XP to the weapon skill), Even (shared with Guard), Careful (all to Guard). Vigour always grows.
- **Drops:** always, common 1/3, uncommon 1/12, rare 1/60, very rare 1/400.
- **Death:** lose 10% of coins (300 at most), keep everything else, wake at the Lantern Stone. You cannot die in the Cradle.
- **Glints:** a tree or rock sometimes sparkles. Tap it for one extra.
- **Quest items** live in a pouch, not the bag. Rewards that do not fit go to the bank.
- **Boss swings:** red tiles show where the big hit lands. Step off and the boss is stunned.
- **Controls:** tap = obvious thing. Hold = every option, with "then" to queue it. Drag turns, pinch zooms, compass resets.

- **Fast taps:** if you are standing still, a tap starts the next beat at once (at most once per beat). Buttons act when the finger lifts. A small slide still counts as a tap.
- **Interface:** round map with health, motes and run gauges; eight tab buttons; one side panel that stays open while you play; bigger windows for shop, bank, making, map and settings. Tap the map to walk. Tap the heart to eat. In a shop, tap your bag to sell. In a bank, tap your bag to put things in.
- **Icons** are photos of the real 3D models, taken as the game starts.

## Small choices made along the way
- Coins are a purse, not a bag slot.
- Anything between you and the camera thins out so you can see yourself. Roofs lift off when you go in.
- The quest text lets taps through, except its title.
- A phone locked upright still works: the picture is turned round.
- "Auto" graphics lowers sharpness, then shadows and glow, if the game runs below about 46 frames a second. If that makes no difference (a phone in low power mode holds games at 30), it puts the good picture back.
- The look is modern and stylised, not retro. The play is still old-school.
- A trail of light on the ground leads to the next step. It can be turned off in settings. The arrow and trail lead to missing materials first, or to whoever sells them.
- When a quest asks you to look something over, a plain tap does it.
- The message box dims after nine seconds of quiet. The chat button hides it; Settings, Messages shows them all.
- Dark blue slate in bronze frames for tools, parchment for anything you read.
- The rules decide a hit at once; the screen waits until the weapon lands to show it.
- Nights run three times faster than days.
- Creatures stronger than a newcomer in shared places do not attack first.
- A shop or bank opens your bag and shuts it again.
- The Water Gate shows its requirements but stays shut in Stage 1.
- Paths are lists of small goals, not quests: the quest count stays at seven.
- The tutorial hides buttons until they are taught, except map and settings.
- Underground sits far below the same map, so there are no loading screens and one save position covers both.
- Cave walls are cut low on the side nearest the camera, so nothing hides you.
- Gift cards and level messages wait until a conversation ends.
- The greeter only walks up if you are standing still.
- Skills keep our own 100-level curve.
- Accounts are on the phone until there is a server. Each account has its own save, and so does playing without one.
- The tutorial cannot be skipped. `skipStep` and `skipDlg` stay in the code for the test tools only.
- The films (`src/view/shows.ts`) use the real people in the real place. The heartbeat waits while one plays. The farewell words move on by themselves or with a tap.
- Children cannot be pickpocketed.
- Skill guide: entries from the game's own data first, then `src/data/ahead.ts`, clearly marked as not open yet. The level 100 reward is a small star that follows you.
- Compare calls a weapon better by damage over time, and anything else by the sum of its numbers.

## Choices made for `stage1-g`
- **Name.** VICTRIX lives in `src/config.ts`. Storage keys still start with the old name, so that old saves open. The name is also used by other companies: check it properly before selling.
- **Frames.** Carved slate and cast bronze, drawn in code (`src/view/carve.ts`) and passed to the style sheet.
- **Faces.** One sculpted head bent into each face shape (`SHAPE` in `src/view/body.ts`), then painted. Eyes are deep set, the white never pure.
- **Seeing you behind things.** Roofs melt as a whole. The far walls of a room stay up. Thin tall things (lamps, signs, bunting, the great vane) never melt: half a lamp looks worse than a whole one (`Geo.whole()`).
- **Windows** are known by their colour (`PANE` in `geo.ts`) and swap between sky and lamplight by the hour.
- **Sellers** stand at the open end of their stall. Their back is turned for a few beats at a time: that is the moment to steal.
- **City people are made only when you are near them**, and unmade when you leave.
- **Fights** show one big move at a time, with one line of advice under the enemy's bar.
- **Shops.** `buys()` decides what suits a shop. The general shop pays a lower rate.
- **Starter kit.** Arriving on the mainland empties the bag and what you wear, then hands over the kit. The bank is kept.
- **A staff uses one kind of mote,** so one small number is all you need to see.
- **Creature cousins** share a body and change size, colour and habits (`like` in `things.ts`).
- **Old saves** (version 7) wake at the nearest free place if a building now stands where they slept.
- **Rooms** are laid out by rule (`furnish`, `clutter` in `city.ts`). The big rooms are laid out by hand (`grand`). Tall furniture avoids the wall nearest the camera.

## Style rules (settled in evolve round 1)
**The look in one line:** a hand-painted story world. Bold shapes, warm low sun, cool violet shade, ink round everything alive.

Three ways were weighed for the world:
1. *Flat, sharp, few colours.* Easy to read, but it threw away the painted faces and clothes the owner chose.
2. *Keep the surfaces, only change the light.* Safe, but side by side it looked like the same game.
3. **Hand-painted (chosen).** Every object fades from cool at its foot to warm at its top, shapes are thicker and crooked, and living things have an ink line. It changed every picture at once and keeps the detailed people.

Three ways for creatures: more balls and tubes; ready-made model files; **clay (chosen)**: lumps melted together in code when the game starts (`src/view/sculpt.ts`). Clay gives smooth, solid bodies, needs no downloads and is all our own.

- **Shape first.** Every person, creature, tool and house must be known by its outline alone. Thicken handles, blades, posts and frames past real life. One big shape, two medium, a few small.
- **Nothing is perfectly straight.** Roofs sag, chimneys lean, kerb stones wobble. Machines and castles are the straightest things here.
- **Light:** sun low and warm from one side, sky light cool. Shade goes blue-violet, never grey or black. Deep shade only where things meet.
- **Ground:** colour changes as you walk: deep green, yellow-green, dry gold, teal. Paths are pale in the middle and damp at the sides. Grass dries beside a path and turns to leaf litter under trees.
- **Colour jobs:** gold is for reward and headings. Red with white is for danger. Bright stripes mean a shop. Blue names are the law. Pure white and pure black are never painted on a surface.
- **Ink line:** only on people, creatures and what they hold, so the eye finds them first.
- **People:** real proportions with a slightly large head, hands and feet. Six builds. Faces painted, eyes large enough to read from the game's own camera.
- **Creatures:** a mood first ("grumpy", "vain", "tired"), then a body to carry it. Big eyes or none. A fight move has a wind-up you can see, the hit lands .22 seconds in.
- **Houses:** no two alike. Shape says who lives there: height, roof, awning, sign, chimney, ivy.
- **Camera:** a little lower than the old game (`pitch` .66), so fronts, faces and sky show. A roof beside the camera melts away.
- **Low graphics** keeps shapes, colours and the ink line. It loses sharpness, shadows and glow.

## Choices made during the full audit
- **Knacks instead of more items.** Something new was needed between levels and past 25, but new loot needs the owner's yes. Three ideas: a point tree to spend (menus, and easy to get wrong), skill capes and titles (nothing to feel), or **small lasting powers that simply arrive (chosen)**. They give things, never experience, so levelling speed does not move. They are switched off in the Cradle.
- **Happenings are never needed.** Nothing in them is a quest, nothing is lost by walking past, and they wait while you talk, fight, craft or are indoors. One every seven to thirteen minutes. The robot player turns them off.
- **Shops never shut on you.** At night the stallholders are in the inn and will still trade there. Night lasts under three minutes.

## Choices made during the full audit
- **Dying:** your things wait in a bundle where you fell. Nothing is ever lost for good.
- **Charms are powers, not numbers.** Each is one sentence you can plan around (`POWER` in `items.ts`). They sleep in the Cradle, so the tutorial stays the same for everybody.
- **No wind noise on land.** The wind has stopped, so the only air you hear is over the cloud sea and at the gate. Birds, fires, clocks and animals fill the quiet.
- **Tunes are collected by going places**, and any you have can be pinned.
- **Rooms:** `LAID` in `city.ts` places furniture by hand for every home and shop. Books hang on furniture, so never take away a piece that `BOOKS` names.
- **Showing off needs somebody to see it.** Passers-by remark on what you wear and did (`remarks.ts`): each line once ever, never two close together, over their heads so that nobody has to stop.
- **What she holds never goes see-through.** The world thins out between the camera and the player; hers must use the `BODY` surface, not `MAT`.
- **Every look has a second look.** The first is dry and short, the next notices something.
- **Stint's price is real:** sixty coins for a list of names, ninety to buy it back, and three people treat you differently either way. It is not a quest.
- **Two High Town lawns** hold the Wind Garden and the First Dent. The museum says the first of the Fallen landed there. Oswin and others say it was a cow. Nobody will ever be told which.

## Added in audit round 5
- **One landmark for each district,** big enough to see from the next one. Each has a name on the examine line and a story somebody else tells.
- **A topic waits until it has come up** (`met:`, `heard:`, `later:`). Nobody offers to discuss a person you have never heard of.
- **Playing comes before accounts.** They are only on the phone, so they must not look compulsory.
- **Feats ask for a different way of playing,** not a longer count.

## Added in audit round 3
- **Quests can fork without changing length.** A step's `pick` sets a flag, and later steps swap their words and jobs through `alts`. The number of steps never changes, so old saves still fit.
- **A secret is never the first answer.** The first question gets a dodge or a lie. The second needs you to have asked, and to be liked.
- **People only know what they could know.** A line about what you told somebody needs that telling to have happened (`echo:` for a greeting, `heard:` for a topic).
- **Sound is judged on a phone's speaker,** which plays almost nothing below 450 Hz. Every low thud carries two short notes above it. Check with `tools/hear.cjs`.
- **A blow is two sounds:** what you hit with, and what you hit (`strike` in `audio.ts`, `STUFF` in `noises.ts`).

## Added in audit round 6
- **Some secrets are never said.** Una, Wilmot and Perrin will not own up, however much they like you. The proof is in the world (`SECRETS`: `boots`, `ring`, `sleeve`), and once you have seen it they know that you know.
- **One answer in five is allowed to be dull.** Too many perfect last lines sound like one clever writer.
- **Capitals belong to Dorrit, Magda, Hilda and the children.** One is deaf, one cannot be quiet, one was thirty years on a wall. Anybody else shouting has to have a reason that day.
- **A long goal lives in one place.** The Doorframe is five hard things, and what changes is a mark on a piece of wood you walk past every day.
- **Lend, do not send shopping.** If a quest needs a tool, the person who wants the job done hands you theirs, and it has a name.
- **A card never covers a clock.** No reward card while something is cooling or a fight is starting.
