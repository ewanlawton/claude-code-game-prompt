/** Small things that happen near you by themselves. One at a time, a few minutes apart, and never while you are busy, indoors or in trouble. */
import {BUTTONS, CALLERS, LOOSE, LOST, RUNAWAYS, type Caller, type Runaway} from '../data/happenings';
import type {Person} from '../data/people';
import {choices} from './talker';
import type {Choice, Game, Mob, Npc} from './game'; type Pt = [number, number];
export interface Happening { kind: 'loose' | 'lost' | 'caller' | 'buttons'; id: string; until: number; uid?: number; slips?: number; steps?: number; who?: string; came?: boolean; drops?: number }
const cheb = (a: {x: number; z: number}, b: {x: number; z: number}) => Math.max(Math.abs(a.x - b.x), Math.abs(a.z - b.z));
const AROUND: Pt[] = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
const night = (g: Game) => g.hour() >= 20.5 || g.hour() < 5;
const outside = (g: Game) => g.s.map === 'windreach' && !g.world.under(g.me.x, g.me.z) && !g.world.buildingAt(g.me.x, g.me.z);
const near = (g: Game, d: number) => g.npcs.filter(n => cheb(n, g.me) <= d && !n.chase && !g.world.buildingAt(n.x, n.z)).sort((a, b) => cheb(a, g.me) - cheb(b, g.me));
/** a free tile out of doors, so many steps away, that you could walk to */
function place(g: Game, a: number, b: number): Pt | null {
  for (let i = 0; i < 40; i++) { const t = g.rnd() * 6.283, r = a + g.rnd() * (b - a), x = Math.round(g.me.x + Math.sin(t) * r), z = Math.round(g.me.z + Math.cos(t) * r); if (!g.world.free(x, z) || g.world.buildingAt(x, z) || g.npcs.some(n => n.x === x && n.z === z)) continue; const p = g.world.path(g.me.x, g.me.z, (p, q) => p === x && q === z, [x, z]); if (p?.length && p.length < b * 2.5) return [x, z]; } return null;
}
/** whoever is close says the line meant for them, or else somebody says the one for anybody */
function shout(g: Game, l: [string, string][], late = 0) { const by = near(g, 12); let hit = by.find(n => l.some(q => q[0] === n.p.id)), t = hit && l.find(q => q[0] === hit!.p.id)![1]; if (!hit && (hit = by[0])) { const any = l.filter(q => !q[0]); t = any.length ? any[Math.floor(g.rnd() * any.length)][1] : ''; } if (hit && t) { const quiet = /^\(quiet\) /; g.emit('bubble', {id: hit.p.id, text: t.replace(quiet, ''), say: true, late}); } }
const seen = (g: Game, id: string) => g.s.heard['hap:' + id] || 0, mark = (g: Game, id: string) => { g.s.heard['hap:' + id] = seen(g, id) + 1; };
const least = <T extends {id: string}>(g: Game, l: T[]): T | undefined => { const m = Math.min(...l.map(q => seen(g, q.id))), p = l.filter(q => seen(g, q.id) === m); return p[Math.floor(g.rnd() * p.length)]; };

/** make one happen now. Also used by the test menu */
export function happen(g: Game, want = ''): boolean {
  const t = g.s.ticks; if (g.hap) clear(g);
  const loose = RUNAWAYS.filter(r => (r.when === 'night') === night(g)), lost = Object.keys(LOST).filter(i => !g.carries(i)).map(id => ({id})), call = CALLERS.filter(c => { const n = g.npcs.find(n => n.p.id === c.who); return !!n && cheb(n, g.me) < 26 && cheb(n, g.me) > 3 && !g.wanted(c.who) && !g.world.buildingAt(n.x, n.z); });
  const kinds = [...loose.map(r => ({id: r.id, k: 'loose' as const, r})), ...lost.map(q => ({id: q.id, k: 'lost' as const, r: q})), ...call.map(c => ({id: c.id, k: 'caller' as const, r: c})), {id: 'buttons', k: 'buttons' as const, r: null}].filter(q => !want || q.id === want);
  if (want && !kinds.length) { const r = RUNAWAYS.find(r => r.id === want), c = CALLERS.find(c => c.id === want); if (r) kinds.push({id: r.id, k: 'loose', r}); else if (c) kinds.push({id: c.id, k: 'caller', r: c}); } const e = kinds.length ? least(g, kinds) : undefined; if (!e) return false;
  if (e.k === 'loose') { const at = place(g, 5, 8), r = e.r as Runaway; if (!at) return false; const b: Mob = {uid: g.newId(), def: LOOSE['loose_' + r.id], home: [...at], x: at[0], z: at[1], trail: [], face: 0, hp: 1, on: false, cd: 0, dead: 0, stun: 0, swings: 0, hidden: false, act: 'idle'}; g.mobs.push(b); g.hap = {kind: 'loose', id: r.id, uid: b.uid, slips: r.slips, steps: 0, until: t + 130}; shout(g, r.cry, .4); g.say(r.start, 'rare'); }
  else if (e.k === 'lost') { const at = place(g, 3, 6); if (!at) return false; g.loot.push({uid: g.newId(), id: e.id, n: 1, x: at[0], z: at[1], until: t + 260}); g.hap = {kind: 'lost', id: e.id, until: t + 5}; g.say(LOST[e.id].near, 'rare'); g.emit('happen', {x: at[0], z: at[1]}); }
  else if (e.k === 'caller') { const c = e.r as Caller, n = g.npcs.find(n => n.p.id === c.who)!; g.hap = {kind: 'caller', id: c.id, who: c.who, until: t + 90}; n.path = []; n.hold = 0; g.say(`${n.p.name} is coming over to you.`, 'rare'); }
  else { g.hap = {kind: 'buttons', id: 'buttons', drops: 7, until: t + 40}; g.say('Something small hits you on the head. Then something else.', 'rare'); shout(g, BUTTONS, 1.5); }
  mark(g, e.id); g.emit('sound', {s: 'note'}); return true;
}
function clear(g: Game) { const h = g.hap; g.hap = null; if (h?.uid) g.mobs = g.mobs.filter(b => b.uid !== h.uid); if (h?.who) { const n = g.npcs.find(n => n.p.id === h.who); if (n) { n.path = []; n.goal = -1; n.hold = 2; } } }

