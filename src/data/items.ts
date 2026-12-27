/** Every item in the game. `shape` + colours are used to draw its icon. */
import type {Skill} from '../sim/xp';
export type Style = 'melee'|'ranged'|'magic';
export type Slot = 'head'|'body'|'legs'|'feet'|'cape'|'weapon'|'shield'|'charm'|'quiver';
export interface Equip { slot: Slot; acc?: number; pow?: number; style?: Style; speed?: number; range?: number; vm?: number; vr?: number; vg?: number; heal?: number }
export interface Item { id: string; name: string; shape: string; c: string[]; value: number; desc: string; stack?: boolean; food?: number; eq?: Equip; need?: Partial<Record<Skill,number>>; tool?: {kind:'axe'|'pick'|'rod'; tier: number}; key?: boolean; poison?: number; /** staffs: the kind of mote it burns */ fuel?: string; /** what a good meal does besides healing: energy at once, or a lift for a number of beats */ perk?: Perk }
export interface Perk { text: string; acc?: number; pow?: number; arm?: number; /** glints turn up twice as often */ luck?: boolean; ticks?: number }
export const ITEMS: Record<string, Item> = {};
export const I = (id: string, name: string, shape: string, c: string, value: number, desc: string, x: Partial<Item> = {}) => { ITEMS[id] = {id, name, shape, c: c.split(' '), value, desc, ...x}; };
const st = {stack: true};

// ---- metals, weapons, armour (three Windreach tiers)
/** every piece says something of its own. Hushmetal eats sound: it says so in ten ways */
const PIECE: Record<string, Record<string, string>> = {
  bar: {ruddle: 'Ready for the anvil. There is a small thumbprint in one corner. Bram says it was there when he got it.', greyvane: 'Put it down and it turns to face the wind. It faces south.', hush: 'You put it down. You are fairly sure you put it down.'},
  sword: {ruddle: 'Quick and honest. When something misses you, it answers. Goes orange if you forget to oil it.', greyvane: 'Lay it on a table and it comes round to face the Water Gate. Best not to sit at that end.', hush: 'It does not ring. People look down, and are surprised.'},
  mace: {ruddle: 'Slow. Bram made the first one by dropping it, and people kept asking for more.', greyvane: 'All the weight is at one end. Hilda has asked, politely, to be hit with it.', hush: 'The loudest thing about it is the other person.'},
  helm: {ruddle: 'There is a name inside, scratched out, and a better name, scratched out, and “MINE”.', greyvane: 'One dent, dead centre. Dame Hilda puts it in herself, so that you need not worry about the first.', hush: 'Inside it you can hear yourself blink.'},
  plate: {ruddle: 'Hollis wanted the drain cover back. This is what became of the drain cover.', greyvane: 'Polished until it shows you yourself. The Watch use theirs for shaving.', hush: 'You could fall down a flight of stairs in this and wake nobody.'},
  greaves: {ruddle: 'They clank when you sneak. Dobbs wore a pair on the wall for a week, and Brisk challenged him nightly.', greyvane: 'Stand still in them and they turn, a little, to face where the wind was.', hush: 'You will keep checking that you are walking.'},
  shield: {ruddle: 'Hilda says it is for hitting with. Brock says it is for hiding behind. It has dents from both.', greyvane: 'Somebody has scratched “THIS WAY OUT” on the back.', hush: 'Things hit it, and you have to look to find out.'},
  axe: {ruddle: 'Gunnel has a name for this one. He will not tell you, in case you use it up.', greyvane: 'It finds the grain by itself. Gunnel calls this one Deirdre, and only sells her to people with kind hands.', hush: 'The tree does not hear it coming. Afterwards it is quiet for some time, in a pointed way.'},
  pick: {ruddle: 'Pointed at both ends. Dorrit calls hers Griselda, and will not say why there are two.', greyvane: 'Dorrit says it listens. She has to take its word for what it hears.', hush: 'Swing it, and the only sound is the rock changing its mind.'},
  arrow: {ruddle: 'Red, so that you can find them again. Three in five come back. Tamar wants to know about the other two.', greyvane: 'Flies straighter than you did. It keeps its nose to the west wind, which is not there.', hush: 'Nobody hears it leave. You only know that you have shot it because it is gone.'}};
