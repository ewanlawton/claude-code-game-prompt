/** The rules of the game. No graphics in here: screens listen to `events` and call the public methods. */
import {VISIONS} from '../data/lore';
import {HAIRS, LEGS, SKINS, TOPS} from '../data/wardrobe';
import {BUNDLE_BEATS, DAY_TICKS, DEATH_COIN_LOSS, STACK_MAX} from '../config';
import {ITEMS, item, type Slot, type Style} from '../data/items';
import {aFoe} from '../data/fallen';
import {MARKS, MARKUP, MOBS, OBJ, GENERAL_RATE, RECIPES, SELL_RATE, SHOPS, SPELLS, STUN, TIER, buyerOf, wants, type MobDef, type Recipe, type Shape} from '../data/things';
import {PEOPLE, PERSON, SIGNS, SIGNS_MORE, SIGNS_SINCE, type Person} from '../data/people'; import {POCKET} from '../data/pockets';
import {QUEST, QUESTS, type Goal, type Mark, type Quest, type Step, type Pick} from '../data/quests';
import {COMBAT, fightingLevel, gatherChance, levelForXp, stealChance, unitXp, SKILL_NAME, SKILLS, type Skill, xpForLevel} from './xp';
import {cheb, DIRS, World, type Obj, type Pt} from './world';
import {CRIES} from '../data/cries'; import {BADGE_IDS, NUDGE} from '../data/badges';
import {DOORFRAME, PATHS} from '../data/paths';
import {AGAIN} from '../data/looks'; import {FEATS, INBOOK, PAL, PALAT, PALS, type Pal} from '../data/finds';
import {newSave, type Save, type Stack} from './state';
import {BOOK, BOOK_AGAIN, KINDS} from '../data/books'; import {SECRET} from '../data/secrets'; import {axeLoan, count, orchardWork, watchWork} from './watch'; import {knack, KNACKS, type Kind} from '../data/knacks'; import {BARKS} from '../data/barks'; import {HENS, PECKED, PETS, SNIFFED} from '../data/pets'; import {EVENING} from '../data/evening'; import {treats} from './treats'; import {BENCH} from '../data/treats'; import {approach, called, grab, happen, lostFor, tickHappen, type Happening} from './happenings'; import {seatOf, tickSupper} from './supper'; import {choices, greet, holds, learn, tickChat, type Chat} from './talker';

export type GEvent = {t: string; [k: string]: any};
export interface Mover { x: number; z: number; trail: Pt[]; face: number }
export interface Mob extends Mover { /** the beat you first hurt it */ met?: number; uid: number; def: MobDef; home: Pt; hp: number; on: boolean; cd: number; dead: number; stun: number; swings: number; /** arrows in it, by kind */ stuck?: Record<string, number>; tele?: {tip?: string; own?: {name: string; tip: string; then?: string}; tiles: Pt[]; at: number; kind: string; /** a second move straight after */ more?: Shape}; /** bosses: how far into the fight */ stage?: number; when?: string; hidden: boolean; act: string }
export interface Npc extends Mover { p: Person; path: Pt[]; hold: number; leg: number; /** where they are heading */ goal?: number; wait?: number; /** stallholders: beats until they turn round, and whether their back is turned */ turn?: number; back?: boolean; /** on a round: which stop, and how long they stay */ stop?: number; rest?: number; /** the Watch: after you until this beat */ chase?: number; blows?: number }
export interface Loot { uid: number; id: string; n: number; x: number; z: number; until: number }
export type Target = {k: 'obj'; id: string} | {k: 'npc'; id: string} | {k: 'mob'; id: number} | {k: 'loot'; id: number} | {k: 'tile'; x: number; z: number};
export interface Intent { target: Target; verb: string }
export interface Choice { label: string; go: () => void; /** how it is drawn: star, shop, new, old, chat, more, bye, or a manner of speaking */ as?: string }
export interface Dialogue { lines: {who: string; name: string; text: string; /** how they say it */ mood?: string}[]; i: number; choices?: Choice[]; end?: () => void; /** the same words as before, with something else to say to them */ still?: boolean; /** what they thought of what you just said: 1 liked it, -1 did not */ felt?: number }
const ORDER: Record<Style, Style> = {melee: 'ranged', ranged: 'magic', magic: 'melee'}; // each style beats the next
export const WEAPON_SKILL: Record<Style, Skill> = {melee: 'might', ranged: 'aim', magic: 'spellcraft'};
const HAIR: Record<string, string> = {}, TOP: Record<string, string> = {};
export {HAIRS, SKINS, TOPS, LEGS};
HAIRS.forEach(([c, n]) => HAIR[c] = n); TOPS.forEach(([c, n]) => TOP[c] = n);

const BARE = /\((?:happy|laugh|cross|sad|sly|scared|quiet|shout|loud|ask)\) /g, FACE = 'happy|laugh|cross|sad|sly|scared|quiet|shout|loud|ask', MID = new RegExp(`(?<=\\S) (?=\\((?:${FACE})\\) )`);
export class Game {
  events: GEvent[] = []; world: World; mobs: Mob[] = []; npcs: Npc[] = []; loot: Loot[] = [];
  me: Mover & {act: string; path: Pt[]; /** on the way to a thing: the steps still to come */ ahead: Pt[]; /** 1 walking, 2 running */ gait: number; intent: Intent | null; queue: Intent[]; cd: number; work: number; combo: number; fight: number | null; /** seeing stars until this beat */ stun: number; /** whose pocket you were last in */ last: {id: string; until: number} | null; /** your swing, 0 to 5: glints caught one after another. Each step is a little more XP */ flow: number; flowAt: number; /** something has just missed you, so a sword answers */ wary: boolean; /** quick blows left from a tailwind */ swift: number; /** already told that the motes have run out */ dry: boolean} = {x: 0, z: 0, trail: [], face: 0, act: 'idle', path: [], ahead: [], gait: 0, intent: null, queue: [], cd: 0, work: 0, combo: 0, fight: null, stun: 0, last: null, flow: 0, flowAt: 0, wary: false, swift: 0, dry: false};
  /** the Still Supper: how far along it is, and whose turn it is to shout */ supped = 0; said = 0;
  /** the last lesson is over and the screen is showing the farewell: whoever sets this calls depart() */ staged = false;
  dlg: Dialogue | null = null; uid = 1; safe = 0; /** the talk you are overhearing, and which ones you have heard lately */ chatter: Chat | null = null; hushed = 0; /** no passer-by remarks on you before this beat */ remarked = 60; lately: number[] = [];
  constructor(public s: Save = newSave(), public rnd: () => number = Math.random) { this.enter(s.map, [s.x, s.z]); }
  /** another save opened in the middle of this one: everything half-finished is forgotten, waits and grudges too */
  restore(s: Save) { const uid = this.uid, calm = (this as any).calm, me = Object.assign(this.me, {}), f = new Game(s, this.rnd); Object.assign(this, f, {uid, calm, me: Object.assign(me, f.me)}); this.events.length = 0; this.enter(s.map, [s.x, s.z]); }

  // ---------------------------------------------------------------- basics
  emit(t: string, o: any = {}) { if (t === 'bubble') o.text = o.text.replace(BARE, ''); this.events.push({t, ...o}); if (this.events.length > 400) this.events.shift(); }
  say(text: string, c = '') { this.emit('log', {text, c}); }
  lvl(k: Skill) { return levelForXp(this.s.xp[k]); }
  levels() { return Object.fromEntries(SKILLS.map(k => [k, this.lvl(k)])) as Record<Skill, number>; }
  fighting() { return fightingLevel(this.levels()); }
  maxHp() { return 18 + this.lvl('vigour') * 2; }
  hour() { return (this.s.time % DAY_TICKS) / (DAY_TICKS / 24); }
  addXp(k: Skill, n: number) {
    if (n <= 0) return; const a = this.lvl(k); this.s.xp[k] += n; const b = this.lvl(k);
    this.emit('xp', {skill: k, n: Math.round(n)});
    if (b > a) { if (k === 'vigour') this.s.hp += (b - a) * 2; this.emit('level', {skill: k, level: b}); for (const q of KNACKS[k]) if (q.lv > a && q.lv <= b) this.say(`New knack: ${q.name}. ${q.text}`, 'good'); this.say(`${SKILL_NAME[k]} is now level ${b}!`, 'good'); }
  }
  enter(map: 'cradle'|'windreach', at?: Pt) {
    const s = this.s; s.map = map; this.world = new World(map); const p = at && this.world.free(at[0], at[1]) ? at : this.world.plan.start;
    Object.assign(this.me, {x: p[0], z: p[1], trail: [], path: [], intent: null, queue: [], act: 'idle', fight: null}); s.x = p[0]; s.z = p[1];
    this.hap = null; this.mobs = this.world.plan.mobs.map(m => ({uid: this.uid++, def: MOBS[m.id], home: [m.x, m.z], x: m.x, z: m.z, trail: [], face: this.rnd() * 6, hp: MOBS[m.id].hp, on: false, cd: 0, dead: 0, stun: 0, swings: 0, when: m.when, hidden: !!m.when, act: 'idle'}));
    this.npcs = PEOPLE.filter(q => q.map === map).map(q => { const leg = this.legOf(q), d = q.day[leg]; return {p: q, x: d[1], z: d[2], trail: [], face: 0, path: [], hold: 0, leg}; }).map(n => { const [x, z] = this.spotOf(n.p, n.leg); n.x = x; n.z = z; return n; });
    this.loot = []; this.layBundle(); this.applyFlags(true); this.emit('map', {map});
  }
  /** how far through the tutorial you are; 99 once it is over */
  lesson() { const q = this.s.quests.cradle; if (!q && !this.s.made && this.s.map === 'cradle') return 0; return q && !q.done && this.s.map === 'cradle' ? q.s : 99; }
  private spotOf(p: Person, leg: number): Pt { const sup = seatOf(this, p.id); if (sup) return [sup.x, sup.z]; if (p.later && this.lesson() < 99 && this.lesson() >= p.later[0]) return [p.later[1], p.later[2]]; const e = this.abed() && EVENING[p.id]; if (e) return [e[0], e[1]]; if (p.rounds && leg && leg < p.day.length - 1) return p.rounds[Math.floor((this.s.time - DAY_TICKS / 4) / DAY_TICKS) % p.rounds.length] || p.rounds[0]; const d = p.day[leg]; return [d[1], d[2]]; }
  /** the hours when the stalls are packed up and the inns are full */
  abed() { return this.s.map === 'windreach' && (this.hour() >= 19.8 || this.hour() < 5.6); }
  applyFlags(quiet = false) { const f = this.s.flags, w = this.world, now = this.lesson(); for (const o of w.objs) if (o.def.gate) { const open = now >= (o.need || 0) && !(o.id === 'gate_pen' && now > 20 && now < 99 && !this.penned()); if (open !== o.open) { w.swing(o, open); this.emit('node', {id: o.id}); if (open && !quiet) { this.emit('sound', {s: 'equip', n: 2}); this.emit('gate', {id: o.id}); } } } if (f.roadOpen && w.byId.has('barricade')) { const b = w.byId.get('barricade')!; w.remove(b); } if (f.seamOpen) w.byId.get('seam')!.out = 1e9; const nb = w.byId.get('namebench'); if (nb) nb.gone = !f.bench; this.emit('flags'); }
  legOf(p: Person) { const h = this.hour(); let l = p.day.length - 1; p.day.forEach((d, i) => { if (h >= d[0]) l = i; }); return p.day.some(d => h >= d[0]) ? l : p.day.length - 1; }

