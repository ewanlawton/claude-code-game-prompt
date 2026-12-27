import {SAVE_VERSION, BAG_SLOTS, BUILD} from '../config';
import {SKILLS, type Skill} from './xp';
import type {Slot} from '../data/items';
import {BADGE_IDS} from '../data/badges';
import {PLAIN, type Style} from '../data/wardrobe';
export interface Stack { id: string; n: number }
export interface QState { s: number; c: Record<string, string[] | number>; t: number; done?: boolean }
export interface Save {
  v: number; build: string; name: string; look: Style;
  map: 'cradle'|'windreach'; x: number; z: number; xp: Record<Skill, number>; hp: number;
  bag: (Stack|null)[]; gear: Partial<Record<Slot, Stack>>; bank: Stack[]; keys: string[]; coins: number;
  quests: Record<string, QState>; flags: Record<string, boolean>; time: number; ticks: number; deaths: number; kills: Record<string, number>;
  stance: 'power'|'even'|'guard'; spell: string; /** the helpful spell kept on its own button */ handy: string; retaliate: boolean; talked: Record<string, number>; made: boolean; tested?: boolean;
  /** given by the tutors of the Cradle, in the order you earned them */ badges: string[]; /** how often each thing has been gathered or made */ tally: Record<string, number>; /** how many goals of each Path have been collected */ paths: Record<string, number>;
  /** tunes you have heard, and when */ tunes: Record<string, number>; /** the Book of Finds: what you have ever had, and on which beat you first did */ found: Record<string, number>; feats: string[]; /** small creatures that follow you, and which one is out */ pals: string[]; pal: string; /** the quest the arrow follows, out of all the ones you have on */ track: string; /** what your last good meal is doing for you, and until when */ perk: {id: string; until: number} | null;
  /** what you have already asked, been told and overheard */ heard: Record<string, number>; /** what each person thinks of you, from -3 to 6 */ mood: Record<string, number>; /** how you tend to answer people */ manner: Record<string, number>; /** journal pages, and the beat you learned each on */ lore: Record<string, number>; /** when you last spoke to each person */ met: Record<string, number>; /** the last time you were beaten, and by what */ fell: {t: number; by: string} | null;
  /** the job you are doing for the Watch, and the last creature you were sent after */ bounty: {mob: string; n: number; of: number; by: string; coins: number} | null; lastJob: string;
  /** today's trade: how many of each thing you have had from each shop, and what you sold them (they keep it under the counter until morning, for what they paid) */ trade: {day: number; had: Record<string, number>; back: {shop: string; id: string; n: number; c: number}[]};
  /** what you dropped when you last lost a fight, where it lies, and the beat it disappears on */ bundle: {map: string; x: number; z: number; until: number; coins: number; goods: [string, number][]} | null;
}
export const newSave = (): Save => ({v: SAVE_VERSION, build: BUILD, name: 'Nobody', look: {...PLAIN}, map: 'cradle', x: 8, z: 46,
  xp: Object.fromEntries(SKILLS.map(s => [s, 0])) as Record<Skill, number>, hp: 20, bag: Array(BAG_SLOTS).fill(null), gear: {}, bank: [], keys: [], coins: 0,
  quests: {}, flags: {}, time: 900, ticks: 0, deaths: 0, kills: {}, stance: 'power', spell: 'gust', handy: '', retaliate: true, talked: {}, made: false, badges: [], tally: {}, paths: {}, found: {}, feats: [], pals: [], pal: '', track: '', perk: null, heard: {}, mood: {}, manner: {}, lore: {}, met: {}, fell: null, bounty: null, lastJob: '', trade: {day: 0, had: {}, back: []}, bundle: null, tunes: {}});

