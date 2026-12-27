/** Trees, rocks, plants, enemies, recipes, spells, shops and drops. Change numbers here freely. */
import {SECRETS} from './secrets';
import {unitXp, type Skill} from '../sim/xp';
import {ITEMS, type Item, type Style} from './items';

// ------------------------------------------------------------------ things in the world
export interface ObjDef { id: string; name: string; kind: 'tree'|'rock'|'plant'|'fish'|'station'|'look'|'door'|'special'; verb?: string; model: string; c?: string[]; skill?: Skill; level?: number; item?: string; xp?: number; respawn?: number; lasts?: number; look: string; w?: number; d?: number; solid?: boolean; bait?: string; station?: string; shop?: string; shape?: number; gate?: boolean; /** stalls: what light fingers can get, and how soon it is laid out again */ steal?: {level: number; loot: [string, number][]; respawn: number} }
export const OBJ: Record<string, ObjDef> = {};
const O = (d: ObjDef) => { OBJ[d.id] = {solid: true, w: 1, d: 1, ...d}; };
const tree = (id: string, name: string, level: number, item: string, c: string, shape: number, look: string, lasts = 5) => O({id, name, kind:'tree', verb:'Chop', model:'tree', c: c.split(' '), shape, skill:'woodcutting', level, item, xp: unitXp(level), lasts, respawn: 24 + level * 2, look});
tree('whitebeam','Whitebeam',1,'beam_log','#7fa648 #a98a62',0,'Soft pale wood. Snaps when bent. Falls over if you are short with it.');
tree('galeash','Gale ash',5,'gale_log','#5c8c3c #7a5233',1,'Straight and strong. The shipwrights tied a ribbon round every one they wanted.');
tree('swaybough','Swaybough',6,'sway_log','#b3c95a #8fa85a',2,'It bows to you. There is no wind. The wood bends like rope!',9);
tree('hornbeam','Hornbeam',10,'horn_log','#4a7a3a #5b4636',3,'Hard as iron, and about as chatty.');
tree('copperleaf','Copperleaf',15,'copper_log','#d5843a #6d4426',4,'The leaves chime when they touch. Nothing has touched them for a while.');
tree('thunderoak','Thunder oak',20,'thunder_log','#6b7a4a #3a3430',5,'Struck so many times that it has started to look forward to it.');
tree('skyroot','Skyroot',24,'sky_log','#6fc0b8 #4f7f86',2,'The whole tree is trying to leave. The roots are holding on to it.');
const rock = (id: string, name: string, level: number, item: string, c: string, respawn: number, look: string) => O({id, name, kind:'rock', verb:'Mine', model:'rock', c: c.split(' '), skill:'mining', level, item, xp: Math.round(unitXp(level) * 1.15), lasts: 1, respawn, look});
rock('ruddle_rock','Ruddle rock',1,'ruddle_ore','#e0662c',7,'Orange lumps in grey stone. A good first metal, and a bad thing to lean on in white.');
rock('kite_rock','Kitestone rock',4,'kitestone','#ffb84a',9,'Amber specks. They all go warm if you mention charms.');
rock('grey_rock','Greyvane rock',8,'greyvane_ore','#8fc4dc',12,'Pale blue lines, all pointing one way. You look that way. It is only a hill.');
rock('hum_rock','Hum quartz rock',12,'hum_quartz','#b48ae0',18,'It is humming a tune you nearly know.');
rock('salt_rock','Cloudsalt rock',16,'cloudsalt','#e6f6fa',18,'A cloud sat here too long and left a ring.');
rock('hush_rock','Hushmetal rock',18,'hush_ore','#5a5fb0',24,'Dull violet. You cannot hear yourself inspect it.');
rock('sky_rock','Skyglass rock',24,'skyglass','#6fd0e0',50,'A slab of trapped sky. There is a very small bird in it, a long way off.');
/** herbs need no skill: anybody can pick them */
const plant = (id: string, name: string, item: string, c: string, shape: number, look: string, respawn = 22) => O({id, name, kind:'plant', verb:'Pick', model:'plant', c: c.split(' '), shape, item, lasts: 1, respawn, look, solid: false});
plant('bellmint_p','Bellmint','bellmint','#77ab4c #e9d4f5',0,'Bellmint. Little lilac bells. Safe.');
plant('nettle_p','Stoutnettle','nettle','#4f8038 #cfe07a',1,'Stoutnettle. Jagged leaves. Hold it by the stalk.');
plant('dream_p','Dream parsley','dreamparsley','#6fae8e #ffffff',2,'White flowers and SMOOTH stems. This is real dream parsley.');
plant('liar_p','Dream parsley?','liarparsley','#7fae5e #f6e6f0',2,'White flowers, but SPOTTED stems. Liar’s parsley. Poisonous!');
plant('honey_p','Honeybulb','honeybulb','#e8b53a #fff0b0',3,'Honeybulb. The bees have already complained.');
plant('dusk_p','Duskberry bush','duskberry','#6a4a9a #4f7038',4,'Duskberry. Ripe, now that you have looked away.');
plant('wind_p','Windwort','windwort','#8fc3c0 #ffffff',1,'Windwort. Leaning into a wind that is not there.');
plant('lily_p','Sorrow lily','sorrowlily','#8fa0e8 #e6ecff',3,'Sorrow lily. Try not to make eye contact.');
plant('moss_p','Starmoss','starmoss','#4a5a8a #ffe9a0',5,'Starmoss. Only grows in craters.');
plant('pear_tree','Pear tree','stillpear','#6f9f42 #e6c84a',0,'Ripe since the wind stopped. Nothing here has ever dropped. You have to go and ask.',40); Object.assign(OBJ.pear_tree, {model: 'peartree', solid: true, lasts: 3});
plant('vine_p','Creeping vine','twine','#8fae4a #d8e39a',5,'It has tied itself in a bow. Good for twine.',14);
const spot = (id: string, name: string, level: number, fish: string, look: string, bait?: string) => O({id, name, kind:'fish', verb:'Fish', model:'fishspot', skill:'fishing', level, item: 'raw_'+fish, xp: unitXp(level), lasts: 14, respawn: 3, look, solid: false, bait});
spot('sprat_f','Pond sprats',1,'sprat','Something small is thinking about something small.');
spot('minnow_f','Wisp minnows',1,'minnow','Mostly fog, and in a hurry. Any rod will do, and no bait.');
spot('herring_f','Drift herring',4,'herring','They like dough. They will not say where they had it. Kite rod and dough bait.','dough');
spot('skate_f','Cloud skate',10,'skate','A flat shadow, wondering about dough. Kite rod and dough bait.','dough');
spot('eel_f','Lantern eels',15,'eel','A light goes on, sees you, and goes off. They only fall for feathers.','feather');
spot('pike_f','Gale pike',20,'pike','Bait with a feather. Keep your fingers.','feather');
spot('moonfin_f','Moonfin',24,'moonfin','Bait with a feather. Whisper.','feather');
// stations and scenery you can use or inspect
const S = (id: string, name: string, model: string, verb: string, look: string, x: Partial<ObjDef> = {}) => O({id, name, kind: x.station || x.shop ? 'station' : 'special', model, verb, look, ...x});
S('furnace','Furnace','furnace','Smelt','Somebody has toasted a bun on the lid. The shape of it is still there.',{station:'furnace',w:2,d:2});
S('anvil','Anvil','anvil','Forge','Dented in all the right places.',{station:'anvil'});
S('trough','Quenching trough','trough','Use','Hisses when it is happy.');
S('hearth','Hearth','hearth','Cook','Something is always nearly burning here.',{station:'cook'});
S('loom','Binding loom','loom','Bind charms','For tying protective charms. The knots do most of the work.',{station:'loom',w:2});
S('millstone','Millstone','millstone','Grind','Turns barley into flour, when the mill is turning.',{station:'mill'});
S('bankbox','Bank chest','chest','Bank','Deep enough to lose a cousin in.',{station:'bank'});
S('counter','Counter','counter','Trade','Polished by elbows.',{w:2});
S('lantern','Lantern Stone','lantern','Touch','Warm. When you lose a fight, you wake up here. Nobody remembers lighting it.',{w:3,d:3});
S('mirror','Tall mirror','mirror','Change your look','Perrin says it adds nothing. Perrin is being kind.');
S('sign','Signpost','sign','Read','It has something to say, and one leg to say it on.');
S('windarm','Windmill arm','windarm','Examine','One great arm has snapped clean through.',{w:5,d:5});
S('oldpost','The empty post','post','Look at','A field post with nobody on it. The ground round it has been kept weeded.');
S('vice','Bending post','vice','Test wood','Clamp a log in and lean on it. That is the whole test.');
S('humstone','Humming stone','humstone','Listen','It hums when the wind crosses it. There is no wind. It hums anyway.');
S('seam','Sealed seam','seam','Break open','A wall of rock, bricked up from the outside. The hum is loudest here.',{w:3});
S('orderbook','Order book','orderbook','Read','Bram’s order book. Forty years of nails, and one sword.');
S('cauldron','Sorrel’s cauldron','cauldron','Make soup','Bubbling in a language you almost speak.');
S('namebench','Your bench','namebench','Look at','It has your name on it.',{w:2, solid:false});
S('feast','Feast table','feast','Look','Long enough for the whole town, and their grudges.',{w:4});
S('noticeboard','Noticeboard','board','Read','Mostly lost kites.');
S('tally','Tally wall','tally','Read','Thousands of little scratches, in fives.');
S('celldoor','The old cell door','olddoor','Examine','A cell door, bolted to the guardhouse floor and used as a rug-holder. It is locked.',{w:2});
S('watergate','The Water Gate','watergate','Examine','Shut since the river left. Whichever side the water is on, it is not this one.',{w:7,d:2});
S('barricade','Road barricade','barricade','Examine','Closed by order of the council. Something about the bridge.',{w:5});
S('arrivals','Book of arrivals','orderbook','Read','The newest line is yours. The ink is still wet.');
S('grave','Small stone','grave','Read','Only the Fallen get a stone. It is no bigger than a loaf.');
S('kitepole','Kite pole','kitepole','Look','No wind down here, so somebody has nailed the kite up.');
S('scratches','Scratched names','tally','Read','Centuries of names. Some are crossed out. One just says “AGAIN?”');
S('portal','Council circle','circle','Look','The mages stand here to send you out. Nobody has ever been sent in.',{solid:false,w:3,d:3});
const stall = (id: string, name: string, model: string, shop: string, level: number, respawn: number, loot: [string, number][], look: string) => S(id, name, model, 'Trade', look, {w: 3, shop, steal: {level, loot, respawn}});
stall('stall_veg','Vegetable stall','stallveg','veg',3,9,[['barley',2],['honeybulb',1],['duskberry',1]],'Everything on it was in the ground this morning.');
stall('stall','Bread stall','stall','food',8,11,[['bread',1],['broth',1]],'Smells of flatbread and gossip.');
stall('stall_cloth','Cloth stall','stallcloth','cloth',13,15,[['cloth_bolt',1]],'Every colour, and one that has not been named.');
stall('stall_fish','Fish stall','stallfish','fish',17,15,[['raw_herring',1],['raw_skate',1]],'They are all looking at you.');
stall('stall_gem','Charm stall','stallgem','gems',23,34,[['kitestone',2],['hum_quartz',1],['cloudsalt',1]],'It twinkles. So does Isolde, until you touch something.');
stall('stall_pie','Pie stall','stallpie','pie',12,14,[['skypie',1],['bread',1]],'Every pie has a face. Some of the faces are worried.');
stall('stall_flower','Flower stall','stallflower','flower',5,9,[['bellmint',2],['sorrowlily',1],['windwort',1]],'It smells of spring, and slightly of wasp.');
stall('stall_rope','Rope stall','stallrope','rope',6,10,[['twine',3]],'Fourteen kinds of string. The sign says fifteen.');
stall('stall_smoke','Smoked fish stall','stallsmoke','smoke',15,14,[['herring',1],['skate',1]],'You will smell of this until Thursday.');
S('vane','The Great Vane','greatvane','Read','It points south. Ask anybody how long for. Then ask somebody else.',{w:3,d:3});
S('exhibit','Glass case','exhibit','Read','Something that fell. Do not lean on the glass.');
S('ledger','Open book','orderbook','Read','Somebody left it open at the good bit.');
/** something to read, kept on a piece of furniture: see books.ts */ S('book','Something to read','nothing','Read','Somebody has left it where you could reach it.',{solid:false});
for (const s of SECRETS) S('odd_' + s.id, s.name, s.model, 'Look at', s.say[0].slice(6), {solid: !!s.solid});
S('stores','Pim’s stores','stores','Look','One of everything, and a form to go with it.',{w:3});
S('altar','Altar','altar','Look','“For whoever is up there.” Someone has crossed out “whoever”.');
S('mural','Old painting','mural','Look','Very old paint. Somebody has been back to touch up the eyes.');
S('hoard','River chest','hoard','Open','Whatever the river was saving up for.');
S('gate','Gate','gate','Look','It opens when you are ready. The latch is worn thin, but only on this side.',{gate:true});
S('ladder_down','Ladder','ladderdown','Climb down','Dark, and smelling of hot metal.');
S('ladder_up','Ladder','ladderup','Climb up','Daylight, at the top.');
S('range','Kitchen range','range','Cook','Big enough to cook a cow, or to lose one.',{station:'cook',w:2});
S('dummy','Straw dummy','dummy','Look','It has seen things. Mostly sticks.');

