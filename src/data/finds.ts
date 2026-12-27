/** The Book of Finds: every creature met, every thing found, feats, and the small creatures that decide to follow you home.
 *  Pages are worked out from the other data files, so anything new in the game turns up here by itself. */
import type {Game} from '../sim/game';
import {ITEMS, several} from './items';
import {MARKS, MOBS, OBJ, RECIPES, SHOPS, STATION} from './things';
import {QUESTS} from './quests';
import {PEOPLE} from './people';
import {SKILL_NAME} from '../sim/xp';
import {PATHS} from './paths';

export interface Pal { id: string; name: string; beast: string; coat: number; size: number; /** what you have to be doing, and one chance in how many each time. No odds: it is a reward */ from: string; odds?: number; how: string; look: string[] }
/** what each follower makes of a place. Said once on its own when you first take it there, and again if you stop to say hello */
export const PALAT: Record<string, Record<string, string>> = {
  crumb: {fields: 'It hides behind your boot. Somebody it owes a favour to lives here.', town: 'It has found one crumb. It names it after itself.', deep: 'It holds on to your sleeve with both hands and one foot.', harbour: 'It smells cheese, two streets off, and does not know what to do about it.', woods: 'It has put a leaf on. It thinks that you can’t see it.', orchard: 'It has eaten part of a pear, and is now shaped like one.'},
  stubble: {fields: 'It waves at the barley. The barley does not wave back. It never has.', heath: 'It is looking at the candle. It has gone round to the other side of you.', hill: 'It has asked the mill, politely, not to.', high: 'It has straightened itself. This took four straws.', quarry: 'A spark! It has got up on your shoulder. It will come down when we have left.', orchard: 'It bows to the scarecrow. It gets no answer, and bows lower.'},
  scrap: {cliff: 'It looks over the edge. It looks at its own string. It sits down.', downs: 'It tells every kite here that it is with YOU.', town: 'It has gone along a whole roof, and brought you back a peg.', high: 'It has said its one rude word. To a statue.', gate: 'It flew at the gate twice. It says that it won.', harbour: 'It has had a talk with a net. It does not trust them now.'},
  puddle: {cliff: 'It listens to the clouds. For a moment its little boat goes round by itself.', harbour: 'It stands where the river was, and gets a bit bigger.', west: 'It has been called “damp” by somebody at a window. It is trying to be pleased.', deep: 'It knows somebody here. They are not speaking.', heath: 'It drips on the way to the candle, and stops dripping before it gets there. Good manners.', gate: 'It puts one hand flat on the gate, low down, and keeps it there.'},
  dusk: {woods: 'It has introduced you to a tree. Properly. By name.', town: 'It keeps to the side of the street that has no sun, and holds its breath at the corners.', heath: 'It counts the candles. It counts again. It takes hold of your hand.', deep: 'It says that this is “too much”. You did not know there was a too much.', high: 'It has seen its reflection in a window, and moved out of its way.', orchard: 'It is lying under a tree, pretending that the shade is all its own.'},
  thistle: {meadow: 'It has sat down in the flowers. There are now more flowers.', woods: 'It trots ahead. It knows the way. It does not know the way.', town: 'Everybody makes room for it. It thinks this is because it is popular.', patch: 'It has been told about the marrows. It is looking at the marrows.', high: 'It has got a small topiary stuck on its back, and will not be discussing it.', fields: 'It has rolled in the barley. It is a hedge, now.'},
  pebble: {quarry: 'It has said hello to every rock here. One was its uncle.', deep: 'It sits down in the dark with a long, happy sigh, like a shut door.', town: 'It has been mistaken for a step. It let them.', cliff: 'It has moved one inch back from the edge. It is still going.', hill: 'It got to the top. It would like that written down.', downs: 'It looks at the kite cut in the chalk, and says that it is very young.'},
  henrietta: {fields: 'She walks the rows as if she had planted them.', town: 'A stall has gone quiet. She is only LOOKING.', meadow: 'She has found a worm, and made it apologise.', high: 'She has been asked to leave a lawn. She has asked the lawn to leave.', patch: 'She stands at the gate to the patch with her wings folded. Nobody is getting past.', harbour: 'She has looked at a fish, and the fish has looked away.'},
  bishop: {high: 'He goes first through every gate. They are his gates.', harbour: 'He knows everybody here, and has had breakfast with most of them.', heath: 'He sits by the one that is warm, and is polite to it.', town: 'He has crossed the square under four different names.', deep: 'His eyes have gone enormous. He would like it known that he is not worried.', west: 'He has a second home here. They call him Gravy. Say nothing.'},
};
export const PALS: Pal[] = [
  {id: 'crumb', name: 'Crumb', beast: 'nibbler', coat: 0, size: .42, from: 'kill:nibbler', odds: 250, how: 'Hiding behind a bigger nibbler.', look: ['It has eaten your bootlace and is considering the boot.', 'It holds your sleeve when it is nervous. It is always nervous.', 'It has a very small opinion about cheese.']},
  {id: 'stubble', name: 'Stubble', beast: 'chaffling', coat: 0, size: .42, from: 'kill:chaffling', odds: 250, how: 'Left over when a chaffling comes apart.', look: ['It is mostly loose ends.', 'It salutes you with the wrong straw.', 'Keep it away from candles. And horses.']},
  {id: 'scrap', name: 'Scrap', beast: 'crowkite', coat: 0, size: .4, from: 'kill:crowkite', odds: 220, how: 'Tangled in a crowkite’s tail.', look: ['It keeps bringing you string. It wants something for it.', 'It flies exactly as high as your knee, with pride.', 'It has memorised one rude word.']},
  {id: 'puddle', name: 'Puddle', beast: 'dripling', coat: 0, size: .45, from: 'gather:fishing', odds: 1100, how: 'It comes up on the line and will not go back.', look: ['It is one third river, two thirds feelings.', 'Its little boat is called Boat.', 'It leaves a wet ring wherever it sits. It is sorry.']},
  {id: 'dusk', name: 'Dusk', beast: 'gloamling', coat: 0, size: .42, from: 'kill:gloamling', odds: 220, how: 'A shadow that has lost its shadow.', look: ['It hums when it thinks you are asleep.', 'It stands in your shadow to feel tall.', 'It is afraid of the dark. You have not said anything.']},
  {id: 'thistle', name: 'Thistle', beast: 'bramblehog', coat: 0, size: .32, from: 'gather:woodcutting', odds: 1100, how: 'Asleep in the roots of something you were chopping.', look: ['It would like a cuddle. You would not.', 'A flower has come up behind its ear. It has not noticed.', 'It snores like a small saw.']},
  {id: 'pebble', name: 'Pebble', beast: 'stoneback', coat: 0, size: .28, from: 'gather:mining', odds: 1100, how: 'You are sure it was just a rock.', look: ['It is running as fast as it can.', 'It has been sulking since the last rock you hit.', 'There is a very small tree on it, and in the tree, a very small nest.']},
  {id: 'henrietta', name: 'Henrietta', beast: 'hen', coat: 1, size: 1, from: 'paths', how: 'Finish all four short Paths. She likes people who finish things.', look: ['She has inspected your work. It will do.', 'She is following you. She would like it known that it is the other way round.', 'She lays exactly one egg a day, somewhere awkward.']},
  {id: 'bishop', name: 'Bishop', beast: 'cat', coat: 1, size: .95, from: 'feats', how: 'Earn 20 feats. He has been keeping count too.', look: ['He knows the ending. He is not telling.', 'He sat on your map. That is where you are going now.', 'He looks at the sky exactly when you do.']},
];
export const PAL = Object.fromEntries(PALS.map(p => [p.id, p]));

