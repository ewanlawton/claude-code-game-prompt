/** The night of the Still Supper: everybody comes, the sun goes down while they eat, and they all walk home. */
import {DAY_TICKS} from '../config';
import {FACE, GUESTS, TABLE_TALK, type Guest} from '../data/supper';
import type {Game, Npc} from './game';
const LAY = 4, STAY = 160;
/** 0: no supper. 1: a queue is forming. 2: they are eating */
export function supper(g: Game): 0 | 1 | 2 { const q = g.s.quests.clouds; if (!q || g.s.map !== 'windreach') return 0; if (q.done) return g.s.flags.feast && g.s.ticks - q.t < STAY && g.supped ? 2 : 0; return q.s < LAY ? 0 : q.s === LAY ? 1 : 2; }
const table = (g: Game) => g.world.objs.find(o => o.def.id === 'feast');
const SEAT = new Map(GUESTS.map(q => [q.id, q]));
export function seatOf(g: Game, id: string): (Guest & {x: number; z: number; face: number}) | null {
  const q = SEAT.get(id), k = q ? supper(g) : 0, t = k && table(g); return !q || !t || k === 1 && !q.early ? null : {...q, x: t.x + q.at[0], z: t.z + q.at[1], face: FACE[q.f]};
}
const far = (a: {x: number; z: number}, b: {x: number; z: number}) => Math.max(Math.abs(a.x - b.x), Math.abs(a.z - b.z));
/** the ones who live a long way off are already most of the way here: just out of sight, and hurrying */
function fetch(g: Game, n: Npc) {
  const s = seatOf(g, n.p.id)!; n.goal = -1; n.path = []; if (far(n, s) < 13) return; const near = g.world.path(s.x, s.z, (x, z) => Math.hypot(x - g.me.x, z - g.me.z) > 12 && !g.world.buildingAt(x, z) && !g.npcs.some(o => o !== n && o.x === x && o.z === z)); const p = near && near[near.length - 1]; if (p) { n.x = p[0]; n.z = p[1]; n.path = []; n.goal = -1; n.trail = []; n.hold = 0; }
}
export function tickSupper(g: Game) {
  const k = supper(g); if (k !== g.supped) { const was = g.supped; g.supped = k; if (k) { for (const n of g.npcs) if (seatOf(g, n.p.id)) fetch(g, n); } else if (was) g.say('The supper breaks up. Somebody is singing, all the way home.', 'info'); }
  if (k !== 2) return; /* the sun sets on it, quickly */ if (g.hour() > 5 && g.hour() < 19.2) g.s.time += DAY_TICKS / 24 * .1;
  if (g.s.ticks % 9 === 0 && !g.dlg) { const t = table(g), [id, text] = TABLE_TALK[g.said++ % TABLE_TALK.length], n = g.npcs.find(n => n.p.id === id), s = n && seatOf(g, id); if (t && s && n.x === s.x && n.z === s.z && far(g.me, t) < 11) g.emit('bubble', {id, text, say: true}); }
}
