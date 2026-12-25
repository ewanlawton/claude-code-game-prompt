import {SAVE_VERSION, BAG_SLOTS, BUILD} from '../config';
import {SKILLS, type Skill} from './xp';
import type {Slot} from '../data/items';
export interface Stack { id: string; n: number }
export interface QState { s: number; c: Record<string, string[] | number>; t: number; done?: boolean }
export interface Save {
  v: number; build: string; name: string; look: {skin: string; hair: string; style: string; top: string};
  map: 'cradle'|'windreach'; x: number; z: number; xp: Record<Skill, number>; hp: number; energy: number; running: boolean;
  bag: (Stack|null)[]; gear: Partial<Record<Slot, Stack>>; bank: Stack[]; keys: string[]; coins: number;
  quests: Record<string, QState>; flags: Record<string, boolean>; time: number; ticks: number; deaths: number; kills: Record<string, number>;
  stance: 'power'|'even'|'guard'; spell: string; retaliate: boolean; talked: Record<string, number>; made: boolean; tested?: boolean;
}
export const newSave = (): Save => ({v: SAVE_VERSION, build: BUILD, name: 'Nobody', look: {skin: '#d99c6c', hair: '#5a2f1b', style: 'short', top: '#3f7f86'}, map: 'cradle', x: 8, z: 32,
  xp: Object.fromEntries(SKILLS.map(s => [s, 0])) as Record<Skill, number>, hp: 20, energy: 100, running: true, bag: Array(BAG_SLOTS).fill(null), gear: {}, bank: [], keys: [], coins: 0,
  quests: {}, flags: {}, time: 900, ticks: 0, deaths: 0, kills: {}, stance: 'power', spell: 'gust', retaliate: true, talked: {}, made: false});

/** Old saves are brought up to date here. Add a step for each new SAVE_VERSION; never remove one. */
const MIGRATE: Record<number, (s: any) => void> = {};
export function fixSave(raw: any): Save {
  if (!raw || typeof raw !== 'object' || !raw.xp || !raw.bag) throw Error('That is not a save.');
  if (raw.v > SAVE_VERSION) throw Error('That save is from a newer version.');
  while (raw.v < SAVE_VERSION) { MIGRATE[raw.v]?.(raw); raw.v++; }
  const base = newSave(), s = {...base, ...raw, xp: {...base.xp, ...raw.xp}} as Save;
  while (s.bag.length < BAG_SLOTS) s.bag.push(null);
  return s;
}
const sum = (s: string) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h.toString(36); };
export function exportCode(s: Save) { const j = btoa(unescape(encodeURIComponent(JSON.stringify(s)))); return 'TW1.' + sum(j) + '.' + j; }
export function importCode(code: string): Save {
  const [tag, h, j] = code.replace(/\s+/g, '').split('.');
  if (tag !== 'TW1' || !j || sum(j) !== h) throw Error('That code is not complete. Copy all of it and try again.');
  return fixSave(JSON.parse(decodeURIComponent(escape(atob(j)))));
}