// ------------------------------------------------------------------ enemies
export interface MobDef { id: string; name: string; level: number; hp: number; style: Style; weak: Style; max: number; acc: number; def: number; speed: number; range: number; aggro?: number; respawn: number; look: string; coins: [number, number]; drops: [string, number, number, Tier][]; boss?: boolean; xp?: number; /** got loose: nobody fights it, you catch it. See happenings.ts */ loose?: string; /** built on this creature, in other colours and another size: see COUSINS in beasts.ts */ like?: string; /** the big move it gives away beforehand: the shape on the ground, after how many ordinary blows, and how many beats of warning */ tell?: Tell }
export type Shape = 'line'|'plus'|'ring'|'square'|'cross'|'checker'|'wing'|'halo';
/** a big move. `alt` is a second one of its own, done every other time; `more` follows straight on from it */
export interface Tell { shape: Shape; every: number; beats: number; name: string; tip: string; alt?: {shape: Shape; more?: Shape; name: string; tip: string; then?: string} }
export type Tier = 'always'|'common'|'uncommon'|'rare'|'very rare';
/** Chance of each tier, rolled per drop line. */
export const TIER: Record<Tier, number> = {always: 1, common: 1/3, uncommon: 1/12, rare: 1/60, 'very rare': 1/400};
export const MOBS: Record<string, MobDef> = {};
const M = (d: MobDef) => { MOBS[d.id] = d; };
M({id:'cagerat',name:'Cage rat',level:1,hp:6,style:'melee',weak:'magic',max:1,acc:0,def:0,speed:5,range:1,respawn:12,look:'It has a better cell than you did.',coins:[0,0],drops:[]});
M({id:'paperbird',name:'Paper bird',level:1,hp:3,style:'melee',weak:'magic',max:1,acc:-60,def:0,speed:6,range:1,respawn:10,look:'Folded this morning. It has already learned to be annoyed.',coins:[0,0],drops:[]});
M({id:'dripling',name:'Dripling',level:5,hp:16,style:'magic',weak:'ranged',max:3,acc:3,def:3,speed:5,range:4,respawn:30,look:'A bit of the river that stayed behind. It misses the rest. Weak to ranged.',coins:[3,12],drops:[['mote',4,10,'always'],['raw_minnow',1,1,'common'],['kitestone',1,1,'uncommon'],['hum_quartz',1,1,'rare'],['starglass',1,1,'very rare']]});
M({id:'nibbler',name:'Nibbler',level:2,hp:8,style:'melee',weak:'melee',max:2,acc:1,def:1,speed:5,range:1,respawn:22,look:'Half mouse, half appetite. Weak to melee.',coins:[1,5],drops:[['barley',1,2,'always'],['twine',1,2,'common'],['kite_ribbon',1,1,'rare']]});
M({id:'chaffling',name:'Chaffling',level:4,hp:15,style:'melee',weak:'magic',max:3,acc:3,def:3,speed:5,range:1,respawn:26,look:'Straw that got ideas. Weak to magic.',coins:[3,10],drops:[['straw',1,2,'always'],['barley',2,5,'common'],['mote',5,12,'common'],['ruddle_helm',1,1,'uncommon'],['ruddle_mace',1,1,'uncommon'],['straw_heart',1,1,'very rare']]});
M({id:'crowkite',name:'Crowkite',level:7,hp:18,style:'ranged',weak:'melee',max:4,acc:6,def:4,speed:4,range:5,respawn:28,look:'A kite that ate a crow, or the reverse. It has to come down to peck you, and that is when it is weak to melee.',coins:[4,14],drops:[['feather',1,4,'always'],['ruddle_arrow',4,12,'common'],['ash_bow',1,1,'uncommon'],['kite_ribbon',1,1,'uncommon'],['strider_boots',1,1,'rare'],['starglass',1,1,'very rare']]});
M({id:'gloamling',name:'Gloamling',level:9,hp:20,style:'magic',weak:'ranged',max:4,acc:7,def:4,speed:5,range:5,respawn:28,look:'A shadow with nobody attached. Weak to ranged.',coins:[5,18],drops:[['gloam',1,1,'always'],['mote',8,24,'common'],['ember_mote',5,14,'uncommon'],['wind_staff',1,1,'uncommon'],['duskweave_head',1,1,'rare'],['starglass',1,1,'very rare']]});
M({id:'bramblehog',name:'Bramble hog',level:13,hp:34,style:'melee',weak:'magic',max:6,acc:10,def:9,speed:5,range:1,aggro:3,respawn:34,look:'Eighty kilos of hedge. Weak to magic.',coins:[8,26],drops:[['hide',1,2,'always'],['honeybulb',1,2,'common'],['greyvane_bar',1,1,'uncommon'],['greyvane_mace',1,1,'rare'],['harrier_head',1,1,'rare'],['starglass',1,1,'very rare']]});
M({id:'stoneback',name:'Stoneback',level:18,hp:48,style:'melee',weak:'melee',max:8,acc:15,def:15,speed:6,range:1,respawn:40,look:'You nearly sat on it. Weak to melee.',coins:[14,44],drops:[['greyvane_ore',1,3,'common'],['hum_quartz',1,1,'uncommon'],['cloudsalt',1,2,'uncommon'],['hush_ore',1,2,'uncommon'],['hush_sword',1,1,'rare'],['skyglass',1,1,'rare'],['starglass',1,1,'very rare']]});
M({id:'tatter',name:'Old Tatter',level:15,hp:104,style:'melee',weak:'magic',max:5,acc:9,def:5,speed:5,range:1,respawn:80,look:'He was put up to scare the crows. The crows moved out. He did not stop.',coins:[60,140],drops:[['straw',4,9,'always'],['greyvane_shield',1,1,'uncommon'],['kite_staff',1,1,'rare'],['straw_heart',1,1,'rare'],['starglass',1,1,'very rare']],boss:true});
M({id:'doorkeeper',name:'The Doorkeeper',level:16,hp:72,style:'magic',weak:'ranged',max:4,acc:8,def:6,speed:5,range:5,respawn:60,look:'A lock that learned to stand up. It has no face, only a keyhole.',coins:[80,160],drops:[],boss:true});

