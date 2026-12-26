/** Spending coins on people: drinks at the inns, the bench, and buttons for the museum. */
import {BENCH, BENCHED, BUTTONS_FOR, CHEERS, DRINK, INN} from '../data/treats';
import {PERSON, type Person} from '../data/people';
import {choices} from './talker';
import type {Choice, Game} from './game';
const like = (g: Game, id: string, n = 1) => { g.s.mood[id] = Math.min(6, (g.s.mood[id] || 0) + n); };
/** who of an inn's regulars is in the room just now */
const room = (g: Game, keeper: string) => { const k = g.npcs.find(n => n.p.id === keeper), b = k && g.world.buildingAt(k.x, k.z); return b ? INN[keeper].who.filter(id => { const n = g.npcs.find(n => n.p.id === id); return n && g.world.buildingAt(n.x, n.z) === b; }) : []; };
/** the night this is, so that nobody is bought two drinks in one */
const night = (g: Game) => Math.floor(g.s.time / 2400 + .4);
const cheer = (g: Game, id: string, late: number) => { const k = 'drink:' + id, n = g.s.heard[k] || 0; g.s.heard[k] = n + 1; g.s.tally['drank:' + id] = night(g); like(g, id); g.emit('bubble', {id, text: CHEERS[id][n % CHEERS[id].length], say: true, late}); };
export function treats(g: Game, p: Person): Choice[] {
  const c: Choice[] = [], s = g.s, inn = INN[p.id], back = () => choices(g, p), who = inn ? room(g, p.id).filter(id => s.tally['drank:' + id] !== night(g)) : [];
  if (inn && who.length) {
    const cost = DRINK * inn.who.length + (p.id === 'odda' ? 2 : 5);
    c.push({label: 'I’d like to buy a drink.', as: 'shop', go: () => { const at = (s.tally.menu = (s.tally.menu || 0) + 1) - 1, three = [0, 1, 2].map(i => who[(at * 3 + i) % who.length]).filter((q, i, a) => a.indexOf(q) === i); g.openLines([`${p.id}: ${inn.say}`], undefined, [
      ...three.map((id): Choice => ({label: `One for ${PERSON[id].name}. (${DRINK})`, as: 'k', go: () => { if (s.coins < DRINK) return g.openLines([`${p.id}: You’ll need eight coins, love. It’s a drink, not a hug.`]); s.coins -= DRINK; g.emit('sound', {s: 'coin'}); s.tally.drinks = (s.tally.drinks || 0) + 1; cheer(g, id, .4); }})),
      ...(who.length > 3 ? [{label: 'A round for the whole room.', as: 'c', go: () => g.openLines([`${p.id}: ${inn.round}`], undefined, [{label: `Go on. (${cost} coins)`, as: 'k', go: () => { if (s.coins < cost) return g.openLines([`${p.id}: That’s a lovely thought. Come back when it’s got money in it.`]); s.coins -= cost; g.emit('sound', {s: 'coin'}); s.tally.rounds = (s.tally.rounds || 0) + 1; who.forEach((id, i) => cheer(g, id, .5 + i * .9)); like(g, p.id); g.say(`You buy a round for the room. ${who.length} people decide you are all right.`, 'good'); g.emit('sound', {s: 'badge'}); g.emit('bubble', {id: p.id, text: inn.done, say: true, late: .2}); }}, {label: 'Perhaps not.', as: 'bye', go: () => {}}])} as Choice] : []),
      {label: 'Never mind.', as: 'bye', go: () => {}}]); }});
  }
  if (p.id === BENCH.who && s.met[p.id] && s.coins >= 200 && !s.flags.bench) c.push({label: BENCH.ask, as: 'new', go: () => g.openLines(BENCH.say, undefined, [{label: `Here is ${BENCH.cost}.`, as: 'k', go: () => { if (s.coins < BENCH.cost) return g.openLines([BENCH.short]); s.coins -= BENCH.cost; s.flags.bench = true; like(g, p.id, 2); g.applyFlags(); g.emit('node', {id: BENCH.id}); g.emit('sound', {s: 'coin'}); g.openLines(BENCH.made); }}, {label: 'That is a lot for a bench.', as: 'b', go: () => g.openLines(['grudge: It’s a lot of bench.'])}])});
  if (s.flags.bench && BENCHED[p.id] && !s.heard['bench:' + p.id]) c.push({label: 'Have you seen my bench?', as: 'c', go: () => { s.heard['bench:' + p.id] = 1; g.openLines([`${p.id}: ${BENCHED[p.id]}`], undefined, back()); }});
  if (p.id === BUTTONS_FOR.who && g.count('button') >= BUTTONS_FOR.n) c.push({label: BUTTONS_FOR.ask, as: 'star', go: () => { if (!g.take('button', BUTTONS_FOR.n)) return; const n = s.tally.buttons || 0; s.tally.buttons = n + 1; s.coins += BUTTONS_FOR.coins; like(g, p.id); g.emit('sound', {s: 'coin'}); g.openLines(BUTTONS_FOR.say[Math.min(n, BUTTONS_FOR.say.length - 1)], undefined, back()); g.emit('parcel', {title: 'From the museum', items: {}, coins: BUTTONS_FOR.coins}); }});
  return c;
}
