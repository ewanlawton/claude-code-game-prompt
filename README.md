# Thornwake

An original old-school RPG for a phone held sideways.

## Play it on your iPhone from a Windows PC (same Wi-Fi)
1. Install Node.js (the "LTS" one) from https://nodejs.org. Click Next until it finishes.
2. Put this folder on your PC, open it, click the address bar, type `cmd` and press Enter.
3. Type `npm install` and press Enter. Wait for it to finish.
4. Type `npm run dev` and press Enter. If Windows asks about the network, choose Allow.
5. It shows a line starting with **Network**, such as `http://192.168.1.20:5173/`. Type that into Safari on your iPhone.

## Play it on a computer
Same steps, but open the **Local** address. Click to walk and act, right-click for every option.
B bag, G gear, K skills, Q quests, F fighting style, P spells, M map, O settings, R run, N face north, arrow keys or WASD turn the view, + and - zoom, Space continues a talk, number keys pick an answer, Esc closes.

## How it is put together
`src/sim` is the rules, `src/data` is the content, `src/view` is the screen, `src/audio` is the sound. More in `CLAUDE.md` and `DESIGN.md`. What changed is in `CHANGELOG.md`, what is next is in `PROGRESS.md`.

## Tests
`npm test` checks rules, saving and every quest. The other checks are listed in `CLAUDE.md`.

## Test menu
Settings (the cog), scroll to the bottom, tap the build name five times.