// five tougher cousins for the edges of the map: `like` is the creature they are built on
M({id:'wharfrat',like:'cagerat',name:'Wharf rat',level:3,hp:12,style:'melee',weak:'ranged',max:2,acc:2,def:1,speed:5,range:1,respawn:24,look:'It has a hat, a job and a grudge. Weak to ranged.',coins:[2,7],drops:[['twine',1,2,'always'],['raw_minnow',1,1,'common'],['dough',2,4,'uncommon'],['cloth_bolt',1,1,'rare'],['starglass',1,1,'very rare']]});
M({id:'galecrow',like:'crowkite',name:'Gale crow',level:20,hp:44,style:'ranged',weak:'melee',max:8,acc:17,def:13,speed:4,range:6,respawn:36,look:'It has the last breeze in Stillwind and it is not sharing. Weak to melee.',coins:[14,40],drops:[['feather',2,6,'always'],['greyvane_arrow',5,14,'common'],['windwort',1,2,'common'],['horn_bow',1,1,'uncommon'],['harrier_legs',1,1,'rare'],['skyglass',1,1,'rare'],['starglass',1,1,'very rare']]});
M({id:'thornback',like:'bramblehog',name:'Thornback hog',level:21,hp:58,style:'melee',weak:'ranged',max:9,acc:17,def:15,speed:5,range:1,aggro:3,respawn:38,look:'A bramble hog that somebody let get out of hand. Weak to ranged.',coins:[14,42],drops:[['hide',2,3,'always'],['honeybulb',1,3,'common'],['duskberry',1,3,'common'],['greyvane_bar',1,2,'uncommon'],['harrier_body',1,1,'rare'],['starglass',1,1,'very rare']]});
M({id:'mossback',like:'stoneback',name:'Mossback',level:26,hp:80,style:'melee',weak:'melee',max:11,acc:20,def:21,speed:6,range:1,respawn:46,look:'Two hundred years of sitting still. You are what happened next. Weak to melee.',coins:[24,70],drops:[['hush_ore',1,3,'common'],['starmoss',1,1,'uncommon'],['skyglass',1,1,'uncommon'],['hush_mace',1,1,'rare'],['hush_shield',1,1,'rare'],['starglass',1,1,'very rare']]});
M({id:'longshade',like:'gloamling',name:'Long shadow',level:30,hp:74,style:'magic',weak:'ranged',max:12,acc:24,def:18,speed:5,range:6,aggro:4,respawn:46,look:'It is longer than whatever is making it. Nothing is making it. Weak to ranged.',coins:[26,80],drops:[['gloam',2,4,'common'],['ember_mote',12,30,'common'],['cloudsalt',1,2,'uncommon'],['duskweave_body',1,1,'rare'],['kite_staff',1,1,'rare'],['starglass',1,1,'very rare']]});