const kind = (id: string) => ITEMS[id].shape, pageOf: Record<string, string> = {}, put = (id: string, p: string) => { if (ITEMS[id] && !ITEMS[id].key && !pageOf[id]) pageOf[id] = p; };
for (const o of Object.values(OBJ)) if (o.item && !/sprat/.test(o.item)) put(o.item, 'wild'); for (const q of QUESTS) if (!q.tutorial) for (const i in q.items || {}) put(i, ITEMS[i].eq ? 'gear' : ITEMS[i].food ? 'made' : 'odd');
for (const r of RECIPES) if (!/sprat/.test(r.out)) put(r.out, ITEMS[r.out].eq?.slot === 'charm' || ITEMS[r.out].food || !ITEMS[r.out].eq && !ITEMS[r.out].tool ? 'made' : 'gear');
const rest = [...Object.values(MOBS).flatMap(m => m.drops.map(d => d[0])), ...Object.values(SHOPS).flatMap(s => s.stock), ...Object.values(MARKS).flatMap(m => m.loot.map(l => l[0])), ...Object.values(OBJ).flatMap(o => o.steal?.loot.map(l => l[0]) || []), ...PATHS.flatMap(p => p.goals.flatMap(g => Object.keys(g.items || {})))]; for (const i of rest) put(i, ITEMS[i]?.eq || ITEMS[i]?.tool ? 'gear' : 'odd'); put('spark', 'odd'); put('burnt', 'made');
const items = (p: string) => Object.keys(ITEMS).filter(i => pageOf[i] === p).sort((a, b) => (kind(a) < kind(b) ? -1 : kind(a) > kind(b) ? 1 : 0) || ITEMS[a].value - ITEMS[b].value);
/** which creatures are in the book, weakest first */
export const FOES = Object.values(MOBS).filter(m => !/cagerat|paperbird/.test(m.id)).sort((a, b) => a.level - b.level);
export const LEAVES: {id: string; name: string; note: string; items: string[]}[] = [
  {id: 'wild', name: 'Gathered', note: 'Out of the ground, off the trees and up from the clouds.', items: items('wild')}, {id: 'made', name: 'Made', note: 'By hand. Some of it on purpose.', items: items('made')},
  {id: 'gear', name: 'Gear', note: 'Things to wear, wield and wave.', items: items('gear')}, {id: 'odd', name: 'Oddments', note: 'The sort of thing you find in a pocket. Often somebody else’s.', items: items('odd')}];
