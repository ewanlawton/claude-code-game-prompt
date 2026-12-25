# Progress and roadmap

**Stage 1 is built (`stage1-c`) and waiting for feedback.** Do not start Stage 2 until asked. See `CHANGELOG.md` for what changed.

This is a single-player game saved on the device. There is no server and no real multiplayer. The other newcomers are computer characters.

## Not proven yet
- Never run on a real iPhone. Speed, touch feel, sound and safe edges need a person to check.
- Tutorial time is worked out, not timed with a person: about 9 minutes if you read everything.
- Play time for a real person is an estimate (90 to 110 minutes). The robot takes about 50.
- Boss difficulty for a real person is an estimate.

## Known weak spots
- People are simple shapes with few animations. Faces do not move.
- The busiest views draw about 640,000 triangles. Automatic quality lowers detail if the phone struggles.
- Source lines are very long, which makes changes harder to review.

## Next, in order
1. Fix whatever real iPhone testing shows.
2. Better people and creature animation, more sounds.
3. Stage 2 land beyond the Water Gate (needs a go-ahead).
4. iPhone app wrapper.
5. Accounts, saves on a server and real multiplayer. The rules in `src/sim` are already separate from the screen so a server can run them.
