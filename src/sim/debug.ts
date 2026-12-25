/** Tools for the hidden test menu. */
import {ITEMS} from '../data/items';
import {QUEST, QUESTS, type Quest} from '../data/quests';
import {xpForLevel, type Skill} from './xp';
import type {Game} from './game';
/** What a finished quest leaves behind: rewards, levels and changes to the world. */
function finish(g: Game, q: Quest) {
  const s = g.s, had = s.quests[q.id]; if (had?.done) return; s.quests[q.id] = {s: q.steps.length - 1, c: {}, t: s.ticks, done: true}; const up = (k: Skill, n: number) => s.xp[k] = Math.max(s.xp[k], xpForLevel(n));
  for (const st of q.steps) { if (st.flag) s.flags[st.flag] = true; for (const x of st.goals) if ('level' in x) up(x.level, x.n); for (const i in st.give || {}) if (ITEMS[i].key || ITEMS[i].eq || ITEMS[i].tool || ITEMS[i].stack) g.add(i, st.give![i]); }
  for (const st of q.steps) for (const i in st.take || {}) if (ITEMS[i].key) g.take(i); for (const k in q.xp) s.xp[k as Skill] += q.xp[k as Skill]!; s.coins += q.coins; for (const i in q.items || {}) if (g.add(i, q.items![i])) g.toBank(i, q.items![i]);
  if (q.tutorial) { s.running = true; for (const i of ['ruddle_sword']) g.add(i); if (!s.gear.body) { const j = s.bag.findIndex(b => b?.id === 'newcomer_tunic'); if (j >= 0) g.equip(j); } }
}
export function jumpTo(g: Game, id: string) {
  const s = g.s; s.tested = true; s.made = true; g.dlg = null; const all = QUESTS.map(q => q.id), at = all.indexOf(id);
  if (id === 'cradle') { delete s.quests.cradle; delete s.flags.leaveCradle; g.enter('cradle'); g.startQuest('cradle'); return; }
  QUESTS.forEach((q, i) => { if (i < at) finish(g, q); }); delete s.quests[id]; for (const st of QUEST[id].steps) if (st.flag) delete s.flags[st.flag];
  if (!g.count('ruddle_sword') && !s.gear.weapon) g.add('ruddle_sword'); g.enter('windreach'); const n = g.npcs.find(n => n.p.id === QUEST[id].giver)!; const b = g.world.buildingAt(n.x, n.z);
  for (let r = 1; r < 4; r++) for (let x = -r; x <= r; x++) for (let z = -r; z <= r; z++) if (g.world.free(n.x + x, n.z + z) && g.world.buildingAt(n.x + x, n.z + z) === b && (x || z)) { g.enter('windreach', [n.x + x, n.z + z]); s.hp = g.maxHp(); return; }
}
/** Completes whatever the tracked quest is asking for right now. */
export function finishStep(g: Game) {
  const q = g.tracking(); if (!q || g.dlg) return; g.s.tested = true; if (q.tutorial) return g.skipStep(); const st = g.stepOf(q), c = g.s.quests[q.id].c;
  if (g.space() < 10) g.depositAll();
  for (const i in st.take || {}) { const n = st.take![i] - g.count(i); if (n > 0) g.give(i, n); }
  for (const x of st.goals) if ('level' in x) g.s.xp[x.level] = Math.max(g.s.xp[x.level], xpForLevel(x.n)); else if ('have' in x) { for (const i in x.have) { const n = x.have[i] - g.carries(i); if (n > 0) g.give(i, n); } } else if ('gear' in x) { if (!g.goalMet(q, x)) { g.give(x.gear[0]); const nd = ITEMS[x.gear[0]].need || {}; for (const k in nd) g.s.xp[k as Skill] = Math.max(g.s.xp[k as Skill], xpForLevel(nd[k as Skill]!)); g.equip(g.s.bag.findIndex(b => b?.id === x.gear[0])); } } else if ('ev' in x) c[x.ev] = x.distinct ? Array.from({length: x.n || 1}, (_, i) => 'test' + i) : x.n || 1; else c['talk:' + x.talk] = 1;
  g.checkSteps();
}
