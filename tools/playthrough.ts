import {Game} from '../src/sim/game'; import {Bot} from '../src/sim/bot'; import {rng} from '../src/sim/rng';
const seeds = process.argv.slice(2).map(Number); for (const seed of seeds.length ? seeds : [1, 2, 3]) {
  const g = new Game(undefined, rng(seed)), b = new Bot(g), run = b.everything(); let t = 0;
  try { while (!run.next().done) { g.tick(); for (const e of g.events) if (['death'].includes(e.t)) b.note(`  died to ${e.by} (tick ${g.s.ticks})`); g.events.length = 0; if (++t > 60000) throw Error('Too long'); } } catch (e: any) { b.note('FAILED ' + e.message); const q = g.tracking(); if (q) b.note(q.id + ' step ' + g.s.quests[q.id].s + ': ' + g.stepOf(q).log); }
  console.log(`\nseed ${seed}: ${(g.s.ticks * .6 / 60).toFixed(1)} min, deaths ${g.s.deaths}, coins ${g.s.coins}, FL ${g.fighting()}\n` + b.log.join('\n') + '\n' + JSON.stringify(g.levels()));
}
