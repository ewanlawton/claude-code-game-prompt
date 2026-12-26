/** A robot player. It uses the same public controls as a person, and is used to prove the game can be finished. */
import {ITEMS, item} from '../data/items';
import {OBJ, RECIPES, SHOPS} from '../data/things';
import {PEOPLE} from '../data/people';
import {QUESTS, type Goal} from '../data/quests';
import {cheb} from './world';
import type {Game, Target} from './game';
type Run = Generator<void, any, void>;
export class Bot {
  log: string[] = []; note = (t: string) => this.log.push(t);
  constructor(public g: Game) { g.calm = true; }
  *wait(n = 1): Run { for (let i = 0; i < n; i++) yield; }
  *clear(): Run { let n = 0; while (this.g.dlg && n++ < 80) { const d = this.g.dlg; yield; if (this.g.dlg !== d) continue; if (d.i >= d.lines.length - 1 && d.choices?.length) this.g.choose(d.choices.length - 1); else this.g.next(); } }
  /** keep doing something until the condition is met */
  *until(ok: () => boolean, t: () => Target | null, verb = 'main', max = 3000): Run {
    for (let i = 0; i < max && !ok(); i++) { if (this.g.dlg) { yield* this.clear(); continue; } if (this.g.s.hp < this.g.maxHp() * .5) this.snack(); if (!this.g.me.intent) { const q = t(), l = q && this.ladder(q); if (l) this.g.act(l); else if (q) this.g.act(q, verb); } yield; }
    if (!ok()) throw Error('Bot is stuck: ' + JSON.stringify(t()) + ' ' + verb + ' at ' + this.g.me.x + ',' + this.g.me.z);
  }
  snack() { const g = this.g, best = g.s.bag.map((b, i) => [b && ITEMS[b.id].food || 0, i]).sort((a, b) => b[0] - a[0])[0]; if (best[0]) g.eat(best[1]); }
  /** the ladder to climb first, if something is in another part of the map */
  ladder(t: Target): Target | null { const g = this.g, e: any = t.k === 'tile' ? t : t.k === 'npc' ? g.npcs.find(n => n.p.id === t.id) : t.k === 'mob' ? g.mobs.find(m => m.uid === t.id) : t.k === 'obj' ? g.world.byId.get(t.id) : g.loot.find(l => l.uid === t.id), l = e && g.via([e.x, e.z]); return l ? {k: 'obj', id: l.id} : null; }
  *travel(t: Target): Run { for (let n = 0; n < 6; n++) { const l = this.ladder(t); if (!l) return; const was = this.g.me.x; this.g.act(l); for (let i = 0; i < 300 && this.g.me.intent; i++) yield; void was; } }
  near(def: string): Target | null { const g = this.g, m = g.me, o = g.world.objs.filter(o => o.def.id === def && o.out <= g.s.ticks && !o.gone).sort((a, b) => cheb(a.x, a.z, m.x, m.z) - cheb(b.x, b.z, m.x, m.z))[0]; return o ? {k: 'obj', id: o.id} : null; }
  *talk(id: string, pick?: string): Run { const g = this.g; yield* this.clear(); yield* this.travel({k: 'npc', id}); for (let n = 0; n < 5; n++) { g.act({k: 'npc', id}); for (let i = 0; i < 300 && !g.dlg; i++) { yield; if (!g.dlg && !g.me.intent) break; } if (g.dlg) break; } if (!g.dlg) throw Error('Could not talk to ' + id);
    if (pick) { while (g.dlg && g.dlg.i < g.dlg.lines.length - 1) { yield; g.next(); } const i = g.dlg?.choices?.findIndex(c => c.label.includes(pick)) ?? -1; if (i < 0) throw Error(id + ' has no option ' + pick); g.choose(i); } }
  *roomy(n: number): Run { const g = this.g; if (g.space() >= n) return; const keep = /axe|pick|rod|sword|mace|staff|bow|arrow|mote|blade|dough/; for (const id of new Set(g.s.bag.filter(Boolean).map(b => b!.id))) if (!keep.test(id) && !this.want.has(id)) { const c = g.count(id); if (g.s.map === 'windreach') { yield* this.shop('general'); g.sell(id, c); } } if (g.space() < n) { yield* this.until(() => this.close('bankbox'), () => this.near('bankbox')); g.s.bag.forEach((b, i) => { if (b && !this.want.has(b.id) && !/_axe|_pick|_rod|arrow|mote|dough/.test(b.id)) g.deposit(i); }); if (g.space() < n) for (const id of this.want) { const c = g.count(id); if (c > 4 && !ITEMS[id].stack) g.deposit(g.s.bag.findIndex(b => b?.id === id), c - 4); } } }
  want = new Set<string>();
  close(def: string) { const g = this.g; return g.world.objs.some(o => o.def.id === def && g.world.gap(o, g.me.x, g.me.z) <= 1) && !g.me.intent; }
  *shop(id: string): Run { const p = PEOPLE.find(p => p.shop === id)!, g = this.g; yield* this.clear(); yield* this.travel({k: 'npc', id: p.id}); for (let n = 0; n < 5; n++) { g.act({k: 'npc', id: p.id}, 'trade'); let open = false; for (let i = 0; i < 300 && g.me.intent; i++) yield; open = cheb(g.me.x, g.me.z, g.npcs.find(q => q.p === p)!.x, g.npcs.find(q => q.p === p)!.z) <= 3; if (open) return; } throw Error('No way to shop ' + id); }
  *gatherOnce(def: string): Run { const g = this.g, id = OBJ[def].item!, n = g.count(id); if (OBJ[def].bait && !g.count(OBJ[def].bait!)) yield* this.get(OBJ[def].bait!, 10); yield* this.roomy(1); const sk = OBJ[def].skill, was = sk ? g.s.xp[sk] : 0; yield* this.until(() => !!sk && g.s.xp[sk] > was || g.count(id) > n, () => this.near(def)); }
  /** Get hold of an item however possible: withdraw, craft, gather or buy. */
  *get(id: string, n: number): Run {
    const g = this.g; this.want.add(id); let guard = 0;
    while (g.carries(id) < n && guard++ < 400) {
      const bk = g.s.bank.find(b => b.id === id); if (bk && g.s.map === 'windreach') { if (guard % 5 === 4) yield* this.roomy(3); yield* this.until(() => this.close('bankbox'), () => this.near('bankbox')); g.withdraw(id, n); continue; }
      const def = Object.values(OBJ).find(o => o.item === id && (!o.skill || o.level! <= g.lvl(o.skill))); if (def && g.world.objs.some(o => o.def.id === def.id)) { yield* this.gatherOnce(def.id); continue; }
      const r = RECIPES.find(r => r.out === id && r.level <= g.lvl(r.skill)), shop = Object.keys(SHOPS).find(k => k !== 'cart' && SHOPS[k].stock.includes(id)), cost = item(id).value * (n - g.carries(id));
      if (shop && g.s.coins >= cost && (!r || /axe|pick/.test(id) || id === 'dough')) { yield* this.roomy(1); yield* this.shop(shop); g.buy(shop, id, n - g.carries(id)); yield; continue; }
      if (r) { yield* this.craft(r.id, 1); continue; }
      if (shop) { yield* this.earn(cost); continue; }
      throw Error('No way to get ' + id);
    }
    this.want.delete(id); if (g.carries(id) < n) throw Error('Gave up getting ' + id);
  }
  *craft(id: string, n: number): Run { const g = this.g, r = RECIPES.find(r => r.id === id)!; for (const [i, k] of r.use) { yield* this.get(i, k * n); this.want.add(i); } const def = {furnace: 'furnace', anvil: 'anvil', cook: this.g.s.map === 'cradle' ? 'range' : 'hearth', loom: 'loom', mill: 'millstone'}[r.station]!; yield* this.until(() => this.close(def), () => this.near(def)); yield* this.clear(); r.use.forEach(([i]) => this.want.delete(i)); g.make(id, n); let t = 0; while (g.making && t++ < 200) yield; }
  *earn(c: number): Run { const g = this.g; this.note('earning ' + c); while (g.s.coins < c) { for (let i = 0; i < 8; i++) yield* this.gatherOnce('whitebeam'); yield* this.shop('general'); g.sell('beam_log', 99); } }
  *train(k: string, n: number): Run {
    const g = this.g; let q = 0; while (g.lvl(k as any) < n && q++ < 500) { const lv = g.lvl(k as any);
      if (k === 'smithing') { yield* this.craft(lv >= 2 && g.count('ruddle_bar') ? 'ruddle_arrow' : 'ruddle_bar', 1); continue; }
      if (k === 'cooking') { yield* this.craft('minnow', 1); continue; }
      const o = Object.values(OBJ).filter(o => o.skill === k && o.level! <= lv && !/liar|vine|sprat/.test(o.id) && (!o.bait || o.id === 'herring_f')).sort((a, b) => b.level! - a.level!)[0]; yield* this.gatherOnce(o.id); }
  }
  wear(id: string) { const g = this.g, i = g.s.bag.findIndex(b => b?.id === id); if (i >= 0 && !g.lacks(id)) g.equip(i); }
  arm(style: string) { const w = {melee: ['nobody_blade','ruddle_sword','council_blade'], ranged: ['sway_bow','ash_bow'], magic: ['kite_staff','wind_staff']}[style]!; for (const x of w) if (this.g.s.gear.weapon?.id === x) return; for (const x of w) if (this.g.count(x) && !this.g.lacks(x)) { this.wear(x); break; } if (style === 'ranged' && !this.g.s.gear.quiver) this.wear('ruddle_arrow'); }
  *kill(mob: string, style: string, done: () => boolean): Run {
    const g = this.g; if (g.s.map === 'cradle') this.arm(style); else { this.arm(style); if (style !== 'melee' && !g.count(style === 'magic' ? g.fuel() : 'x') && !g.s.gear.quiver) yield* this.get(style === 'magic' ? g.fuel() : 'ruddle_arrow', 30); }
    for (let i = 0; i < 4000 && !done(); i++) {
      if (g.dlg) { yield* this.clear(); continue; }
      const m = g.me, on = g.mobs.find(b => b.tele); if (on) { const bad = (x: number, z: number) => on.tele!.tiles.some(t => t[0] === x && t[1] === z); if (bad(m.x, m.z)) { const p = g.world.path(m.x, m.z, (x, z) => !bad(x, z)); if (p?.length && !(m.intent?.target.k === 'tile')) { const e = p[p.length - 1]; g.act({k: 'tile', x: e[0], z: e[1]}); } yield; continue; } yield; continue; }
      if (g.s.hp < g.maxHp() * .45) this.snack();
      if (!m.intent) { const b = g.mobs.filter(b => b.def.id === mob && !b.dead && !b.hidden).sort((a, b) => cheb(a.x, a.z, m.x, m.z) - cheb(b.x, b.z, m.x, m.z))[0]; if (b) g.act(this.ladder({k: 'mob', id: b.uid}) || {k: 'mob', id: b.uid}); else if (!g.mobs.some(b => b.def.id === mob)) throw Error('No ' + mob); }
      yield;
    }
    if (!done()) throw Error('Could not defeat ' + mob);
  }
  *food(n: number): Run { const g = this.g; const have = () => g.s.bag.reduce((a, b) => a + (b && ITEMS[b.id].food || 0), 0); let i = 0; while (have() < n && i++ < 14) { yield* this.roomy(2); if (g.s.coins >= 60) { yield* this.shop('food'); g.buy('food', g.s.coins > 100 ? 'herring' : 'bread', 3); yield; } else yield* this.craft('minnow', 1); } }
  *solve(q: any, goal: Goal): Run {
    const g = this.g, met = () => g.s.quests[q.id].done || !g.stepOf(q).goals.includes(goal) || g.goalMet(q, goal);
    if ('talk' in goal) { const st = g.stepOf(q); if (st.take) for (const i in st.take) if (!item(i).key) yield* this.get(i, st.take[i]); return yield* this.talk(goal.talk); }
    if ('have' in goal) { for (const i in goal.have) { yield* this.get(i, goal.have[i]); this.want.add(i); } for (const i in goal.have) this.want.delete(i); return; }
    if ('level' in goal) return yield* this.train(goal.level, goal.n);
    if ('gear' in goal) { let id = goal.gear.find(i => g.count(i) && !g.lacks(i)); if (!id) { id = goal.gear.find(i => ITEMS[i].value <= g.s.coins && Object.entries(SHOPS).some(([k, s]) => k !== 'cart' && s.stock.includes(i)))!; yield* this.get(id, 1); } this.wear(id); yield; return; }
    const [a, b, c] = goal.ev.split(':');
    if (a === 'near') { const [x, z] = b.split(',').map(Number); return yield* this.until(met, () => ({k: 'tile', x, z})); }
    if (a === 'tab') { yield* this.wait(2); g.sig(goal.ev); return; }
    if (a === 'walk' || a === 'run') { const far = a === 'run' ? 5 : 1; for (let n = 0; !met() && n < 40; n++) { const to = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, z]) => [g.me.x + x * far, g.me.z + z * far]).filter(([x, z]) => g.world.free(x, z)); const [x, z] = to[n % to.length]; g.act({k: 'tile', x, z}); yield* this.wait(5); } return; }
    if (a === 'outside') { return yield* this.until(met, () => ({k: 'tile', x: 105, z: 22})); }
    if (a === 'below' || a === 'above') { const st = g.stepOf(q), id = (st.at as any).obj.slice(1); return yield* this.until(met, () => ({k: 'obj', id})); }
    if (a === 'camera') { yield* this.wait(3); g.sig('camera'); return; }
    if (a === 'deposit') { yield* this.until(() => this.close('bankbox'), () => this.near('bankbox')); g.deposit(g.s.bag.findIndex(b => b && !/sword|axe|pick/.test(b.id))); return; }
    if (a === 'gather') { const o = Object.values(OBJ).find(o => o.item === b && g.world.objs.some(w => w.def.id === o.id))!; while (!met()) yield* this.gatherOnce(o.id); return; }
    if (a === 'make') { while (!met()) yield* this.craft(b, 1); return; }
    if (a === 'inspect') { if (c !== '*') return yield* this.until(met, () => this.near(c), 'look'); for (const o of Object.values(OBJ).filter(o => o.kind === b)) { if (met()) return; if (g.world.objs.some(w => w.def.id === o.id)) { yield* this.until(() => !!g.events.length && met() || this.looked(o.id), () => this.near(o.id), 'look', 400); } } return; }
    if (a === 'kill') { if (b === 'tatter' || b === 'doorkeeper') { yield* this.food(110); return yield* this.kill(b, b === 'tatter' ? 'magic' : 'ranged', met); } return yield* this.kill(b, c === '*' ? 'melee' : c === 'safe' ? 'ranged' : c, met); }
    if (a === 'use') { const st = g.stepOf(q); if (st.take) for (const i in st.take) if (!item(i).key) yield* this.get(i, st.take[i]); return yield* this.until(met, () => b[0] === '@' ? {k: 'obj', id: b.slice(1)} : this.near(b)); }
    throw Error('Bot cannot ' + goal.ev);
  }
  looked(id: string) { return this.g.active().some(q => Object.values(this.g.s.quests[q.id].c).some(v => Array.isArray(v) && v.some(x => x.endsWith(':' + id)))); }
  *quest(id: string): Run {
    const g = this.g, q = QUESTS.find(q => q.id === id)!, t0 = g.s.ticks; if (!g.s.quests[id]) { yield* this.talk(q.giver, 'Can I help'); while (g.dlg && g.dlg.i < g.dlg.lines.length - 1) { yield; g.next(); } g.choose(0); yield; }
    let guard = 0; while (!g.s.quests[id].done && guard++ < 200) { yield* this.clear(); if (g.s.quests[id].done) break; const st = g.stepOf(q), goal = st.goals.find(x => !g.goalMet(q, x)); if (!goal) { yield; continue; } yield* this.solve(q, goal); yield; }
    yield* this.clear(); if (!g.s.quests[id].done) throw Error('Quest stuck: ' + id); this.note(`${q.name}: ${((g.s.ticks - t0) * .6 / 60).toFixed(1)} min`);
  }
  *everything(order = ['mill', 'stones', 'blade', 'clouds', 'soup', 'tatter', 'cell']): Run { if (!this.g.s.quests.cradle) this.g.startQuest('cradle'); yield* this.quest('cradle'); let n = 0; while (this.g.s.map !== 'windreach' && n++ < 20) yield; for (const q of order) yield* this.quest(q); }
}