const TELLS: Record<string, Tell> = {
  galecrow: {shape: 'line', every: 3, beats: 3, name: 'folds its wings to dive', tip: 'Step sideways out of its line.', alt: {shape: 'wing', name: 'throws both wings wide', tip: 'Step back. Sideways is all wing.'}}, thornback: {shape: 'line', every: 3, beats: 3, name: 'paws the ground', tip: 'Step sideways. It is even worse at corners.', alt: {shape: 'line', more: 'line', name: 'paws the ground with both feet', tip: 'Step sideways. Then watch it turn round.', then: 'It is coming back! Step sideways again.'}},
  mossback: {shape: 'ring', every: 3, beats: 4, name: 'rears up', tip: 'Step back before it comes down.', alt: {shape: 'ring', more: 'halo', name: 'rears up, and the ground hums', tip: 'Step back. Then get ready to step in.', then: 'The shake is spreading! Step back in close.'}}, longshade: {shape: 'plus', every: 3, beats: 4, name: 'pours itself into your shadow', tip: 'Leave your shadow behind: two steps.', alt: {shape: 'square', name: 'spreads out flat all round you', tip: 'Run right out of it: two steps, any way.'}},
  crowkite: {shape: 'line', every: 4, beats: 3, name: 'folds its wings to dive', tip: 'Step sideways out of its line.'}, gloamling: {shape: 'plus', every: 4, beats: 4, name: 'pours itself into your shadow', tip: 'Leave your shadow behind: two steps.'},
  bramblehog: {shape: 'line', every: 4, beats: 3, name: 'paws the ground', tip: 'Step sideways. It is not good at corners.'}, stoneback: {shape: 'ring', every: 3, beats: 4, name: 'rears up', tip: 'Step back before it comes down.'},
  tatter: {shape: 'square', every: 3, beats: 4, name: 'lifts his rake', tip: 'Get off the red squares.'}, doorkeeper: {shape: 'cross', every: 3, beats: 4, name: 'feels its keyhole glow', tip: 'Get off the red squares.'}};