export const INBOOK = new Set(LEAVES.flatMap(l => l.items));

/** Feats: small things worth being smug about. Worked out from the save, so whatever you already did counts. */
export interface Feat { id: string; name: string; how: string; at: (g: Game) => [number, number] }
const sum = (g: Game, r: RegExp) => Object.entries(g.s.tally).reduce((a, [k, v]) => a + (r.test(k) ? v : 0), 0), T = (r: RegExp, n: number) => (g: Game): [number, number] => [Math.min(n, sum(g, r)), n], K = (id: string, n: number) => (g: Game): [number, number] => [Math.min(n, g.s.kills[id] || 0), n], yes = (f: (g: Game) => unknown) => (g: Game): [number, number] => [f(g) ? 1 : 0, 1];
export const FEATS: Feat[] = [
  {id: 'logs', name: 'Mostly Splinters', how: 'Chop 100 logs.', at: T(/^gather:.*_log$/, 100)},
  {id: 'ore', name: 'Rock Bottom', how: 'Mine 100 ores and stones.', at: T(/^gather:(.*_ore|kitestone|hum_quartz|cloudsalt|skyglass)$/, 100)},
  {id: 'fish', name: 'The One That Did Not', how: 'Catch 60 fish.', at: T(/^gather:raw_/, 60)},
  {id: 'cook', name: 'Chef of Sorts', how: 'Cook 50 things that are still food.', at: T(/^make:(minnow|herring|skate|eel|pike|moonfin|bread|broth|honeycake|peartart|duskwine|skypie)$/, 50)},
  {id: 'burn', name: 'A Bit Well Done', how: 'Burn 10 dinners.', at: T(/^burn$/, 10)},
  {id: 'forge', name: 'Ringing in the Ears', how: 'Forge 30 things at an anvil.', at: T(/^make:(ruddle|greyvane|hush)_(?!bar)/, 30)},
  {id: 'charm', name: 'Fit to Be Tied', how: 'Bind 10 charms.', at: T(/^make:.*_charm$/, 10)},
  {id: 'glint', name: 'Eye for a Glint', how: 'Catch 25 glints.', at: T(/^glint$/, 25)},
  {id: 'swing', name: 'In the Swing', how: 'Fill your swing: five glints without letting one go.', at: yes(g => g.s.flags.swing5)},
  {id: 'dodge', name: 'Not There Any More', how: 'Step out of the way of 15 big blows.', at: T(/^dodge$/, 15)},
  {id: 'nib', name: 'Pest Control', how: 'Defeat 20 nibblers after dark, while they are eating.', at: T(/^dark:nibbler$/, 20)}, {id: 'chaff', name: 'The Last Straw', how: 'Defeat 20 chafflings with magic. Stand well back.', at: T(/^with:chaffling:magic$/, 20)}, {id: 'drip', name: 'Mopping Up', how: 'Defeat 10 driplings without one of them touching you.', at: T(/^clean:dripling$/, 10)}, {id: 'crow', name: 'No Strings', how: 'Bring down 15 crowkites with arrows.', at: T(/^with:crowkite:ranged$/, 15)}, {id: 'gloam', name: 'Lights Out', how: 'Defeat 10 gloamlings after dark, when they are at home.', at: T(/^dark:gloamling$/, 10)}, {id: 'hog', name: 'Hedge Trimming', how: 'Beat a bramble hog three ways: by hand, by bow and by spell.', at: g => [['melee', 'ranged', 'magic'].filter(w => g.s.tally['with:bramblehog:' + w]).length, 3]}, {id: 'stone', name: 'Heavy Going', how: 'Defeat 15 stonebacks.', at: K('stoneback', 15)},
  {id: 'watch', name: 'Deputised', how: 'Do 10 jobs for the Watch. Ask Warden Ilse or Sergeant Brisk.', at: T(/^bounty$/, 10)},
  {id: 'pocket', name: 'Light Fingers', how: 'Pick 50 pockets.', at: T(/^rob:/, 50)}, {id: 'stall', name: 'Nothing to See Here', how: 'Steal from five different kinds of stall.', at: g => [Object.keys(g.s.tally).filter(k => /^lift:/.test(k)).length, 5]},
  {id: 'coins', name: 'Heavy Trousers', how: 'Carry 5,000 coins at once.', at: g => [Math.min(5000, g.s.coins), 5000]}, {id: 'talk', name: 'Local Celebrity', how: 'Talk to 30 people in Stillwind.', at: g => [Math.min(30, Object.keys(g.s.talked).filter(k => g.npcs.some(n => n.p.id === k)).length), 30]},
  {id: 'quests', name: 'Seven Good Deeds', how: 'Finish all seven quests.', at: g => [QUESTS.filter(q => !q.tutorial && g.s.quests[q.id]?.done).length, 7]},
  {id: 'ten', name: 'A Bit of Everything', how: 'Reach level 10 in every skill.', at: g => { const l = Object.values(g.levels()); return [l.filter(x => x >= 10).length, l.length]; }}, {id: 'one', name: 'One Thing Well', how: 'Reach level 25 in any skill.', at: g => [Math.min(25, Math.max(...Object.values(g.levels()))), 25]},
  {id: 'die', name: 'Practice for Later', how: 'Lose a fight and wake at the Lantern Stone.', at: yes(g => g.s.deaths)}, {id: 'eat', name: 'Growing Star', how: 'Eat 60 times.', at: T(/^eat$/, 60)},
  {id: 'spark', name: 'Finders Keepers', how: 'Pick up 5 cooling sparks before anybody official does.', at: T(/^spark$/, 5)}, {id: 'cart', name: 'Never Seen Before or Since', how: 'Buy something from the traveller by the south road.', at: yes(g => g.s.flags.carted)},
  {id: 'dress', name: 'Dressed for It', how: 'Wear something in all nine places at once.', at: g => [Object.values(g.s.gear).filter(Boolean).length, 9]}, {id: 'night', name: 'Cannot Sleep Either', how: 'Stand by the Lantern Stone at midnight.', at: yes(g => g.s.flags.midnight)},
  {id: 'book', name: 'Completely Normal Interest', how: 'Put 60 things in this book.', at: g => [Math.min(60, Object.keys(g.s.found).filter(i => INBOOK.has(i)).length), 60]}, {id: 'book2', name: 'It Is Not Hoarding', how: 'Put 110 things in this book.', at: g => [Math.min(110, Object.keys(g.s.found).filter(i => INBOOK.has(i)).length), 110]},
  {id: 'round', name: 'On Me', how: 'Buy a round for a whole inn.', at: yes(g => g.s.tally.rounds)}, {id: 'bench', name: 'Sat Here', how: 'Have a bench made with your name on it.', at: yes(g => g.s.flags.bench)},
  {id: 'picture', name: 'Good Side', how: 'Have your picture done, from the page with your gear on it.', at: g => [Math.min(1, g.s.tally.picture || 0), 1]}, {id: 'pat', name: 'Popular With Hens', how: 'Pat 12 different animals.', at: g => [Math.min(12, Object.keys(g.s.heard).filter(k => k.startsWith('pat:')).length), 12]}, {id: 'pat2', name: 'Known to All Sheep', how: 'Pat all 30 animals in the Air lands.', at: g => [Object.keys(g.s.heard).filter(k => k.startsWith('pat:')).length, 30]},
  {id: 'caught', name: 'Quick Hands', how: 'Catch 5 things that got loose.', at: T(/^caught$/, 5)}, {id: 'returned', name: 'Lost Property', how: 'Give back 6 things that people have lost.', at: T(/^returned$/, 6)},
  {id: 'pal', name: 'Not Alone', how: 'Be followed home by something.', at: yes(g => g.s.pals.length)},
];
/** what the book has to say about it once you have done it */
export const WON: Record<string, string> = {
  logs: 'The forest has started saying your name. Sorrel has asked it to stop.',
  ore: 'You have moved a small hill into other people’s hats. Oswin has had to measure it again.',
  fish: 'The herring have put up a sign with your face on it.',
  cook: 'Fifty dinners, and everybody lived. Nettie has stopped standing behind you with a bucket.',
  burn: 'Ten small fires. You are not allowed to call it “crispy” any more.',
  forge: 'You can hear a clanging. It is lunchtime. Bram can hear it too, and neither of you mentions it.',
  charm: 'Ten knots. Twyla undid one to see how it went, and could not get it back.',
  glint: 'Twenty-five, and Dorrit still says that you were guessing.',
  swing: 'Five in a row. For a moment the tree was helping.',
  dodge: 'Fifteen things have hit the place where you were.',
  nib: 'Twenty, in the dark, with their mouths full. Abacus has put his sandwich back in the bottom drawer.',
  chaff: 'They went up like a hayrick, one at a time, and every one of them looked surprised.',
  drip: 'Ten, and not a drop on you. The mop would like to shake your hand.',
  crow: 'Fifteen, and you never let go of the string.',
  gloam: 'Ten, in the dark, on purpose. Your own shadow has been very well behaved since.',
  hog: 'Three ways to trim one hedge. You have been picking the prickles out in order of size.',
  stone: 'Fifteen stonebacks. It took all day. It takes them all day to notice.',
  watch: 'Ten jobs. Reed has given you a page of your own, with a border.',
  pocket: 'Fifty pockets. You know what this town carries, and why it is mostly string.',
  stall: 'Five stalls. You have the makings of a very odd dinner.',
  coins: 'You walk like a church bell. Everybody knows when you are coming.',
  talk: 'Thirty people. Nearly all of them told you about the turnip.',
  quests: 'Seven people sleep better. One of them is Bram, though he would deny it.',
  ten: 'Ten at everything. If this town had one more job, you would be doing it badly by tonight.',
  one: 'Twenty-five. Pell has been telling people that it was Pell who taught you.',
  die: 'It went dark, and then it went chapel. You did very well for a first try.',
  eat: 'Sixty dinners. Perrin has let your trousers out twice, at night, so as not to upset you.',
  spark: 'Five. The Office of Weather would like them back, and does not know that you exist.',
  cart: 'It fell apart, or it sang, or it followed you home. That is how you know it was real.',
  dress: 'Nine places, nine things. You clank, you rustle, and you cannot scratch your nose.',
  night: 'Midnight. Nothing happened. It happened very quietly, all round you.',
  book: 'Sixty things. It is a collection. It is only odd if you name them.',
  book2: 'A hundred and ten things. You have named them.',
  round: 'One drink for everybody. One song about you. It has a verse about your feet.',
  bench: 'It has your name on it. A pigeon has already read it.',
  pat: 'Twelve. Word has got round. There is a queue, and some of it is geese.',
  picture: 'The painter is very small and lives in your bag. You have decided not to ask.',
  pat2: 'All thirty. If the sheep had a mayor, you would be stood next to it.',
  caught: 'Five things caught. Two of them were grateful, and one was cheese.',
  returned: 'Six things given back. Somebody has their teeth in because of you.',
  pal: 'You did not pick it. It would like that made clear.',
};
export const FEAT = Object.fromEntries(FEATS.map(f => [f.id, f]));

