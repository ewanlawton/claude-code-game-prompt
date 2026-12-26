/** Reads the plain-text conversations in src/data/speech. Nobody needs to know any code to change them.
 *
 *  @odda likes=kind hates=blunt   whose lines follow, and which manner of yours they warm to or cannot stand
 *  @@odda                         more for somebody whose own lines are in another file
 *  hi Back again.                 a greeting. hi[died] only when that is true. || starts a new box
 *  bye Soft landings.             what they call after you
 *  again You asked me that.       when you ask the same thing over and over
 *  ? The tally [heard:bread] #tally   something to ask about, when it can be asked, and the journal page it fills in
 *  - (sad) My gran kept it.       they speak, in a mood if you like. * is what you notice. + is you
 *  >k That sounds lonely.         a reply: k kind, b blunt, c curious, h cheeky. What follows is their answer
 *  >>c Where did she go?          a reply to that answer
 *  ! take:kite_ribbon give:poppy_cape coins:45 flag:x   what changes hands when that topic (or that reply) comes up. A topic with one can come up again
 *  Conditions, joined by commas, ! for not: done:mill on:mill lvl:mining:10 total:60 wear:tatter_hat hold:sword has:spark heard:odda.tally mood:2 cold kills:nibbler:5 died deaths:3 away pal rich poor night day flag:x later:x (some while after flag x) manner:cheeky:6 lore:5 */
import {TOWN} from './speech/town'; import {MARKET} from './speech/market'; import {HIGH} from './speech/high'; import {SOUTH} from './speech/south'; import {WEST} from './speech/west'; import {CRADLE} from './speech/cradle'; import {DEEDS} from './speech/deeds';
export type Manner = 'kind'|'blunt'|'curious'|'cheeky';
export interface Reply { m: Manner; t: string; say: string[]; lore: string[]; more: Reply[]; act?: string[] }
export interface Topic { id: string; q: string; when: string[]; say: string[]; lore: string[]; more: Reply[]; act?: string[] }
export interface Talk { id: string; likes: string; hates: string; hi: {when: string[]; say: string[]}[]; bye: string[]; again: string[]; topics: Topic[] }
/** the most letters in one box */ const BOX = 118;
const M: Record<string, Manner> = {k: 'kind', b: 'blunt', c: 'curious', h: 'cheeky'};
const when = (s?: string) => s ? s.split(',').map(x => x.trim()).filter(Boolean) : [];
export function parse(text: string): Record<string, Talk> {
  const all: Record<string, Talk> = {}; let t!: Talk, at: {say: string[]; lore: string[]; more: Reply[]} | null = null, r1: Reply | null = null;
  text.split('\n').forEach((raw, n) => {
    const l = raw.trim(); if (!l || l.startsWith('//')) return; const bad = (why: string) => { throw Error(`Speech: ${why}, in ${t?.id || 'the first lines'}, line ${n + 1}: ${l}`); }; let m: RegExpExecArray | null;
    if ((m = /^@@?(\w+)(?: likes=(\w+))?(?: hates=(\w+))?$/.exec(l))) { if (all[m[1]]) bad('somebody is in here twice'); t = all[m[1]] = {id: m[1], likes: m[2] || '', hates: m[3] || '', hi: [], bye: [], again: [], topics: []}; at = null; return; }
    if (!t) bad('a line belongs to nobody');
    if ((m = /^hi(?:\[(.+?)\])? (.+)$/.exec(l))) { t.hi.push({when: when(m[1]), say: m[2].split(' || ').flatMap(x => line(t.id, x))}); at = null; }
    else if ((m = /^(bye|again) (.+)$/.exec(l))) { t[m[1] as 'bye'].push(m[2]); at = null; }
    else if ((m = /^\? (.+?)(?: \[(.+?)\])?((?: #\w+)*)$/.exec(l))) { const q = m[1], id = q.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim().replace(/ +/g, '_'); if (t.topics.some(x => x.id === id)) bad('the same topic twice'); const o: Topic = {id, q, when: when(m[2]), say: [], lore: m[3].split('#').map(x => x.trim()).filter(Boolean), more: []}; t.topics.push(o); at = o; r1 = null; }
    else if ((m = /^(>>?)([kbch]) (.+?)((?: #\w+)*)$/.exec(l))) { const r: Reply = {m: M[m[2]], t: m[3], say: [], lore: m[4].split('#').map(x => x.trim()).filter(Boolean), more: []}; if (m[1] === '>>') { if (!r1) bad('a reply to nothing'); r1!.more.push(r); } else { const top = t.topics[t.topics.length - 1]; if (!top || !at) bad('a reply to nothing'); top.more.push(r); r1 = r; } at = r; }
    else if (l.startsWith('! ')) { if (!at) bad('a swap outside any topic'); (at as Topic).act = l.slice(2).split(' '); }
    else if (/^[-*+=]/.test(l)) { if (!at) bad('a line outside any topic'); const q = /^(.+?)((?: #\w+)*)$/.exec(l)!; at!.lore.push(...q[2].split('#').map(x => x.trim()).filter(Boolean)); at!.say.push(...line(t.id, q[1])); }
    else bad('not understood');
  });
  return all;
}
/** '- words' to 'odda: words'. Anything too long for one small box becomes two, broken at the full stop nearest the middle */
function line(id: string, l: string): string[] {
  if (l.startsWith('- * ')) l = l.slice(2); const c = l[0]; if (c === '=') return [l.slice(1).trim()]; const who = c === '*' ? 'note' : c === '+' ? 'me' : id, m = /^(\(\w+\) )?(.*)$/.exec(/^[-*+] /.test(l) ? l.slice(2) : l)!, mood = m[1] || '';
  const cut = (t: string): string[] => { if (t.length <= BOX) return [t]; let at = 0; for (const q of t.matchAll(/[.!?…]”? (?=[A-Z“(0-9*]|\.\.\.)/g)) { const i = q.index! + q[0].length; if (Math.abs(i - t.length / 2) < Math.abs(at - t.length / 2)) at = i; } /* one long breath: at the comma nearest the middle */ if (!at) for (const q of t.matchAll(/, /g)) { const i = q.index! + 2; if (Math.abs(i - t.length / 2) < Math.abs(at - t.length / 2)) at = i; } return at ? [...cut(t.slice(0, at).trim()), ...cut(t.slice(at))] : [t]; };
  return cut(m[2]).map(t => `${who}: ${mood}${t}`);
}
const FIRST: Record<string, Talk> = {...parse(TOWN), ...parse(MARKET), ...parse(HIGH), ...parse(SOUTH), ...parse(WEST), ...parse(CRADLE)};
// what is newest in people's minds comes first; what they only tell a friend comes last
for (const [id, d] of Object.entries(parse(DEEDS))) { const t = FIRST[id]; if (!t) throw Error('Speech: nobody here is called ' + id); t.hi.unshift(...d.hi); t.topics.push(...d.topics); }
export const TALK = FIRST;
