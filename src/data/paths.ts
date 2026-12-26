/** Paths: lists of small goals that point a new player at everything there is to do. They are not quests: no story, just a
 *  target and a present. Everything is worked out from the save, so a goal you already met counts at once. */
import type {Game} from '../sim/game';
export interface PathGoal { text: string; /** what the person who is watching this path says when it is done */ said: string; how: string; /** how far along, and how far there is to go */ at: (g: Game) => [number, number]; coins?: number; items?: Record<string, number> }
export interface Path { id: string; /** somebody in town who cares how you get on */ who: string; name: string; icon: string; blurb: string; goals: PathGoal[] }
const tally = (ev: string, n: number) => (g: Game): [number, number] => [Math.min(n, Object.entries(g.s.tally).reduce((a, [k, v]) => a + (k.startsWith(ev) ? v : 0), 0)), n];
const kills = (id: string, n: number) => (g: Game): [number, number] => [Math.min(n, g.s.kills[id] || 0), n];
const level = (k: any, n: number) => (g: Game): [number, number] => [Math.min(n, g.lvl(k)), n];
const quests = (n: number) => (g: Game): [number, number] => [Math.min(n, Object.entries(g.s.quests).filter(([k, q]) => k !== 'cradle' && q.done).length), n];
const flag = (f: string) => (g: Game): [number, number] => [g.s.flags[f] ? 1 : 0, 1];
export const PATHS: Path[] = [
  {id: 'hands', who: 'gunnel', name: 'Path of Hands', icon: 'woodcutting', blurb: 'For people who like to hit nature until it is useful.', goals: [
    {text: 'Chop 10 logs', said: 'Ten! Harold’s never done ten. Harold’s an axe. He’s been on that wall since spring, telling everybody he could.', how: 'Whitebeams grow all round the hollow. Tap one.', at: tally('gather:beam_log', 10), coins: 30},
    {text: 'Mine 8 ruddle ore', said: 'That pick of yours is called Doreen. She says that you’re getting on.', how: 'The quarry is north of town, up the hill.', at: tally('gather:ruddle_ore', 8), coins: 30},
    {text: 'Smelt 4 ruddle bars', said: 'Bram said “Hm”. About you. I’ve waited nine years for a “Hm”.', how: 'Use the furnace in Bram’s smithy.', at: tally('make:ruddle_bar', 4), coins: 40},
    {text: 'Forge a ruddle axe', said: 'You made your own? I’m not hurt. I’ve turned Harold to face the wall. He doesn’t need to see this.', how: 'Use the anvil in the smithy. It needs bars.', at: tally('make:ruddle_axe', 1), coins: 50, items: {ruddle_bar: 2}},
    {text: 'Reach Mining 8', said: 'Eight. I had to look up what I sell you next. There was dust on the box. Nobody’s got as far as that box since I put it there.', how: 'Greyvane needs Mining 8, and better metal starts there.', at: level('mining', 8), coins: 120, items: {greyvane_bar: 2}}]},
  {id: 'line', who: 'wick', name: 'Path of the Line', icon: 'fishing', blurb: 'For people who like sitting down.', goals: [
    {text: 'Catch 6 fish', said: '(quiet) Six. Don’t shout about it. They talk to each other, and they count.', how: 'The best spots are off the cliff to the west. Yes, off it.', at: tally('gather:raw_', 6), coins: 30},
    {text: 'Cook 5 fish', said: '(quiet) You ate them? Good. It’s ruder not to.', how: 'The Last Landing has a hearth and a range.', at: tally('make:', 5), coins: 30},
    {text: 'Put something in the bank', said: '(quiet) Never bank a fish. I did, once. They still open that drawer with a stick.', how: 'The Still Bank stands on the east side of the square.', at: tally('deposit', 1), coins: 25},
    {text: 'Reach Fishing 5', said: '(quiet) You’ve got the wrist now. My sister had the wrist. She let the line think it was its own idea.', how: 'A kite rod from Gunnel Tooke reaches the better clouds.', at: level('fishing', 5), coins: 60, items: {dough: 15}},
    {text: 'Reach Cooking 8', said: '(quiet) That smelt like our kitchen. I stood outside till you’d finished. I wasn’t going to say.', how: 'You burn less as you learn. Mostly.', at: level('cooking', 8), coins: 120, items: {bread: 6}}]},
  {id: 'blade', who: 'hilda', name: 'Path of the Blade', icon: 'might', blurb: 'For people who like to be chased.', goals: [
    {text: 'Defeat 5 nibblers', said: 'Five nibblers! I have seen bigger things in a sock! Well done! AGAIN!', how: 'They live in the barley. They think it is theirs.', at: kills('nibbler', 5), coins: 30, items: {bread: 3}},
    {text: 'Defeat 5 chafflings', said: 'They threw magic, and you did not lie down! Most people have a little lie-down! GOOD!', how: 'Also in the barley. They use magic badly, so use yours well.', at: kills('chaffling', 5), coins: 40, items: {mote: 30}},
    {text: 'Find what the river left behind', said: 'You went down that hole alone? Without telling anybody? That is STUPID! I am very proud! Do not do it again!', how: 'Follow the dry river west from the bridge, then climb down.', at: flag('hoard'), coins: 60},
    {text: 'Defeat 6 driplings', said: 'Wet, are you? A wet fighter is a tired fighter! That is not a saying! It was just an observation!', how: 'They live in the Sinkhole. Arrows upset them most.', at: kills('dripling', 6), coins: 60, items: {ruddle_arrow: 40}},
    {text: 'Reach Fighting Level 10', said: 'Stand up straight. ...No. You already are. I had a speech for this. It was about posture.', how: 'Look a creature over to learn what it hates.', at: g => [Math.min(10, g.fighting()), 10], coins: 150, items: {greyvane_helm: 1}}]},
  {id: 'nose', who: 'fitch', name: 'Path of the Nose', icon: 'thieving', blurb: 'For people who like to poke it into things.', goals: [
    {text: 'Talk to 10 people', said: 'Ten people? On purpose? I talked to one, and he arrested me.', how: 'Everyone has an opinion about you. Go and collect them.', at: g => [Math.min(10, Object.keys(g.s.talked).filter(k => g.npcs.some(n => n.p.id === k)).length), 10], coins: 30},
    {text: 'Finish a quest', said: 'You finished something! I’ve got four things on the go, and I’ve lost two of them.', how: 'People who need help have a gold mark over their heads.', at: quests(1), coins: 60},
    {text: 'Look at the old painting', said: 'Did it look back? It looked back at me. I said sorry to it. I don’t know what for.', how: 'It is somewhere the river used to be. Bring a weapon.', at: flag('mural'), coins: 60},
    {text: 'Bind a charm', said: 'I tried that. I bound my sleeve. It’s a very lucky sleeve now.', how: 'Use the loom in Perrin’s shop. Twine and twigs will do.', at: g => [Math.min(1, Object.keys(g.s.tally).filter(k => /^make:.*_charm$/.test(k)).length), 1], coins: 60, items: {twine: 10}},
    {text: 'Finish four quests', said: 'People keep telling me about you. “Not like that one”, they say. I’m that one. I’m ever so pleased for you.', how: 'You are becoming locally famous. Hollis hates it.', at: quests(4), coins: 200, items: {strider_boots: 1}},
    {text: 'Pick 20 pockets', said: 'I felt you do mine. You were very good. There was a button in there. I put it in specially.', how: 'Hold a finger on somebody and choose “Pickpocket”. Start with villagers.', at: g => [Math.min(20, Object.keys(g.s.tally).filter(k => k.startsWith('rob:')).reduce((a, k) => a + g.s.tally[k], 0)), 20], coins: 80},
    {text: 'Rob three kinds of stall', said: 'Hettie puts the soft ones at the front. I thought I was clever for ages. Then I saw her do it.', how: 'Wait until nobody is facing you. Then be somewhere else.', at: g => [Math.min(3, Object.keys(g.s.tally).filter(k => k.startsWith('lift:')).length), 3], coins: 150, items: {cloth_bolt: 3}}]},
];
