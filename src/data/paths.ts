/** Paths: lists of small goals that point a new player at everything there is to do. They are not quests: no story, just a
 *  target and a present. Everything is worked out from the save, so a goal you already met counts at once. */
import type {Game} from '../sim/game';
export interface PathGoal { text: string; how: string; /** how far along, and how far there is to go */ at: (g: Game) => [number, number]; coins?: number; items?: Record<string, number> }
export interface Path { id: string; name: string; icon: string; blurb: string; goals: PathGoal[] }
const tally = (ev: string, n: number) => (g: Game): [number, number] => [Math.min(n, Object.entries(g.s.tally).reduce((a, [k, v]) => a + (k.startsWith(ev) ? v : 0), 0)), n];
const kills = (id: string, n: number) => (g: Game): [number, number] => [Math.min(n, g.s.kills[id] || 0), n];
const level = (k: any, n: number) => (g: Game): [number, number] => [Math.min(n, g.lvl(k)), n];
const quests = (n: number) => (g: Game): [number, number] => [Math.min(n, Object.entries(g.s.quests).filter(([k, q]) => k !== 'cradle' && q.done).length), n];
const flag = (f: string) => (g: Game): [number, number] => [g.s.flags[f] ? 1 : 0, 1];
export const PATHS: Path[] = [
  {id: 'hands', name: 'Path of Hands', icon: 'woodcutting', blurb: 'For people who like to hit nature until it is useful.', goals: [
    {text: 'Chop 10 logs', how: 'Whitebeams grow all round the hollow. Tap one.', at: tally('gather:beam_log', 10), coins: 30},
    {text: 'Mine 8 ruddle ore', how: 'The quarry is north of town, up the hill.', at: tally('gather:ruddle_ore', 8), coins: 30},
    {text: 'Smelt 4 ruddle bars', how: 'Use the furnace in Bram’s smithy.', at: tally('make:ruddle_bar', 4), coins: 40},
    {text: 'Forge a ruddle axe', how: 'Use the anvil in the smithy. It needs bars.', at: tally('make:ruddle_axe', 1), coins: 50, items: {ruddle_bar: 2}},
    {text: 'Reach Mining 8', how: 'Greyvane needs Mining 8, and better metal starts there.', at: level('mining', 8), coins: 120, items: {greyvane_bar: 2}}]},
  {id: 'line', name: 'Path of the Line', icon: 'fishing', blurb: 'For people who like sitting down.', goals: [
    {text: 'Catch 6 fish', how: 'The best spots are off the cliff to the west. Yes, off it.', at: tally('gather:raw_', 6), coins: 30},
    {text: 'Cook 5 fish', how: 'The Last Landing has a hearth and a range.', at: tally('make:', 5), coins: 30},
    {text: 'Put something in the bank', how: 'The Still Bank stands on the east side of the square.', at: tally('deposit', 1), coins: 25},
    {text: 'Reach Fishing 5', how: 'A kite rod from Gunnel Tooke reaches the better clouds.', at: level('fishing', 5), coins: 60, items: {dough: 15}},
    {text: 'Reach Cooking 8', how: 'You burn less as you learn. Mostly.', at: level('cooking', 8), coins: 120, items: {bread: 6}}]},
  {id: 'blade', name: 'Path of the Blade', icon: 'might', blurb: 'For people who like to be chased.', goals: [
    {text: 'Defeat 5 nibblers', how: 'They live in the barley. They think it is theirs.', at: kills('nibbler', 5), coins: 30, items: {bread: 3}},
    {text: 'Defeat 5 chafflings', how: 'Also in the barley. They use magic badly, so use yours well.', at: kills('chaffling', 5), coins: 40, items: {mote: 30}},
    {text: 'Find what the river left behind', how: 'Follow the dry river west from the bridge, then climb down.', at: flag('hoard'), coins: 60},
    {text: 'Defeat 6 driplings', how: 'They live in the Sinkhole. Arrows upset them most.', at: kills('dripling', 6), coins: 60, items: {ruddle_arrow: 40}},
    {text: 'Reach Fighting Level 10', how: 'Look a creature over to learn what it hates.', at: g => [Math.min(10, g.fighting()), 10], coins: 150, items: {greyvane_helm: 1}}]},
  {id: 'nose', name: 'Path of the Nose', icon: 'thieving', blurb: 'For people who like to poke it into things.', goals: [
    {text: 'Talk to 10 people', how: 'Everyone has an opinion about you. Go and collect them.', at: g => [Math.min(10, Object.keys(g.s.talked).filter(k => g.npcs.some(n => n.p.id === k)).length), 10], coins: 30},
    {text: 'Finish a quest', how: 'People who need help have a gold mark over their heads.', at: quests(1), coins: 60},
    {text: 'Look at the old painting', how: 'It is somewhere the river used to be. Bring a weapon.', at: flag('mural'), coins: 60},
    {text: 'Bind a charm', how: 'Use the loom in Perrin’s shop. Twine and twigs will do.', at: g => [Math.min(1, Object.keys(g.s.tally).filter(k => /^make:.*_charm$/.test(k)).length), 1], coins: 60, items: {twine: 10}},
    {text: 'Finish four quests', how: 'You are becoming locally famous. Hollis hates it.', at: quests(4), coins: 200, items: {strider_boots: 1}},
    {text: 'Pick 20 pockets', how: 'Hold a finger on somebody and choose “Pickpocket”. Start with villagers.', at: g => [Math.min(20, Object.keys(g.s.tally).filter(k => k.startsWith('rob:')).reduce((a, k) => a + g.s.tally[k], 0)), 20], coins: 80},
    {text: 'Rob three kinds of stall', how: 'Wait until nobody is facing you. Then be somewhere else.', at: g => [Math.min(3, Object.keys(g.s.tally).filter(k => k.startsWith('lift:')).length), 3], coins: 150, items: {cloth_bolt: 3}}]},
];