const METALS: [string,string,string,number,number][] = [['ruddle','Ruddle','#d98244 #f3ab6d',1,1],['greyvane','Greyvane','#8fa3ad #cfdde2',8,2],['hush','Hushmetal','#3d4488 #e4e4fa',18,3]];
for (const [m, M, c, lvl, t] of METALS) {
  const v = [0, 1, 3.2, 9][t], might = lvl > 1 ? {might: lvl} : {}, guard = lvl > 1 ? {guard: lvl} : {};
  I(m+'_ore', M+' ore', 'ore', c, 6*v|0, {ruddle:'Rusty red and soft. You can tell which mugs at the inn are Dorrit’s.',greyvane:'Hang a bit on a string and it turns south, slowly, as if somebody had said its name.',hush:'Tap it. Nothing. Dorrit keeps a lump under her pillow, for the humming.'}[m]);
  I(m+'_bar', M+' bar', 'bar', c, 15*v|0, PIECE.bar[m]);
  I(m+'_sword', M+' sword', 'sword', c, 32*v|0, PIECE.sword[m], {need: might, eq:{slot:'weapon',style:'melee',speed:4,range:1,acc:[0,4,9,16][t],pow:[0,4,8,14][t]}});
  I(m+'_mace', M+' mace', 'mace', c, 36*v|0, PIECE.mace[m], {need: might, eq:{slot:'weapon',style:'melee',speed:5,range:1,acc:[0,2,6,12][t],pow:[0,7,12,20][t]}});
  I(m+'_helm', M+' helm', 'helm', c, 24*v|0, PIECE.helm[m], {need: guard, eq:{slot:'head',vm:[0,2,4,7][t],vr:[0,2,4,7][t],vg:0}});
  I(m+'_plate', M+' plate', 'plate', c, 60*v|0, PIECE.plate[m], {need: guard, eq:{slot:'body',vm:[0,5,9,15][t],vr:[0,5,9,14][t],vg:-1}});
  I(m+'_greaves', M+' greaves', 'legs', c, 42*v|0, PIECE.greaves[m], {need: guard, eq:{slot:'legs',vm:[0,3,6,10][t],vr:[0,3,6,10][t],vg:0}});
  I(m+'_shield', M+' shield', 'shield', c, 36*v|0, PIECE.shield[m], {need: guard, eq:{slot:'shield',vm:[0,4,7,12][t],vr:[0,4,7,12][t],vg:1}});
  I(m+'_axe', M+' axe', 'axe', c, 28*v|0, PIECE.axe[m], {need:{woodcutting:[0,3,8,18][t]}, tool:{kind:'axe',tier:t}, eq:{slot:'weapon',style:'melee',speed:5,range:1,acc:2*t,pow:2*t+1}});
  I(m+'_pick', M+' pickaxe', 'pick', c, 28*v|0, PIECE.pick[m], {need:{mining:[0,3,8,18][t]}, tool:{kind:'pick',tier:t}, eq:{slot:'weapon',style:'melee',speed:5,range:1,acc:2*t,pow:2*t+1}});
  I(m+'_arrow', M+' arrow', 'arrow', c, Math.max(2,2*v|0), PIECE.arrow[m], {...st, need: lvl > 1 ? {aim: lvl} : {}, eq:{slot:'quiver',pow:[0,2,5,9][t]}});
}
I('worn_axe','Worn axe','axe','#9b8a78 #c2b4a2',4,'Older than you. Then again, you cannot be sure. “ASH, DO NOT LEND” is burnt into the handle.',{tool:{kind:'axe',tier:0},eq:{slot:'weapon',style:'melee',speed:5,range:1,acc:0,pow:1}});
I('worn_pick','Worn pickaxe','pick','#9b8a78 #c2b4a2',4,'The handle has a groove in it for a thumb. It is not your thumb. It nearly is.',{tool:{kind:'pick',tier:0},eq:{slot:'weapon',style:'melee',speed:5,range:1,acc:0,pow:1}});
I('line_rod','Line rod','rod','#b27a44 #e2694a',6,'Wick says that a bad fisherman blames this one, and a good one says sorry to it.',{tool:{kind:'rod',tier:0}});
I('kite_rod','Kite rod','rod','#a86b38 #4f9fb5',30,'The kite carries the hook out to the clouds. Wick ties the knots himself, and hums while he does it.',{tool:{kind:'rod',tier:1}});
I('gale_rod','Gale rod','rod','#6d4426 #e8a93a',160,'Braced with greyvane. The last man to hook a gale pike without one was seen passing over the Heath.',{tool:{kind:'rod',tier:2},need:{fishing:8}});
I('council_blade','Cradle blade','sword','#77848f #cfd9e0',8,'Council property. There is a tag: RETURN BY FRIDAY. It does not say which.',{eq:{slot:'weapon',style:'melee',speed:4,range:1,acc:3,pow:3}});
I('nobody_blade','Nobody’s Blade','sword','#8fd0d6 #e6ffff',900,'Forty years late. It fits your hand exactly.',{eq:{slot:'weapon',style:'melee',speed:4,range:1,acc:11,pow:9}});
// ---- ranged and magic
I('ash_bow','Ash bow','bow','#c89a5a #efe0b8',40,'It creaks just before you let go, like Nock clearing her throat.',{eq:{slot:'weapon',style:'ranged',speed:4,range:6,acc:4,pow:3}});
I('sway_bow','Swaybough bow','bow','#9dbb62 #efe0b8',150,'The tree bowed to somebody for eighty years. You will do, for now.',{need:{aim:3},eq:{slot:'weapon',style:'ranged',speed:4,range:7,acc:9,pow:6}});
I('horn_bow','Hornbeam bow','bow','#7d5b3c #efe0b8',340,'Pulls like a door with somebody on the other side.',{need:{aim:14},eq:{slot:'weapon',style:'ranged',speed:4,range:7,acc:13,pow:10}});
I('copper_bow','Copperleaf bow','bow','#a4532f #ffd9a0',560,'The string sings a little flat. It was in tune until the Still Night, and so was the chapel bell.',{need:{aim:19},eq:{slot:'weapon',style:'ranged',speed:4,range:7,acc:17,pow:12}});
I('thunder_bow','Thunder bow','bow','#4e4640 #ffe27a',980,'You hear it a moment after you see it. Tamar shot one indoors, once. That is why the shop has a skylight.',{need:{aim:25},eq:{slot:'weapon',style:'ranged',speed:4,range:8,acc:20,pow:15}});
I('sky_staff','Skyroot staff','staff','#4f7f86 #bff4ff',1100,'Let go, and it falls up. Hold on to it.',{need:{spellcraft:24},eq:{slot:'weapon',style:'magic',speed:5,range:7,acc:18,pow:13},fuel:'ember_mote'});
I('wind_staff','Windfall staff','staff','#8a5a32 #9fe0e8',44,'A branch that fell on a wizard. He took it as a sign.',{eq:{slot:'weapon',style:'magic',speed:5,range:6,acc:4,pow:2},fuel:'mote'});
I('kite_staff','Kitestone staff','staff','#6d4426 #ffb84a',300,'It hums the same four tunes as the bridge, then leaves room for another.',{need:{spellcraft:10},eq:{slot:'weapon',style:'magic',speed:5,range:6,acc:10,pow:7},fuel:'ember_mote'});
I('mote','Air mote','mote','#9fe0e8 #ffffff',3,'A pinch of bottled breeze, from before. There is no more being made. The Windfall staff burns these.',st);
I('ember_mote','Ember mote','mote','#ff9a3a #ffe9a0',5,'Warm. Maggs thinks they all came off one fire. The Kitestone staff burns these.',st);
const soft = (p: string, P: string, c: string, lvl: number, sk: Skill, v: number, a: number[], shapes: string[], names: string[], d: string[]) => (['head','body','legs'] as Slot[]).forEach((slot, i) => {
  const k = [1,2.2,1.6][i], q = (n: number) => Math.round(n * k);
  I(p+'_'+slot, P+' '+names[i], shapes[i], c, v*k|0, d[i], {need: lvl > 1 ? {[sk]: lvl} : {}, eq:{slot, vm:q(a[0]), vr:q(a[1]), vg:q(a[2]), acc:lvl > 1 ? 2 : 1}});
});
soft('larkhide','Larkhide','#a9764a #e0b57e',1,'aim',18,[1,1.4,2],['cap','jerkin','legs'],['cap','jerkin','trousers'],['Soft as an ear. The larks on the Downs have been seen looking at it.', 'Perrin calls it practical. He says that the way other people say “rash”.', 'They give at the knee. Hollis has a pair for going down drains, and denies it.']);
soft('harrier','Harrier','#5f7a4a #c8d08a',12,'aim',95,[2.4,3,4],['cap','jerkin','legs'],['cap','jerkin','trousers'],['The brim is cut so that you see them first. A small hole at the front shows that it does not always work.', 'Sewn for the old Wall Watch, who were told to be seen and preferred not to be.', 'Eight pockets. You will find the eighth one next week.']);
soft('kiteweave','Kiteweave','#4f7fa8 #e8d9a8',1,'spellcraft',18,[.6,1.6,2],['wizhat','robe','legs'],['hat','robe','skirts'],['The point was once the nose of somebody’s kite. On clear days it still tries to go up.', 'Made of old kites. Turn back the hem and there is a child’s name in it, and a very bad drawing of a dog.', 'One panel has a name on it. Somebody unpicked it, and then sewed it back.']);
soft('duskweave','Duskweave','#5a4a86 #d7a9e8',12,'spellcraft',95,[1.4,3.4,4],['wizhat','robe','legs'],['hat','robe','skirts'],['Darker inside than it ought to be. Things you put in it are found, later, in a different order.', 'It has a pocket that is deeper than the robe.', 'They finish slightly after you do.']);
I('newcomer_tunic','Newcomer’s tunic','jerkin','#b9a988 #8f7f60',2,'Cut just as you drew it in the arrivals book. Posy has turned the collar. You did not ask her to.',{eq:{slot:'body',vm:1,vr:1,vg:1}});
I('landing_boots','Landing boots','boots','#7a5233 #c79a5c',14,'Thick soles, for people who arrive from above. There is a straw in the left one. There always is.',{eq:{slot:'feet',vm:1,vr:1,vg:1}});
I('strider_boots','Strider boots','boots','#4f6b3a #e0c070',140,'Somebody walked a very long way in these, and then walked back without them.',{eq:{slot:'feet',vm:3,vr:3,vg:3}});
I('wool_cape','Wool cape','cape','#a4532f #e8a93a',22,'Dramatic in a breeze. There is no breeze.',{eq:{slot:'cape',vm:1,vr:1,vg:1}});
I('patch_cape','Patchwork cape','cape','#3f8f86 #e2694a',160,'Seven people’s old coats. They all want them back.',{eq:{slot:'cape',vm:2,vr:2,vg:2}});
I('night_cape','Nightblue cape','cape','#2f3f8f #ffe08a',240,'The lining is the exact colour of the sky you fell from.',{eq:{slot:'cape',vm:1,vr:2,vg:4}});
I('drown_cape','Drownlands cape','cape','#1f5f8f #bfeaf2',2400,'Cut from a bolt that never gets shorter. Always slightly damp.',{eq:{slot:'cape',vm:4,vr:4,vg:5}});
I('poppy_cape','Poppy cape','cape','#d8342e #fff0d0',200,'Mabel’s gran wore one like it to weed in, so that people would know not to drive over her.',{eq:{slot:'cape',vm:3,vr:2,vg:1}});
I('miner_lamp','Lampcap','helm','#c79a45 #fff0b0',120,'Dorrit’s spare. The candle is real, so do not nod. She has nodded. Look at the brim.',{eq:{slot:'head',vm:4,vr:3,vg:3}});
I('forager_hood','Sorrel’s hood','cap','#6d9a3c #e9d4f5',120,'Smells of soup, and of somewhere else.',{eq:{slot:'head',vm:3,vr:4,vg:5}});
I('tatter_hat','Old Tatter’s hat','wizhat','#8d5f2f #dcae4c',160,'Still has some straw in it. The straw twitches.',{eq:{slot:'head',acc:3,pow:1,vm:4,vr:4,vg:4}});
// ---- charms (Binding)
/** what each charm does for you, besides its numbers. The rules are in sim/game.ts, wherever `wears` is asked */
export const POWER: Record<string, string> = {twig_charm: 'Your first blow in any fight always lands.', nettle_charm: 'Anything that hits you close up gets stung.', kitestone_charm: 'One spell in four costs no motes.', honey_charm: 'Mends you as you go.', hum_charm: 'Glints come more often, and wait for you longer.', salt_charm: 'The big blows, the ones you can dodge, hurt a third less.', lily_charm: 'When you are badly hurt, your blows mend you.', sky_charm: 'Rare things turn up a little more often.'};
const charm = (id: string, n: string, c: string, v: number, lvl: number, e: Partial<Equip>, d: string) => I(id, n, 'charm', c, v, d + ' ' + POWER[id], {need: lvl > 1 ? {binding: lvl} : {}, eq:{slot:'charm', ...e}});
charm('twig_charm','Twig charm','#8a5a32 #d8b27a',10,1,{vm:1,vr:1,vg:1},'Two sticks holding hands.');
charm('nettle_charm','Nettle charm','#5f9440 #b7df8a',24,4,{vm:3,vr:1,vg:1},'Hold it by the string. By the STRING.');
charm('kitestone_charm','Kitestone ward','#ffb84a #fff0c0',60,7,{vm:2,vr:3,vg:4},'It pulls upwards, very gently, like a child who has seen something.');
charm('honey_charm','Honeybulb charm','#e8b53a #fff0b0',90,10,{vm:3,vr:3,vg:3,heal:1},'Isolde wears gloves to sell it. The bees know her now.');
charm('hum_charm','Hum charm','#b48ae0 #f0dcff',170,13,{vm:4,vr:5,vg:7,acc:2},'It knows your name but will not say it.');
charm('salt_charm','Cloudsalt ward','#d6eef2 #ffffff',260,17,{vm:7,vr:7,vg:5,pow:1},'Lick it, and you remember a sea you have never been to.');
charm('lily_charm','Sorrow charm','#8fa0e8 #e6ecff',420,21,{vm:7,vr:7,vg:9,acc:3,heal:1},'It cries at night so you do not have to.');
charm('sky_charm','Skyglass ward','#6fd0e0 #ffffff',700,24,{vm:9,vr:9,vg:10,acc:4,pow:2},'Hold it up at noon, and there are stars in it.');
// ---- wood
const log = (id: string, n: string, c: string, v: number, d: string) => I(id, n, 'log', c, v, d);
log('beam_log','Whitebeam log','#a98a62 #f0dcb0',4,'The rolling pins, the ladders, the stocks and the stage are all made of this. So was the turnip cart.');
log('gale_log','Gale ash log','#8d6a48 #e0c394',8,'Straight grained and proud. It is the only wood that Tamsin apologises to.');
log('sway_log','Swaybough log','#8fa85a #e4efb4',14,'Bends as if it were bowing to you. It is polite to wait until it has finished.');
log('horn_log','Hornbeam log','#6d5038 #d2ac7c',18,'Ash blunted nine axes on the one tree. It is still there. He nods to it.');
log('copper_log','Copperleaf log','#a4532f #f0a86a',30,'Warm to the touch, even at midnight. The hens on Thimble’s roost all sit at one end.');
log('thunder_log','Thunder oak log','#4e4640 #c9b28a',46,'Struck nineteen times. It leans in, now, when it hears a storm. It has been leaning in for a while.');
log('sky_log','Skyroot log','#4f7f86 #bfe8e0',70,'Its roots grew up, and its leaves have never been seen. A staff of it weighs less than nothing.');
// ---- stones
I('kitestone','Kitestone','gem','#ffb84a #fff0c0',12,'Put it down gently. It takes a moment to make up its mind.');
I('hum_quartz','Hum quartz','gem','#b48ae0 #f0dcff',34,'Hold it to your ear. Somebody is muttering. It stops if you say “pardon?”');
I('cloudsalt','Cloudsalt','gem','#d6eef2 #ffffff',28,'What a cloud leaves in the pan. Almira has a jar of it, labelled “Tuesday, a.m.”');
I('skyglass','Skyglass','gem','#6fd0e0 #ffffff',110,'A window with no house. Willa has been offered it for a mirror, and asked for it to be taken away.');
// ---- plants
const herb = (id: string, n: string, sh: string, c: string, v: number, d: string, x: Partial<Item> = {}) => I(id, n, sh, c, v, d, x);
herb('bellmint','Bellmint','herb','#77ab4c #e9d4f5',4,'It rings when you pick it, one small clear note. Sorrel picks it in tune.');
herb('nettle','Stoutnettle','herb','#4f8038 #cfe07a',6,'Sorrel picks them bare-handed. The nettles let her.');
herb('honeybulb','Honeybulb','bulb','#e8b53a #fff0b0',10,'Sweet and sticky. Two bees will follow you home and wait outside. Heals 3.',{food:3});
herb('dreamparsley','Dream parsley','herb','#6fae8e #ffffff',9,'Smooth stems. Smells of a house you do not know.');
herb('liarparsley','Liar’s parsley','herb','#7fae5e #b05a8a',1,'Spotted stems. It is lying about being parsley.',{poison:6});
herb('duskberry','Duskberry','berry','#6a4a9a #a98ad8',14,'Purple to the bone. Kip had a purple tongue on the morning that the tart went missing. So did Reed.',{food:5});
herb('windwort','Windwort','herb','#8fc3c0 #ffffff',18,'It still grows leaning over, all one way, from a wind that has not blown since.');
herb('sorrowlily','Sorrow lily','bulb','#8fa0e8 #e6ecff',26,'People leave these on Number One’s stone. Nobody plants them there. They come up.');
herb('starmoss','Starmoss','herb','#4a5a8a #ffe9a0',40,'Glows where one of you once landed. Ferrow has a map of it that he folds up when you come in.');
I('twine','Vine twine','twine','#8fae4a #d8e39a',2,'Holds charms together, and most of Southbank. Twyla can tell whose knots they are by the smell.',st);
// ---- farm and kitchen
I('barley','Barley','grain','#e0b450 #f6dc8a',2,'Whiskery. Jory counts it. He says it counts him back.',st);
I('flour','Barley flour','sack','#e8dcc0 #ffffff',5,'It gets everywhere. Tamsin found some in a boiled egg.',st);
I('cloth_bolt','Bolt of cloth','sack','#a43b5a #f0c8a0',26,'Osric calls this colour “Embarrassed Plum”. It wants to be a sleeve.');
I('dough','Dough bait','bulb','#e6cfa0 #fff0d0',2,'Fish adore it. So does Pell. Wick keeps two pots, and only one of them has a lid.',st);
I('feather','Crowkite feather','feather','#3f4a5a #8fa3ad',4,'Half feather, half paper. If you hold it to the light there is some handwriting on it. It says “caw”.',st);
I('straw','Enchanted straw','grain','#dcae4c #fff0a0',6,'Still trying to walk off, uphill. Stuff it in your boots and let it.',st);
I('hide','Hog bristle','feather','#6d4a3a #b58a6a',9,'Tougher than thread. Twyla sews with it, and the Vales’ butler brushes the good silver with it.',st);
I('gloam_arrow','Gloam arrow','arrow','#5a4a86 #d7a9e8',14,'Very quiet. It goes round armour rather than through it. You will not hear it land. Nor will they.',{...st,need:{aim:12},eq:{slot:'quiver',pow:5,acc:9}});
I('hook_arrow','Hook arrow','arrow','#c9a25a #7a4a2a',12,'Half arrow, half lead for a dog. Whatever it hits comes on slower.',{...st,need:{aim:6},eq:{slot:'quiver',pow:2}});
I('gloam','Gloam dust','mote','#6a5a9a #d7a9e8',10,'What is left when a shadow gives up. Cloth soaks it up and goes dark. So do pockets.',st);
const fish = (id: string, n: string, c: string, v: number, heal: number, d: string, hot: string) => {
  I('raw_'+id, 'Raw '+n.toLowerCase(), 'fish', c, v, d); I(id, n, 'cooked', '#d6934a #ffe0a3', v*1.8|0, hot+' Heals '+heal+'.', {food: heal});
};
const eaten = (id: string, perk: Perk) => { ITEMS[id].perk = perk; };
fish('sprat','Pond sprat','#a9b39a #e6ead8',2,4,'Small, grey and resigned. From the pond in the woods, which nobody ever put fish in.','Small, brown and still resigned. Kip eats them whole and says that he is a pelican.');
fish('minnow','Wisp minnow','#bfe0ea #ffffff',5,6,'Mostly fog, with a face. Pull it in slowly, or you get the face.','Toast, with a face. Osbert turns them so that they are looking at each other.');
fish('herring','Drift herring','#8fc3d6 #f2f7f3',9,9,'One goes, and they all go. Morrow says herring commit.','Crisp outside. Inside, it still tastes of being up high. Ned takes eight hours over one.');
fish('skate','Cloud skate','#c9b6d6 #f4eaf8',20,12,'It looks up at you with both eyes, from the same side.','The only dinner you could post under a door.');
fish('eel','Lantern eel','#e8b53a #fff3c0',34,15,'Lights up when it is embarrassed.','It has stopped glowing. You will, a bit.');
fish('pike','Gale pike','#7f97a8 #dbe8ee',52,18,'It has half a kite in it, and it would like the other half.','It nearly had Wick’s hat in the spring. This is for the hat.');
fish('moonfin','Moonfin','#aab4e8 #ffffff',85,22,'Silver on one side. The other side is only there at night. Morrow sells them by the side.','Eat it quietly. It feels like getting away with something.');
eaten('eel', {text: 'You notice twice as many glints for three minutes.', luck: true, ticks: 300}); eaten('pike', {text: 'Hit harder for two minutes.', pow: 4, ticks: 200}); eaten('moonfin', {text: 'Hit straighter for two minutes, and notice more glints.', acc: 5, luck: true, ticks: 200});
I('burnt','Burnt offering','cooked','#3a302a #5a4a40',0,'It was food. It has moved on. There are hens who are not proud.');
I('bread','Flatbread','bread','#d6934a #ffe0a3',7,'Flat on purpose. Una leaves a thumbprint in every one. Heals 5.',{food:5});
I('stillpear','Stillpear','bulb','#e6c84a #8fae3f',4,'A pear that never fell. It is a little proud of it. Heals 3.',{...st,food:3});
// one thing that only one shop sells
I('carrot','Pointing carrot','bulb','#f08a3a #7aa84a',9,'It is always pointing at somebody. Hettie says it is never wrong. Heals 4.',{food:4});
I('whelks','Jar of whelks','pot','#bcd8d2 #c9a27a',18,'One of them is a button. Morrow will not say which. Heals 8.',{food:8});
I('hardtack','Ship’s biscuit','bread','#d9b878 #a87a42',11,'Baked for a voyage. It is still waiting, and so is the ship. Heals 6.',{food:6});
I('daypie','Pie of the day','bread','#c98a3a #6a3a24',22,'Magda shouts a different day each time you ask. On the box, under her thumb, it says “leek”. Heals 9.',{food:9});
I('smokecheese','Smoked cheese','bread','#d98a2e #7a4018',26,'It hung next to the herring for a month. Only one of them learned anything. Heals 10.',{food:10});
I('starbun','Dropped bun','bread','#e0a04e #fff0c8',14,'Una drops every one from the top step, for luck. Star shaped, afterwards. Heals 7.',{food:7});
I('peartart','Pear tart','bread','#e6c84a #c98a4a',26,'Six slices, perfectly straight. Heals 11.',{food:11,perk:{text:'Steady hands: you hit straighter for two minutes.',acc:4,ticks:200}});
I('broth','Nettle broth','pot','#6d9a3c #cfe07a',22,'Sorrel stands over you until it is gone. Then she looks in the cup. Heals 10.',{food:10,perk:{text:'Warm all the way through: better armour for a minute.',arm:3,ticks:100}});
I('honeycake','Honey cake','bread','#e8a93a #fff0b0',40,'Nettie gives one to anybody who has had bad news. She sometimes brings it before the news. Heals 13.',{food:13,perk:{text:'Glints turn up twice as often for two minutes.',luck:true,ticks:200}});
I('skypie','Sky pie','pot','#d6934a #8fc3d6',75,'Fish, flour and altitude. They bake one for the whole town, and there is always one slice left. Heals 20.',{food:20,perk:{text:'Better armour for two minutes.',arm:5,ticks:200}});
I('duskwine','Duskberry cordial','pot','#6a4a9a #d7a9e8',60,'A cordial. Tansy pours it for people who say that they are fine. Heals 16.',{food:16,perk:{text:'Hit harder and straighter for two minutes.',acc:3,pow:3,ticks:200}});
// ---- curios
I('star_fragment','“Genuine” star fragment','ore','#c9b04a #fff0a0',1,'Painted gravel. The paint is still wet.',st);
I('starglass','Fallen glimmer','star','#ffe9a0 #ffffff',1500,'A real one. Corvin must never find out.');
I('bundle','Your bundle','sack','#8a5a34 #d9b04e',1,'What you were carrying when you fell. It has been tied up again, with a bow. You did not tie a bow.',{key:true});
I('spark','Cooling spark','star','#ffc36a #fff3c8',60,'It fell a long way to be in your pocket. Tap it to cup it in your hands.');
I('straw_heart','Straw heart','star','#dcae4c #a4532f',600,'Warm, and beating very slowly.');
I('kite_ribbon','Lost kite ribbon','twine','#e2694a #ffe0a3',45,'Somebody’s name is written on it, smudged.');
// ---- quest things: these live in the quest pouch, not in the bag
const K = (id: string, n: string, sh: string, c: string, d: string) => I(id, n, sh, c, 0, d, {key: true});
K('hum_note','Hum rubbing','scroll','#efe0b8 #b48ae0','Small people in a row, all going the same way. Turn it round. No. It was right the first time.');
K('star_blank','Unfinished sword','sword','#6f8f98 #a8c8d0','Bram has dusted it every day for forty years. There is no dust on the wall behind it, either.');
K('hot_blank','Glowing sword','sword','#ff7a2e #ffe08a','White hot! Bram says a sword is only soft once. The anvil, quick!');
K('drawn_blank','Shaped sword','sword','#d8583a #ffc08a','The right shape at last, and hissing about it. Into the trough, before it changes its mind!');
K('memory_soup','Memory soup','pot','#6fae8e #e9d4f5','Do not drink it. You have little enough to remember.');
K('tally_page','Odda’s first page','scroll','#efe0b8 #a4532f','Line one has a number, but no tick and no name.');
K('hum_core','Tuned quartz','gem','#b48ae0 #ffffff','Dorrit tuned it by shouting at it.');
K('cell_key','Humming key','key','#c79a45 #b48ae0','It pulls towards the guardhouse.');
K('page_scrap','Scrap of a page','scroll','#f6ead0 #5a3820','“They will look the sa—” and then it is torn.');
export const item = (id: string) => { const i = ITEMS[id]; if (!i) throw Error('No such item: ' + id); return i; };
/** “two ruddle bars”, “three bolts of cloth”, but still “two vine twine” */
export const several = (id: string, n: number) => { const t = item(id).name.toLowerCase(); return n === 1 || /(ore|twine|barley|salt|straw|dust|wort|mint|flour|dough|herring|sprat|minnow|skate|pike|eel|moonfin|moss|milk|s)$/.test(t) ? `${n} ${t}` : /^bolt /.test(t) ? `${n} ${t.replace('bolt', 'bolts')}` : /(y)$/.test(t) ? `${n} ${t.slice(0, -1)}ies` : `${n} ${t}s`; };