  // ---------------------------------------------------------------- bag, gear, bank
  count(id: string) { const s = this.s; if (ITEMS[id]?.key) return s.keys.includes(id) ? 1 : 0; return s.bag.reduce((a, b) => a + (b?.id === id ? b.n : 0), 0); }
  carries(id: string) { return this.count(id) + Object.values(this.s.gear).reduce((a, b) => a + (b?.id === id ? b.n : 0), 0); }
  space() { return this.s.bag.filter(b => !b).length; }
  /** Puts items in the bag. Returns how many did not fit. */
  add(id: string, n = 1): number { this.note(id);
    const it = item(id), s = this.s; if (it.key) { if (!s.keys.includes(id)) s.keys.push(id); return 0; }
    if (it.stack) { const g = Object.values(s.gear).find(b => b?.id === id && it.eq?.slot === 'quiver') || s.bag.find(b => b?.id === id); if (g) { const k = Math.min(n, STACK_MAX - g.n); g.n += Math.max(0, k); return n - Math.max(0, k); } const e = s.bag.indexOf(null); if (e < 0) return n; const k = Math.min(n, STACK_MAX); s.bag[e] = {id, n: k}; return n - k; }
    while (n > 0) { const e = s.bag.indexOf(null); if (e < 0) return n; s.bag[e] = {id, n: 1}; n--; } return 0;
  }
  /** writes something new in the Book of Finds */
  note(id: string) { const s = this.s; if (s.found[id] || ITEMS[id]?.key) return; s.found[id] = Math.max(1, s.ticks); if (s.map === 'windreach' && INBOOK.has(id)) this.emit('found', {id}); }
  /** Gives something important: whatever does not fit goes to the bank instead of getting lost. */
  give(id: string, n = 1) { const left = this.add(id, n); if (left) { this.toBank(id, left); this.say(`Your bag is full. ${item(id).name} went to the bank.`, 'warn'); } else this.say(`You receive ${n > 1 ? n + ' × ' : ''}${item(id).name}.`, 'item'); this.emit('gain', {id, n}); }
  take(id: string, n = 1): boolean {
    const s = this.s; if (ITEMS[id]?.key) { const i = s.keys.indexOf(id); if (i >= 0) s.keys.splice(i, 1); return i >= 0; }
    if (this.count(id) < n) return false;
    for (let i = 0; i < s.bag.length && n > 0; i++) { const b = s.bag[i]; if (b?.id !== id) continue; const k = Math.min(n, b.n); b.n -= k; n -= k; if (!b.n) s.bag[i] = null; } return true;
  }
  toBank(id: string, n: number) { const b = this.s.bank.find(b => b.id === id); if (b) b.n += n; else this.s.bank.push({id, n}); }
  sortBag() { const s = this.s, rank = (id: string) => { const i = item(id); return i.tool ? 0 : i.eq ? 1 : i.food ? 2 : i.stack ? 3 : 4; }; const full = s.bag.filter(Boolean) as Stack[]; full.sort((a, b) => rank(a.id) - rank(b.id) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)); s.bag.fill(null); full.forEach((b, i) => s.bag[i] = b); }
  /** moves something to another bag space, swapping if that space is taken */
  move(from: number, to: number) { const b = this.s.bag; if (from === to || to < 0 || to >= b.length || !b[from]) return; [b[from], b[to]] = [b[to], b[from]]; }
  deposit(slot: number, n = 1e9) { const b = this.s.bag[slot]; if (!b) return; const id = b.id, k = Math.min(n, this.count(id)); this.take(id, k); this.toBank(id, k); this.sig('bank:' + id); this.sig('deposit'); this.emit('sound', {s: 'coin'}); }
  depositAll() { let any = false; this.s.bag.forEach((b, i) => { if (b) { this.toBank(b.id, b.n); this.sig('bank:' + b.id); this.s.bag[i] = null; any = true; } }); if (any) this.sig('deposit'); }
  /** everything you are wearing, straight into the bank */
  depositWorn() { const g = this.s.gear; let any = false; for (const k in g) { const b = g[k as Slot]; if (!b) continue; this.toBank(b.id, b.n); delete g[k as Slot]; any = true; } if (any) { this.emit('gear'); this.sig('deposit'); this.emit('sound', {s: 'coin'}); } }
  withdraw(id: string, n = 1) { const b = this.s.bank.find(b => b.id === id); if (!b) return; const k = Math.min(n, b.n), left = this.add(id, k); b.n -= k - left; if (left) this.say('Your bag is full.', 'warn'); if (!b.n) this.s.bank.splice(this.s.bank.indexOf(b), 1); }
  lacks(id: string): string | null { const nd = item(id).need || {}; for (const k in nd) if (this.lvl(k as Skill) < nd[k as Skill]!) return `You need ${SKILL_NAME[k as Skill]} ${nd[k as Skill]} for that.`; return null; }
  /** The obvious thing to do with an item in the bag. */
  useSlot(slot: number) { const b = this.s.bag[slot]; if (!b) return; const it = item(b.id); if (b.id === 'spark') this.cup(); else if (b.id === 'starglass') this.gaze(); else if (it.food || it.poison) this.eat(slot); else if (it.eq) this.equip(slot); else this.say(it.desc); }
  verbFor(id: string) { const it = item(id); return id === 'spark' ? 'Cup' : it.food || it.poison ? 'Eat' : it.eq ? (it.eq.slot === 'weapon' ? 'Wield' : 'Wear') : 'Look at'; }
  equip(slot: number) {
    const s = this.s, b = s.bag[slot]; if (!b) return; const it = item(b.id); if (!it.eq) return; const no = this.lacks(b.id); if (no) return this.say(no, 'warn');
    const old = s.gear[it.eq.slot]; s.gear[it.eq.slot] = b; s.bag[slot] = old || null; this.emit('sound', {s: 'equip', n: /ruddle|greyvane|hush/.test(b.id) ? 2 : /hide|harrier|boots|bow|glove/.test(b.id) ? 1 : 0}); this.emit('gear'); this.sig('equip:' + b.id); this.me.cd = Math.max(this.me.cd, 1);
  }
  unequip(sl: Slot) { const s = this.s, g = s.gear[sl]; if (!g) return; if (this.add(g.id, g.n)) return this.say('Your bag is full.', 'warn'); delete s.gear[sl]; this.emit('gear'); this.emit('sound', {s: 'equip'}); }
  eat(slot: number) {
    const b = this.s.bag[slot]; if (!b || this.me.combo > this.s.ticks) return; const it = item(b.id); const pk = it.perk, use = !!pk && this.s.perk?.id !== it.id; if (!it.poison && this.s.map !== 'cradle' && this.s.hp >= this.maxHp() && !use) return this.say(`You are not hurt. Save the ${it.name.toLowerCase()} for later.`); b.n--; if (!b.n) this.s.bag[slot] = null;
    this.me.combo = this.s.ticks + 2; this.me.cd = Math.max(this.me.cd, 0) + 2; this.emit('sound', {s: 'eat'}); this.emit('eat', {id: it.id});
    if (it.poison) { this.s.hp = Math.max(1, this.s.hp - it.poison); this.say('Your tongue goes purple. That was a mistake.', 'warn'); }
    else { const h = Math.min(Math.round(it.food! * (1 + Math.max(this.knack('vigour', 'heal'), this.knack('spellcraft', 'heal')))), this.maxHp() - this.s.hp); this.s.hp += h; if (h >= 1) this.emit('fed', {n: Math.round(h)}); this.say(`You eat the ${it.name.toLowerCase()}. +${Math.round(h)} health.`); } if (pk) { if (pk.ticks) this.s.perk = {id: it.id, until: this.s.ticks + Math.round(pk.ticks * (1 + this.knack('vigour', 'linger')))}; this.say(pk.text, 'good'); } this.sig('eat');
  }
  /** the nearest book you have not read or small secret you have not found, on this map and on this level of it */
  untold(): Pt | null { const u = this.world.plan.under, low = (x: number, z: number) => !!u && x >= u.x && x < u.x + u.w && z >= u.z && z < u.z + u.d, me = low(this.me.x, this.me.z); let best: Pt | null = null, d = 1e9; for (const o of this.world.objs) { const id = o.def.id, k = id === 'book' ? 'book:' + o.id.slice(5) : id.startsWith('odd_') ? 'odd:' + id.slice(4) : ''; if (!k || this.s.heard[k] || low(o.x, o.z) !== me) continue; const q = Math.hypot(o.x - this.me.x, o.z - this.me.z); if (q < d) { d = q; best = [o.x, o.z]; } } return best; }
  /** a real piece of whatever falls. You can look into it. It does not always look back */
  private gaze() { const n = this.s.heard.glass || 0; this.s.heard.glass = n + 1; const v = VISIONS[n % VISIONS.length]; this.openLines(v); this.emit('aura', {c: '#ffe9a0'}); this.emit('sound', {s: 'rare'}); }
  /** what the last good meal is still doing */
  perk() { const p = this.s.perk; if (!p) return null; if (p.until <= this.s.ticks) { this.s.perk = null; this.say(`The ${item(p.id).name.toLowerCase()} wears off.`); return null; } return item(p.id).perk!; }
  /** a cooling spark goes out in your hands, and leaves some of what it knew with whichever skill needs it most */
  private cup() { if (this.dlg || this.me.cd > 2) return; const k = SKILLS.slice().sort((a, b) => this.s.xp[a] - this.s.xp[b])[0], n = Math.round(30 + unitXp(Math.min(25, this.lvl(k) + 3)) * 6); this.take('spark'); this.say(`The spark goes out in your hands. For a moment you know something about ${SKILL_NAME[k]}.`, 'good'); this.addXp(k, n); this.emit('aura', {c: '#ffd98a'}); this.emit('sound', {s: 'rare'}); }
  drop(slot: number) { const b = this.s.bag[slot]; if (!b) return; this.s.bag[slot] = null; this.spill(b.id, b.n, this.me.x, this.me.z); this.emit('sound', {s: 'drop'}); }
  /** drops every one of a kind */
  dropAll(id: string) { let any = false; this.s.bag.forEach((b, i) => { if (b?.id === id) { this.s.bag[i] = null; this.spill(id, b.n, this.me.x, this.me.z); any = true; } }); if (any) this.emit('sound', {s: 'drop'}); }
  spill(id: string, n: number, x: number, z: number) { const l = item(id).stack && this.loot.find(l => l.id === id && l.x === x && l.z === z); if (l) { l.n += n; l.until = this.s.ticks + 300; } else this.loot.push({uid: this.uid++, id, n, x, z, until: this.s.ticks + 300}); }
  // shops
  /** shopkeepers who like you take a tenth off, and ones who cannot stand you put it back on */
  price(shop: string, id: string) { const v = Math.ceil(item(id).value * (MARKUP[id] || 1)), k = Object.values(PERSON).find(p => p.shop === shop), m = k ? this.s.mood[k.id] || 0 : 0; const d = this.deal(shop) === id; return m >= 2 || d ? Math.max(Math.min(1, v), Math.floor(v * (d ? .85 : .9))) : m <= -1 ? Math.ceil(v * 1.1) : v; }
  /** the one thing on each counter that is a little cheaper today */
  deal(shop: string) { const l = this.stock(shop).filter(i => item(i).value >= 7), d = Math.floor((this.s.time - DAY_TICKS / 4) / DAY_TICKS); let h = 7; for (const c of shop) h = h * 31 + c.charCodeAt(0) & 0xffff; return l.length > 2 ? l[(((d * 7 + h) % l.length) + l.length) % l.length] : ''; }
  /** what a thing is, less what everybody else would see and more what you did to it */
  described(id: string) { const f = this.s.flags; if (id === 'nobody_blade') return item(id).desc + (f.bladeNobody ? ' “NOBODY” is cut in it, very small.' : f.bladeName ? ` “${this.s.name}” is cut in it, small and deep.` : f.bladeRoom ? ' There is a space on it, a hand’s width, for a name.' : ''); return item(id).desc; }
  sellPrice(id: string, shop = 'general') { return Math.max(item(id).value ? 1 : 0, Math.floor(item(id).value * (shop === 'general' ? GENERAL_RATE : SELL_RATE))); }
  /** what a shop has today. The traveller’s cart is packed afresh every morning */
  stock(shop: string) { const l = SHOPS[shop].stock; if (shop !== 'cart') return l; const d = Math.floor((this.s.time - DAY_TICKS / 4) / DAY_TICKS), rest = l.slice(3); return [l[((d % 3) + 3) % 3], ...[0, 1, 2, 3, 4].map(i => rest[(((d * 5 + i * 3) % rest.length) + rest.length) % rest.length])].filter((x, i, a) => a.indexOf(x) === i); }
  /** the shop's day. A fresh one starts at dawn, with full shelves and nothing of yours under the counter */
  trade() { const d = Math.floor((this.s.time - DAY_TICKS / 4) / DAY_TICKS), t = this.s.trade; return t && t.day === d ? t : this.s.trade = {day: d, had: {}, back: []}; }
  /** how many a shop has left today. Only things you wear or work with run out: the food, the string and the arrows keep coming */
  left(shop: string, id: string) { const it = item(id); if (!it.eq && !it.tool || it.shape === 'arrow' || it.shape === 'mote') return Infinity; return Math.max(0, (it.value >= 600 ? 1 : it.value >= 150 ? 2 : 4) - (this.trade().had[shop + ':' + id] || 0)); }
  /** what you sold here today, to be had back for just what they gave you */
  back(shop: string) { return this.trade().back.filter(b => b.shop === shop); }
  buyBack(shop: string, id: string, n = 1) { const t = this.trade(), b = t.back.find(b => b.shop === shop && b.id === id); if (!b) return; let k = Math.min(n, b.n, b.c ? Math.floor(this.s.coins / b.c) : b.n); if (!k) return this.say('You cannot afford that.', 'warn'); k -= this.add(id, k); if (!k) return this.say('Your bag is full.', 'warn'); this.s.coins -= k * b.c; b.n -= k; if (!b.n) t.back = t.back.filter(x => x !== b); this.emit('sound', {s: 'coin'}); this.say(`You take back ${k > 1 ? k + ' × ' : ''}${item(id).name}.`, 'item'); }
  buy(shop: string, id: string, n = 1) { if (!this.stock(shop).includes(id)) return; const c = this.price(shop, id), left0 = this.left(shop, id); if (!left0) return this.say('That was the last one. There will be more in the morning.', 'warn'); let k = Math.min(n, left0, c ? Math.floor(this.s.coins / c) : n); if (!k) return this.say('You cannot afford that.', 'warn'); const left = this.add(id, k); k -= left; if (!k) return this.say('Your bag is full.', 'warn'); this.s.coins -= k * c; if (left0 < Infinity) { const t = this.trade(), w = shop + ':' + id; t.had[w] = (t.had[w] || 0) + k; } this.sig('buy:' + id); if (shop === 'cart') this.s.flags.carted = true; this.emit('sound', {s: 'coin'}); this.say(`You buy ${k > 1 ? k + ' × ' : ''}${item(id).name}.`, 'item'); }
  sell(id: string, n = 1, shop = 'general') {
    const k = Math.min(n, this.count(id)); if (!k || item(id).key) return; if (!wants(shop, id)) { const b = SHOPS[buyerOf(id)].name; this.emit('sound', {s: 'miss'}); return this.say(shop === 'cart' ? 'The traveller only sells. The cart is full enough.' : `They have no use for that here. ${b} would buy it.`, 'warn'); }
    { const t = this.trade(), c = this.sellPrice(id, shop), b = t.back.find(b => b.shop === shop && b.id === id); if (b) { b.n += k; b.c = c; } else t.back.push({shop, id, n: k, c}); if (t.back.length > 24) t.back.shift(); } this.take(id, k); this.s.coins += k * this.sellPrice(id, shop); this.emit('sound', {s: 'coin'}); if (id === 'star_fragment') this.say(shop === 'general' ? 'Corvin bites it. “Paint! Who SOLD you this? ...I’ll give you one coin, for the shame of it.”' : 'They turn it over. There is a thumbprint in the paint. It is Corvin’s.', 'look'); }

  // ---------------------------------------------------------------- what the player is trying to do
  /** A tap. `queue` adds it to the to-do list instead of replacing what you are doing. */
  act(target: Target, verb = 'main', queue = false) {
    if (this.dlg) return; const m = this.me; if (this.lesson() < 99 && this.astray(target, verb)) return;
    if (target.k === 'npc' && verb === 'main' && m.last?.id === target.id && m.last.until > this.s.ticks && (this.pointing() as any)?.id !== target.id) verb = 'rob';
    const it: Intent = {target, verb};
    if (queue && (m.intent || m.path.length)) { if (m.queue.length < 6) m.queue.push(it); return; }
    // tapping a glinting tree or rock you are already working gives a bonus
    if (target.k === 'obj' && verb === 'main') { const o = this.world.byId.get(target.id); if (o && o.glint > this.s.ticks && m.intent?.target.k === 'obj' && m.intent.target.id === o.id) return this.catchGlint(o); }
    const foe = target.k === 'tile' && m.fight !== null && this.mobs.find(b => b.uid === m.fight && b.tele); m.queue = []; this.begin(it); if (foe) m.queue = [{target: {k: 'mob', id: foe.uid}, verb: 'main'}]; // step aside, then straight back to it
  }
  /** a glint caught: your swing builds, up to five */
  private swing() { const m = this.me; m.flow = Math.min(5, m.flow + 1); m.flowAt = this.s.ticks; if (m.flow === 5) this.s.flags.swing5 = true; this.emit('flow', {n: m.flow}); this.emit('sound', {s: 'glint'}); this.sig('glint'); }
  private slack(to = 0) { const m = this.me; if (m.flow > to) { m.flow = to; this.emit('flow', {n: to, lost: true}); } }
  private begin(it: Intent) {
    const m = this.me; m.intent = it; m.path = []; m.work = 0; m.fight = null; const t = it.target;
    m.ahead = []; m.gait = 0; if (t.k === 'tile') { const p = this.world.straight(m.x, m.z, this.world.path(m.x, m.z, (x, z) => x === t.x && z === t.z, [t.x, t.z]) || []); const e = p[p.length - 1]; if (e && this.npcs.some(n => n.x === e[0] && n.z === e[1] && !n.path.length)) p.pop(); m.path = p; if (!p.length) m.intent = null; }
    else { // the way to a person or a thing is worked out at once, so you set off the moment you tap
      const b = t.k === 'mob' ? this.mobs.find(b => b.uid === t.id) : null, n = t.k === 'npc' ? this.npcs.find(n => n.p.id === t.id) : null, l = t.k === 'loot' ? this.loot.find(l => l.uid === t.id) : null, o = t.k === 'obj' ? this.world.byId.get(t.id) : null, e = b || n || l || o; if (!e) return; const far = b ? this.weapon().range! : l ? 0 : 1, ok = (x: number, z: number) => o ? this.world.gap(o, x, z) <= 1 : cheb(x, z, e.x, e.z) <= far && (!far || x !== e.x || z !== e.z);
      if (!ok(m.x, m.z)) m.ahead = this.world.straight(m.x, m.z, this.world.path(m.x, m.z, ok) || []); }
  }
  /** In the Cradle there is one thing to do at a time. Anything else gets a friendly word about the box that says what. True if it is not allowed yet. */
  private strayed = 0;
  private astray(t: Target, verb: string): boolean {
    const now = this.lesson(), st = this.stepOf(QUEST.cradle), w = this.world, tell = (why: string, gap = 0) => { if (this.s.ticks < this.strayed) return; this.strayed = this.s.ticks + gap; this.emit('astray', {why, todo: st.log}); }; if (verb === 'look') return false;
    if (t.k === 'obj') { const o = w.byId.get(t.id); if (!o) return false; if (o.def.gate && !o.open) { tell('That gate is shut until you have done what comes first.'); return false; } const id = o.def.kind === 'fish' ? 'sprat_f' : o.def.id, first = QUEST.cradle.steps.findIndex(x => x.at && 'obj' in x.at && (x.at.obj === id || x.at.obj === '@' + o.id)); if (first > now) { tell('Good eye, but that comes later.'); return true; } return false; }
    if (t.k === 'mob') { const b = this.mobs.find(b => b.uid === t.id); if (b && now < (b.def.id === 'cagerat' ? 19 : 26)) { tell('Not yet! You have not been shown which end to hold.'); return true; } return false; }
    if (t.k === 'tile') { const mk = this.marker(), m = this.me; if (!mk) return false; const near = cheb(m.x, m.z, mk[0], mk[1]) < 5, len = (x: number, z: number) => w.path(x, z, (a, b) => cheb(a, b, Math.round(mk[0]), Math.round(mk[1])) <= 1)?.length ?? 999, a = len(m.x, m.z), b = len(t.x, t.z); if (b > a + 7 && !(near && b < 999)) tell(b === 999 ? 'You cannot get out that way. Not yet.' : 'That is not the way to the mainland.', 12); }
    return false;
  }
  /** are you inside the rat cage? */
  penned(x = this.me.x, z = this.me.z) { const p = this.world.plan.pen; return !!p && x >= p.x && x < p.x + p.w && z >= p.z && z < p.z + p.d; }
  stop() { this.me.intent = null; this.me.path = []; this.me.ahead = []; this.me.queue = []; this.me.fight = null; }
  private done() { const m = this.me; m.intent = null; m.path = []; m.ahead = []; if (m.queue.length) this.begin(m.queue.shift()!); }
  private step() {
    const m = this.me, s = this.s; m.gait = m.path.length > 2 ? 2 : m.gait || 1; const n = m.gait; m.trail = [[m.x, m.z]];
    for (let i = 0; i < n && m.path.length; i++) { const [x, z] = m.path.shift()!; m.face = Math.atan2(x - m.x, z - m.z); m.x = x; m.z = z; m.trail.push([x, z]); }
    s.x = m.x; s.z = m.z; m.act = n === 2 ? 'run' : 'walk'; this.sig(m.act);
  }
  private facing(x: number, z: number) { this.me.face = Math.atan2(x - this.me.x, z - this.me.z); }
  /** Walks towards something until close enough. Returns true once there. */
  private reach(ok: (x: number, z: number) => boolean, near: Pt) {
    const m = this.me; if (ok(m.x, m.z)) { m.ahead = []; return true; } const old = m.ahead, end = old[old.length - 1], p = end && ok(end[0], end[1]) && this.world.canStep(m.x, m.z, old[0][0] - m.x, old[0][1] - m.z) ? old : (q => q && this.world.straight(m.x, m.z, q))(this.world.path(m.x, m.z, ok));
    if (!p) { const shut = this.world.objs.find(o => o.def.gate && !o.open && cheb(o.x, o.z, m.x, m.z) < 40); this.say(shut ? 'A gate is in the way. It opens when this lesson is done.' : 'You cannot get there from here.', 'warn'); m.path = this.world.path(m.x, m.z, () => false, near) || []; m.intent = {target: {k: 'tile', x: near[0], z: near[1]}, verb: 'walk'}; if (!m.path.length) m.intent = null; else this.step(); return false; }
    m.path = p; this.step(); m.ahead = m.path; m.path = []; return ok(m.x, m.z);
  }
  /** how strong a knack is, or 0 if you have not earned it. Nothing of the kind in the Cradle: lessons go as planned */
  knack(k: Skill, kind: Kind) { return this.s.map === 'cradle' ? 0 : knack(k, this.lvl(k), kind)?.n || 0; }
  private lucky(k: Skill, kind: Kind) { const n = this.knack(k, kind); return n > 0 && this.rnd() < n; }
  /** is this the charm round your neck? In the Cradle nothing has woken up yet */
  wears(id: string) { return this.s.map !== 'cradle' && this.s.gear.charm?.id === id; }
  weapon() { const g = this.s.gear.weapon; return g ? item(g.id).eq! : {slot: 'weapon' as Slot, style: 'melee' as Style, speed: 4, range: 1, acc: 0, pow: 0}; }
  stats() { const r = {acc: 0, pow: 0, vm: 0, vr: 0, vg: 0, heal: 0}; for (const k in this.s.gear) { const g = this.s.gear[k as Slot]; if (!g) continue; const e = item(g.id).eq!; if (k === 'quiver' && this.weapon().style !== 'ranged') continue; r.acc += e.acc || 0; r.pow += e.pow || 0; r.vm += e.vm || 0; r.vr += e.vr || 0; r.vg += e.vg || 0; r.heal += e.heal || 0; } const p = this.perk(); if (p) { r.acc += p.acc || 0; r.pow += p.pow || 0; r.vm += p.arm || 0; r.vr += p.arm || 0; r.vg += p.arm || 0; } return r; }
  toolTier(kind: 'axe'|'pick'|'rod') { let t = -1; const see = (b?: Stack | null) => { const k = b && item(b.id).tool; if (k && k.kind === kind && !this.lacks(b!.id)) t = Math.max(t, k.tier); }; this.s.bag.forEach(see); see(this.s.gear.weapon); return t; }

  // ---------------------------------------------------------------- the heartbeat
  tick() {
    const s = this.s, m = this.me; s.ticks++; s.time += this.hour() >= 20.5 || this.hour() < 5 ? 3 : 1; /* nights pass quickly: under three minutes */ m.trail = []; const wasAt = m.x + ',' + m.z;
    if (m.cd > 0) m.cd--;
    m.act = 'idle';
    if (!this.dlg) this.doIntent();
    if (s.ticks % 16 === 0 && s.hp < this.maxHp()) s.hp = Math.min(this.maxHp(), s.hp + 1 + this.stats().heal);
    if (wasAt !== m.x + ',' + m.z || s.ticks % 5 === 0) this.sigNear(); if (s.map === 'cradle' && this.lesson() >= 21 && !this.penned()) { if (this.lesson() === 21) this.sig('outside'); this.applyFlags(); }
    if (m.flow && s.ticks > m.flowAt + 90) this.slack();
    this.tickMobs(); tickSupper(this); this.tickNpcs(); if (this.supped < 2) tickChat(this); this.tickWorld(); this.tickQuests(); this.tickPaths(); this.tickBook(); this.tickSky(); tickHappen(this);
    if (s.map === 'cradle' && s.quests.cradle?.done && s.quests.cradle.t < s.ticks && !this.dlg && !this.staged) this.depart();
  }
  /** the leaving kit: everything the Cradle lent you goes back, and you start the mainland with the bare necessities */
  kit() {
    const s = this.s; s.bag.fill(null); s.gear = {}; s.coins = 50; for (const [i, n] of [['worn_axe', 1], ['worn_pick', 1], ['line_rod', 1], ['council_blade', 1], ['ash_bow', 1], ['ruddle_arrow', 50], ['wind_staff', 1], ['mote', 50], ['bread', 5], ['twine', 3]] as [string, number][]) this.add(i, n);
    s.gear.body = {id: 'newcomer_tunic', n: 1}; s.gear.feet = {id: 'landing_boots', n: 1}; this.note('newcomer_tunic'); this.note('landing_boots'); this.equip(s.bag.findIndex(b => b?.id === 'council_blade')); this.equip(s.bag.findIndex(b => b?.id === 'ruddle_arrow')); this.emit('gear');
  }
  /** out of the Cradle, and never back in */
  depart() { const s = this.s; this.staged = false; if (s.map !== 'cradle') return; s.time = 900; this.kit(); this.enter('windreach'); s.hp = this.maxHp(); this.emit('teleport', {soft: true}); this.say('Welcome to Stillwind. Your loan went back to the council. In your bag: the leaving kit, and 50 coins.', 'good'); this.emit('arrived'); }
  private doIntent() {
    const m = this.me, it = m.intent; if (m.stun > this.s.ticks) { m.act = 'dazed'; return; } if (!it) return; const t = it.target, w = this.world;
    if (t.k === 'tile') { if (m.path.length) this.step(); if (!m.path.length) this.done(); return; }
    if (t.k === 'loot') {
      const l = this.loot.find(l => l.uid === t.id); if (!l) return this.done();
      if (!this.reach((x, z) => x === l.x && z === l.z, [l.x, l.z])) return;
      if (l.id === 'bundle') { this.unbundle(l.uid); m.act = 'pick'; return this.done(); }
      const qv = this.s.gear.quiver, back = qv?.id === l.id; if (back) qv!.n += l.n; if (!back && this.add(l.id, l.n)) this.say('Your bag is full.', 'warn'); else { if (l.id === 'spark') this.sig('spark'); this.loot.splice(this.loot.indexOf(l), 1); this.say(back ? `${l.n} ${item(l.id).name.toLowerCase()}${l.n > 1 ? 's' : ''} back in the quiver.` : `You pick up ${l.n > 1 ? l.n + ' × ' : ''}${item(l.id).name}.`, 'item'); if (back) this.emit('gear'); this.emit('sound', {s: 'pick'}); } m.act = 'pick'; this.done(); const more = this.loot.find(q => cheb(q.x, q.z, l.x, l.z) <= 1 && (this.space() > 0 || item(q.id).stack && this.count(q.id))); /* one tap clears the whole heap */ if (more && !m.queue.length) m.intent = {target: {k: 'loot', id: more.uid}, verb: 'main'} as any; return;
    }
    if (t.k === 'npc') {
      const n = this.npcs.find(n => n.p.id === t.id); if (!n) return this.done(); n.hold = Math.max(n.hold, 2);
      const indoors = w.buildingAt(n.x, n.z), r = it.verb === 'rob' ? 1 : 2;
      if (!this.reach((x, z) => cheb(x, z, n.x, n.z) <= r && (x !== n.x || z !== n.z) && w.buildingAt(x, z) === indoors, [n.x, n.z])) return;
      if (it.verb === 'rob') return this.rob(n);
      this.facing(n.x, n.z); n.face = Math.atan2(m.x - n.x, m.z - n.z); n.hold = 12; this.done(); if (it.verb === 'trade') this.emit('open', {panel: 'shop', id: n.p.shop}); else this.talk(n.p); return;
    }
    if (t.k === 'mob') return this.fightStep(t.id);
    const o = w.byId.get(t.id); if (!o || o.gone) return this.done();
    if (it.verb === 'look') { this.facing(o.x, o.z); this.done(); return this.inspect(o); }
    /* a thing in a room is reached from that room, never through its wall; a book on top of a haystack is worth a stretch */
    const home = w.buildingAt(o.x, o.z), spot = (r: number) => w.around(o, r).some(([x, z]) => w.free(x, z) && w.buildingAt(x, z) === home), r = o.def.kind === 'fish' ? 2 : o.def.id === 'book' ? [1, 2, 3].find(spot) || 1 : 1, room = home && !o.def.gate && o.def.kind !== 'door' && spot(r);
    if (!this.reach((x, z) => { const g = w.gap(o, x, z); return g <= r && (!room || w.buildingAt(x, z) === home) && (g > 0 || !o.def.solid) && !(o.def.kind === 'plant' && g > 1); }, [o.x, o.z])) return;
    this.facing(o.x + (o.def.w - 1) / 2, o.z + (o.def.d - 1) / 2);
    if (o.def.item) return this.gather(o);
    if (m.act === 'walk' || m.act === 'run') return; // arrive this beat, act on the next
    if (it.verb === 'steal') return this.lift(o);
    this.useObj(o);
  }
  // ---------------------------------------------------------------- gathering
  private gather(o: Obj) {
    const m = this.me, d = o.def, k = d.skill, lv = k ? this.lvl(k) : 0, s = this.s; const quit = (t: string) => { this.say(t, 'warn'); this.done(); };
    if (o.out > s.ticks) return this.done();
    if (k && lv < d.level!) return quit(`You need ${SKILL_NAME[k]} ${d.level} for that.`);
    const kind = d.kind === 'tree' ? 'axe' : d.kind === 'rock' ? 'pick' : d.kind === 'fish' ? 'rod' : null, tier = kind ? this.toolTier(kind) : 0;
    if (kind && tier < 0) return quit(`You need ${{axe: 'an axe', pick: 'a pickaxe', rod: 'a fishing rod'}[kind]} for that.`);
    if (d.kind === 'fish' && d.level! >= 4 && tier < 1) return quit('You need a kite rod to reach that far.');
    if (d.bait && !this.count(d.bait)) return quit(`You need ${item(d.bait).name.toLowerCase()} for these.`);
    if (!item(d.item!).stack && !this.space()) return quit('Your bag is full.');
    m.act = {tree: 'chop', rock: 'mine', plant: 'pick', fish: 'fish'}[d.kind as string]!;
    if (!m.work) { m.work = s.ticks + (d.kind === 'plant' ? 2 : 4); return; }
    if (d.kind !== 'plant' && (m.work - s.ticks) % 4 === 0 || d.kind !== 'fish' && s.ticks % 2 === 0) this.emit('sound', {s: m.act});
    if (s.ticks < m.work) return; m.work = s.ticks + 4;
    if (o.glint && o.glint <= s.ticks) { o.glint = 0; this.slack(Math.max(0, m.flow - 1)); }
    if (d.kind !== 'plant' && !o.glint && this.rnd() < (this.perk()?.luck ? .24 : .12) * (this.wears('hum_charm') ? 1.5 : 1)) { o.glint = s.ticks + 6 + (k ? this.knack(k, 'glint') : 0) + (this.wears('hum_charm') ? 3 : 0); this.emit('glint', {id: o.id}); }
    if (this.rnd() > (d.kind === 'plant' ? .8 : gatherChance(lv, d.level!, tier))) return;
    this.yield_(o, 1); if (k) this.bonus(k, d.item!); if (--o.left <= 0 || (d.kind === 'tree' && this.rnd() < .12)) { if (k && !o.alts && this.lucky(k, 'last')) o.left = 1; else if (k && o.alts && o.left <= 0 && this.lucky(k, 'last')) o.left = Math.ceil(d.lasts! / 2); else this.deplete(o); }
  }
  /** what your knacks add: a second one, or something that came down with it. No XP, or levels would run away */
  private bonus(k: Skill, id: string) {
    if (this.lucky(k, 'twice') && !this.add(id, 1)) { this.emit('gain', {id, n: 1}); this.emit('knack', {name: knack(k, this.lvl(k), 'twice')!.name}); }
    const f = this.s.map === 'cradle' ? undefined : knack(k, this.lvl(k), 'find'); if (f && this.rnd() < f.n && !this.add(f.item!, 1)) { this.emit('gain', {id: f.item!, n: 1}); this.emit('knack', {name: f.name}); this.say(`${f.name}: you find ${item(f.item!).name.toLowerCase()}.`, 'item'); }
  }
  private yield_(o: Obj, n: number) { const d = o.def; if (d.bait) this.take(d.bait, 1); this.add(d.item!, n); if (d.skill) { this.addXp(d.skill, d.xp! * n * (1 + this.me.flow * .05)); this.befriend('gather:' + d.skill); } this.emit('gain', {id: d.item, n}); this.emit('sound', {s: 'get'}); this.sig('gather:' + d.item); if (d.item === 'stillpear' && !this.s.flags.pearShout && this.npcs.some(q => q.p.id === 'wilmot' && cheb(q.x, q.z, this.me.x, this.me.z) < 14)) { this.s.flags.pearShout = true; this.emit('bubble', {id: 'wilmot', text: 'OI! ...Oh, go ON, then.', say: true}); this.say('Wilmot Harrowgate: “OI! ...Oh, go ON, then. The LOW ones!”', 'info'); } }
  private deplete(o: Obj) { const d = o.def; o.left = d.lasts!; o.glint = 0; if (o.alts) { this.moveSpot(o); this.say('The fish drift off to another spot.'); } else o.out = this.s.ticks + d.respawn!; this.emit('node', {id: o.id}); this.done(); const m = this.me; /* you go on to the next one yourself, if it is close */ if ((d.kind === 'rock' || d.kind === 'tree' || d.id === 'pear_tree') && !m.queue.length && this.space()) { const next = this.world.objs.filter(q => q !== o && q.def === d && q.out <= this.s.ticks && !q.gone && cheb(q.x, q.z, m.x, m.z) <= (d.kind === 'rock' ? 4 : 6)).sort((a, b) => Math.hypot(a.x - m.x, a.z - m.z) - Math.hypot(b.x - m.x, b.z - m.z))[0]; if (next) m.intent = {target: {k: 'obj', id: next.id}, verb: 'main'} as any; } }
  private moveSpot(o: Obj) { for (let i = 0; i < 20; i++) { const a = o.alts![Math.floor(this.rnd() * o.alts!.length)]; if (!this.world.objs.some(p => p !== o && p.def.kind === 'fish' && cheb(p.x, p.z, a[0], a[1]) < 3) && this.world.around(o, 0) && [[1,0],[-1,0],[0,1],[0,-1],[2,0],[0,2],[0,-2]].some(([p, q]) => this.world.free(a[0] + p, a[1] + q))) { o.x = a[0]; o.z = a[1]; return; } } }
  private catchGlint(o: Obj) { o.glint = 0; if (o.def.bait && !this.count(o.def.bait) || (!item(o.def.item!).stack && !this.space())) return; this.say('Perfect timing! You find a bit extra.', 'good'); this.swing(); this.yield_(o, 1); }
  /** you got to the end of something: what it told you goes in the journal */
  read(id: string) { const b = BOOK[id]; if (!b) return; if (!this.s.heard['book:' + id]) this.s.heard['book:' + id] = Math.max(1, this.s.ticks); learn(this, b.lore); }
  /** something nobody told you about */
  private odd(id: string) {
    const s = SECRET[id], h = this.s.heard, k = 'odd:' + id, w = s.swap, dark = this.hour() >= 20.5 || this.hour() < 5; if (w && this.s.flags[k]) return this.openLines(w.after);
    if (w && (!w.take || this.carries(w.take))) { this.s.flags[k] = true; if (w.take) this.take(w.take, 1); this.openLines(w.say, () => { learn(this, w.lore); this.s.coins += w.coins || 0; this.emit('sound', {s: 'rare'}); this.emit('parcel', {title: 'His wages', items: w.items || {}, coins: w.coins || 0}); for (const [i, n] of Object.entries(w.items || {})) this.give(i, n); }); return; }
    if (s.late && !this.s.flags[k] && h[k] && holds(this, s.late.when)) { this.s.flags[k] = true; learn(this, s.late.lore); this.emit('sound', {s: 'quest'}); return this.openLines(s.late.say); }
    const say = dark && s.night ? s.night : h[k] && s.again ? s.again : s.say; h[k] = (h[k] || 0) + 1; learn(this, s.lore); this.openLines(say);
  }
  inspect(o: Obj) { const d = o.def; if (d.id === 'namebench') return this.openLines([BENCH.look]); if (d.id.startsWith('odd_')) return this.odd(d.id.slice(4)); if (d.id === 'book') { const b = BOOK[o.id.slice(5)]; const n = this.s.heard['eyed:' + b.id] = (this.s.heard['eyed:' + b.id] || 0) + 1, more = BOOK_AGAIN[b.kind], t = n > 1 ? more[this.s.heard['book:' + b.id] ? 1 : 0] : `“${b.title}”. ${b.by}.`; this.say(t, 'look'); this.emit('look', {text: t, name: KINDS[b.kind]}); return; } if (SIGNS[o.id]) { const n = this.s.heard['sign:' + o.id] = (this.s.heard['sign:' + o.id] || 0) + 1, more = SIGNS_MORE[o.id], since = (SIGNS_SINCE[o.id] || []).filter(q => holds(this, q[0])).slice(-2).map(q => q[1]); /* the first look reads it all. Later ones find something you missed */ return this.openLines(n > 1 && more ? [...since, more[(n - 2) % more.length]] : [...SIGNS[o.id], ...since]); } const mine = d.id === 'tally' ? DOORFRAME.find(q => this.s.flags[q[0]])?.[1] : undefined, seen = mine || (this.wantsLook(o) ? d.look : this.glance(d)); this.say(seen, 'look'); this.emit('look', {text: d.id === 'watergate' ? this.gateText() : seen, name: d.id === 'liar_p' ? 'Look closely...' : d.name, need: this.needs(d)}); this.sig(`inspect:${d.kind}:${d.id}`); }
  /** what you need for a tree, rock or shoal, and whether you have it */
  needs(d: Obj['def']) { if (!d.skill || !d.level || !['tree', 'rock', 'fish'].includes(d.kind)) return ''; const has = this.lvl(d.skill); return `${SKILL_NAME[d.skill]} ${d.level}${has < d.level ? `. You have ${has}.` : ' ✓'}`; }
  gateText() { const L = this.levels(), n = SKILLS.filter(k => !COMBAT.includes(k) && L[k] >= 25).length; return `Needs Fighting Level 25 (you: ${this.fighting()}) and three other skills at 25 (you: ${n}). It stays shut for now.`; }

  // ---------------------------------------------------------------- light fingers
  /** a hand in somebody's pocket: a few coins, or eight beats of seeing stars */
  private lastMark = '';
  private rob(n: Npc) {
    const m = this.me, s = this.s, k = n.p.mark ? MARKS[n.p.mark] : null, lv = this.lvl('thieving'); n.hold = Math.max(n.hold, 4);
    if (!k) { this.say(s.map === 'cradle' ? 'The council counts its buttons. Best not.' : `${n.p.name} has a conker, a bit of string and your full attention. Leave it.`, 'warn'); return this.done(); }
    if (lv < k.level) { this.say(`You need Thieving ${k.level} to pick that pocket.`, 'warn'); return this.done(); }
    this.facing(n.x, n.z); if (m.act === 'walk' || m.act === 'run') return; m.act = 'steal'; if (!m.work) { m.work = s.ticks + 1; return; } if (s.ticks < m.work) return;
    this.done(); m.last = {id: n.p.id, until: s.ticks + 40}; if (!s.heard['tip:rob']) { s.heard['tip:rob'] = 1; this.say('Tap the same person again to try the same pocket again.', 'info'); }
    if (this.rnd() < stealChance(lv, k.level) + this.knack('thieving', 'calm')) {
      if (this.lastMark !== n.p.id) { this.lastMark = n.p.id; m.flow = Math.min(5, m.flow + 1); m.flowAt = s.ticks; this.emit('flow', {n: m.flow}); } const c = Math.round((k.coins[0] + Math.floor(this.rnd() * (k.coins[1] - k.coins[0] + 1))) * (1 + m.flow * .1) * (1 + this.knack('thieving', 'purse'))); s.coins += c; this.say(`You pick ${n.p.name}’s pocket: ${c} coin${c > 1 ? 's' : ''}.`, 'item'); this.emit('sound', {s: 'coin'}); this.emit('robbed', {id: n.p.id, coins: c});
      for (const [i, q, ch] of k.loot) if (this.rnd() < ch && !this.add(i, q)) { this.say(`And ${q > 1 ? q + ' × ' : ''}${item(i).name.toLowerCase()}.`, 'item'); this.emit('gain', {id: i, n: q}); }
      if (POCKET[n.p.id] && !s.heard['pocket:' + n.p.id]) { s.heard['pocket:' + n.p.id] = 1; this.say(POCKET[n.p.id], 'look'); this.emit('look', {text: POCKET[n.p.id], name: 'In ' + n.p.name + '’s pocket'}); }
      this.addXp('thieving', unitXp(k.level) * .75 * (1 + m.flow * .05)); this.sig('rob:' + n.p.mark);
    } else { n.face = Math.atan2(m.x - n.x, m.z - n.z); this.caught(n, k.shout[Math.floor(this.rnd() * k.shout.length)], k.hurt); }
  }
  private caught(n: Npc, shout: string, hurt: number) { const m = this.me; n.hold = Math.max(n.hold, 6); m.stun = this.s.ticks + STUN - this.knack('thieving', 'quick'); m.act = 'dazed'; m.queue = []; this.slack(); this.emit('bubble', {id: n.p.id, text: shout}); this.say(`${n.p.name} catches you! You see stars.`, 'warn'); this.emit('stun', {id: n.p.id}); this.hurt(Math.min(hurt, this.s.hp - 1), n.p.name); if (n.p.mark === 'warden') this.alarm(n); else { /* a constable who is standing right there has to do something about it */ const law = this.npcs.find(q => q.p.mark === 'warden' && cheb(q.x, q.z, m.x, m.z) <= 5 && !q.chase); if (law) this.alarm(n); } }
  /** whoever is close enough, facing the right way, with nothing in between */
  watcher(o: Obj): Npc | null {
    const m = this.me, w = this.world; return this.npcs.find(n => { if (n.p.stall !== o.def.id && n.p.mark !== 'warden') return false; const d = Math.hypot(m.x - n.x, m.z - n.z); if (d > 6.5 || w.buildingAt(n.x, n.z) !== w.buildingAt(m.x, m.z)) return false; if (d > .1 && (Math.sin(n.face) * (m.x - n.x) + Math.cos(n.face) * (m.z - n.z)) / d < .3) return false;
      for (let i = 1; i < d * 2; i++) { const x = Math.round(n.x + (m.x - n.x) * i / (d * 2)), z = Math.round(n.z + (m.z - n.z) * i / (d * 2)); if (w.buildingAt(x, z) && !w.free(x, z)) return false; } return true; }) || null;
  }
  /** help yourself from a stall while nobody is looking */
  private lift(o: Obj) {
    const m = this.me, s = this.s, k = o.def.steal, quit = (t: string) => { this.say(t, 'warn'); this.done(); }; if (!k) return this.done(); if (this.abed()) return quit('Packed away for the night. There is a tin for coins, and the tin is nailed down.'); if (o.out > s.ticks) return quit('The stall is bare. Give them a moment to lay it out again.');
    if (this.lvl('thieving') < k.level) return quit(`You need Thieving ${k.level} to steal from this stall.`); if (!this.space()) return quit('Your bag is full.');
    m.act = 'steal'; if (!m.work) { m.work = s.ticks + 2; return; } if (s.ticks < m.work) return; this.done();
    const by = this.watcher(o); if (by) { this.emit('bubble', {id: by.p.id, text: 'STOP! THIEF!'}); this.say(`${by.p.name} saw that!`, 'warn'); this.emit('stun', {id: by.p.id, seen: true}); return this.alarm(by); }
    let r = this.rnd() * k.loot.reduce((a, l) => a + l[1], 0); const id = (k.loot.find(l => (r -= l[1]) <= 0) || k.loot[0])[0]; this.add(id, 1); this.addXp('thieving', unitXp(k.level) * 1.25); this.emit('gain', {id, n: 1}); this.emit('sound', {s: 'get'}); this.say(`You help yourself to ${item(id).name.toLowerCase()}. Nobody saw.`, 'item'); o.out = s.ticks + k.respawn; this.emit('node', {id: o.id}); this.sig('lift:' + o.def.id);
  }
  /** the nearest of the Watch comes running */
  private alarm(by: Npc) { const m = this.me, g = this.npcs.filter(n => n.p.mark === 'warden' && cheb(n.x, n.z, m.x, m.z) < 18).sort((a, b) => cheb(a.x, a.z, m.x, m.z) - cheb(b.x, b.z, m.x, m.z))[0]; if (!g) { if (by.p.mark !== 'warden') this.say('Nobody from the Watch is near. Lucky.'); return; } g.chase = this.s.ticks + 24; g.blows = 0; g.hold = 0; g.path = []; this.emit('sound', {s: 'windup'}); if (g !== by) this.emit('bubble', {id: g.p.id, text: 'You! Stay THERE!'}); }
  /** one beat of being chased. Returns false once it is over. */
  private hunt(n: Npc) {
    const m = this.me, s = this.s, w = this.world, d = cheb(n.x, n.z, m.x, m.z); if (s.ticks > n.chase! || d > 14 || s.ticks < this.safe) { n.chase = undefined; n.goal = undefined; n.path = []; this.say(`${n.p.name} gives up. For now.`); return false; }
    if (d > 1) { const p = w.path(n.x, n.z, (x, z) => cheb(x, z, m.x, m.z) <= 1, [m.x, m.z]) || [], at: Pt = [n.x, n.z]; n.trail = [at]; for (let i = 0; i < 2 && p.length; i++) { const [x, z] = p.shift()!; if (this.npcs.some(o => o !== n && o.x === x && o.z === z) && (i === 1 || p.length < 1)) break; n.face = Math.atan2(x - n.x, z - n.z); n.x = x; n.z = z; n.trail.push([x, z]); } return true; }
    n.face = Math.atan2(m.x - n.x, m.z - n.z); if (s.ticks % 3) return true; n.blows = (n.blows || 0) + 1; this.emit('cuff', {id: n.p.id}); this.hurt(Math.min(1 + Math.floor(this.rnd() * 3), s.hp - 1), n.p.name);
    if (n.blows >= 3 || s.hp <= 2) { const f = Math.min(60, Math.ceil(s.coins * .08)); s.coins -= f; n.chase = undefined; n.goal = undefined; n.hold = 6; this.emit('bubble', {id: n.p.id, text: 'Let that be a lesson.'}); this.say(f ? `You are fined ${f} coin${f === 1 ? '' : 's'}.` : 'You are let off with a very hard stare.', 'warn'); this.emit('sound', {s: 'coin'}); }
    return true;
  }

  // ---------------------------------------------------------------- using things
  private climb(o: Obj) { const m = this.me, [x, z] = o.to!; this.stop(); Object.assign(m, {x, z, trail: []}); this.s.x = x; this.s.z = z; this.emit('teleport', {ladder: true}); this.emit('sound', {s: 'drop'}); this.sigNear(); }
  private useObj(o: Obj) {
    const m = this.me, d = o.def; if (o.to) return this.climb(o); if (d.gate) { this.done(); if (o.open) return; const q = this.tracking(); return this.say('The gate stays shut for now. ' + (q ? this.stepOf(q).log : ''), 'warn'); } for (const q of this.active()) { const st = this.stepOf(q); for (const g of st.goals) if ('ev' in g && (g.ev === 'use:' + d.id || g.ev === 'use:@' + o.id) && !this.goalMet(q, g)) return this.questUse(o, st, g); }
    this.done(); m.act = 'pick';
    if (d.id.startsWith('odd_')) return this.odd(d.id.slice(4));
    if (d.id === 'book') { this.emit('open', {panel: 'read', id: o.id.slice(5)}); return; }
    if (SIGNS[o.id] || d.id === 'namebench') return this.inspect(o);
    if (d.id === 'liar_p') return;
    if (d.id === 'mural') { this.s.flags.mural = true; return this.openLines(['note: Tiny painted people fall out of a painted sky. Below them, a long table is laid for one.', 'note: One of the falling people is not falling. That one is climbing back up.', 'note: Somebody has scratched a word underneath, over and over, in the same hand: SORRY.']); }
    if (d.id === 'hoard') { if (this.s.flags.hoard) return this.say('Empty, apart from one very smug shell.'); this.s.flags.hoard = true; this.emit('node', {id: o.id}); this.emit('sound', {s: 'rare'}); this.s.coins += 90; this.emit('parcel', {title: 'You open the river chest!', items: {kitestone: 2, hum_quartz: 1, bread: 3}, coins: 90}); for (const [i, n] of [['kitestone', 2], ['hum_quartz', 1], ['bread', 3]] as [string, number][]) this.give(i, n); return; }
    if (d.station === 'bank') return this.emit('open', {panel: 'bank'});
    if (d.station === 'mill' && !this.s.flags.millFixed) return this.say('The millstone cannot turn until the windmill is mended.', 'warn');
    if (d.station) return this.emit('open', {panel: 'make', id: d.station});
    if (d.shop || o.id === 'c_general') return this.emit('open', {panel: 'shop', id: d.shop || 'general'});
    if (d.id === 'lantern') { this.say(d.look); this.s.hp = this.maxHp(); this.emit('sound', {s: 'glint'}); this.say('Its light mends you.', 'good'); return; }
    if (d.id === 'mirror') return this.emit('mirror');
    if (d.id === 'watergate') return this.openLines(['note: ' + this.gateText()]);
    const seen = this.glance(d); this.emit('look', {text: seen, name: d.name}); this.say(seen, 'look');
  }
  private questUse(o: Obj, st: Step, g: Goal & {ev: string}) {
    const m = this.me, q = this.active().find(q => this.stepOf(q) === st)!;
    for (const h of st.goals) if (h !== g && !('ev' in h) && !this.goalMet(q, h)) { this.say(this.goalText(q, h), 'warn'); return this.done(); }
    if (o.def.id === 'seam' && this.toolTier('pick') < 1) { this.say('You need a ruddle pickaxe or better.', 'warn'); return this.done(); }
    const lack = st.take && Object.entries(st.take).find(([i, k]) => this.count(i) < k); if (lack) { this.say(`You need ${lack[1]} × ${item(lack[0]).name} in your bag.`, 'warn'); return this.done(); }
    const n = (g as {n?: number}).n || 1; m.act = o.def.id === 'seam' ? 'mine' : o.def.id === 'anvil' ? 'smith' : 'cook';
    if (!m.work) { m.work = this.s.ticks + (n > 1 ? 3 : 2); return; }
    if (this.s.ticks < m.work) return; m.work = this.s.ticks + 3; this.emit('sound', {s: o.def.id === 'trough' ? 'hiss' : o.def.id === 'seam' ? 'mine' : o.def.id === 'anvil' ? 'smith' : 'get'}); this.emit('spark', {x: o.x, z: o.z});
    this.sig('use:' + o.def.id); this.sig('use:@' + o.id); if (this.goalMet(q, g) || this.stepOf(q) !== st) this.done();
  }
  /** Crafting: makes up to n, one every few beats. */
  make(id: string, n = 1) { const r = RECIPES.find(r => r.id === id)!; /* “All” means as many as you have the makings of */ n = Math.max(1, Math.min(n, ...r.use.map(([i, k]) => Math.floor(this.hasFor(i) / k)))); this.making = {r, n, next: this.s.ticks + 2}; this.me.act = r.skill === 'smithing' ? 'smith' : 'cook'; }
  making: {r: Recipe; n: number; next: number; /** the next one is your best work */ fine?: boolean} | null = null;
  /** arrows in the quiver count as something to work with */
  hasFor(id: string) { const q = this.s.gear.quiver; return this.count(id) + (q?.id === id ? q.n : 0); }
  canMake(r: Recipe) { return this.lvl(r.skill) >= r.level && r.use.every(([i, k]) => this.hasFor(i) >= k); }
  /** working by hand: a tap on the dial at the right moment makes the piece in front of you your best work. A bad one only costs you your swing */
  strike(ok: boolean) { const k = this.making; if (!k || k.fine) return; if (ok) { k.fine = true; this.swing(); this.sig('fine:' + k.r.skill); } else { this.slack(Math.max(0, this.me.flow - 1)); this.emit('sound', {s: 'miss'}); } }
  private tickMake() {
    const k = this.making; if (!k) return; if (this.me.intent || this.dlg) { this.making = null; return; } const r = k.r; this.me.act = r.station === 'anvil' ? 'smith' : 'cook';
    if (this.s.ticks < k.next) return; k.next = this.s.ticks + 3;
    if (!this.canMake(r)) { this.making = null; this.say(this.lvl(r.skill) < r.level ? `You need ${SKILL_NAME[r.skill]} ${r.level} for that.` : 'You have run out of materials.', 'warn'); return; }
    let fine = k.fine; k.fine = false; const named = (q: Kind) => this.emit('knack', {name: knack(r.skill, this.lvl(r.skill), q)!.name}); if (!fine && this.lucky(r.skill, 'master')) { fine = true; named('master'); } if (k.n > 1 && this.lucky(r.skill, 'brisk')) { k.next = this.s.ticks + 1; if (!fine) named('brisk'); } const free = !fine && this.lucky(r.skill, 'save'); if (free) this.emit('knack', {name: knack(r.skill, this.lvl(r.skill), 'save')!.name}); else r.use.forEach(([i, c], x) => { const n = fine && x === 0 && c > 1 ? c - 1 : c, q = this.s.gear.quiver; if (q?.id === i) { const k = Math.min(q.n, n); q.n -= k; if (!q.n) delete this.s.gear.quiver; if (n > k) this.take(i, n - k); this.emit('gear'); } else this.take(i, n); }); const lv = this.lvl(r.skill), up = (fine ? 1.5 : 1) * (1 + this.me.flow * .05);
    const burn = this.s.map === 'cradle' ? 0 : Math.max(0, (r.burn || 0) - (lv - r.level) * .04 - this.knack(r.skill, 'sure'));
    if (!fine && this.rnd() < burn) { this.sig('burn'); this.give('burnt'); this.say(`You burn the ${item(r.out).name.toLowerCase()}. It happens.`, 'warn'); this.emit('sound', {s: 'hiss'}); this.addXp(r.skill, r.xp * .2); }
    else { this.give(r.out, r.n); this.addXp(r.skill, r.xp * up); this.emit('sound', {s: r.station === 'anvil' ? 'smith' : r.station === 'cook' ? 'cook' : 'get'}); this.sig('make:' + r.out); if (r.n === 1 && !item(r.out).key && this.lucky(r.skill, 'twice') && !this.add(r.out, 1)) { this.emit('gain', {id: r.out, n: 1}); this.emit('knack', {name: knack(r.skill, this.lvl(r.skill), 'twice')!.name}); } }
    if (--k.n <= 0 || !this.canMake(r)) this.making = null;
  }

  // ---------------------------------------------------------------- fighting
  /** the kind of weapon in your hand, for its quirk */
  arm() { const g = this.s.gear.weapon; return g ? item(g.id).shape : 'fists'; }
  setStance(v: Save['stance']) { this.s.stance = v; }
  /** the motes your staff burns. Without a staff in your hand, spells use air motes */
  fuel() { const g = this.s.gear.weapon; return g && item(g.id).fuel || 'mote'; }
  /** an arrow leaves the quiver: three in five end up in whatever you shot, and fall out when it falls over */
  private shed(b: Mob) { if (this.rnd() < .6) (b.stuck ||= {})[this.s.gear.quiver!.id] = (b.stuck?.[this.s.gear.quiver!.id] || 0) + 1; return true; }
  private spell() { const sp = SPELLS.find(p => p.id === this.s.spell)!; return sp.kind === 'attack' && this.lvl('spellcraft') >= sp.level ? sp : SPELLS[0]; }
  chance(style: Style, target: MobDef, stunned = false) { if (stunned) return 1; const st = this.stats(), lv = this.lvl(WEAPON_SKILL[style]); let c = .72 + (lv + st.acc - target.def - target.level * .5) * .02; if (target.weak === style) c += .15; if (ORDER[target.style] === style) c -= .12; return Math.max(.12, Math.min(.96, c)); }
  maxHit(style: Style) { const st = this.stats(), lv = this.lvl(WEAPON_SKILL[style]); return style === 'magic' ? this.spell().max! + Math.floor(lv * .25 + st.pow * .5) : 3 + Math.floor(lv * .3 + st.pow * .4) + this.knack(WEAPON_SKILL[style], 'more'); }
  private fightStep(id: number) {
    const m = this.me, s = this.s, b = this.mobs.find(b => b.uid === id); if (!b || b.dead || b.hidden) { m.fight = null; return this.done(); }
    if (this.me.intent!.verb === 'look') { this.done(); this.facing(b.x, b.z); const text = this.glance(b.def); this.emit('look', {name: b.def.level ? `${b.def.name}, level ${b.def.level}` : b.def.name, text}); return this.say(text, 'look'); }
    if (b.def.loose) { if (this.reach((x, z) => cheb(x, z, b.x, b.z) <= 1, [b.x, b.z])) { this.facing(b.x, b.z); const again = m.intent; grab(this, b); if (!this.mobs.includes(b)) this.done(); else m.intent = again; } return; }
    m.fight = id; const w = this.weapon(); let style = w.style!, range = w.range!;
    if (style === 'ranged' && !s.gear.quiver) { this.say('You have no arrows in your quiver.', 'warn'); m.fight = null; return this.done(); }
    const sp = this.spell(), fuel = this.fuel(); if (style === 'magic' && this.count(fuel) < sp.cost) { if (!m.dry) { m.dry = true; this.say(fuel !== 'mote' && this.count('mote') ? `This staff burns ${item(fuel).name.toLowerCase()}s, not air motes. You hit things with it instead.` : `You are out of ${item(fuel).name.toLowerCase()}s, so you hit things with the staff.`, 'warn'); } style = 'melee'; range = 1; } else m.dry = false;
    if (b.def.id === 'cagerat' && this.lesson() === 21 && this.penned()) { this.emit('astray', {why: 'From OUTSIDE the cage. That is the whole trick.', todo: 'Go out through the gate first.'}); m.fight = null; return this.done(); }
    // you have stepped aside from something big: wait for it to land before going back in
    if (b.tele && (cheb(m.x, m.z, b.x, b.z) > range || m.x === b.x && m.z === b.z) && !b.tele.tiles.some(([x, z]) => x === m.x && z === m.z)) { this.facing(b.x, b.z); m.act = 'ready'; return; }
    if (!this.reach((x, z) => cheb(x, z, b.x, b.z) <= range && (x !== b.x || z !== b.z) && (range > 1 || this.world.canStep(x, z, b.x - x, b.z - z)), [b.x, b.z])) return;
    const moved = m.act === 'walk' || m.act === 'run'; this.facing(b.x, b.z); if (moved) return; m.act = 'ready';
    if (m.cd > 0) return; m.cd = w.speed!; if (m.swift > 0) { m.swift--; m.cd = Math.max(2, m.cd - 2); } m.act = {melee: 'swing', ranged: 'shoot', magic: 'cast'}[style]; b.on = true;
    if (style === 'ranged') { const q = s.gear.quiver!; if (s.map !== 'cradle' && !this.lucky('aim', 'keep') && this.shed(b) && --q.n <= 0) { delete s.gear.quiver; this.say('That was your last arrow!', 'warn'); } this.emit('shot', {kind: 'arrow', from: [m.x, m.z], to: [b.x, b.z], uid: b.uid}); }
    if (style === 'magic') { if (s.map !== 'cradle' && !this.lucky('spellcraft', 'keep') && !(this.wears('kitestone_charm') && this.rnd() < .25)) this.take(fuel, sp.cost); this.emit('shot', {kind: sp.id, from: [m.x, m.z], to: [b.x, b.z], uid: b.uid, c: sp.c}); }
    this.emit('sound', {s: m.act}); let dmg = 0;
    const arm = this.arm(), whole = b.hp >= b.def.hp, back = arm === 'sword' && m.wary, sure = back || whole && this.wears('twig_charm'), quirk = (text: string) => this.emit('quirk', {uid: b.uid, text}); m.wary = false; if (this.rnd() < (sure ? 1 : this.chance(style, b.def, b.stun > 0) + (style === 'magic' && sp.id === 'needle' ? .1 : 0))) { const mul = b.def.weak === style ? 1.25 : ORDER[b.def.style] === style ? .8 : 1; dmg = Math.max(1, Math.round((1 + Math.floor(this.rnd() * this.maxHit(style))) * mul * (b.stun > 0 ? 1.6 : 1))); if (arm === 'bow' && whole) { dmg = Math.round(dmg * 1.5); quirk('First arrow'); } if (arm === 'axe' && /tatter|chaffling|bramblehog|thornback/.test(b.def.id) || arm === 'pick' && /stoneback|mossback/.test(b.def.id)) { dmg = Math.round(dmg * 1.4); if (dmg && this.rnd() < .5) quirk(arm === 'axe' ? 'Bite' : 'Crack'); } if (sure) quirk(back ? 'Riposte' : 'Sure hand'); if (b.stun > 0 && dmg > 1 && !(this.last === b.uid && s.ticks < this.open)) { this.last = b.uid; this.open = s.ticks + 8; quirk('Wide open!'); }
      if (dmg < b.hp) { if (style === 'ranged' && s.gear.quiver?.id === 'hook_arrow' && !b.def.boss) { b.cd += 1; quirk('Hooked'); } if (arm === 'mace' && dmg >= this.maxHit(style) * .55 && this.rnd() < .5) { b.cd += 2; quirk('Staggered'); } if (style === 'magic') { if (sp.id === 'gust' && !b.def.boss && this.rnd() < .3) { this.stepMob(b, b.x * 2 - m.x, b.z * 2 - m.z); b.cd = Math.max(b.cd, 1); quirk('Shoved'); } if (sp.id === 'hail') { b.cd++; quirk('Chilled'); } if (sp.id === 'thunder' && !b.def.boss && this.rnd() < .25) { b.stun = 3; quirk('Stunned'); } } } }
    if (dmg > 0 && this.lucky(WEAPON_SKILL[style], 'follow')) { dmg += Math.max(1, Math.round(dmg * .6)); quirk({melee: 'Twice!', ranged: 'Two arrows!', magic: 'Echo!'}[style]); }
    dmg = Math.min(dmg, b.hp); const fresh = b.hp >= b.def.hp, wasUp = b.hp * 2 > b.def.hp; if (fresh) b.met = s.ticks; b.hp -= dmg; if (dmg) this.bark(b, b.hp <= 0 ? 'gone' : fresh ? 'hit' : wasUp && b.hp * 2 <= b.def.hp ? 'half' : ''); this.emit('hit', {uid: b.uid, n: dmg, style, top: dmg > 2 && dmg >= this.maxHit(style)}); if (style === 'magic') this.addXp('spellcraft', sp.xp);
    if (dmg) { const k = WEAPON_SKILL[style], x = dmg * 4.5; if (s.stance === 'guard') this.addXp('guard', x); else if (s.stance === 'even') { this.addXp(k, x / 2); this.addXp('guard', x / 2); } else this.addXp(k, x); this.addXp('vigour', dmg * 1.5); }
    if (dmg && s.hp <= this.maxHp() * .35 && this.wears('lily_charm')) { const h = Math.ceil(dmg * .3); s.hp = Math.min(this.maxHp(), s.hp + h); this.emit('fed', {n: h}); }
    if (b.hp <= 0) this.kill(b, style);
  }
  /** creatures have things to say as well, though not every time, and never two at once */ private barks = 0; private barkAt = -99;
  private bark(b: Mob, when: '' | 'hit' | 'half' | 'gone') { const l = when && BARKS[b.def.id]?.[when]; if (!l || this.s.ticks - this.barkAt < 9) return; const n = this.barks++; if (n % 5 === 1 || n % 5 === 3) return; this.barkAt = this.s.ticks; this.emit('bark', {uid: b.uid, text: l[Math.floor(n / 2) % l.length], last: when === 'gone'}); }
  /** the beat something last drew blood */ bled = -1;
  private kill(b: Mob, style: Style) {
    const s = this.s, d = b.def; b.dead = s.ticks + d.respawn; b.on = false; b.tele = undefined; b.stun = 0; this.me.fight = null; s.kills[d.id] = (s.kills[d.id] || 0) + 1; this.emit('die', {uid: b.uid});
    const c = d.coins[0] + Math.floor(this.rnd() * (d.coins[1] - d.coins[0] + 1)); if (c) { s.coins += c; this.say(`You find ${c === 1 ? 'a coin' : c + ' coins'}.`, 'item'); this.emit('purse', {n: c, uid: b.uid}); }
    if (b.stuck) { for (const id in b.stuck) this.spill(id, b.stuck[id], b.x, b.z); b.stuck = undefined; }
    for (const [id, a, z, tier] of d.drops) if (this.rnd() < TIER[tier] * (/rare/.test(tier) && this.wears('sky_charm') ? 1.25 : 1)) { this.spill(id, a + Math.floor(this.rnd() * (z - a + 1)), b.x, b.z); if (tier === 'rare' || tier === 'very rare') { this.say(`${tier === 'rare' ? 'Rare' : 'VERY RARE'} drop: ${item(id).name}!`, 'rare'); this.emit('rare', {id, tier}); } }
    { const t = s.tally, up = (k: string) => { t[k] = (t[k] || 0) + 1; }; up(`with:${d.id}:${style}`); if (!((b.met || 0) <= this.bled)) up('clean:' + d.id); if (this.hour() >= 20.5 || this.hour() < 5) up('dark:' + d.id); } this.befriend('kill:' + d.id); count(this, d.id); this.done(); this.sig(`kill:${d.id}:${style}`); if (style === 'ranged' && !this.penned()) this.sig(`kill:${d.id}:safe`);
  }
  /** who was last told to be wide open, and when to say it again */ private last = -1; private open = 0;
  /** you came close to losing in this fight, and have been told so */ private scare = false;
  /** what a new level in a fighting skill really did for you, in one plain line */
  felt(k: Skill) { const l = this.lvl(k); if (k === 'vigour') return `Health ${this.maxHp() - 2} → ${this.maxHp()}`; const st = (Object.keys(WEAPON_SKILL) as Style[]).find(q => WEAPON_SKILL[q] === k); if (st) { const x = this.s.xp[k], at = (n: number) => { this.s.xp[k] = xpForLevel(n); const h = this.maxHit(st); this.s.xp[k] = x; return h; }, now = this.maxHit(st), was = at(l - 1); if (now > was) return `Best hit ${was} → ${now}`; for (let n = l + 1; n < l + 6; n++) if (at(n) > now) return `Fewer misses. Best hit goes up at ${n}`; return 'Fewer misses'; } if (k !== 'guard') return ''; const m = this.mobs.find(m => m.uid === this.me.fight)?.def || Object.values(MOBS).filter(m => !m.boss && !m.loose && m.level <= l + 3).sort((a, b) => b.level - a.level)[0], c = Math.round((1 - this.mobChance(m)) * 100); return `${m.name}s now miss you ${c} times in 100`; }
  private hurt(n: number, by: string) { const s = this.s; if (!n) this.me.wary = true; if (s.map === 'cradle') n = Math.min(n, s.hp - 1); const stand = this.knack('vigour', 'stand'); if (stand && n >= s.hp && s.hp > 1 && s.ticks - (s.tally.stood || -9e9) >= stand) { n = s.hp - 1; s.tally.stood = s.ticks; this.emit('knack', {name: 'Not today!'}); this.say('That should have finished you. You have decided against it.', 'good'); } s.hp -= n; if (n) this.bled = s.ticks; this.emit('ouch', {n, by}); if (s.hp > this.maxHp() * .5) this.scare = false; else if (n && s.hp > 0 && s.hp <= this.maxHp() * .16 && !this.scare) { this.scare = true; this.emit('close', {}); } if (s.hp <= 0) this.die(by); }
  die(by: string) {
    /* gear, tools, food and quest things stay with you. A quarter of your coins, and whatever you had gathered or found, stays where you fell until you go back for it */
    const s = this.s, loss = Math.floor(s.coins * DEATH_COIN_LOSS), goods: [string, number][] = []; s.coins -= loss; s.bag.forEach((b, i) => { if (!b || !this.spoils(b.id)) return; const had = goods.find(q => q[0] === b.id); if (had) had[1] += b.n; else goods.push([b.id, b.n]); s.bag[i] = null; }); const before = s.bundle; this.loot = this.loot.filter(l => l.id !== 'bundle'); if (loss || goods.length) { s.bundle = {map: s.map, x: this.me.x, z: this.me.z, until: s.ticks + BUNDLE_BEATS, coins: loss, goods}; this.layBundle(); } else s.bundle = null; s.deaths++; s.fell = {t: s.ticks, by: by || ''}; s.hp = this.maxHp(); this.stop(); this.making = null;
    const [x, z] = this.world.plan.wake; Object.assign(this.me, {x, z, trail: []}); s.x = x; s.z = z; this.mobs.forEach(b => { b.on = false; b.tele = undefined; if (!b.dead) { b.hp = b.def.hp; b.x = b.home[0]; b.z = b.home[1]; b.trail = []; } });
    this.emit('death', {by, loss, goods: goods.length, list: goods, nth: s.deaths, before: !!before}); this.say(`${aFoe(by)} got the better of you. ${s.bundle ? 'Your bundle is lying where you fell. You have 15 minutes to fetch it.' : 'You wake at the Lantern Stone.'}`, 'warn'); this.safe = s.ticks + 10;
  }
  /** is this the sort of thing that spills when you fall? Not what you wear, wield, eat, burn for spells or need for a quest */
  private spoils(id: string) { const d = item(id); return !d.eq && !d.tool && !d.key && !d.food && !d.perk && !/mote$/.test(id); }
  private layBundle() { const b = this.s.bundle; if (b && b.map === this.s.map && b.until > this.s.ticks) this.loot.push({uid: this.uid++, id: 'bundle', n: 1, x: b.x, z: b.z, until: b.until}); }
  private gazed: Record<string, number> = {};
  /** what you notice about a thing, which is not the same the second time you look */
  glance(def: {id: string; look: string}) { const l = [def.look, ...(AGAIN[def.id] || [])], n = this.gazed[def.id] = (this.gazed[def.id] ?? -1) + 1; return l[n % l.length]; }
  /** picking your own things up again: what does not fit stays in it */
  private unbundle(uid: number) { const b = this.s.bundle; if (!b) { this.loot = this.loot.filter(l => l.uid !== uid); return; } this.s.coins += b.coins; const got = b.coins; b.coins = 0; b.goods = b.goods.filter(([id, n]) => { while (n > 0 && !item(id).stack) { if (this.add(id, 1)) break; n--; } if (n > 0 && item(id).stack && !this.add(id, n)) n = 0; return n > 0 ? (b.goods.find(q => q[0] === id)![1] = n, true) : false; }); if (got) this.emit('purse', {n: got}); this.emit('sound', {s: 'coin'}); if (b.goods.length) this.say('Your bag is full. The rest is still in the bundle.', 'warn'); else { this.s.bundle = null; this.loot = this.loot.filter(l => l.uid !== uid); this.say('You have everything back. Somebody has refolded it.', 'loot'); } }
  cast(id: string) {
    const sp = SPELLS.find(p => p.id === id)!, s = this.s; if (this.lvl('spellcraft') < sp.level) return this.say(`You need Spellcraft ${sp.level} for that.`, 'warn');
    if (sp.kind === 'attack') { s.spell = id; return this.say(`${sp.name} is ready. Wield a staff to cast it.`); }
    const near = sp.kind === 'fetch' ? this.loot.filter(l => l.id !== 'bundle' && cheb(l.x, l.z, this.me.x, this.me.z) <= 8) : [], raw = sp.kind === 'warm' ? RECIPES.find(r => r.station === 'cook' && r.use.length === 1 && r.use[0][1] === 1 && r.use[0][0].startsWith('raw_') && this.count(r.use[0][0]) && this.lvl(r.skill) >= r.level) : undefined, lead = sp.kind === 'listen' ? this.untold() : null;
    if (sp.kind === 'fetch' && !near.length) return this.say('Nothing nearby is lying about. The wind shrugs.', 'warn'); if (sp.kind === 'warm' && !raw) return this.say('You have nothing raw that you know how to cook.', 'warn'); if (sp.kind === 'listen' && !lead) return this.say('The wind listens. Nothing near here is keeping anything from you.', 'warn');
    const fuel = this.count(this.fuel()) < sp.cost && this.weapon().style !== 'magic' ? 'ember_mote' : this.fuel(); if (this.count(fuel) < sp.cost) return this.say(`You need ${sp.cost} ${item(this.fuel()).name.toLowerCase()}s.`, 'warn');
    if (sp.kind === 'home') { if (s.map !== 'windreach') return this.say('The woven walls soak up the spell. They look pleased about it.', 'warn'); this.stop(); const [x, z] = this.world.plan.wake; Object.assign(this.me, {x, z, trail: []}); s.x = x; s.z = z; this.emit('teleport'); }
    if (sp.kind === 'heal') { const h = Math.min(Math.round(12 * (1 + this.knack('spellcraft', 'heal'))), this.maxHp() - s.hp); if (h < 1) return this.say('You are not hurt. The breeze looks disappointed.', 'warn'); s.hp += h; this.emit('fed', {n: Math.round(h)}); } if (sp.kind === 'speed') { this.me.swift = 6; this.say('The wind gets behind your elbow. Six quick blows.', 'good'); }
    this.take(fuel, sp.cost); if (sp.kind === 'fetch') { let n = 0; for (const l of near) { const q = s.gear.quiver; if (q?.id === l.id) q.n += l.n; else if (this.add(l.id, l.n)) { this.say('Your bag is full.', 'warn'); break; } n++; if (l.id === 'spark') this.sig('spark'); this.loot.splice(this.loot.indexOf(l), 1); this.emit('shot', {kind: 'gust', from: [l.x, l.z], to: [this.me.x, this.me.z], uid: -1, c: sp.c, own: true}); } if (n) this.say(`${n} ${n > 1 ? 'things come' : 'thing comes'} in on the wind.`, 'good'); this.emit('gear'); }
    if (raw) { this.take(raw.use[0][0], 1); this.add(raw.out, raw.n); this.addXp(raw.skill, raw.xp); this.say(`You hold the ${item(raw.use[0][0]).name.toLowerCase()} and think about summer. ${item(raw.out).name}.`, 'good'); }
    if (lead) { const dx = lead[0] - this.me.x, dz = lead[1] - this.me.z, d = Math.hypot(dx, dz) || 1, far = Math.min(6, d), way = [Math.abs(dz) > Math.abs(dx) * .4 ? dz < 0 ? 'north' : 'south' : '', Math.abs(dx) > Math.abs(dz) * .4 ? dx < 0 ? 'west' : 'east' : ''].filter(Boolean).join('-'); this.emit('shot', {kind: 'gust', from: [this.me.x, this.me.z], to: [this.me.x + dx / d * far, this.me.z + dz / d * far], uid: -1, c: sp.c, own: true}); this.say(d < 3 ? 'It is right here. Look closer.' : `The wind leans ${way}. ${d < 12 ? 'Not far.' : d < 40 ? 'A short walk.' : 'A good way off.'}`, 'good'); }
    this.addXp('spellcraft', sp.xp); this.emit('sound', {s: 'cast'}); this.emit('aura', {c: sp.c});
  }
  /** Enemy defence roll against you: level, gear and the style triangle all count. */
  mobChance(d: MobDef) { const st = this.stats(), v = {melee: st.vm, ranged: st.vr, magic: st.vg}[d.style], my = this.weapon().style!; let c = .6 + (d.acc + d.level * .5 - this.lvl('guard') - v * .55) * .018; if (ORDER[d.style] === my) c += .08; if (ORDER[my] === d.style) c -= .08; return Math.max(.08, Math.min(.92, c)); }
  private tickMobs() {
    const s = this.s, m = this.me, w = this.world;
    for (const b of this.mobs) {
      b.trail = []; b.act = 'idle'; const d = b.def;
      if (b.when) { const [q, st] = b.when.split(':'), h = !(s.quests[q] && !s.quests[q].done && s.quests[q].s === +st); if (h !== b.hidden) { b.hidden = h; b.hp = d.id === 'doorkeeper' && s.flags.cellHammer ? Math.round(d.hp * .82) : d.hp; /* Bertha got there first */ b.dead = 0; b.on = !h; b.x = b.home[0]; b.z = b.home[1]; } if (h) continue; }
      if (d.loose) continue;
      if (b.dead) { if (s.ticks >= b.dead) { b.dead = 0; b.hp = d.hp; b.x = b.home[0]; b.z = b.home[1]; b.swings = 0; b.stage = 0; this.emit('spawn', {uid: b.uid}); } continue; }
      const dist = cheb(b.x, b.z, m.x, m.z), far = cheb(m.x, m.z, b.home[0], b.home[1]) > (d.boss ? 9 : 12);
      if (b.stun > 0) { b.stun--; b.act = 'stun'; continue; }
      if (b.tele) { b.act = 'windup'; if (s.ticks >= b.tele.at) { const hit = b.tele.tiles.some(([x, z]) => x === m.x && z === m.z); b.act = 'slam'; this.emit('slam', {tiles: b.tele.tiles, hit}); this.emit('sound', {s: 'slam'}); const more = b.tele.more, own = b.tele.own; b.tele = undefined; if (hit) this.hurt(Math.round((d.boss ? d.max * 2.2 + this.rnd() * 4 : d.max * 1.3 + this.rnd() * 2) * (this.wears('salt_charm') ? .67 : 1)), d.name); else { this.sig('dodge'); this.emit('dodge', {uid: b.uid}); const up = Math.min(this.knack('guard', 'clear'), this.maxHp() - s.hp); if (up > 0) { s.hp += up; this.emit('knack', {name: knack('guard', this.lvl('guard'), 'clear')!.name}); } } if (more) { this.windup(b, more, undefined, own?.then ? {...own, tip: own.then} : undefined); continue; } if (!hit) { b.stun = d.boss ? 6 : 4; this.say(`${d.name} is wide open! Hit it now!`, 'good'); } b.cd = d.speed; } continue; }
      if (!b.on && d.aggro && !this.dlg && s.ticks > this.safe && dist <= d.aggro && this.fighting() < d.level * 2) { b.on = true; const o = this.mobs.find(m => m.uid === this.me.fight && !m.dead); if (o && o !== b) this.emit('joins', {uid: b.uid, x: b.x, z: b.z}); }
      if (b.on && (far || s.ticks < this.safe)) { b.on = false; b.hp = d.hp; b.swings = 0; b.stage = 0; }
      if (b.cd > 0) b.cd--;
      if (b.on && !this.dlg) {
        b.face = Math.atan2(m.x - b.x, m.z - b.z);
        if (dist > d.range || dist === 1 && d.range === 1 && !w.canStep(b.x, b.z, m.x - b.x, m.z - b.z)) this.stepMob(b, m.x, m.z);
        else if (!dist) this.stepMob(b, b.x + (this.rnd() < .5 ? 1 : -1), b.z + (this.rnd() < .5 ? 1 : -1));
        else if (b.cd <= 0) {
          b.cd = d.speed; b.swings++;
          const turn = d.boss ? this.act2(b) : 0; if (d.tell && b.swings % (d.tell.every + (d.id === 'doorkeeper' && !turn ? 1 : 0)) === 0 && /* one big move at a time: two at once could leave nowhere to step */ !this.mobs.some(q => q !== b && q.tele)) { if (d.id === 'tatter' && turn) { /* frightened, he stops aiming at you and rakes the whole patch: once across, and once more where that left you */ this.windup(b, b.swings % 2 ? 'cross' : 'ring', 'plus'); continue; } const alt = d.tell.alt; if (alt && Math.floor(b.swings / d.tell.every) % 2 === 0) { this.windup(b, alt.shape, alt.more, alt); continue; } const p = d.id === 'doorkeeper' ? turn : 0; this.windup(b, p === 1 ? 'checker' : p === 2 ? 'cross' : d.tell.shape, p === 2 ? 'checker' : undefined); continue; }
          b.act = 'attack'; if (d.style !== 'melee') this.emit('shot', {kind: d.style === 'magic' ? 'dark' : 'quill', from: [b.x, b.z], to: [m.x, m.z], uid: -1});
          const got = this.rnd() < this.mobChance(d) ? 1 + Math.floor(this.rnd() * d.max) : 0, off = got > 0 && this.lucky('guard', 'block'); const sent = off ? Math.min(b.hp - 1, this.knack('guard', 'back')) : 0; if (off) this.emit('knack', {name: knack('guard', this.lvl('guard'), sent > 0 ? 'back' : 'block')!.name}); if (sent > 0) { b.hp -= sent; this.emit('quirk', {uid: b.uid, text: 'Sent back ' + sent}); } this.hurt(off ? 0 : got >= 4 ? got - this.knack('guard', 'thick') : got, d.name); if (got && !off && d.range === 1 && b.hp > 1 && this.wears('nettle_charm')) { const n = Math.min(b.hp - 1, 1 + Math.floor(this.lvl('binding') / 8)); b.hp -= n; this.emit('quirk', {uid: b.uid, text: 'Stung ' + n}); }
          if (s.retaliate && !m.intent && !this.making && s.ticks > this.safe) this.begin({target: {k: 'mob', id: b.uid}, verb: 'main'});
        }
      } else if (cheb(b.x, b.z, b.home[0], b.home[1]) > 3) this.stepMob(b, b.home[0], b.home[1]);
      else if (/crow$|crowkite/.test(d.id) && dist <= 1 && m.fight !== b.uid) { /* a bird that is not cross with you gives you room, so its wings never hide you */ this.stepMob(b, b.x + (Math.sign(b.x - m.x) || (b.uid % 2 ? 1 : -1)), b.z + (Math.sign(b.z - m.z) || 1)); }
      else if (this.rnd() < .12) { const [dx, dz] = DIRS[Math.floor(this.rnd() * 8)]; if (cheb(b.x + dx, b.z + dz, b.home[0], b.home[1]) <= 2) this.stepMob(b, b.x + dx, b.z + dz); }
    }
  }
  /** a big move, given away beforehand: red squares, a sound, and time to get off them */
  private windup(b: Mob, shape: Shape, more?: Shape, own?: {name: string; tip: string; then?: string}) {
    const d = b.def, m = this.me, s = this.s, tiles: Pt[] = [], put = (x: number, z: number) => { if (this.world.free(x, z) && !tiles.some(t => t[0] === x && t[1] === z) && (x !== b.x || z !== b.z)) tiles.push([x, z]); }, R = shape === 'square' || shape === 'plus' ? 1 : shape === 'checker' ? 3 : 4;
    if (shape === 'line') { const dx = m.x - b.x, dz = m.z - b.z, n = Math.max(1, Math.abs(dx), Math.abs(dz)); for (let i = 1; i <= n + 2; i++) put(Math.round(b.x + dx * i / n), Math.round(b.z + dz * i / n)); }
    else if (shape === 'wing') { const dx = m.x - b.x, dz = m.z - b.z, side: Pt = Math.abs(dx) > Math.abs(dz) ? [0, 1] : [1, 0]; for (let i = -2; i <= 2; i++) put(m.x + side[0] * i, m.z + side[1] * i); }
    else if (shape === 'halo') { for (let x = -2; x <= 2; x++) for (let z = -2; z <= 2; z++) if (Math.max(Math.abs(x), Math.abs(z)) === 2) put(b.x + x, b.z + z); }
    else if (shape === 'ring') { for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) put(b.x + x, b.z + z); }
    else for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) if (shape === 'square' || (shape === 'checker' ? (x + z) % 2 === 0 : !x || !z)) put(m.x + x, m.z + z);
    b.tele = {tiles, at: s.ticks + d.tell!.beats, kind: d.id, more, own, tip: own?.tip || d.tell!.tip}; b.face = Math.atan2(m.x - b.x, m.z - b.z); this.emit('windup', {uid: b.uid, tiles}); this.emit('sound', {s: 'windup'}); const T = own || d.tell!, k = 'tell:' + d.id + (own ? 2 : ''); if (!s.flags[k] && !own?.then?.startsWith(T.tip)) { this.say(`${d.name} ${T.name}! ${T.tip}`, 'warn'); s.flags[k] = true; this.emit('tell', {name: d.name, tip: T.tip}); }
  }
  /** a long fight changes as it goes: which act a boss is in, and what it says when the next one starts */
  private act2(b: Mob) { const f = b.hp / b.def.hp, n = b.def.id === 'doorkeeper' ? f > .66 ? 0 : f > .33 ? 1 : 2 : f > .5 ? 0 : 1; if (n > (b.stage || 0)) { b.stage = n; b.swings = b.def.tell!.every; if (b.def.id === 'tatter') b.cd = 2; this.emit('phase', {uid: b.uid, n, text: (b.def.id === 'doorkeeper' ? ['', 'YOU HAVE STOOD HERE BEFORE.', 'IT ALWAYS OPENS. IT ALWAYS OPENS.'] : ['', 'STILL... NOT... SCARED?'])[n]}); this.emit('sound', {s: 'windup'}); } return n; }
  private stepMob(b: Mob, tx: number, tz: number) {
    const dx = Math.sign(tx - b.x), dz = Math.sign(tz - b.z), w = this.world;
    for (const [a, c] of [[dx, dz], [dx, 0], [0, dz], [dx, -dz], [-dx, dz]]) { if (!a && !c) continue; const x = b.x + a, z = b.z + c; if (!w.canStep(b.x, b.z, a, c) || b.def.id === 'cagerat' && !this.penned(x, z) || (x === this.me.x && z === this.me.z) || w.buildingAt(x, z) || this.mobs.some(o => o !== b && !o.dead && !o.hidden && o.x === x && o.z === z)) continue; b.trail = [[b.x, b.z], [x, z]]; b.face = Math.atan2(a, c); b.x = x; b.z = z; b.act = 'walk'; return; }
  }
  // ---------------------------------------------------------------- townsfolk
  private tickNpcs() {
    for (const n of this.npcs) {
      n.trail = []; const taken = (x: number, z: number) => this.npcs.some(o => o !== n && o.x === x && o.z === z) || (this.me.x === x && this.me.z === z), leg = this.legOf(n.p), [tx, tz] = this.spotOf(n.p, leg), key = tx * 1000 + tz;
      const seat = this.supped ? seatOf(this, n.p.id) : null; if (seat && !n.path.length && (n.x !== seat.x || n.z !== seat.z)) n.goal = -1;
      if (n.hold <= 0 && !seat && !(this.abed() && EVENING[n.p.id]) && taken(n.x, n.z)) { const d = DIRS.find(([a, b]) => this.world.canStep(n.x, n.z, a, b) && !taken(n.x + a, n.z + b) && this.world.buildingAt(n.x + a, n.z + b) === this.world.buildingAt(n.x, n.z)); if (d && !n.path.length) { n.face = Math.atan2(d[0], d[1]); n.trail = [[n.x, n.z], [n.x + d[0], n.z + d[1]]]; n.x += d[0]; n.z += d[1]; continue; } }
      if (n.chase) { if (this.hunt(n)) continue; } if (approach(this, n)) continue;
      if (seat && n.x === seat.x && n.z === seat.z) { n.path = []; n.goal = key; if (n.hold > 0) n.hold--; else n.face = seat.face; continue; }
      if (n.hold > 0) { n.hold--; continue; }
      if (n.p.stall && !n.path.length && !this.abed()) { n.turn = (n.turn ?? 8) - 1; if (n.turn <= 0) { n.back = !n.back; n.turn = n.back ? 8 + Math.floor(this.rnd() * 5) : 10 + Math.floor(this.rnd() * 8); } if (n.x === tx && n.z === tz) n.face = n.back ? Math.PI : -.45; /* beside the stall, half towards it */ }
      const eve = !seat && this.abed() ? EVENING[n.p.id] : undefined; if (eve && n.x === tx && n.z === tz) { n.path = []; n.goal = key; n.face = Math.atan2(eve[2] - n.x, eve[3] - n.z); this.cry(n, .005); continue; }
      if (eve && !n.path.length && (n.goal === undefined || this.s.ticks % 6 === 0)) n.goal = -1; /* try again if somebody was in the way */
      if (n.p.walk && !seat && !eve) { if (n.goal !== undefined) { n.goal = undefined; n.path = []; } if (n.path.length) { /* on the way */ } else if ((n.rest = (n.rest ?? Math.floor(this.rnd() * 12)) - 1) <= 0) { n.stop = ((n.stop ?? 0) + 1) % n.p.walk.length; const [a, b] = n.p.walk[n.stop]; n.path = this.world.path(n.x, n.z, (x, z) => x === a && z === b, [a, b]) || []; n.rest = 5 + Math.floor(this.rnd() * 14); } else { if (n.p.mark === 'warden' && this.s.ticks % 6 === 0) n.face += this.rnd() < .5 ? 1.2 : -1.2; continue; } } else
      if (!n.path.length && !seat && this.s.ticks % 20 === 0 && cheb(n.x, n.z, tx, tz) > (n.p.roam || 0) + 1) n.goal = -1; /* stuck behind somebody: set off again */
      if (n.goal === undefined) n.goal = key; if (key !== n.goal) { n.goal = key; n.leg = leg; n.path = this.world.path(n.x, n.z, (x, z) => x === tx && z === tz, [tx, tz]) || []; }
      if (n.path.length) { if (this.s.ticks % 2 && !seat) continue; const [x, z] = n.path[0], home = !eve && !!EVENING[n.p.id] && this.hour() < 9 && !!this.world.buildingAt(n.x, n.z); if (seat || eve || home ? this.me.x === x && this.me.z === z : taken(x, z)) { /* at the supper, and when an inn turns out in the morning, people squeeze past each other */ if ((n.wait = (n.wait || 0) + 1) < 3) continue; n.wait = 0; const end = n.path[n.path.length - 1], d = DIRS.find(([a, b]) => (n.x + a !== x || n.z + b !== z) && this.world.canStep(n.x, n.z, a, b) && !taken(n.x + a, n.z + b) && this.world.buildingAt(n.x + a, n.z + b) === this.world.buildingAt(n.x, n.z)); /* step round them */ if (!d || n.path.length < 2) { n.path = []; continue; } n.face = Math.atan2(d[0], d[1]); n.trail = [[n.x, n.z], [n.x + d[0], n.z + d[1]]]; n.x += d[0]; n.z += d[1]; n.path = this.world.path(n.x, n.z, (p, q) => p === end[0] && q === end[1], end) || []; continue; } n.wait = 0; n.path.shift(); n.face = Math.atan2(x - n.x, z - n.z); n.trail = [[n.x, n.z], [x, z]]; n.x = x; n.z = z; continue; }
      const r = n.p.roam || 0;
      if (r && this.rnd() < .07) { const [a, b] = DIRS[Math.floor(this.rnd() * 4)]; if (cheb(n.x + a, n.z + b, tx, tz) <= r && !taken(n.x + a, n.z + b) && this.world.canStep(n.x, n.z, a, b) && this.world.buildingAt(n.x + a, n.z + b) === this.world.buildingAt(n.x, n.z)) { n.face = Math.atan2(a, b); n.trail = [[n.x, n.z], [n.x + a, n.z + b]]; n.x += a; n.z += b; } }
      else this.cry(n, .008);
    }
  }
  private tickWorld() { this.tickMake(); const t = this.s.ticks; if (t % 10 === 0) { if (this.s.bundle && this.s.bundle.until <= t) { this.s.bundle = null; this.say('Your bundle is gone. Something out there is better off.', 'warn'); } this.loot = this.loot.filter(l => l.until > t); if (t % 60 === 0) for (const o of this.world.objs) if (o.alts && this.rnd() < .25 && !(this.me.intent?.target.k === 'obj' && this.me.intent.target.id === o.id)) { this.moveSpot(o); this.emit('node', {id: o.id}); } } for (const o of this.world.objs) if (o.out === t) this.emit('node', {id: o.id}); }

  // ---------------------------------------------------------------- talking
  private fill(t: string) { return t.replace(/\{name\}/g, this.s.name).replace(/\{hair\}/g, (HAIR[this.s.look.hair] || 'odd') + (this.s.look.style === 'bald' ? ' once, now none' : '')).replace(/\{top\}/g, TOP[this.s.look.top] || 'odd'); }
  openLines(lines: string[], end?: () => void, choices?: Choice[]) {
    if (!lines.length && this.lastLine) { this.dlg = {lines: [this.lastLine], i: 0, end, choices, still: true}; this.emit('dlg'); return; }
    /* a mood in the middle of a line is a change of face: it gets a box, and a tap, of its own */ const parsed = lines.flatMap(l => { const i = l.indexOf(': '), [first, ...rest] = l.slice(i + 2).split(MID); return [l.slice(0, i + 2) + first, ...rest.map(r => l.slice(0, i + 2) + r)]; }).map(l => { const i = l.indexOf(': '), who = l.slice(0, i); const m = /^\((\w+)\) /.exec(l.slice(i + 2)), w = l.slice(i + 2); return {who, mood: m?.[1] || (who === 'note' ? undefined : /!/.test(w) && /\b[A-Z]{3,}\b/.test(w) ? 'loud' : /!/.test(w) ? 'happy' : /\?$/.test(w) ? 'ask' : undefined), name: who === 'me' ? this.s.name : who === 'note' ? '' : PERSON[who]?.name || who, text: this.fill(l.slice(i + 2 + (m ? m[0].length : 0)))}; });
    /* whoever is speaking turns to you and stands still, wherever they are */ for (const w of new Set(parsed.map(l => l.who))) { const n = w !== 'me' && this.npcs.find(n => n.p.id === w); if (n && !n.chase && cheb(n.x, n.z, this.me.x, this.me.z) < 14 && (n.x !== this.me.x || n.z !== this.me.z)) { n.face = Math.atan2(this.me.x - n.x, this.me.z - n.z); n.hold = Math.max(n.hold, 12); n.path = []; } }
    if (this.dlg) { this.dlg.lines.push(...parsed); const old = this.dlg.end; if (end) this.dlg.end = () => { old?.(); end(); }; if (choices) this.dlg.choices = choices; return; }
    this.dlg = {lines: parsed, i: 0, end, choices}; this.emit('dlg');
  }
  /** Next line of the conversation. */
  next() { const d = this.dlg; if (!d) return; if (d.i < d.lines.length - 1) { d.i++; this.emit('dlg'); } else if (!d.choices?.length) this.closeDlg(); }
  skipDlg() { const d = this.dlg; if (!d) return; if (d.choices?.length) { d.i = d.lines.length - 1; this.emit('dlg'); } else this.closeDlg(); }
  choose(i: number) { const c = this.dlg?.choices?.[i]; if (!c) return; this.lastLine = this.dlg!.lines[this.dlg!.lines.length - 1]; this.dlg = null; this.emit('dlg'); c.go(); }
  /** you walked off in the middle of a conversation: it ends there, but anything it was leading up to still happens */
  walkAway() { for (let i = 0; i < 5 && this.dlg; i++) this.closeDlg(); }
  closeDlg() { const d = this.dlg; this.dlg = null; this.emit('dlg'); d?.end?.(); }
  offerFrom(id: string) { return QUESTS.find(q => !q.tutorial && q.giver === id && !this.s.quests[q.id]); }
  ready(q: Quest) { return (q.needs || []).every(n => this.s.quests[n]?.done); }
  talk(p: Person) {
    for (const q of this.active()) { const st = this.stepOf(q), g = st.goals.find(g => 'talk' in g && g.talk === p.id); if (!g) continue;
      const miss = st.goals.find(h => h !== g && !this.goalMet(q, h)); if (miss) { this.say(this.goalText(q, miss), 'warn'); break; }
      const lack = st.take && Object.entries(st.take).find(([i, n]) => this.count(i) < n); if (lack) { this.say(`${p.name} needs ${lack[1]} × ${item(lack[0]).name}.`, 'warn'); break; }
      this.s.quests[q.id].c['talk:' + p.id] = 1; this.checkSteps(); return; }
    if (called(this, p)) return;
    const say = greet(this, p), tutor = this.lesson() < 99 && BADGE_IDS.includes(p.id); this.s.talked[p.id] = (this.s.talked[p.id] || 0) + 1; this.s.met[p.id] = this.s.ticks; this.openLines(tutor ? [...say, `${p.id}: ${NUDGE[p.id]}`] : say, undefined, choices(this, p));
  }
  private lastLine?: Dialogue['lines'][0];
  /** what they need, and what they sell */
  business(p: Person): Choice[] {
    const q = this.offerFrom(p.id), c: Choice[] = [];
    if (q) c.push({label: this.ready(q) ? '★ Can I help you?' : 'Is something wrong?', as: 'star', go: () => this.ready(q) ? this.openLines(q.offer, undefined, [{label: q.accept, as: 'star', go: () => this.startQuest(q.id)}, {label: 'Not just now.', as: 'bye', go: () => {}}]) : this.openLines([`${p.id}: Not yet. Not until I know what sort of person you are.`, 'note: ' + q.needText!], undefined, choices(this, p))});
    if (p.shop) c.push({label: 'Show me what you sell.', as: 'shop', go: () => this.emit('open', {panel: 'shop', id: p.shop})});
    c.push(...watchWork(this, p), ...orchardWork(this, p), ...axeLoan(this, p), ...lostFor(this, p), ...treats(this, p));
    for (const [q2, a] of p.ask || []) if (!this.s.heard['ask:' + q2]) c.push({label: q2, as: 'new', go: () => { this.s.heard['ask:' + q2] = 1; this.openLines(a, undefined, choices(this, p)); }});
    if (p.star && !this.s.heard['star:' + p.id]) c.push({label: 'What do you make of us lot?', as: 'new', go: () => { this.s.heard['star:' + p.id] = 1; this.openLines(p.star!, undefined, choices(this, p)); }});
    return c;
  }

  // ---------------------------------------------------------------- quests
  active() { return QUESTS.filter(q => this.s.quests[q.id] && !this.s.quests[q.id].done); }
  /** something somebody says to nobody: all of theirs, in a shuffled order, before any of it comes round again, and never two close together */
  private cry(n: Npc, odds: number) { if (this.rnd() >= odds || !n.p.mutter) return; const c = this.cried.get(n.p.id) || {t: -99, left: [] as string[]}; if (this.s.ticks - c.t < 45) return; if (!c.left.length) c.left = [...n.p.mutter, ...CRIES[n.p.id] || []].map(l => [this.rnd(), l] as [number, string]).sort((a, b) => a[0] - b[0]).map(x => x[1]); c.t = this.s.ticks; this.cried.set(n.p.id, c); this.emit('bubble', {id: n.p.id, text: c.left.pop()!}); }
  private cried = new Map<string, {t: number; left: string[]}>();
  stepOf(q: Quest): Step { const st = q.steps[this.s.quests[q.id].s]; if (st.alts) for (const f in st.alts) if (this.s.flags[f]) { let m = this.forks.get(st); if (!m) this.forks.set(st, m = {}); return m[f] ||= {...st, ...st.alts[f], alts: undefined}; } return st; }
  /** steps as they are after a choice you made, kept so that the same step is always the same object */
  private forks = new Map<Step, Record<string, Step>>(); /** the quest waiting for you to decide something: it does not move on until you have */ private asking = '';
  startQuest(id: string) { const q = QUEST[id]; if (this.s.quests[id]) return; this.s.quests[id] = {s: 0, c: {}, t: this.s.ticks}; if (this.tracked === 'job') this.tracked = id; if (q.give) for (const i in q.give) this.give(i, q.give[i]); if (!q.tutorial) { this.say(`Quest started: ${q.name}`, 'good'); this.emit('queststart', {id}); } if (q.tutorial) this.applyFlags(true); this.checkSteps(); }
  goalKey = (g: Goal) => 'ev' in g ? g.ev : 'talk' in g ? 'talk:' + g.talk : '';
  progress(q: Quest, g: Goal): [number, number] {
    const c = this.s.quests[q.id].c;
    if ('ev' in g) { const v = c[g.ev]; return [Math.min(g.n || 1, Array.isArray(v) ? v.length : v || 0), g.n || 1]; }
    if ('talk' in g) return [c['talk:' + g.talk] ? 1 : 0, 1];
    if ('have' in g) { const k = Object.entries(g.have); return [k.reduce((a, [i, n]) => a + Math.min(n, this.carries(i)), 0), k.reduce((a, [, n]) => a + n, 0)]; }
    if ('level' in g) return [Math.min(g.n, this.lvl(g.level)), g.n];
    return [Object.values(this.s.gear).some(b => b && g.gear.includes(b.id)) ? 1 : 0, 1];
  }
  goalMet(q: Quest, g: Goal) { const [a, b] = this.progress(q, g); return a >= b; }
  goalText(q: Quest, g: Goal): string { const [a, b] = this.progress(q, g); if ('ev' in g) return b > 1 ? `${g.label}: ${a}/${b}` : g.label; if ('have' in g) return Object.entries(g.have).map(([i, n]) => `${item(i).name}: ${Math.min(n, this.carries(i))}/${n}`).join(', '); if ('level' in g) return `${SKILL_NAME[g.level]} level: ${a}/${b}`; if ('gear' in g) return g.label; return `Talk to ${PERSON[g.talk].name}`; }
  /** Tells every active quest that something happened. */
  sig(ev: string) {
    if (/^(gather|make|rob|lift|fine|bank):|^(deposit|burn|dodge|glint|spark|eat)$/.test(ev)) this.s.tally[ev] = (this.s.tally[ev] || 0) + 1;
    for (const q of this.active()) { const c = this.s.quests[q.id].c, tl = this.stepOf(q).tells?.[ev]; if (tl) { /* the job answers back */ const n = (c['told:' + ev] as number) || 0; if (n < tl.length) { c['told:' + ev] = n + 1; this.say(tl[n], 'q'); this.emit('aside', {text: tl[n]}); } } for (const g of this.stepOf(q).goals) { if (!('ev' in g) || !(g.ev === ev || (g.ev.endsWith('*') && ev.startsWith(g.ev.slice(0, -1))))) continue;
      if (g.distinct) { const l = (c[g.ev] as string[]) || []; if (!l.includes(ev)) { l.push(ev); this.emit('progress', {q: q.id}); } c[g.ev] = l; } else { c[g.ev] = ((c[g.ev] as number) || 0) + 1; this.emit('progress', {q: q.id}); } } }
    this.checkSteps();
  }
  private sigNear() { if (this.world.plan.under) this.sig(this.world.under(this.me.x, this.me.z) ? 'below' : 'above'); for (const q of this.active()) for (const g of this.stepOf(q).goals) if ('ev' in g && g.ev.startsWith('near:')) { const [x, z] = g.ev.slice(5).split(',').map(Number); if (cheb(this.me.x, this.me.z, x, z) <= 1) this.sig(g.ev); } }
  private checking = false;
  checkSteps() { if (this.checking) return; this.checking = true; for (let n = 0; n < 20; n++) { const q = this.active().find(q => q.id !== this.asking && this.stepOf(q).goals.every(g => this.goalMet(q, g))); if (!q) break; this.finishStep(q); } this.checking = false; }
  private finishStep(q: Quest) {
    const S = this.s, qs = S.quests[q.id], st = this.stepOf(q); if (st.take) for (const i in st.take) this.take(i, st.take[i]);
    if (st.say) { if (st.pick) { /* a real choice: what you decide is kept, and people bring it up */ const done = (p: Pick) => { if (st.pick!.some(x => S.flags[x.flag])) return false; S.flags[p.flag] = true; S.manner[p.as] = (S.manner[p.as] || 0) + 1; for (const i in p.give || {}) this.give(i, p.give![i]); if (p.hurt) { S.hp = Math.max(1, S.hp - p.hurt); this.emit('sound', {s: 'hiss'}); } this.emit('flags', {}); this.asking = ''; return true; }; this.asking = q.id; this.openLines(st.say, () => { done(st.pick![0]); }, st.pick.map(p => ({label: this.fill(p.t), as: p.as as any, go: () => { if (done(p)) this.openLines(p.say); }}))); } else this.openLines(st.say); } if (st.give) { for (const i in st.give) this.give(i, st.give[i]); /* no card while something is cooling: the clock is under it */ if (!q.steps[qs.s + 1]?.timer) this.emit('parcel', {title: 'You are given something', items: st.give}); }
    qs.s++; qs.c = {}; qs.t = S.ticks; if (qs.s >= q.steps.length) qs.done = true;
    if (st.badge && !S.badges.includes(st.badge)) { S.badges.push(st.badge); this.emit('badge', {id: st.badge}); }
    if (st.flag) { S.flags[st.flag] = true; this.applyFlags(); }
    if (qs.done) { qs.s = q.steps.length - 1; for (const k in q.xp) this.addXp(k as Skill, q.xp[k as Skill]!); S.coins += q.coins; if (q.items) for (const i in q.items) this.give(i, q.items[i]); this.emit('questdone', {id: q.id}); if (!q.tutorial) this.say(`Quest complete: ${q.name}!`, 'good'); if (q.id === 'cell') this.emit('finished'); }
    else { this.emit('step', {q: q.id}); if (q.tutorial) this.applyFlags(); }
  }
  /** Tutorial only: skips the step you are on and hands over whatever it would have given you. */
  skipStep() {
    const q = QUEST.cradle, qs = this.s.quests.cradle; if (!qs || qs.done || this.dlg) return; const st = this.stepOf(q), c = qs.c;
    if (st.skip) for (const i in st.skip) this.give(i, st.skip[i]);
    for (const g of st.goals) if ('ev' in g) { c[g.ev] = g.n || 1; } else if ('talk' in g) c['talk:' + g.talk] = 1; else if ('gear' in g) { const i = this.s.bag.findIndex(b => b && g.gear.includes(b.id)); if (i >= 0) this.equip(i); else { this.give(g.gear[0]); const j = this.s.bag.findIndex(b => b?.id === g.gear[0]); if (j >= 0) this.equip(j); } }
    this.checkSteps();
  }
  private tickQuests() {
    this.checkSteps();
    for (const q of this.active()) { const qs = this.s.quests[q.id], st = this.stepOf(q); if (!st.timer) continue; if (this.dlg) { qs.t++; continue; } if (this.s.ticks - qs.t <= st.timer) continue;
      this.say(st.late!, 'warn'); this.emit('sound', {s: 'hiss'}); // too slow: undo steps back to the last one without a timer
      do { qs.s--; const p = q.steps[qs.s]; for (const i in p.give || {}) this.take(i, p.give![i]); for (const i in p.take || {}) this.add(i, p.take![i]); } while (q.steps[qs.s].timer); qs.c = {}; qs.t = this.s.ticks; this.emit('step', {q: q.id}); }
  }
  // ---------------------------------------------------------------- Paths
  /** the goal you are on in each Path, and whether its present is ready */
  path(id: string) { const p = PATHS.find(p => p.id === id)!, i = this.s.paths[id] || 0, goal = p.goals[i]; if (!goal) return {p, i, done: true, at: [1, 1] as [number, number], ready: false}; const at = goal.at(this); return {p, i, goal, at, ready: at[0] >= at[1], done: false}; }
  claim(id: string) { const q = this.path(id); if (!q.ready || !q.goal) return; this.s.paths[id] = q.i + 1; this.s.coins += q.goal.coins || 0; if (q.goal.flag) this.s.flags[q.goal.flag] = true; for (const i in q.goal.items || {}) this.give(i, q.goal.items![i]); this.emit('parcel', {title: q.goal.text + ': done!', items: q.goal.items || {}, coins: q.goal.coins, who: q.p.who, said: q.goal.said}); this.emit('sound', {s: 'quest'}); }
  /** something small may decide to come with you */
  private befriend(from: string) { if (this.s.map !== 'windreach') return; for (const p of PALS) if (p.from === from && p.odds && !this.s.pals.includes(p.id) && this.rnd() < 1 / p.odds) this.join(p); }
  private join(p: Pal) { const s = this.s; if (s.pals.includes(p.id)) return; s.pals.push(p.id); s.pal = p.id; this.say(`${p.name} has decided to follow you.`, 'rare'); this.emit('pal', {id: p.id}); }
  /** calls out a follower, or sends it home */
  callPal(id: string) { const s = this.s; s.pal = s.pal === id || !s.pals.includes(id) ? '' : id; this.emit('gear'); }
  private petted = 0;
  /** a word about the small creature at your heels */
  /** a pat for one of the animals about the place */
  pat(i: number) { const p = PETS[i]; if (!p) return; const k = 'pat:' + i, n = this.s.heard[k] || 0; this.s.heard[k] = n + 1; const black = this.count('burnt') > 0, hen = HENS.has(p[0]), fed = this.s.heard.hens || 0; let t = p[1 + n % (p.length - 1)]; if (black && hen) { this.take('burnt', 1); this.s.heard.hens = fed + 1; t = PECKED[fed % PECKED.length]; const c = 2 + (fed + i) % 4; this.s.coins += c; this.emit('sound', {s: 'coin'}); } else if (black && !(n % 3)) t = SNIFFED[(n + i) % SNIFFED.length].replace(/^./, c => c.toUpperCase()); this.say(`${p[0]}: ${t}`, 'look'); this.emit('patted', {id: i, text: t}); }
  petPal() { const p = PAL[this.s.pal]; if (!p) return; const here = PALAT[p.id]?.[this.world.plan.area(this.me.x, this.me.z).id], n = this.petted++, t = here && n % 2 === 0 ? here : p.look[(n >> (here ? 1 : 0)) % p.look.length]; this.say(`${p.name}: ${t}`, 'look'); this.emit('petted', {id: p.id, text: t}); }
  /** a follower has something to say about most places, once */
  private palHere() { const s = this.s, p = PAL[s.pal]; if (!p || this.dlg || this.me.fight) return; const a = this.world.plan.area(this.me.x, this.me.z).id, t = PALAT[p.id]?.[a], k = `palat:${p.id}:${a}`; if (!t || s.heard[k]) return; s.heard[k] = 1; this.say(`${p.name}: ${t}`, 'look'); this.emit('petted', {id: p.id, text: t, alone: true}); }
  private booked = false;
  private tickBook() {
    const s = this.s; if (s.map !== 'windreach' || s.ticks % 5 !== 2) return; if (s.ticks % 10 === 7) this.palHere(); if (cheb(this.me.x, this.me.z, 94, 79) <= 3 && (this.hour() >= 23.8 || this.hour() < .4)) s.flags.midnight = true;
    if (PATHS.every(p => p.long || (s.paths[p.id] || 0) >= p.goals.length)) this.join(PAL.henrietta); if (s.feats.length >= 20) this.join(PAL.bishop);
    const won = FEATS.filter(f => { if (s.feats.includes(f.id)) return false; const [a, b] = f.at(this); return a >= b; }); if (!won.length) { this.booked = true; return; } for (const f of won) s.feats.push(f.id);
    if (!this.booked && won.length > 2) this.say(`Your Book of Finds counts ${won.length} feats you had already managed.`, 'good'); else for (const f of won) { this.say(`Feat: ${f.name}.`, 'good'); this.emit('feat', {id: f.id}); } this.booked = true;
  }
  /** every so often, something small falls out of the sky */
  private nextStar = 0;
  /** whatever is going on near you just now, and when the next thing is due. The robot player turns them off */
  hap: Happening | null = null; nextHap = 0; calm = false; newId() { return this.uid++; } happen(id = '') { return happen(this, id); } learn(l: string[]) { learn(this, l); }
  /** a quest step is waiting on this person */
  wanted(id: string) { return this.active().some(q => this.stepOf(q).goals.some(x => 'talk' in x && x.talk === id)); }
  /** which way something is, in words */
  wayTo(p: Pt) { const dx = p[0] - this.me.x, dz = p[1] - this.me.z, d = Math.hypot(dx, dz), way = [Math.abs(dz) > Math.abs(dx) * .4 ? dz < 0 ? 'north' : 'south' : '', Math.abs(dx) > Math.abs(dz) * .4 ? dx < 0 ? 'west' : 'east' : ''].filter(Boolean).join('-'); return d < 4 ? 'right where we’re standing' : `about ${Math.round(d / 5) * 5} paces ${way}`; }
  private tickSky() {
    const s = this.s, m = this.me; if (s.map !== 'windreach') return; if (!this.nextStar) this.nextStar = s.ticks + 350 + Math.floor(this.rnd() * 500); if (s.ticks < this.nextStar || this.dlg || m.fight !== null || this.world.under(m.x, m.z) || this.world.buildingAt(m.x, m.z)) return;
    for (let i = 0; i < 30; i++) { const a = this.rnd() * 6.283, r = 4 + this.rnd() * 5, x = Math.round(m.x + Math.sin(a) * r), z = Math.round(m.z + Math.cos(a) * r); if (!this.world.free(x, z) || this.world.buildingAt(x, z) || !this.world.path(m.x, m.z, (p, q) => p === x && q === z, [x, z])?.length) continue; this.starfall(x, z); break; }
  }
  starfall(x: number, z: number) { const s = this.s; this.nextStar = s.ticks + 1000 + Math.floor(this.rnd() * 900); this.loot.push({uid: this.uid++, id: 'spark', n: 1, x, z, until: s.ticks + 260}); this.emit('starfall', {x, z}); this.say('Something small falls out of the sky, not far from you.', 'rare'); const n = this.npcs.filter(n => cheb(n.x, n.z, x, z) < 9).sort((a, b) => cheb(a.x, a.z, x, z) - cheb(b.x, b.z, x, z))[0]; if (n) this.emit('bubble', {id: n.p.id, late: 2.2, text: ['That was a bird.', 'I saw nothing.', 'Nobody tell Corvin.', 'Do NOT pick it up.', 'They used to be bigger.', 'Quick, before somebody writes it down.'][Math.floor(this.rnd() * 6)]}); }
  private tickPaths() { if (this.s.map !== 'windreach' || this.s.ticks % 5) return; for (const p of PATHS) { const q = this.path(p.id), k = 'path:' + p.id + q.i; if (q.ready && !this.s.heard[k]) { this.s.heard[k] = this.s.ticks; this.say(`${p.name}: “${q.goal!.text}” is done! Collect your reward in the Quests tab.`, 'good'); this.emit('pathready', {id: p.id}); } } }
  /** Which quest the marker follows. */
  get tracked() { return this.s.track; } set tracked(v: string) { this.s.track = v || ''; }
  tracking() { /* you said that you would do a job for the Watch: that is what you are following, until it is paid or you pick a quest */ if (this.tracked === 'job') { if (this.s.bounty && this.s.map === 'windreach') return null; } const a = this.active(); return a.find(q => q.id === this.tracked) || a[0] || null; }
  /** Where the current step wants you to go, as a tile. */
  markFor(mark?: Mark): Pt | null {
    if (!mark) return null; const m = this.me, near = <T extends {x: number; z: number}>(a: T[]) => a.sort((p, q) => cheb(p.x, p.z, m.x, m.z) - cheb(q.x, q.z, m.x, m.z))[0];
    if ('npc' in mark) { const n = this.npcs.find(n => n.p.id === mark.npc); return n ? [n.x, n.z] : null; }
    if ('mob' in mark) { const b = near(this.mobs.filter(b => b.def.id === mark.mob && !b.dead && !b.hidden)); return b ? [b.x, b.z] : null; }
    if ('obj' in mark) { const o = mark.obj[0] === '@' ? this.world.byId.get(mark.obj.slice(1)) : near(this.world.objs.filter(o => o.def.id === mark.obj && o.out <= this.s.ticks)) || near(this.world.objs.filter(o => o.def.id === mark.obj)); return o ? [o.x + (o.def.w - 1) / 2, o.z + (o.def.d - 1) / 2] : null; }
    return [mark.x, mark.z];
  }
  /** what you still have to gather for the thing this step asks you to make, and where it comes from */
  missing(): {id: string; n: number; at: Mark} | null { const q = this.tracking(); if (!q) return null; for (const g of this.stepOf(q).goals) if ('ev' in g && g.ev.startsWith('make:') && !this.goalMet(q, g)) { const r = RECIPES.find(r => r.out === g.ev.slice(5)); return r ? this.source(r) : null; } return null; }
  private source(r: Recipe, deep = 0): {id: string; n: number; at: Mark} | null {
    for (const [i, k] of r.use) { const n = k - this.count(i); if (n <= 0) continue; const d = this.world.objs.find(o => o.def.item === i && (!o.def.skill || this.lvl(o.def.skill) >= o.def.level!))?.def, own = RECIPES.find(x => x.out === i && this.lvl(x.skill) >= x.level); if (d) return {id: i, n, at: {obj: d.id}};
      if (own && deep < 3) { const s = this.source(own, deep + 1), at = this.world.objs.find(o => o.def.station === own.station); if (s) return s; if (this.canMake(own) && at) return {id: i, n, at: {obj: at.def.id}}; } const shop = this.npcs.find(p => p.p.shop && p.p.shop !== 'cart' && SHOPS[p.p.shop].stock.includes(i)); return shop ? {id: i, n, at: {npc: shop.p.id}} : null; } return null;
  }
  /** where the arrow points: to whatever is missing first, then to the place the step is about */
  aim(): Mark | undefined { const q = this.tracking(); if (q?.tutorial && this.lesson() === 21 && this.penned()) return {x: 105, z: 22}; /* out of the cage first */ if (q && this.stepOf(q).goals.some(x => 'gear' in x && !this.goalMet(q, x) && x.gear.some(i => this.count(i)))) return undefined; /* you have it: just put it on */ return q ? this.missing()?.at || !q.tutorial && this.nextFor(q) || this.stepOf(q).at : undefined; }
  /** the thing to go to for what is still not done in this step: the kind you have not looked at, the tree you are able to cut, or somewhere to practise */
  private nextFor(q: Quest): Mark | null {
    const st = this.stepOf(q), left = st.goals.filter(x => !this.goalMet(q, x)), objs = this.world.objs, m = this.me, near = (f: (o: Obj) => boolean) => objs.filter(o => o.out <= this.s.ticks && f(o)).sort((a, b) => Math.hypot(a.x - m.x, a.z - m.z) - Math.hypot(b.x - m.x, b.z - m.z))[0];
    for (const x of left) if ('ev' in x && x.distinct) { const [ev, kind] = x.ev.split(':'), had = (this.s.quests[q.id].c[x.ev] as string[]) || [], o = near(o => o.def.kind === kind && !had.includes(`${ev}:${kind}:${o.def.id}`)); if (o) return {obj: '@' + o.id}; }
    /* something to gather that you are able to gather, and still short of */ for (const x of left) if ('have' in x) for (const i in x.have) { if (this.count(i) >= x.have[i]) continue; const o = near(o => o.def.item === i && !!o.def.skill && this.lvl(o.def.skill) >= (o.def.level || 1)); if (o) return {obj: o.def.id}; }
    /* not good enough yet: practise on the best thing that you can manage */ const l = left.find(x => 'level' in x) as any; if (l && ['woodcutting', 'mining', 'fishing'].includes(l.level) && (left.length === 1 || 'obj' in (st.at || {}))) { let best: Obj | undefined; for (const o of objs) if (o.def.skill === l.level && (o.def.level || 1) <= this.lvl(l.level) && o.out <= this.s.ticks && (!best || o.def.level! > best.def.level!)) best = o; if (best) return {obj: best.def.id}; } return null;
  }
  /** whether the quest you are following wants this looked over, so that a plain tap does that */
  wantsLook(o: Obj) { const q = this.tracking(), ev = `inspect:${o.def.kind}:${o.def.id}`; return !!q && this.stepOf(q).goals.some(g => 'ev' in g && g.ev.startsWith('inspect:') && !this.goalMet(q, g) && (g.ev === ev || g.ev.endsWith('*') && ev.startsWith(g.ev.slice(0, -1))) && !(g.distinct && ((this.s.quests[q.id].c[g.ev] as string[]) || []).includes(ev))); }
  /** the ladder to take first, when a place is in another part of the map */
  via(p: Pt) { return this.world.ladder([this.me.x, this.me.z], p); }
  /** no quest on, but a job for the Watch: the nearest one of them, or whoever is going to pay you */
  /** somebody has asked for something small and you are on it: pears for Wilmot */
  picking() { return !!this.s.flags.pearjob && this.s.map === 'windreach'; }
  /** the quest to begin with, until you have begun one: everybody and everything names the same one */
  first() { return QUESTS.some(q => !q.tutorial && this.s.quests[q.id]) ? undefined : QUESTS.find(q => !q.tutorial && this.ready(q)); }
  private wantedAt(): Pt | null { const b = this.s.bounty; if (!b && this.picking()) { if (this.count('stillpear') >= 12) { const n = this.npcs.find(n => n.p.id === 'wilmot'); return n ? [n.x, n.z] : null; } let best: Pt | null = null, far = 1e9; for (const o of this.world.objs) if (o.id.startsWith('pear_tree') && !(o.out > this.s.ticks)) { const d = Math.hypot(o.x - this.me.x, o.z - this.me.z); if (d < far) { far = d; best = [o.x, o.z]; } } return best; } if (!b && this.s.map === 'windreach' && this.s.made) { const q = this.first(), n = q && this.npcs.find(n => n.p.id === q.giver); return n ? [n.x, n.z] : null; } if (!b || this.s.map !== 'windreach') return null; if (b.n >= b.of) { const n = this.npcs.find(n => n.p.id === b.by); return n ? [n.x, n.z] : null; } let best: Pt | null = null, far = 1e9; for (const m of this.mobs) if (m.def.id === b.mob && !m.dead) { const d = Math.hypot(m.x - this.me.x, m.z - this.me.z); if (d < far) { far = d; best = [m.x, m.z]; } } return best; }
  marker(): Pt | null { const q = this.tracking(), lost = this.s.bundle, p: Pt | null = lost && lost.map === this.s.map ? [lost.x, lost.z] : q ? this.markFor(this.aim()) : this.wantedAt(); /* what you dropped comes first: it will not wait */ if (!p) return null; const l = this.via(p); return l ? [l.x, l.z] : p; }
  /** the very thing the marker is about, so that it can be lit up */
  pointing(): Target | null {
    const q = this.tracking(), at = q && this.aim(), p = at && this.markFor(at); if (!at || !p) return null; const l = this.via(p); if (l) return {k: 'obj', id: l.id};
    if ('npc' in at) return {k: 'npc', id: at.npc}; if ('mob' in at) { const b = this.mobs.find(b => b.def.id === at.mob && !b.dead && !b.hidden && b.x === p[0] && b.z === p[1]); return b ? {k: 'mob', id: b.uid} : null; }
    if ('obj' in at) { const o = this.world.objs.find(o => (at.obj[0] === '@' ? o.id === at.obj.slice(1) : o.def.id === at.obj) && o.x + (o.def.w - 1) / 2 === p[0] && o.z + (o.def.d - 1) / 2 === p[1]); return o ? {k: 'obj', id: o.id} : null; } return null;
  }
}
