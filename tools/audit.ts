/** npx tsx tools/audit.ts [changes.txt]: keeps FULL_AUDIT.md. Applies lines like `key | score | proof | to reach 10`, works out the averages again, and fails if anything in the game has no line. */
import {readFileSync, writeFileSync, existsSync} from 'fs';
import {ITEMS} from '../src/data/items'; import {OBJ, SHOPS, MOBS, MARKS} from '../src/data/things'; import {PEOPLE, SIGNS} from '../src/data/people'; import {QUESTS} from '../src/data/quests'; import {PATHS} from '../src/data/paths'; import {FEATS, PALS} from '../src/data/finds'; import {BADGES} from '../src/data/badges'; import {SPELLS} from '../src/data/things'; import {buildMap} from '../src/data/maps'; import {CLIP} from '../src/view/motion';
const F = new URL('../FULL_AUDIT.md', import.meta.url).pathname, file = process.argv[2], set = new Map<string, string[]>();
if (file && existsSync(file)) for (const l of readFileSync(file, 'utf8').split('\n')) { const p = l.split('|').map(s => s.trim()); if (p.length > 1) set.set(p[0], p); }
let cat = '', group = ''; const seen = new Set<string>(), sums: Record<string, {n: number; g: Record<string, number[][]>}> = {}, low: [string, string, number][] = [];
const out = readFileSync(F, 'utf8').split('\n').map(l => {
  if (l.startsWith('## ')) cat = l.slice(3); else if (l.startsWith('### ')) group = l.slice(4); const c = l.startsWith('| ') ? l.slice(2, -2).split(' | ') : []; if (c.length !== 6 || !c[0].includes(':')) return l;
  const v = set.get(c[0]); if (v) { if (v[1]) c[3] = v[1]; if (v[2]) c[4] = v[2]; if (v[3]) c[5] = v[3]; set.delete(c[0]); }
  seen.add(c[0]); const s = sums[cat] ||= {n: 0, g: {}}; s.n++; (s.g[group] ||= []).push([+c[2], +c[3]]); if (+c[3] < 9) low.push([c[0], c[1], +c[3]]); return `| ${c.join(' | ')} |`;
});
if (set.size) { console.log('No such lines:', [...set.keys()].join(', ')); process.exitCode = 1; }
const av = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length, table = Object.entries(sums).map(([k, s]) => { const g = Object.values(s.g); return `| ${k} | ${s.n} | ${av(g.map(r => r.filter(x => !isNaN(x[0]))).filter(r => r.length).map(r => av(r.map(x => x[0])))).toFixed(1)} | ${av(g.map(r => av(r.map(x => x[1])))).toFixed(1)} |`; });
const a = out.findIndex(l => l.startsWith('| Category')); let b = a; while (out[b].startsWith('|')) b++; out.splice(a + 2, b - a - 2, ...table); const total = Object.values(sums).reduce((x, s) => x + s.n, 0);
writeFileSync(F, out.join('\n').replace(/\*\*\d+ things\*\*/, `**${total} things**`));
const need: string[] = [], add = (k: string, ids: string[]) => ids.forEach(i => { if (!seen.has(k + i)) need.push(k + i); });
add('item:', Object.keys(ITEMS)); add('obj:', Object.keys(OBJ)); add('mob:', Object.keys(MOBS)); add('shop:', Object.keys(SHOPS)); add('mark:', Object.keys(MARKS)); add('sign:', Object.keys(SIGNS)); add('spell:', (Array.isArray(SPELLS) ? SPELLS : Object.values(SPELLS)).map((s: any) => s.id)); add('quest:', QUESTS.map(q => q.id)); add('feat:', FEATS.map(f => f.id)); add('pal:', PALS.map(p => p.id)); add('badge:', BADGES.map(b => b.id)); add('path:', PATHS.flatMap(p => p.goals.map((_, i) => p.id + i))); add('clip:', Object.keys(CLIP).filter(c => !/R$/.test(c)));
for (const p of PEOPLE) add((p.map === 'cradle' ? 'c' : '') + 'npc:', [p.id]); for (const m of ['cradle', 'windreach']) { const p = buildMap(m) as any; add('house:' + m[0] + '_', p.buildings.map((b: any) => b.id)); add('decor:', [...new Set(p.decor.map((d: any) => d.m))] as string[]); }
console.log(table.join('\n')); console.log(total, 'things,', low.length, 'below 9'); if (need.length) { console.log('NOT ON THE LIST:', need.join(', ')); process.exitCode = 1; }
