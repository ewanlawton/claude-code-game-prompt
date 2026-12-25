# Progress and roadmap

**Stage 1 is built (`stage1-e`) and waiting for feedback.** Do not start Stage 2 until asked. See `CHANGELOG.md` for what changed.

This is a single-player game saved on the device. There is no server and no real multiplayer. The other newcomers are computer characters.

## Not proven yet
- This build has not been run on a real iPhone. In recordings of `stage1-d` it ran at about 30 to 57 frames a second while moving, not a steady 60, and this build draws about 7% more.
- Tutorial time is worked out, not timed with a person: about 9 minutes if you read everything.
- Play time for a real person is an estimate (90 to 110 minutes). The robot takes about 50.
- Boss difficulty for a real person is an estimate.

## Known weak spots
- People have big, simple faces that blink but do not talk or change expression. There are few animations.
- Town draws about 610,000 triangles at the normal zoom, and the busiest part of the Cradle about 810,000. Automatic quality lowers detail if the phone struggles.
- Music and sounds are made in code. Levels were measured, but only a person can say if they sound good.
- Every person shares one body shape.
- Source lines are very long, which makes changes harder to review.

## Next, in order
1. Fix whatever real iPhone testing shows, speed first.
2. More body shapes, more animation, faces that react.
3. Stage 2 land beyond the Water Gate (needs a go-ahead).
4. iPhone app wrapper.
5. Accounts, saves on a server and real multiplayer. The rules in `src/sim` are already separate from the screen so a server can run them.
