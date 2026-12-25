# How Thornwake works

- **Heartbeat:** everything happens on a 0.6 second beat (`TICK_MS` in `src/config.ts`). Pictures glide between beats.
- **Name:** `GAME_NAME` in `src/config.ts` (also the title in `index.html`).
- **Skills (12):** Might, Guard, Aim, Spellcraft, Vigour, Woodcutting, Mining, Fishing, Foraging, Smithing, Cooking, Binding. Level 2 in about a minute, 10 in about 16 minutes, 50 in about 15 hours, 100 in about 200 hours. Check with `npm run xp`.
- **Triangle:** blades beat bows, bows beat magic, magic beats blades. Every enemy also has one weakness.
- **Stances:** Forceful (all XP to the weapon skill), Even (shared with Guard), Careful (all to Guard). Vigour always grows.
- **Drops:** always, common 1/3, uncommon 1/12, rare 1/60, very rare 1/400.
- **Death:** lose 10% of coins (300 at most), keep everything else, wake at the Lantern Stone. You cannot die in the Cradle.
- **Glints:** a tree or rock sometimes sparkles. Tap it for one extra.
- **Quest items** live in a pouch, not the bag. Rewards that do not fit go to the bank.
- **Boss swings:** red tiles show where the big hit lands. Step off and the boss is stunned.
- **Controls:** tap = obvious thing. Hold = every option, with "then" to queue it. Drag turns, pinch zooms, compass resets.

## Small choices made along the way
- Coins are a purse, not a bag slot.
- When something hides you, you show through it as a pale outline. Roofs lift off when you go in.
- The quest card lets taps through, except its title and Skip button.
- A phone locked upright still works: the picture is turned round.
- "Auto" graphics lowers sharpness, then shadows, if the game runs below about 42 frames a second.
- The Water Gate shows its requirements but stays shut in Stage 1.