for (const k in TELLS) MOBS[k].tell = TELLS[k];
/** what each kind of weapon is good at, apart from hitting things */
export const QUIRK: Record<string, [name: string, text: string]> = {sword: ['Riposte', 'When something misses you, your next blow cannot miss.'], mace: ['Stagger', 'Half your heaviest hits ring its bell, and it loses its turn finding out which way is up.'], bow: ['First arrow', 'The first arrow into an unhurt enemy hits half as hard again.'], staff: ['Weather', 'Gust shoves, Needlewind finds gaps, Hailburst slows, Thunderclap stuns.'], axe: ['Bite', 'Hits wood and straw nearly half as hard again. It has a history with both.'], pick: ['Crack', 'Hits stone nearly half as hard again. The stone knows why.'], fists: ['Nothing up your sleeve', 'Fast, free, and always with you.']};
// ------------------------------------------------------------------ making things
export interface Recipe { id: string; station: string; out: string; n?: number; use: [string, number][]; skill: Skill; level: number; xp: number; burn?: number; group?: string }
export const RECIPES: Recipe[] = [];
const R = (station: string, skill: Skill, out: string, level: number, xp: number, use: string, n = 1, burn?: number) => RECIPES.push({id: out, station, out, n, skill, level, xp, burn, use: use.split(',').map(u => { const [i, k] = u.split('*'); return [i, +(k || 1)] as [string, number]; })});
R('furnace','smithing','ruddle_bar',1,14,'ruddle_ore*2'); R('furnace','smithing','greyvane_bar',8,34,'greyvane_ore*2'); R('furnace','smithing','hush_bar',16,62,'hush_ore*2');
([['ruddle',1],['greyvane',8],['hush',18]] as [string, number][]).forEach(([m, L]) => { const k = unitXp(L) * 1.7;
  ([['sword',0,1],['arrow',1,1],['axe',2,1],['pick',2,1],['mace',3,2],['helm',3,1],['shield',4,2],['greaves',5,2],['plate',6,3]] as [string, number, number][]).forEach(([p, d, bars]) =>
    R('anvil','smithing',m+'_'+p, L + d, Math.round(k * bars), m+'_bar*'+bars + (p === 'arrow' ? ',beam_log' : ''), p === 'arrow' ? 15 : 1)); });