/** where a thing comes from, in one short line, so the book helps you fill it */
export function whence(id: string): string {
  const o = Object.values(OBJ).find(o => o.item === id && o.level && o.skill); if (o) return `${SKILL_NAME[o.skill!]} level ${o.level}: ${o.name.toLowerCase()}.`; const wild = Object.values(OBJ).find(o => o.item === id && o.kind === 'plant'); if (wild) return 'It grows wild. Look by the paths and in the woods.';
  const r = RECIPES.find(r => r.out === id), k0 = Object.keys(SHOPS).find(k => SHOPS[k].stock.includes(id)), who = k0 && PEOPLE.find(p => p.shop === k0)?.name; if (r) return `${STATION[r.station].verb} ${r.use.map(([i, n]) => several(i, n)).join(' and ')} at ${/^[aeiou]/i.test(STATION[r.station].title) ? 'an' : 'a'} ${STATION[r.station].title.toLowerCase()}: ${SKILL_NAME[r.skill]} level ${r.level}.${who ? ` ${who} sells it ready made.` : ''}`;
  if (id === 'burnt') return 'Cook with confidence. Then find a hen.'; if (id === 'spark') return 'They fall now and then. Listen for them.'; const m = Object.values(MOBS).filter(m => m.drops.some(d => d[0] === id)); if (m.length) return `Carried by the ${m.slice(0, 2).map(m => m.name.toLowerCase()).join(' and the ')}.`;
  const s = Object.keys(SHOPS).find(k => SHOPS[k].stock.includes(id)); if (s) return `${PEOPLE.find(p => p.shop === s)?.name || SHOPS[s].name} sells it${s === 'cart' ? ', some days' : ''}.`; const q = QUESTS.find(q => q.items?.[id]); if (q) return `A thank-you for ${q.name}.`; const t = PATHS.find(p => p.goals.some(g => g.items?.[id])); if (t) return `Along the ${t.name}.`;
  if (Object.values(MARKS).some(m => m.loot.some(l => l[0] === id))) return 'In somebody’s pocket.'; return 'Nobody will say.';
}
