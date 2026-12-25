import {MAX_LEVEL} from '../config';
export const SKILLS = ['might','guard','aim','spellcraft','vigour','woodcutting','mining','fishing','thieving','smithing','cooking','binding'] as const;
export type Skill = typeof SKILLS[number];
export const COMBAT: Skill[] = ['might','guard','aim','spellcraft','vigour'];
export const SKILL_NAME: Record<Skill,string> = {might:'Might',guard:'Guard',aim:'Aim',spellcraft:'Spellcraft',vigour:'Vigour',woodcutting:'Woodcutting',mining:'Mining',fishing:'Fishing',thieving:'Thieving',smithing:'Smithing',cooking:'Cooking',binding:'Binding'};

/** XP for one unit of a resource that unlocks at this level. */
export const unitXp = (lvl: number) => Math.round(8 + 1.6 * lvl);

/** Hours we want one skill to take, as a smooth curve through the four targets. */
const TARGET = [[2, .0105], [10, .25], [50, 15], [100, 200]].map(([l, h]) => [Math.log(l), Math.log(h)]);
export function targetHours(level: number) {
  if (level <= 1) return 0;
  const x = Math.log(level); let y = 0;
  TARGET.forEach(([xi, yi], i) => { let t = yi; TARGET.forEach(([xj], j) => { if (j !== i) t *= (x - xj) / (xi - xj); }); y += t; });
  return Math.exp(y);
}
/** XP per hour a steady player earns at a level (checked by tools/xpsim.ts). */
const ratePerHour = (l: number) => 475 * (8 + 1.6 * l);

const TABLE: number[] = [0, 0];
for (let l = 2; l <= MAX_LEVEL; l++) TABLE[l] = Math.round(TABLE[l - 1] + (targetHours(l) - targetHours(l - 1)) * ratePerHour(l - 1));
export const xpForLevel = (l: number) => TABLE[Math.max(1, Math.min(MAX_LEVEL, l))];
export function levelForXp(xp: number) { let l = 1; while (l < MAX_LEVEL && xp >= TABLE[l + 1]) l++; return l; }

/** Fighting Level, 1-100: your best attack skill matters most. */
export function fightingLevel(lv: Record<string, number>) {
  const a = [lv.might, lv.aim, lv.spellcraft].sort((p, q) => q - p);
  return Math.max(1, Math.floor(a[0] * .45 + a[1] * .1 + a[2] * .05 + lv.guard * .2 + lv.vigour * .2 + 1e-9));
}
/** Chance that one swing at a tree, rock or fishing spot pays off. */
export const gatherChance = (lvl: number, req: number, toolTier: number) =>
  Math.max(.1, Math.min(.95, .45 + .012 * (lvl - req) + .06 * (toolTier - toolTierFor(req))));
/** Chance that a hand in a pocket comes out again unnoticed. */
export const stealChance = (lvl: number, req: number) => Math.max(.1, Math.min(.96, .6 + .013 * (lvl - req)));
export const toolTierFor = (req: number) => req >= 18 ? 3 : req >= 8 ? 2 : req >= 3 ? 1 : 0;