R('anvil','smithing','gale_rod',9,60,'greyvane_bar,gale_log,twine*2');
([['sprat',1],['minnow',1],['herring',4],['skate',10],['eel',15],['pike',20],['moonfin',24]] as [string, number][]).forEach(([f, l]) => R('cook','cooking',f,l,Math.round(unitXp(l) * 1.4),'raw_'+f,1,.42));
R('cook','cooking','bread',1,13,'flour',1,.35); R('cook','cooking','dough',1,4,'flour',6,0); R('cook','cooking','broth',6,28,'nettle*2,bellmint',1,.35);
R('cook','cooking','peartart',7,30,'stillpear*2,flour',1,.3); R('cook','cooking','honeycake',12,44,'honeybulb,flour',1,.35); R('cook','cooking','duskwine',14,46,'duskberry*2',1,.25); R('cook','cooking','skypie',18,74,'raw_skate,flour,cloudsalt',1,.35);
R('mill','cooking','flour',1,3,'barley*2');
([['twig_charm',1,'beam_log,twine'],['nettle_charm',4,'nettle*2,twine'],['kitestone_charm',7,'kitestone,twine*2'],['honey_charm',10,'honeybulb*2,kitestone,twine*2'],['hum_charm',13,'hum_quartz,twine*3'],['salt_charm',17,'cloudsalt*2,windwort,twine*3'],['lily_charm',21,'sorrowlily*2,hum_quartz,twine*3'],['sky_charm',24,'skyglass,starmoss,twine*4']] as [string, number, string][]).forEach(([o, l, u]) => R('loom','binding',o,l,Math.round(unitXp(l) * 2),u));
// clothes, bows and staffs: what the good trees, bolts of cloth, bristles, gloam dust and walking straw are for
([['larkhide_head',2,'cloth_bolt,hide'],['ash_bow',3,'gale_log,twine*2'],['larkhide_legs',4,'cloth_bolt,hide*2'],['larkhide_body',5,'cloth_bolt,hide*3'],['kiteweave_head',2,'cloth_bolt,feather*2'],['kiteweave_legs',4,'cloth_bolt,feather*4'],['kiteweave_body',5,'cloth_bolt*2,feather*4'],
  ['wool_cape',3,'cloth_bolt,twine*2'],['sway_bow',8,'sway_log*3,twine*3'],['strider_boots',11,'landing_boots,straw*12,twine*2'],['hook_arrow',7,'ruddle_arrow*15,twine*2,hide'],['gloam_arrow',14,'greyvane_arrow*15,gloam*2'],['kite_staff',12,'gale_log*2,kitestone*4,twine*2'],['harrier_head',13,'cloth_bolt,hide*3,windwort'],['harrier_legs',14,'cloth_bolt,hide*5,windwort'],['harrier_body',15,'cloth_bolt*2,hide*6,windwort*2'],
  ['duskweave_head',13,'cloth_bolt,gloam*3,duskberry'],['duskweave_legs',14,'cloth_bolt,gloam*5,duskberry'],['duskweave_body',15,'cloth_bolt*2,gloam*6,duskberry*2'],['horn_bow',16,'horn_log*3,hide,twine*4'],['patch_cape',12,'cloth_bolt*3,twine*3'],['copper_bow',20,'copper_log*4,hide*2,twine*5'],['sky_staff',25,'sky_log*3,skyglass,gloam*4'],['thunder_bow',26,'thunder_log*4,hide*3,twine*6']] as [string, number, string][])
  .forEach(([o, l, u]) => /_arrow$/.test(o) ? R('loom','binding',o,l,Math.round(unitXp(l) * 1.8),u,15) : R('loom','binding',o,l,Math.round(unitXp(l) * (1.1 + u.split(',').reduce((a, x) => a + +(x.split('*')[1] || 1), 0) * .32)),u));
/** so that a long list opens at the useful part */
for (const r of RECIPES) r.group = r.station === 'anvil' ? (r.out.startsWith('ruddle') ? 'Ruddle' : r.out.startsWith('hush') ? 'Hushmetal' : 'Greyvane') : r.station === 'loom' ? (/charm$/.test(r.out) ? 'Charms' : /bow$|staff$|arrow$/.test(r.out) ? 'Bows, staffs' : 'Clothes') : r.station === 'cook' ? (r.use[0][0].startsWith('raw_') && r.out !== 'skypie' ? 'Fish' : 'Other food') : '';
export const STATION: Record<string, {title: string; verb: string}> = {furnace:{title:'Furnace',verb:'Smelt'},anvil:{title:'Anvil',verb:'Forge'},cook:{title:'Hearth',verb:'Cook'},loom:{title:'Binding loom',verb:'Bind'},mill:{title:'Millstone',verb:'Grind'}};

// ------------------------------------------------------------------ spells
export interface Spell { id: string; name: string; level: number; cost: number; kind: 'attack'|'heal'|'home'|'speed'|'fetch'|'warm'|'listen'; max?: number; xp: number; desc: string; c: string; icon: string }
export const SPELLS: Spell[] = [
  {id:'gust',name:'Gust',level:1,cost:1,kind:'attack',max:3,xp:3,desc:'A rude shove of air.',c:'#bfeef2',icon:'gust'},
  {id:'needle',name:'Needlewind',level:7,cost:2,kind:'attack',max:6,xp:6,desc:'A draught with a grudge.',c:'#8fd8a8',icon:'needle'},
  {id:'hail',name:'Hailburst',level:14,cost:3,kind:'attack',max:10,xp:11,desc:'Weather, aimed.',c:'#9fc0f2',icon:'hail'},
  {id:'thunder',name:'Thunderclap',level:22,cost:4,kind:'attack',max:15,xp:18,desc:'The loudest way to win an argument.',c:'#ffe27a',icon:'thunder'},
  {id:'home',name:'Homeward',level:3,cost:5,kind:'home',xp:20,desc:'Carries you to the Lantern Stone.',c:'#ffc35a',icon:'home'},
  {id:'mend',name:'Mending Breeze',level:10,cost:8,kind:'heal',xp:30,desc:'Heals 12. Smells of clean washing.',c:'#a8e07a',icon:'mend'},
  {id:'fleet',name:'Tailwind',level:5,cost:6,kind:'speed',xp:24,desc:'Your next six blows come much quicker.',c:'#d8f0a0',icon:'fleet'},
  {id:'fetch',name:'Come Here',level:8,cost:3,kind:'fetch',xp:18,desc:'Whatever is lying about nearby blows into your bag.',c:'#bfeef2',icon:'fetch'},
  {id:'warm',name:'Warm Hands',level:12,cost:4,kind:'warm',xp:22,desc:'Cooks one raw thing where you stand. It never burns.',c:'#ffb45a',icon:'warm'},
  {id:'listen',name:'Listening Wind',level:5,cost:4,kind:'listen',xp:24,desc:'Leans toward the nearest thing that nobody has told you about.',c:'#c9b8ff',icon:'listen'},
];

