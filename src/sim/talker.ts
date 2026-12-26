/** What people say back, what they notice about you, and what they remember. The words are in src/data/speech. */
import type {Game, Choice} from './game';
import type {Person} from '../data/people';
import {TALK, type Reply, type Topic, type Manner} from '../data/talk';
import {QUESTS} from '../data/quests';
import {OVERHEARD} from '../data/speech/overheard'; import {REMARKS} from '../data/remarks';
import {LORE_ID} from '../data/lore';
import type {Skill} from './xp';
export const AWAY = 6000; // about an hour of play
/** is this true just now? See talk.ts for what can be asked */
export function holds(g: Game, c: string, id = ''): boolean {
  if (c[0] === '!') return !holds(g, c.slice(1), id); const s = g.s, [k, a = '', b = ''] = c.split(':');
  switch (k) {
    case 'done': return !!s.quests[a]?.done; case 'path': return !!g.path(a).done; case 'on': return !!s.quests[a] && !s.quests[a].done; case 'lvl': return g.lvl(a as Skill) >= +b; case 'total': return Object.values(g.levels()).reduce((x, y) => x + y, 0) >= +a;
    case 'wear': return Object.values(s.gear).some(x => x?.id.includes(a)); case 'tier': return Object.values(s.gear).filter(x => x?.id.startsWith(a)).length >= 3; case 'hold': return !!s.gear.weapon?.id.includes(a); case 'has': return g.carries(a) > 0; case 'found': return !!s.found[a];
    case 'pocket': return !!s.heard['pocket:' + a]; case 'heard': return !!s.heard[a]; case 'mood': return (s.mood[id] || 0) >= +a; case 'cold': return (s.mood[id] || 0) <= -1; case 'kills': return (s.kills[a] || 0) >= +b; case 'met': return !!s.talked[a];
    case 'died': return !!s.fell && s.ticks - s.fell.t < 500 && s.deaths > 0; case 'by': return !!s.fell && s.fell.by.toLowerCase().includes(a); case 'deaths': return s.deaths >= +a; case 'away': return !!s.met[id] && s.ticks - s.met[id] > AWAY;
    case 'pal': return a ? s.pal === a : !!s.pal; case 'rich': return s.coins >= 1000; case 'poor': return s.coins < 5; case 'coins': return s.coins >= +a; case 'hurt': return s.hp <= g.maxHp() * .4; case 'night': return g.hour() >= 20.5 || g.hour() < 5; case 'day': return !holds(g, 'night');
    case 'later': /* half a day after it happened: long enough for a letter */ return !!s.flags[a] && s.ticks - (s.tally['when:' + a] || 0) > 900; case 'flag': return !!s.flags[a]; /* somebody has greeted you with something that Lettie told them */ case 'spread': return Object.keys(s.heard).some(k => { const [h, who, i] = k.split(':'); return h === 'hi' && !!TALK[who]?.hi[+i]?.when.some(w => /^flag:lettie/.test(w)); }); case 'echo': /* somebody has brought up something you did */ return Object.keys(s.heard).some(k => { const [h, who, i] = k.split(':'); return h === 'hi' && !!TALK[who]?.hi[+i]?.when.includes('flag:' + a); }); case 'manner': return (s.manner[a as Manner] || 0) >= +b; case 'lore': return Object.keys(s.lore).length >= +a; case 'know': return !!s.lore[a]; case 'feat': return s.feats.includes(a); case 'feats': return s.feats.length >= +a; case 'folk': return Object.keys(s.talked).length >= +a;
  }
  throw Error('Nobody knows how to check “' + c + '”');
}
const all = (g: Game, w: string[], id: string) => w.every(c => holds(g, c, id));
/** the topics somebody could bring up now: ones you have not asked first */
export function topics(g: Game, p: Person): {fresh: Topic[]; old: Topic[]} { const t = TALK[p.id]?.topics.filter(x => all(g, x.when, p.id)) || []; return {fresh: t.filter(x => !g.s.heard[p.id + '.' + x.id]), old: t.filter(x => g.s.heard[p.id + '.' + x.id])}; }
/** the first thing they say when you walk up */
export function greet(g: Game, p: Person): string[] {
  const s = g.s, t = TALK[p.id], use = (k: string) => { s.heard[k] = (s.heard[k] || 0) + 1; };
  if (!s.talked[p.id] || !t) { if (s.talked[p.id]) return [smallTalk(g, p)]; /* news travels faster than you do: a stranger has heard about your death, too */ const i = t ? t.hi.findIndex(h => h.when.length === 1 && h.when[0] === 'died') : -1; if (i < 0 || !holds(g, 'died', p.id)) return p.hello; use(key(g, p, i)); return [...p.hello, ...t.hi[i].say]; }
  for (const q of QUESTS) if (s.quests[q.id]?.done && p.after?.[q.id] && !s.heard[`after:${p.id}:${q.id}`]) { use(`after:${p.id}:${q.id}`); return p.after[q.id]; }
  if (holds(g, 'cold', p.id) && t.hi.some(h => h.when[0] === 'cold') && (s.talked[p.id] || 0) % 2 === 0) return t.hi.find(h => h.when[0] === 'cold')!.say;
  // what they notice. A thing is only remarked on once, except dying and long absences, which can happen again
  const i = t.hi.findIndex((h, i) => h.when.length && h.when[0] !== 'cold' && all(g, h.when, p.id) && !s.heard[key(g, p, i)]); if (i >= 0) { use(key(g, p, i)); return t.hi[i].say; }
  const plain = t.hi.filter(h => !h.when.length); return plain.length ? plain[(s.talked[p.id] - 1) % plain.length].say : [smallTalk(g, p)];
}
const ASIDE = ['How are things?', 'Anything else?', 'What’s the talk today?', 'Go on, then.'];
const key = (g: Game, p: Person, i: number) => { const w = TALK[p.id].hi[i].when; return `hi:${p.id}:${i}` + (w.includes('died') ? ':' + g.s.deaths : w.includes('away') ? ':' + Math.floor(g.s.ticks / AWAY) : ''); };
/** something to pass the time. When they have run out, they say so in their own way */
export function smallTalk(g: Game, p: Person): string { const s = g.s, pool = [...QUESTS.filter(q => s.quests[q.id]?.done).flatMap(q => p.after?.[q.id] || []).filter(l => l.startsWith(p.id)).reverse(), ...p.chat.filter(l => l.startsWith(p.id))], again = TALK[p.id]?.again || [], n = s.heard['chat:' + p.id] = (s.heard['chat:' + p.id] || 0) + 1, i = n - 1, round = pool.length + (again.length ? 1 : 0); const j = i % round; return j < pool.length ? pool[j] : `${p.id}: ${again[Math.floor(i / round) % again.length]}`; }
export function learn(g: Game, ids: string[]) { for (const id of ids) if (!g.s.lore[id] && LORE_ID[id]) { g.s.lore[id] = Math.max(1, g.s.ticks); g.emit('lore', {id}); } }
const warm = (g: Game, id: string, n: number) => { g.s.mood[id] = Math.max(-3, Math.min(6, (g.s.mood[id] || 0) + n)); };
function replies(g: Game, p: Person, l: Reply[], back: () => Choice[]): Choice[] {
  return l.map(r => ({label: r.t, as: r.m, go: () => { const t = TALK[p.id]; g.s.manner[r.m] = (g.s.manner[r.m] || 0) + 1; const felt = r.m === t.likes ? 1 : r.m === t.hates ? -1 : 0, was = g.s.mood[p.id] || 0; if (felt) warm(g, p.id, felt); learn(g, r.lore); if (r.act) swap(g, r.act); g.openLines(r.say, undefined, r.more.length ? replies(g, p, r.more, back) : back()); /* you can see that it mattered */ if (felt && g.dlg && g.s.mood[p.id] !== was) { g.dlg.felt = felt; const now = g.s.mood[p.id]; if (p.shop && (now === 2 && felt > 0 || now === -1 && felt < 0)) g.say(now > 0 ? `${p.name} likes you. Everything in the shop is a little cheaper.` : `${p.name} has gone off you. Everything in the shop costs a little more.`, now > 0 ? 'good' : 'warn'); /* a sore word costs you something you would have been told */ else if (felt < 0 && now < 1 && t.topics.some(x => x.when.some(w => /^mood:/.test(w)) && !g.s.heard[p.id + '.' + x.id] && !all(g, x.when, p.id))) g.say(`${p.name} was going to tell you something. Not now.`, 'warn'); } }}));
}
/** things that change hands in a conversation */
function swap(g: Game, act: string[]) { for (const a of act) { const [k, v, n = '1'] = a.split(':'); if (k === 'take') g.take(v, +n); else if (k === 'give') g.give(v, +n); else if (k === 'coins') { g.s.coins = Math.max(0, g.s.coins + +v); g.emit('sound', {s: 'coin'}); g.say(+v < 0 ? `You hand over ${-v} coins.` : `You receive ${v} coins.`, 'loot'); } else if (k === 'flag') { g.s.flags[v] = true; g.s.tally['when:' + v] = g.s.ticks; } else throw Error('No such swap: ' + a); } }
function ask(g: Game, p: Person, t: Topic, back: () => Choice[]): Choice { const k = p.id + '.' + t.id; return {label: t.q, as: g.s.heard[k] ? 'old' : 'new', go: () => {
  if (t.act) { learn(g, t.lore); swap(g, t.act); return g.openLines(t.say, undefined, t.more.length ? replies(g, p, t.more, back) : back()); }
  const n = g.s.heard[k] = (g.s.heard[k] || 0) + 1, again = TALK[p.id].again; learn(g, t.lore);
  if (n > 2 && again.length) return g.openLines([`${p.id}: ${again[(n + t.q.length) % again.length]}`, ...(n % 2 ? [] : t.say.slice(-1))], undefined, back());
  g.openLines(t.say, undefined, t.more.length && n < 3 ? replies(g, p, t.more, back) : back()); }}; }