export function tickHappen(g: Game) {
  const s = g.s, t = s.ticks, h = g.hap;
  if (!h) {
    if (s.map !== 'windreach' || g.calm) return; if (!g.nextHap) g.nextHap = t + 260 + Math.floor(g.rnd() * 200); if (t < g.nextHap || t % 4) return;
    if (!outside(g) || g.dlg || g.me.fight !== null || g.making || g.supped || g.me.intent && g.me.intent.verb !== 'main' || s.quests.cell && !s.quests.cell.done && s.quests.cell.s >= 6) return; if (happen(g)) g.nextHap = t + 700 + Math.floor(g.rnd() * 600); else g.nextHap = t + 40; return;
  }
  if (t > h.until && !(g.dlg && h.kind === 'caller')) { if (h.kind === 'loose') g.say(h.id === 'lantern' ? 'The light goes behind something, and does not come out.' : 'It gets away. Good for it, really.'); clear(g); return; }
  if (h.kind === 'buttons' && t % 2 && h.drops! > 0) { const at = place(g, 1, 5); h.drops!--; if (at) { g.loot.push({uid: g.newId(), id: 'button', n: 1, x: at[0], z: at[1], until: t + 200}); g.emit('happen', {x: at[0], z: at[1]}); } }
  if (h.kind === 'loose') flee(g, g.mobs.find(b => b.uid === h.uid), h);
}
/** a step at a time, away from you, and only as fast as makes it interesting: you can always win */
function flee(g: Game, b: Mob | undefined, h: Happening) {
  if (!b) return clear(g); const d = cheb(b, g.me), lamp = h.id === 'lantern'; b.trail = []; b.act = 'idle';
  if (lamp && d > 14) return; if (d > (lamp ? 6 : 4) && (lamp || g.rnd() < .6)) return; if (lamp && ++h.steps! > 26) { const r = RUNAWAYS.find(r => r.id === 'lantern')!; g.emit('happen', {x: b.x, z: b.z}); clear(g); g.openLines(['note: ' + r.caught]); g.s.heard['hap:followed'] = 1; g.learn(['small_lantern']); shout(g, Object.entries(r.thanks), 3); return; }
  hop(g, b, 1);
}
function hop(g: Game, b: Mob, n: number) {
  const from: Pt[] = [[b.x, b.z]];
  for (let i = 0; i < n; i++) { let best: Pt | null = null, far = -1; for (const [dx, dz] of AROUND) { const x = b.x + dx, z = b.z + dz; if (!g.world.canStep(b.x, b.z, dx, dz) || g.world.buildingAt(x, z) || g.npcs.some(o => o.x === x && o.z === z) || x === g.me.x && z === g.me.z || from.some(p => p[0] === x && p[1] === z)) continue; let open = 0; for (const [p, q] of AROUND) if (g.world.free(x + p, z + q)) open++; const v = Math.hypot(x - g.me.x, z - g.me.z) + open * .12 + g.rnd() * .5 - Math.max(0, Math.hypot(x - b.home[0], z - b.home[1]) - 9) * 1.2; if (v > far) { far = v; best = [x, z] as Pt; } } if (!best) break; b.face = Math.atan2(best[0] - b.x, best[1] - b.z); b.x = best[0]; b.z = best[1]; from.push(best); }
  if (from.length > 1) { b.trail = from; b.act = 'walk'; }
}
/** you got to it. It may have other plans */
export function grab(g: Game, b: Mob) {
  const h = g.hap, r = RUNAWAYS.find(r => 'loose_' + r.id === b.def.id); if (!r || h?.uid !== b.uid) return; g.me.act = 'pick';
  if (h.slips! > 0) { h.slips!--; g.say(r.slip[h.slips! % r.slip.length], 'info'); g.emit('sound', {s: r.id === 'hen' ? 'pet' : 'miss'}); g.emit('slipped', {uid: b.uid}); hop(g, b, 3); h.until = Math.max(h.until, g.s.ticks + 60); return; }
  clear(g); g.s.tally.caught = (g.s.tally.caught || 0) + 1; g.say(r.caught, 'good'); g.s.coins += r.coins; for (const i in r.items || {}) g.give(i, r.items![i]); g.emit('sound', {s: 'badge'}); g.emit('parcel', {title: 'Caught!', items: r.items || {}, coins: r.coins}); shout(g, Object.entries(r.thanks), 1);
}
/** somebody walking over to you. Says whether it has dealt with this person's beat */
export function approach(g: Game, n: Npc): boolean {
  const h = g.hap; if (h?.kind !== 'caller' || h.who !== n.p.id) return false; const d = cheb(n, g.me), c = CALLERS.find(c => c.id === h.id)!; if (g.dlg) return true;
  if (d <= 2) { n.face = Math.atan2(g.me.x - n.x, g.me.z - n.z); n.path = []; if (!h.came) { h.came = true; h.until = g.s.ticks + 45; g.emit('bubble', {id: n.p.id, text: c.call, say: true}); g.emit('sound', {s: 'note'}); } else if ((h.until - g.s.ticks) % 14 === 0) g.emit('bubble', {id: n.p.id, text: c.call, say: true}); return true; }
  if (d > 30 || !outside(g)) return false; const last = n.path[n.path.length - 1]; if (!last || Math.max(Math.abs(last[0] - g.me.x), Math.abs(last[1] - g.me.z)) > 2) n.path = g.world.path(n.x, n.z, (x, z) => Math.max(Math.abs(x - g.me.x), Math.abs(z - g.me.z)) === 1, [g.me.x, g.me.z]) || []; const p = n.path[0]; if (!p) return true;
  if (g.npcs.some(o => o !== n && o.x === p[0] && o.z === p[1])) { if ((n.wait = (n.wait || 0) + 1) < 3) return true; } n.wait = 0; n.path.shift(); n.face = Math.atan2(p[0] - n.x, p[1] - n.z); n.trail = [[n.x, n.z], p]; n.x = p[0]; n.z = p[1]; return true;
}
/** what they came over for */
export function called(g: Game, p: Person): boolean {
  const h = g.hap; if (h?.kind !== 'caller' || h.who !== p.id) return false; const c = CALLERS.find(c => c.id === h.id)!; clear(g);
  g.openLines(c.say, undefined, c.replies.map(([label, as, answer, give]): Choice => ({label, as, go: () => {
    if (give?.coins && give.coins < 0 && g.s.coins < -give.coins) return g.openLines([`${p.id}: You haven’t got it, have you? (quiet) No. Me neither.`]); const s = g.s; s.manner[as] = (s.manner[as] || 0) + 1; if (give?.mood) s.mood[p.id] = Math.min(6, (s.mood[p.id] || 0) + give.mood); if (give?.coins) { s.coins += give.coins; g.emit('sound', {s: 'coin'}); } for (const i in give?.items || {}) g.give(i, give!.items![i]);
    const tip = () => { const at = g.untold(); return at ? [`garrick: Right. There’s something ${g.wayTo(at)} that nobody’s looked at. Not properly.`, 'garrick: (quiet) I looked at it. But only for a bit.'] : ['garrick: ...You’ve seen all of it. You’ve seen more than I have. (sad) I’ll have to buy facts off YOU.']; };
    g.openLines(answer.flatMap(l => l === 'TIP' ? tip() : [l])); if (give?.mood && g.dlg) g.dlg.felt = 1; if (give?.items || give?.coins! > 0) g.emit('parcel', {title: 'From ' + p.name, items: give!.items || {}, coins: Math.max(0, give!.coins || 0)});
  }}))); return true;
}
/** "is this yours?" */
export function lostFor(g: Game, p: Person): Choice[] {
  return Object.entries(LOST).filter(([i, l]) => l.who === p.id && g.count(i)).map(([i, l]) => ({label: l.ask, as: 'star', go: () => { if (!g.take(i, 1)) return; const s = g.s; s.coins += l.coins; s.tally.returned = (s.tally.returned || 0) + 1; s.mood[p.id] = Math.min(6, (s.mood[p.id] || 0) + 1); for (const k in l.items || {}) g.give(k, l.items![k]); g.emit('sound', {s: 'coin'}); g.openLines(l.say, undefined, choices(g, p)); if (g.dlg) g.dlg.felt = 1; g.emit('parcel', {title: 'From ' + p.name, items: l.items || {}, coins: l.coins}); }}));
}