// ------------------------------------------------------------------ shops
/** `art` is the picture on the map and over the door; `sells` is the one-line answer to "what is in there?" */
export const SHOPS: Record<string, {name: string; art: string; sells: string; stock: string[]}> = {
  general:{name:'Hask’s Honest Goods',art:'bag',sells:'A bit of everything',stock:['twine','dough','mote','landing_boots','wool_cape','twig_charm','line_rod','bread','star_fragment','wind_staff']},
  tools:{name:'Tooke’s Tools',art:'axe',sells:'Axes, pickaxes and rods',stock:['worn_axe','worn_pick','ruddle_axe','ruddle_pick','kite_rod','greyvane_axe','greyvane_pick','twine']},
  smith:{name:'Tuck’s Smithy',art:'sword',sells:'Swords, maces and metal armour',stock:['ruddle_ore','ruddle_bar','ruddle_sword','ruddle_mace','ruddle_helm','ruddle_plate','ruddle_greaves','ruddle_shield','greyvane_sword','greyvane_mace','greyvane_shield']},
  food:{name:'Crumb’s Stall',art:'bread',sells:'Hot food',stock:['bread','minnow','herring','broth','flour','raw_minnow']},
  clothes:{name:'Stitch and Sons (no Sons)',art:'shirt',sells:'Light armour, robes and boots',stock:['larkhide_head','larkhide_body','larkhide_legs','kiteweave_head','kiteweave_body','kiteweave_legs','landing_boots','strider_boots','wool_cape','harrier_body','duskweave_body']},
  bows:{name:'The Long Shot',art:'bow',sells:'Bows, arrows and hide',stock:['ash_bow','horn_bow','ruddle_arrow','greyvane_arrow','larkhide_head','larkhide_body','larkhide_legs','harrier_head','harrier_legs']},
  magic:{name:'Mote and Candle',art:'star',sells:'Staffs, motes and robes',stock:['mote','ember_mote','wind_staff','kite_staff','kiteweave_head','kiteweave_body','kiteweave_legs','duskweave_head','duskweave_legs']},
  veg:{name:'Barrow’s Barrow',art:'carrot',sells:'Things from the ground',stock:['carrot','barley','flour','honeybulb','duskberry','twine']},
  cloth:{name:'Weft’s Cloth',art:'cloth',sells:'Cloth, capes and twine',stock:['cloth_bolt','twine','wool_cape','drown_cape','landing_boots','larkhide_head','kiteweave_head']},
  fish:{name:'Low Tide Fish',art:'fish',sells:'Raw fish, rods and bait',stock:['whelks','raw_minnow','raw_herring','herring','dough','feather','line_rod','kite_rod']},
  cart:{name:'Anything, Once',art:'bag',sells:'Different every day. Gone by dark',stock:['patch_cape','night_cape','poppy_cape','skypie','duskwine','honeycake','eel','cloudsalt','hum_quartz','starmoss','feather','windwort','hush_ore','greyvane_arrow','thunder_log','gale_rod']},
  armour:{name:'Dent and Daughters',art:'helm',sells:'Helmets, shields and heavy armour',stock:['ruddle_helm','ruddle_plate','ruddle_greaves','ruddle_shield','greyvane_helm','greyvane_plate','greyvane_greaves','greyvane_shield','hush_helm','hush_shield']},
  ship:{name:'The Becalmed Ship',art:'mug',sells:'Supper, stories and duskwine',stock:['hardtack','duskwine','broth','honeycake','skate','bread','eel']},
  pie:{name:'Suet’s Pies',art:'pie',sells:'Pies, hot or thereabouts',stock:['daypie','skypie','honeycake','bread','flour','raw_skate']},
  flower:{name:'Bloom’s Blooms',art:'flower',sells:'Herbs, flowers, one wasp',stock:['bellmint','nettle','windwort','sorrowlily','honeybulb','duskberry']},
  rope:{name:'The Loose End',art:'rope',sells:'Twine, rods and feathers',stock:['twine','line_rod','kite_rod','feather','cloth_bolt','straw']},
  smoke:{name:'Brine’s Smokery',art:'fish',sells:'Smoked and raw fish',stock:['smokecheese','herring','skate','raw_minnow','raw_herring','raw_skate']},
  foundry:{name:'Cinder Yard',art:'bar',sells:'Ore, bars and maces',stock:['ruddle_ore','ruddle_bar','greyvane_ore','greyvane_bar','greyvane_mace','hush_ore']},
  bakery:{name:'The Second Oven',art:'bread',sells:'Bread, cakes and flour',stock:['starbun','bread','honeycake','flour','barley']},
  gems:{name:'The Bright Tray',art:'gem',sells:'Stones and charms',stock:['kitestone','hum_quartz','twig_charm','nettle_charm','kitestone_charm','honey_charm']},
};
// ------------------------------------------------------------------ pockets
/** Whose pockets can be picked, and what is in them. `hurt` is what being caught costs you. */
export interface Mark { name: string; level: number; coins: [number, number]; loot: [string, number, number][]; hurt: number; shout: string[] }
export const MARKS: Record<string, Mark> = {
  villager:{name:'Villagers',level:1,coins:[1,3],loot:[['twine',1,.08],['bread',1,.04]],hurt:1,shout:['Oi! Hands!','That is MY pocket!','I felt that!']},
  farmhand:{name:'Farm and craft folk',level:6,coins:[2,5],loot:[['barley',2,.15],['dough',2,.08]],hurt:2,shout:['Get off, you magpie!','I have a pitchfork, you know!']},
  trader:{name:'Shopkeepers and traders',level:12,coins:[6,13],loot:[['mote',3,.1],['cloth_bolt',1,.03]],hurt:2,shout:['THIEF! Politely, but THIEF!','We are CLOSED!']},
  scholar:{name:'Scholars and clerks',level:18,coins:[10,20],loot:[['mote',6,.15],['hum_quartz',1,.02]],hurt:3,shout:['I counted those!','How dare you, statistically!']},
  warden:{name:'The Watch',level:24,coins:[16,32],loot:[['greyvane_bar',1,.06],['kitestone',1,.05]],hurt:4,shout:['You picked the WRONG pocket.','Oh, that is brave.']},
};
/** beats spent seeing stars after being caught */
export const STUN = 8;
/** The general store takes anything, for a little less. Everybody else only wants what belongs in their shop, and pays properly for it */
export const SELL_RATE = .55, GENERAL_RATE = .4;
/** Shops know what their materials turn into. Buying everything, making something and selling it must never pay: only gathering does.
 *  So any material that would pay is marked up until it does not, with room to spare for a shopkeeper who likes you. */