/** Old saves are brought up to date here. Add a step for each new SAVE_VERSION; never remove one. */
const MIGRATE: Record<number, (s: any) => void> = {
  // 1 to 2: the Cradle was rebuilt with different lessons, so anyone still inside starts it again (bag and skills are kept)
  1: s => { if (s.map === 'cradle') { s.x = 8; s.z = 46; } if (s.quests?.cradle && !s.quests.cradle.done) { delete s.quests.cradle; s.redo = true; } },
  // 2 to 3: Foraging became Thieving (what you learned carries over), and the Cradle teaches running first and hands out badges
  2: s => { s.xp.thieving = s.xp.foraging || 0; delete s.xp.foraging; const c = s.quests?.cradle; s.badges = c?.done ? [...BADGE_IDS] : []; if (c && !c.done) { delete s.quests.cradle; s.redo = true; if (s.map === 'cradle') { s.x = 8; s.z = 46; } } if (c?.done) s.flags = {...s.flags, dressed: true}; const q = s.quests?.soup; if (q && !q.done) q.c = {}; },
  // 3 to 4: many more ways to look. What you chose is kept, and the arrivals book opens once so you can use the new pages
  3: s => { const l = s.look || {}; s.look = {...PLAIN, ...l, fuzz: l.beard ? 'short' : 'none'}; delete s.look.beard; delete s.look.nose; if (s.made) s.flags = {...s.flags, remake: true}; },
  // 4 to 5: the Book of Finds. Everything you own or have ever made goes in it at once
  4: s => { s.found = {}; const put = (id?: string) => { if (id) s.found[id] = 1; }; for (const b of [...(s.bag || []), ...(s.bank || []), ...Object.values(s.gear || {})] as any[]) put(b?.id); for (const k in s.tally || {}) { const m = /^(?:gather|make):(.+)$/.exec(k); if (m) put(m[1]); } s.feats = []; s.pals = []; s.pal = ''; s.perk = null; },
  // 5 to 6: nobody tires any more and everybody is the same height, and each staff burns its own motes (whoever has the Kitestone staff is given as many ember motes as they had air motes)
  5: s => { delete s.energy; delete s.running; if (s.look) s.look.k = 1; s.track = ''; const all = [...(s.bag || []), ...(s.bank || []), ...Object.values(s.gear || {})] as any[]; if (all.some(b => b?.id === 'kite_staff')) { const n = all.reduce((a, b) => a + (b?.id === 'mote' ? b.n : 0), 0); if (n) { const e = s.bag.indexOf(null); if (e >= 0) s.bag[e] = {id: 'ember_mote', n: Math.min(9999, n)}; else s.bank.push({id: 'ember_mote', n}); } } },
  // 6 to 7: Stillwind grew. Wherever you were standing has moved, so you are put back in the same part of the bigger map, or by the Lantern Stone if there is nothing solid there
  6: s => { if (s.map !== 'windreach') return; const [x, z] = s.x >= 108 ? [124, 0] : s.x >= 71 ? [118, 22] : s.x < 18 && s.z > 33 ? [16, 34] : [44, 34]; s.x += x; s.z += z; },
};
export function fixSave(raw: any): Save {
  if (!raw || typeof raw !== 'object' || !raw.xp || !raw.bag) throw Error('That is not a save.');
  if (raw.v > SAVE_VERSION) throw Error('That save is from a newer version.');
  while (raw.v < SAVE_VERSION) { MIGRATE[raw.v]?.(raw); raw.v++; }
  const base = newSave(), s = {...base, ...raw, xp: {...base.xp, ...raw.xp}} as Save;
  while (s.bag.length < BAG_SLOTS) s.bag.push(null); if ((s as any).redo) { delete (s as any).redo; s.quests.cradle = {s: 0, c: {}, t: s.ticks}; }
  return s;
}
const sum = (s: string) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h.toString(36); };
export function exportCode(s: Save) { const j = btoa(unescape(encodeURIComponent(JSON.stringify(s)))); return 'TW1.' + sum(j) + '.' + j; }
export function importCode(code: string): Save {
  const [tag, h, j] = code.replace(/\s+/g, '').split('.');
  if (tag !== 'TW1' || !j || sum(j) !== h) throw Error('That code is not complete. Copy all of it and try again.');
  return fixSave(JSON.parse(decodeURIComponent(escape(atob(j)))));
}
