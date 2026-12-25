/** Proves the levelling times: plays each beat of chopping, mining and so on with real success chances. Run: npm run xp */
import {gatherChance, stealChance, toolTierFor, unitXp, xpForLevel} from '../src/sim/xp'; import {rng} from '../src/sim/rng'; import {MARKS, OBJ, STUN} from '../src/data/things'; import {TICK_MS} from '../src/config';
export function simulate(skill: string, seed = 1) {
  const R = rng(seed), out: Record<number, number> = {}; let xp = 0, l = 1, ticks = 0, bag = 0;
  if (skill === 'thieving') { const marks = Object.values(MARKS).map(m => m.level); for (let k = 30; k <= 96; k += 6) marks.push(k); // pockets of regions still to come
    while (l < 100) { const req = Math.max(...marks.filter(m => m <= l)); ticks += 2.5; if (R() < stealChance(l, req)) xp += unitXp(req) * .75; else ticks += STUN + .5; while (l < 100 && xp >= xpForLevel(l + 1)) out[++l] = ticks * TICK_MS / 3600000; } return out; }
  const real = Object.values(OBJ).filter(o => o.skill === skill && !/liar|vine|sprat/.test(o.id)).map(o => [o.level!, o.xp!]);
  const later: number[][] = []; for (let k = 28; k <= 100; k += 4) later.push([k, Math.round(unitXp(k) * (real[0][1] / unitXp(real[0][0])))]); // regions still to come unlock something every 4 levels
  const all = [...real, ...later];
  while (l < 100) { const [req, gain] = all.filter(a => a[0] <= l).sort((a, b) => b[1] - a[1])[0]; const tool = Math.max(toolTierFor(req), l >= 18 ? 3 : l >= 8 ? 2 : l >= 3 ? 1 : 0);
    ticks += 4; if (R() < gatherChance(l, req, tool)) { xp += gain; bag++; ticks += skill === 'woodcutting' ? .8 : skill === 'fishing' ? .5 : 2.4; if (bag >= 22) { bag = 0; ticks += 70; } } // walking between nodes and to the bank
    while (l < 100 && xp >= xpForLevel(l + 1)) out[++l] = ticks * TICK_MS / 3600000; }
  return out;
}
if (process.argv[1]?.includes('xpsim')) { const f = (h: number) => h < 1 ? (h * 60).toFixed(1) + ' min' : h.toFixed(1) + ' h'; console.log('level   target     ' + ['woodcutting', 'mining', 'fishing', 'thieving'].map(s => s.padEnd(12)).join('')); const r = ['woodcutting', 'mining', 'fishing', 'thieving'].map(s => simulate(s)); for (const [l, t] of [[2, '< 1 min'], [5, ''], [10, '15 min'], [25, ''], [50, '15 h'], [100, '200 h']] as [number, string][]) console.log(String(l).padEnd(8) + t.padEnd(11) + r.map(x => f(x[l]).padEnd(12)).join('')); console.log([2,3,4,5,6,8,10,15,20,25,50,100].map(l => l + ':' + xpForLevel(l)).join(' ')); }
