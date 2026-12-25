import {describe, expect, it} from 'vitest';
import {Game} from './sim/game'; import {Bot} from './sim/bot'; import {rng} from './sim/rng'; import {exportCode, fixSave, importCode, newSave} from './sim/state'; import {jumpTo, finishStep} from './sim/debug';
import {levelForXp, SKILLS, targetHours, xpForLevel} from './sim/xp'; import {ITEMS} from './data/items'; import {MOBS, OBJ, RECIPES, SHOPS, TIER} from './data/things'; import {PEOPLE, SIGNS} from './data/people'; import {QUESTS} from './data/quests'; import {hasArt} from './view/icons';
const run = (g: Game, gen: Generator<any>, max = 60000) => { let t = 0; while (!gen.next().done) { g.tick(); g.events.length = 0; if (++t > max) throw Error('too long'); } };
const ready = (seed = 1) => { const g = new Game(undefined, rng(seed)); jumpTo(g, 'mill'); return g; };
describe('XP', () => {
  it('levels always cost more, and survive a round trip', () => { for (let l = 1; l < 100; l++) { expect(xpForLevel(l + 1)).toBeGreaterThan(xpForLevel(l)); expect(levelForXp(xpForLevel(l + 1))).toBe(l + 1); expect(levelForXp(xpForLevel(l + 1) - 1)).toBe(l); } });
  it('reaches 100 in roughly 200 hours', () => { expect(targetHours(100)).toBeGreaterThan(150); expect(targetHours(100)).toBeLessThan(260); });
});
describe('combat', () => {
  it('has a triangle: the right style hits more often', () => { const g = ready(), m = g.mobs.find(m => m.def.id === 'chaffling')!; g.s.xp.might = g.s.xp.aim = g.s.xp.spellcraft = 2000; const c = (s: any) => g.chance(s, m.def); expect(c('magic')).toBeGreaterThan(c('melee')); expect(c('melee')).toBeGreaterThan(c('ranged') - .01); });
  it('kills something, and it comes back', () => { const g = ready(); g.s.xp.might = 5000; const b = new Bot(g); run(g, b.kill('nibbler', 'melee', () => !!g.s.kills.nibbler)); expect(g.s.kills.nibbler).toBe(1); const d = g.mobs.find(m => m.dead)!; for (let i = 0; i < 200; i++) g.tick(); expect(d.dead).toBe(0); });
  it('dying costs a few coins, keeps everything else and wakes you in town', () => { const g = ready(); g.s.coins = 500; const bag = JSON.stringify(g.s.bag); g.die('A test'); expect(g.s.coins).toBe(450); expect(JSON.stringify(g.s.bag)).toBe(bag); expect(g.s.hp).toBe(g.maxHp()); expect(g.s.deaths).toBe(1); expect(g.s.quests.cradle.done).toBe(true); });
  it('you cannot die in the tutorial', () => { const g = new Game(undefined, rng(3)); for (let i = 0; i < 200; i++) (g as any).hurt(9, 'A test'); expect(g.s.hp).toBeGreaterThan(0); expect(g.s.deaths).toBe(0); });
});
describe('drops', () => {
  it('every drop is a real item, and rates match the tiers', () => { for (const m of Object.values(MOBS)) for (const [id, a, b, t] of m.drops) { expect(ITEMS[id], id).toBeTruthy(); expect(a).toBeLessThanOrEqual(b); expect(TIER[t]).toBeGreaterThan(0); } expect(TIER.rare).toBeLessThan(TIER.uncommon); expect(TIER['very rare']).toBeLessThan(TIER.rare); });
});
describe('data', () => {
  it('every item has a picture, and shops, recipes and quests only use real items', () => { for (const i of Object.values(ITEMS)) expect(hasArt(i.shape), i.id).toBe(true); for (const s of Object.values(SHOPS)) for (const i of s.stock) expect(ITEMS[i], i).toBeTruthy(); for (const r of RECIPES) { expect(ITEMS[r.out], r.out).toBeTruthy(); for (const [i] of r.use) expect(ITEMS[i], i).toBeTruthy(); } for (const o of Object.values(OBJ)) if (o.item) expect(ITEMS[o.item], o.item).toBeTruthy(); for (const q of QUESTS) for (const s of q.steps) for (const k of [s.give, s.take, s.skip, q.items]) for (const i in k || {}) expect(ITEMS[i], i).toBeTruthy(); });
  it('no speech is longer than three short lines', () => { const all = [...PEOPLE.flatMap(p => [...p.hello, ...(p.star || []), ...p.chat, ...Object.values(p.after || {}).flat()]), ...QUESTS.flatMap(q => [...q.offer, ...q.steps.flatMap(s => s.say || [])]), ...Object.values(SIGNS).flat()]; for (const l of all) expect(l.length, l).toBeLessThan(142); });
  it('has no unfinished text', () => { expect(JSON.stringify([PEOPLE, QUESTS, ITEMS, OBJ, MOBS, SIGNS])).not.toMatch(/TODO|lorem|placeholder|FIXME|undefined/i); });
});
describe('shops and bank', () => {
  it('buys, sells, stores and returns', () => { const g = ready(); g.s.bag.fill(null); g.s.coins = 1000; const id = SHOPS.general.stock[0]; g.buy('general', id, 1); expect(g.count(id)).toBe(1); const c = g.s.coins; g.sell(id, 1); expect(g.s.coins).toBe(c + g.sellPrice(id)); g.add('ruddle_ore', 3); g.depositAll(); expect(g.space()).toBe(g.s.bag.length); g.withdraw('ruddle_ore', 3); expect(g.count('ruddle_ore')).toBe(3); });
});
describe('saving', () => {
  it('exports and imports exactly', () => { const g = ready(); g.s.name = 'Zoë'; expect(importCode(exportCode(g.s))).toEqual(g.s); expect(() => importCode(exportCode(g.s).slice(0, -9))).toThrow(); expect(() => fixSave({})).toThrow(); });
  it('fills in anything an older save is missing', () => { const s: any = newSave(); delete s.kills; delete s.xp.binding; s.bag.length = 10; const f = fixSave(s); expect(f.kills).toEqual({}); expect(f.xp.binding).toBe(0); expect(f.bag.length).toBe(24); expect(SKILLS.every(k => f.xp[k] >= 0)).toBe(true); });
});
describe('quests', () => {
  it('can all be finished from a fresh save, closing and reopening the game every 400 beats', () => {
    let g = new Game(undefined, rng(11)), b = new Bot(g), t = 0, loads = 0; const order = ['cradle', 'mill', 'stones', 'blade', 'clouds', 'soup', 'tatter', 'cell'];
    for (const q of order) { let gen = q === 'cradle' ? (g.s.quests.cradle || g.startQuest('cradle'), b.quest(q)) : b.quest(q); for (;;) { if (gen.next().done) { if (q === 'cradle') for (let i = 0; i < 20 && g.s.map === 'cradle'; i++) g.tick(); break; } g.tick(); g.events.length = 0; if (++t > 70000) throw Error('too long in ' + q); if (t % 400 === 0 && !g.dlg && g.s.quests[q]) { g = new Game(fixSave(JSON.parse(JSON.stringify(g.s))), rng(t)); b = new Bot(g); gen = b.quest(q); loads++; } } }
    expect(order.every(q => g.s.quests[q].done)).toBe(true); expect(loads).toBeGreaterThan(5);
  }, 60000);
  it('every tutorial step can be skipped', () => { const g = new Game(undefined, rng(2)); g.startQuest('cradle'); for (let i = 0; i < 80 && !g.s.quests.cradle.done; i++) { g.closeDlg(); g.skipStep(); g.tick(); } expect(g.s.quests.cradle.done).toBe(true); g.closeDlg(); g.tick(); expect(g.s.map).toBe('windreach'); expect(g.s.gear.weapon?.id).toBeTruthy(); });
  it.each(QUESTS.filter(q => !q.tutorial).map(q => q.id))('the test menu can jump to %s, and the robot can finish it', id => { const g = new Game(undefined, rng(5)); jumpTo(g, id); run(g, new Bot(g).quest(id)); expect(g.s.quests[id].done).toBe(true); }, 60000);
  it('the test menu can finish every step', () => { const g = ready(); for (const q of QUESTS.filter(q => !q.tutorial)) { g.startQuest(q.id); for (let i = 0; i < 60 && !g.s.quests[q.id].done; i++) { g.tracked = q.id; g.closeDlg(); finishStep(g); g.tick(); } expect(g.s.quests[q.id].done, q.id).toBe(true); } });
});