export const MARKUP: Record<string, number> = {};
{ const base = new Set(Object.values(SHOPS).flatMap(s => s.stock)), price = (i: string) => base.has(i) ? ITEMS[i].value! * (MARKUP[i] || 1) : Infinity;
  for (let round = 0, again = true; again && round < 200; round++) { again = false; const cost: Record<string, number> = {}, from: Record<string, string[]> = {}; for (const i of base) { cost[i] = price(i); from[i] = [i]; }
    for (let k = 0; k < 5; k++) for (const r of RECIPES) { const c = r.use.reduce((a, [i, n]) => a + (cost[i] ?? Infinity) * n, 0) / (r.n || 1); if (c < (cost[r.out] ?? Infinity)) { cost[r.out] = c; from[r.out] = r.use.flatMap(([i]) => from[i]); } }
    for (const r of RECIPES) { const c = r.use.reduce((a, [i, n]) => a + (cost[i] ?? Infinity) * n, 0); if (c < Math.floor(ITEMS[r.out].value! * SELL_RATE) * (r.n || 1) * 1.22) { again = true; /* the dearest part goes up, so string stays cheap */ const top = r.use.reduce((a, b) => cost[a[0]] * a[1] >= cost[b[0]] * b[1] ? a : b)[0], parts = [...new Set(from[top])], most = Math.max(...parts.map(price)); for (const i of parts) if (price(i) >= most * .5) MARKUP[i] = (MARKUP[i] || 1) * 1.05; } } } }
const METAL = /^(ruddle|greyvane|hush)_/, WANTS: Record<string, (i: Item) => boolean> = {
  tools: i => !!i.tool || i.shape === 'log' || i.id === 'twine', smith: i => ['ore', 'bar'].includes(i.shape) && i.id !== 'star_fragment' || METAL.test(i.id) && !['arrow', 'axe', 'pick'].includes(i.shape) || i.shape === 'sword' || i.id === 'miner_lamp',
  food: i => !!i.food || ['flour', 'dough', 'barley'].includes(i.id), clothes: i => ['cape', 'boots', 'cap', 'jerkin', 'robe', 'wizhat'].includes(i.shape) || /^(larkhide|harrier|kiteweave|duskweave)_/.test(i.id) || ['cloth_bolt', 'hide', 'twine', 'feather'].includes(i.id),
  bows: i => ['bow', 'arrow', 'feather', 'log'].includes(i.shape) || /^(larkhide|harrier)_/.test(i.id), magic: i => ['staff', 'mote', 'wizhat', 'robe', 'star'].includes(i.shape) || /^(kiteweave|duskweave)_/.test(i.id) || ['starmoss', 'star_fragment', 'hum_quartz'].includes(i.id),
  veg: i => ['herb', 'bulb', 'berry', 'grain'].includes(i.shape) || i.id === 'flour', cloth: i => ['cloth_bolt', 'twine', 'kite_ribbon', 'feather', 'hide'].includes(i.id) || ['cape', 'boots', 'cap', 'jerkin', 'robe'].includes(i.shape), fish: i => ['fish', 'cooked', 'rod', 'feather'].includes(i.shape), gems: i => ['gem', 'charm'].includes(i.shape) || i.id === 'star_fragment', cart: () => false,
  armour: i => METAL.test(i.id) && !['arrow', 'axe', 'pick', 'sword'].includes(i.shape), ship: i => !!i.food || i.id === 'duskberry', pie: i => !!i.food || ['flour', 'cloudsalt', 'raw_skate'].includes(i.id), flower: i => ['herb', 'bulb', 'berry'].includes(i.shape), rope: i => ['twine', 'cloth_bolt', 'feather', 'straw', 'kite_ribbon', 'hide'].includes(i.id) || i.shape === 'rod', smoke: i => ['fish', 'cooked'].includes(i.shape) || i.shape === 'log', foundry: i => ['ore', 'bar'].includes(i.shape) && i.id !== 'star_fragment' || i.shape === 'mace', bakery: i => ['flour', 'dough', 'barley', 'bread', 'honeycake', 'honeybulb'].includes(i.id),
};
export const wants = (shop: string, id: string) => !ITEMS[id].key && (shop === 'general' || SHOPS[shop].stock.includes(id) || !!WANTS[shop]?.(ITEMS[id]));
/** who would rather have this than the general store: for the line that turns you away */
export const buyerOf = (id: string) => Object.keys(SHOPS).find(k => k !== 'general' && k !== 'cart' && wants(k, id)) || 'general';
export const recipesAt = (s: string) => RECIPES.filter(r => r.station === s);
/** what a tap on something does, in words: “Chop whitebeam”, “Forge at the anvil” */
export const doing = (d: ObjDef) => d.kind === 'look' || d.verb === 'Look' ? 'Look at ' + d.name.toLowerCase() : /^(cook|furnace|anvil|loom|mill)$/.test(d.station || '') ? `${d.verb} at the ${d.name.toLowerCase()}` : d.verb === 'Trade' ? `Trade at the ${d.name.toLowerCase()}` : `${d.verb || 'Use'} ${d.name.toLowerCase()}`;