/** everything you could say next. `page` is the list of things already talked about */
export function choices(g: Game, p: Person, page = false): Choice[] {
  const {fresh, old} = topics(g, p), back = () => choices(g, p), c: Choice[] = [];
  if (page) { const at = (g as any).oldAt = ((g as any).oldAt || 0) % Math.max(1, Math.ceil(old.length / 4)); for (const t of old.slice(at * 4, at * 4 + 4)) c.push(ask(g, p, t, back)); if (old.length > 4) c.push({label: 'Something else.', as: 'more', go: () => { (g as any).oldAt = at + 1; g.openLines([], undefined, choices(g, p, true)); }}); c.push({label: 'Never mind.', as: 'bye', go: () => g.openLines([], undefined, back())}); return c; }
  c.push(...g.business(p)); const room = 5 - c.length - (old.length ? 1 : 0); for (const t of fresh.slice(0, Math.max(1, Math.min(3, room)))) c.push(ask(g, p, t, back));
  if (c.length < 4 || !fresh.length) c.push({label: ASIDE[(g.s.heard['chat:' + p.id] || 0) % ASIDE.length], as: 'chat', go: () => g.openLines([smallTalk(g, p)], undefined, back())}); if (old.length && c.length < 6) c.push({label: 'Remind me of something.', as: 'more', go: () => { (g as any).oldAt = 0; g.openLines([], undefined, choices(g, p, true)); }});
  c.push({label: 'Goodbye.', as: 'bye', go: () => { const b = TALK[p.id]?.bye; if (b?.length) g.emit('bubble', {id: p.id, text: b[(g.s.talked[p.id] || 0) % b.length], bye: true}); }}); return c;
}
// ------------------------------------------------------------ people talking to each other
export interface Chat { l: string[]; i: number; t: number; ids: string[] }
const near = (a: {x: number; z: number}, b: {x: number; z: number}) => Math.max(Math.abs(a.x - b.x), Math.abs(a.z - b.z));
/** somebody you walk past says something about you, over their head. Each line once, and never two close together */
function passing(g: Game): boolean {
  const s = g.s, t = s.ticks; if (s.map === 'cradle' || t < g.remarked || !/walk|run/.test(g.me.act)) return false; const w = g.world, in0 = w.buildingAt(g.me.x, g.me.z), by = g.npcs.filter(n => near(n, g.me) <= 3 && !n.chase && !n.back && !n.hold && s.talked[n.p.id] && w.buildingAt(n.x, n.z) === in0); if (!by.length) return false;
  for (const r of REMARKS) { const n = r.who ? by.find(n => n.p.id === r.who) : by[t % by.length]; if (!n) continue; const k = r.say.findIndex((_, j) => !s.heard[`rem:${r.when.join()}${r.who || ''}:${j}`]); if (k < 0 || !all(g, r.when, n.p.id)) continue; s.heard[`rem:${r.when.join()}${r.who || ''}:${k}`] = 1; n.hold = 4; n.face = Math.atan2(g.me.x - n.x, g.me.z - n.z); g.emit('bubble', {id: n.p.id, text: r.say[k], say: true}); g.remarked = t + 130; return true; }
  g.remarked = t + 40; return false;
}
/** starts and carries on the talk you overhear. Only near you, one at a time, and never the same twice in a row */
export function tickChat(g: Game) {
  const c = g.chatter, t = g.s.ticks;
  if (c) { if (t < c.t) return; const l = c.l[c.i++]; const who = c.ids.map(i => g.npcs.find(n => n.p.id === i)!); if (!l || g.dlg || who.some(n => !n || near(n, g.me) > 11)) { g.chatter = null; return; } const j = l.indexOf(': '), id = l.slice(0, j), text = l.slice(j + 2), from = who.find(n => n.p.id === id), to = who.find(n => n.p.id !== id); if (from) { for (const n of who) n.hold = Math.max(n.hold, 9); if (to) { from.face = Math.atan2(to.x - from.x, to.z - from.z); to.face = Math.atan2(from.x - to.x, from.z - to.z); } g.emit('bubble', {id, text, say: true}); } c.t = t + 4 + Math.ceil(text.length / 16); return; }
  if (t % 7 || g.dlg || t < g.hushed) return; if (passing(g)) return; const s = g.s, here = g.npcs.filter(n => near(n, g.me) <= 8 && !n.chase && !n.back), can: [number, typeof OVERHEARD[0], string[]][] = [];
  OVERHEARD.forEach((o, i) => { const ids = [...new Set(o.l.map(x => x.slice(0, x.indexOf(': '))))]; if (g.lately.includes(i) || !ids.every(id => here.some(n => n.p.id === id)) || !all(g, o.when || [], ids[0])) return; const a = here.find(n => n.p.id === ids[0])!, w = g.world; if (ids.some(id => { const b = here.find(n => n.p.id === id)!; return near(a, b) > 9 || w.buildingAt(a.x, a.z) !== w.buildingAt(b.x, b.z); })) return; can.push([i, o, ids]); });
  if (!can.length) return; can.sort((a, b) => (s.heard['over:' + a[0]] || 0) - (s.heard['over:' + b[0]] || 0)); const least = s.heard['over:' + can[0][0]] || 0, pool = can.filter(x => (s.heard['over:' + x[0]] || 0) === least), [i, o, ids] = pool[t % pool.length]; s.heard['over:' + i] = least + 1; g.lately.push(i); if (g.lately.length > 14) g.lately.shift(); g.chatter = {l: o.l, i: 0, t, ids}; g.hushed = t + 45; if (o.lore) learn(g, o.lore);
}
