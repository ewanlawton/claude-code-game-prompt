/** Stillwind and the land around it. The city is made of districts, each drawn by its own function: the Old Town round
 *  the market, High Town on its rise with the Weather House, Southbank and its harbour across the dry river, and the West End.
 *  Beyond the houses: fields, woods, a quarry, the downs, the heath, and the edge of the world. */
import {HOMES, WITHOUT} from './keepsakes';
import {PEOPLE} from './people';
import type {Building, Pt} from '../sim/world';
import {CAVE, CHEQUER, COB, DIRT, FLAG, FLOOR, GRASS, GRAVEL, kit, MEADOW, PATH, PLANK, STONE, STRAW, TILE, V, WATER, WHEAT, type MapPlan, chalkKite, inWoods} from './mapkit';
type Kit = ReturnType<typeof kit>; type Local = ReturnType<Kit['from']>;
const W = 276, H = 176, UNDER = {x: 232, z: 4, w: 43, d: 48};
/** where each part sits. The numbers inside a district count from here */
const TOWN: Pt = [44, 34], CLIFF: Pt = [16, 34], FARM: Pt = [118, 22], SINK: Pt = [124, 0];
/** the bed of the river that left on Monday, from the east cliffs to the hole it went down */
const RIVER: Pt[] = [[216, 107], [190, 101], [172, 102], [158, 99], [142, 99], [128, 93], [117, 87], [112, 89], [107, 93], [101, 96], [94, 96], [88, 96], [83, 95]], BRIDGES = [94, 142, 170];
/** High Town stands this much higher than the rest */
const RISE = 1.1;

/** a place just off the edge with nothing but cloud beyond it: no rock face behind the fish, and room to cast */
const openSky = (g: (x: number, z: number) => number, x: number, z: number) => { let a = 0, b = 0; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) if (g(x + i, z + j)) { a -= i; b -= j; } const p = Math.sign(a), q = Math.sign(b); if (!p && !q) return false; for (let n = 1; n <= 4; n++) for (const s of [-1, 0, 1]) if (g(x + p * n - q * s, z + q * n + p * s)) return n > 1 && s !== 0 && n < 2; return true; };
export function windreach(): MapPlan {
  const k = kit(W, H, 11), {oval, fill, set, g, put} = k;
  for (const p of PEOPLE) if (p.map === 'windreach') { for (const [, x, z] of p.day) k.take(x, z); for (const [x, z] of p.walk || []) k.take(x, z); } // nothing may grow where somebody stands or strolls
  // the land, and the two great bites the sky has taken out of it
  oval(116, 78, 104, 64, GRASS, .025); oval(192, 80, 27, 36, GRASS, .02); oval(192, 112, 28, 20, GRASS, .02); oval(150, 122, 40, 27, GRASS, .02); oval(46, 122, 32, 22, GRASS, .02); oval(40, 42, 30, 26, GRASS, .02); oval(118, 24, 40, 14, GRASS, .02);
  oval(94, 126, 27, 28, V, .02); oval(6, 80, 18, 14, V, .03); oval(94, 150, 40, 18, V, .02); for (let x = 224; x < W; x++) for (let z = 0; z < H; z++) set(x, z, V);
  oval(72, 95, 15, 12, MEADOW, .02); oval(94, 116, 12, 7.5, GRASS, .03); fill(91, 94, 7, 9, GRASS); fill(93, 103, 3, 7, PLANK); k.road([[94, 110], [94, 118]], 1.6, PATH);
  oval(102, 45, 13, 8, STONE, .03, true); oval(118, 23, 15, 7, STONE, .05, true); oval(201, 68, 11, 10, WHEAT, .02, true); oval(208, 122, 14, 12, MEADOW, .02, true); fill(206, 124, 13, 8, MEADOW); oval(64, 55, 3.2, 2.4, WATER, .04, true); oval(30, 34, 4, 3, WATER, .05, true); oval(44, 121, 13, 9, MEADOW, .05, true); oval(36, 96, 8, 5, MEADOW, .04, true); fill(201, 80, 9, 9, DIRT); oval(26, 124, 5, 4, DIRT, .06, true);
  highStreets(k); oldTown(k.from(...TOWN)); highTown(k); southbank(k); westEnd(k); farms(k.from(...FARM)); cliff(k.from(...CLIFF)); river(k); wilds(k); sinkhole(k.from(...SINK)); /* the cave is dug as ovals, and one of them stuck out: a tile up here beside a tile down there grew a cliff fifty paces tall */ for (let z = UNDER.z - 1; z <= UNDER.z + UNDER.d + 1; z++) for (const x of [UNDER.x - 1, UNDER.x + UNDER.w + 1]) k.set(x, z, 0);
  grand(k); for (const [id, kind, c] of [['inn', 'tavern', '#8a3a2c'], ['general', 'store', '#3f7f86'], ['smithy', 'forge'], ['tools', 'shop', '#5f7a4a'], ['clothes', 'craft', '#4f7fa8'], ['guard', 'forge'], ['hut', 'home', '#6d8a4a'], ['cottage', 'home', '#d9793f'], ['cottage2', 'home', '#5f7a4a'], ['bows', 'shop', '#4a6a4a'], ['magic', 'books', '#7a5590'], ['rusk', 'home', '#6a8a9a'], ['verger', 'rich', '#7a4a6a'], ['moss', 'home', '#7a8a4a'], ['harrow', 'home', '#a8703a'], ['farmhouse', 'home', '#8a5a2c']] as [string, Kind, string?][]) if (k.buildings.some(b => b.id === id)) clutter(k, id, kind, c); dress(k); laid(k); pits(k);
  put('ladder_down', 82, 95, {id: 'sinkdown', to: [238, 42]}); put('ladder_up', 237, 40, {id: 'sinkup', to: [84, 95]});
  { const hard = new Set(k.solid.map(q => q.join())), ok = (x: number, z: number) => g(x, z) && !hard.has(x + ',' + z) && !k.objs.some(o => Math.abs(o.x - x) < 1.1 && Math.abs(o.z - z) < 1.1); for (const m of k.mobs) if (!ok(m.x, m.z)) { const q = [1, 2, 3].flatMap(r => [[r, 0], [-r, 0], [0, r], [0, -r], [r, r], [-r, -r]]).find(([a, b]) => ok(m.x + a, m.z + b)); if (q) { m.x += q[0]; m.z += q[1]; } } } // no creature starts inside a tree
  charms(k); thicket(k);
  const land = k.terrain(lie, 3), height = (x: number, z: number) => x >= UNDER.x - 7 && z <= UNDER.z + UNDER.d + 5 ? -40 + .16 * Math.sin(x * .6) * Math.cos(z * .5) : land(x, z);
  return {w: W, h: H, ...k, start: [94, 82], extraStarts: [[94, 114], [238, 42]], wake: [94, 82], under: UNDER, height, area,
    labels: [['Whisper Woods', 58, 40], ['Quarry', 102, 42], ['The Downs', 122, 20], ['Mill Hill', 122, 53], ['Cloud’s Edge', 27, 71], ['West End', 48, 78], ['Meadow', 72, 102], ['Old Town', 92, 70], ['High Town', 155, 56], ['Southbank', 152, 119], ['Harbour', 116, 113], ['Barley Fields', 201, 64], ['Walled Patch', 205, 84], ['Far Orchard', 203, 121], ['The Heath', 44, 122], ['Dry River', 188, 104], ['Water Gate', 94, 122]],
    pets: [['hen', 80, 88, 3], ['hen', 93, 58, 2], ['hen', 88, 94, 2], ['cat', 101, 81, 5], ['cat', 96, 75, 6], ['cat', 88, 85, 5], ['hen', 195, 62, 3], ['hen', 197, 62, 3], ['hen', 194, 63, 2], ['sheep', 70, 72, 3], ['sheep', 69, 76, 3], ['sheep', 72, 91, 4], ['sheep', 75, 102, 5], ['sheep', 78, 104, 5], ['sheep', 116, 56, 4], ['cat', 150, 76, 6], ['cat', 146, 113, 6], ['cat', 124, 114, 5], ['cat', 160, 94, 6], ['hen', 52, 78, 3], ['hen', 54, 90, 3], ['hen', 41, 83, 3], ['hen', 200, 112, 3], ['hen', 203, 113, 3], ['sheep', 36, 96, 5], ['sheep', 33, 97, 5], ['sheep', 39, 98, 5], ['sheep', 134, 30, 6], ['sheep', 138, 32, 6], ['sheep', 142, 29, 5]]};
}

/** how the land lies: flat where people live, a rise under High Town, hills to the north and rough ground to the west */
const flat = (x: number, z: number, cx: number, cz: number, rx: number, rz: number) => Math.max(0, Math.min(1, Math.hypot((x - cx) / rx, (z - cz) / rz) * 2 - 1.6)), ease = (t: number) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const toRiver = (x: number, z: number) => { let d = 9; if (z < 84 || z > 111 || x < 78) return d; for (let i = 1; i < RIVER.length; i++) { const [a, b] = RIVER[i - 1], [c, e] = RIVER[i], l = (c - a) ** 2 + (e - b) ** 2, t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (z - b) * (e - b)) / l)); d = Math.min(d, Math.hypot(x - a - (c - a) * t, z - b - (e - b) * t)); } return d; };
/** how far a quarry has gone down here: two ledges, and a way in left at the south end */
const cut = (x: number, z: number, cx: number, cz: number, rx: number, rz: number) => { const e = Math.hypot((x - cx) / rx, (z - cz) / rz), soft = ease((z - cz) / rz * 1.6); return .85 * ease((1 - e) / (.13 + soft * .3)) + .75 * ease((.66 - e) / (.13 + soft * .3)); };
function lie(x: number, z: number) {
  let a = .62 + .6 * Math.sin(x * .19) * Math.cos(z * .23) + .3 * Math.sin(x * .41 + z * .3) + (x < 86 && z < 70 ? .4 * Math.sin(x * .33 + 1) * Math.sin(z * .37) : 0);
  a *= flat(x, z, 92, 76, 24, 20) * flat(x, z, 122, 68, 7, 6) * flat(x, z, 69, 93, 6, 6) * flat(x, z, 205, 84, 9, 9) * flat(x, z, 156, 74, 34, 24) * flat(x, z, 152, 114, 36, 20) * flat(x, z, 50, 79, 18, 11) * (z > 92 && x > 86 && x < 104 ? 0 : 1);
  a += RISE * ease((x - 124) / 8) * ease((95 - z) / 6) * ease((192 - x) / 8) * ease((z - 26) / 10); a += 2.6 * Math.max(0, Math.min(1, (13 - Math.hypot(x - 120.5, z - 53.5)) / 8)) * (z < 66 ? 1 : 0);
  a += 2.4 * ease((36 - z) / 14) * ease((x - 84) / 14) + 1.2 * ease((z - 112) / 12) * ease((64 - x) / 10) * (.6 + .4 * Math.sin(x * .3) * Math.cos(z * .34));
  a -= cut(x, z, 102, 45, 13, 8.4) + cut(x, z, 118, 22.5, 14.4, 7.2); a += 2.1 * ease((38.4 - z) / 1.7) * ease((z - 27) / 7) * ease((x - 88) / 5) * ease((113 - x) / 5) * (1 - ease((3.4 - Math.abs(x - 104)) / 2.4)); // the quarry, cut down in two steps, and the hill they cut it out of
  const d = toRiver(x, z); return a - (d > 2.7 || BRIDGES.some(b => Math.abs(x - b) < 2.7) ? 0 : .8 * (1 - (d / 2.7) ** 2));
}
const AREAS: [string, string, (x: number, z: number) => boolean][] = [
  ['deep', 'The Sinkhole', x => x >= UNDER.x], ['gate', 'The Water Gate road', (x, z) => z > 99 && x > 80 && x < 108], ['downs', 'The Downs', (x, z) => z < 34 && x > 84], ['quarry', 'Stillwind Quarry', (x, z) => z < 57 && x >= 84 && x < 116], ['hill', 'Mill Hill', (x, z) => z < 64 && x >= 108 && x < 132],
  ['woods', 'The Whisper Woods', (x, z) => x < 84 && z < 68], ['cliff', 'Cloud’s Edge', (x, z) => x < 36 && z < 92], ['west', 'The West End', (x, z) => x < 64 && z < 100], ['heath', 'The Heath', (x, z) => x < 70 && z >= 100], ['meadow', 'Sorrel’s Meadow', (x, z) => x < 81 && z > 88], ['town', 'The Old Town', (x, z) => x < 126 && z < 100],
  ['patch', 'The Walled Patch', (x, z) => x > 199 && z > 78 && z < 92], ['fields', 'The Barley Fields', (x, z) => x > 186 && z < 100], ['orchard', 'The Far Orchard', (x, z) => x > 186], ['high', 'High Town', (_, z) => z < 98], ['harbour', 'The Harbour', x => x < 136], ['south', 'Southbank', () => true]];
const area = (x: number, z: number) => { const [id, name] = AREAS.find(a => a[2](x, z))!; return {id, name}; };

/** the streets that join one district to the next */
function highStreets({road, oval, fill}: Kit) {
  road([[118, 74], [130, 72], [146, 72], [166, 72], [186, 73], [196, 72]], 2, COB); oval(156, 72, 8.5, 5.4, COB, .02, true); fill(149, 59, 15, 9, COB);
  road([[118, 84], [126, 88], [131, 94], [145, 94.6], [160, 94.6], [176, 96], [186, 97]], 1.3, PATH); road([[142, 74], [142, 88], [142, 95], [142, 104]], 1.2, PATH); road([[166, 74], [166, 86], [167, 95], [170, 99], [170, 106]], 1.2, PATH);
  road([[142, 104], [143, 110], [150, 114], [160, 115], [170, 113], [170, 105]], 1.6, COB); oval(145, 113, 6.4, 4.6, COB, .03, true); road([[143, 112], [134, 114], [126, 116], [121, 116]], 1.6, PATH); road([[170, 113], [182, 114], [197, 112], [206, 111]], 1.3, PATH); road([[151, 114], [152, 123], [147, 131], [137, 132]], 1.2, PATH); road([[152, 123], [164, 124.5], [180, 124.5]], 1.1, PATH);
  road([[64, 79], [52, 79], [42, 80], [36, 79], [26, 80]], 1.5, PATH); road([[50, 80], [51, 90], [54, 101], [50, 111], [44, 120], [34, 124]], 1.2, PATH); road([[47, 79], [44, 68], [45, 56], [40, 44], [32, 40]], 1.1, PATH); road([[102, 38], [108, 30], [118, 24], [132, 28], [150, 32]], 1.1, PATH); road([[118, 50], [128, 44], [134, 36], [134, 29]], 1, PATH);
}

// ------------------------------------------------------------------ the Old Town
function oldTown(k: Local) {
  const {put, deco, fill, road, g, set, R, house, scatter, against, fence} = k;
  road([[50,68],[50,60],[49,55],[47,51],[47,46],[48,41],[51,38],[50,31],[51,25],[56,21],[58,18]], 1.45, PATH);
  road([[47,45],[41,45],[36,44],[28,43],[20,45]], 1.35, PATH); road([[44,46],[40,46],[35,51],[33,56],[30,58],[30,62]], 1.05, PATH);
  road([[48,52],[54,52],[58,51],[61,50],[63,46],[70,42],[74,40]], 1.2, PATH); road([[54,42],[58,45],[62,45]], 1.2, PATH); road([[70,42],[71,32],[72,25]], 1.2, PATH);
  road([[37,43],[34,34],[30,27],[25,24],[24,16],[17,14]], 1.2, PATH); road([[52,38],[59,36],[62,36],[66,36],[70,37]], 1, PATH); road([[23,46],[23,50]], .9, PATH); road([[50,27],[47,27]], .8, PATH);
  // the market: cobbles laid by whoever had cobbles
  for (const [x, z, a, b] of [[47,43,4.4,3.4],[53,41,4.8,3.6],[50,46,3.4,3.2],[57,44,2.6,2.2],[45.5,49,2.4,2.6]] as number[][]) k.oval(x, z, a, b, COB, .07, true);
  // the green, and its pond, which came back before the river did
  k.oval(30.5, 53, 2.7, 1.9, WATER, .06, true);
  house('inn','The Last Landing',40,29,10,8,[45,36],'#f5e4c2','#c0622f',{style:'timber',floor:PLANK,trim:'#8a3a2c'}); house('general','Hask’s Honest Goods',52,30,7,6,[54,35],'#d0a878','#4f8a86',{style:'plank',floor:FLOOR,trim:'#3f7f86'}); house('bank','Stillwind Bank',60,38,8,7,[60,42],'#c6c2b4','#4a6573',{style:'keep',floor:CHEQUER,banner:'#2f5f6f'});
  house('smithy','Tuck’s Smithy',63,47,7,7,[63,50],'#b0a494','#77685c',{style:'stone',floor:FLAG,trim:'#5a4632'}); house('tools','Tooke’s Tools',32,37,6,6,[37,40],'#f0dab0','#8a9a4e',{style:'timber',floor:FLOOR,trim:'#5f7a4a'}); house('clothes','Stitch and Sons',37,48,6,6,[42,50],'#f6e8cc','#cc7644',{style:'plaster',floor:TILE,trim:'#4f7fa8'});
  house('guard','Guardhouse',53,54,6,5,[53,56],'#c4bba8','#b0503c',{style:'stone',floor:FLAG,trim:'#a43b32',banner:'#a43b32'}); house('hut','Sorrel’s hut',22,57,6,5,[25,61],'#e2d2a4','#a99050',{style:'thatch',floor:FLOOR,trim:'#6d8a4a'});
  house('chapel','The Still Chapel',62,24,9,12,[66,35],'#d8d2c2','#6a82a8',{style:'chapel',floor:FLAG,trim:'#5a4a86',y:.5}); house('cottage','Crumb cottage',39,56,7,5,[42,56],'#efdcb4','#bd974a',{style:'thatch',trim:'#d9793f'}); house('cottage2','Fenn cottage',34,22,7,6,[37,27],'#f0e4cc','#b0603a',{style:'plaster',trim:'#5f7a4a'});
  house('bows','The Long Shot',52,46,5,5,[52,48],'#e6cfa0','#7a4a34',{style:'plank',floor:FLOOR,trim:'#4a6a4a'}); house('magic','Mote and Candle',30,46,5,5,[32,46],'#c4b8d6','#5f4f9a',{style:'tower',floor:FLOOR,trim:'#ffb84a'}); house('rusk','Rusk cottage',42,22,6,5,[47,25],'#e9d3c0','#8a4a3c',{style:'plank',trim:'#6a8a9a'}); house('verger','Penn cottage',55,24,6,5,[55,26],'#f3e2c0','#c0823f',{style:'timber',trim:'#7a3f4c'}); house('moss','Moss cottage',20,48,7,5,[23,48],'#dfe0c4','#a8894a',{style:'thatch',trim:'#4f7f86'}); house('harrow','Harrow cottage',69,54,6,5,[71,54],'#ecd0b4','#7a6a9a',{style:'plaster',trim:'#a4532f'});
  road([[66,36],[62,37]], 1.1, PATH); road([[42,55],[46,53]], .9, PATH); road([[37,28],[33,31]], .9, PATH); road([[71,53],[72,50]], .8, PATH); road([[32,45],[32,43]], .8, PATH);
  [[54,36],[59,42],[62,50],[38,40],[43,50],[52,56],[51,48],[51,56],[25,62],[45,37]].forEach(([x, z]) => set(x, z, g(x, z) === COB ? COB : PATH));
  // the market
  put('lantern', 49, 43, {id: 'lantern'}, 3, 3); put('namebench', 46, 44, {id: 'namebench'}, 2, 1); put('noticeboard', 46, 38, {id: 'board'}); put('sign', 46, 54, {id: 'sign_town'}); put('stall', 54, 43, {}, 3, 1); put('stall_cloth', 54, 39, {}, 3, 1); put('stall_fish', 39, 45, {}, 3, 1); put('stall_veg', 45, 48, {}, 3, 1); put('stall_gem', 47, 39, {}, 3, 1); put('hearth', 47, 57); put('kitepole', 42, 44); put('feast', 41, 38, {}, 4, 1);
  // the inn
  put('hearth', 41, 30); put('range', 46, 30, {}, 2); deco('counterlong', 43, 32, 0, 1); for (const x of [42, 43, 44]) k.solid.push([x, 32]); deco('table', 47, 33, .3, 1, true); deco('barrel', 48, 32, 0, 1, true); against('inn', 'n', 3, 'shelf'); against('inn', 'n', 4, 'clock'); deco('chair', 47, 34, Math.PI, 1); against('inn', 'w', 5, 'barrel'); deco('rug', 45, 34.6, 0, .8, false, '#8a3a2c'); against('inn', 'e', 5, 'pots');
  // the shops
  put('counter', 55, 33, {id: 'c_general'}, 2); against('general', 'n', 1, 'shelf'); against('general', 'n', 2, 'bookcase'); against('general', 'n', 4, 'shelf'); against('general', 'n', 5, 'pots'); deco('crate', 57, 34, .2, 1, true); deco('sack', 53, 32, .2, 1, true);
  put('bankbox', 62, 40); put('bankbox', 62, 43); against('bank', 'n', 2, 'vaultdoor', undefined, false); against('bank', 'n', 5, 'candles'); against('bank', 'e', 5, 'scrolls'); against('bank', 'n', 4, 'scrolls'); deco('desk', 64.5, 42, 0, .8); k.solid.push([64, 42], [65, 42]); against('bank', 's', 4, 'plantpot'); deco('runner', 61, 42, 1.57, 1, false, '#2f5f6f');
  put('furnace', 67, 48, {}, 2, 2); put('anvil', 66, 50); put('trough', 64, 52); put('orderbook', 66, 48); against('smithy', 'n', 1, 'rack'); against('smithy', 'n', 2, 'armour'); deco('woodpile', 66, 52, 0, .9, true);
  against('tools', 'n', 1, 'rack'); against('tools', 'n', 3, 'shelf'); against('tools', 'n', 4, 'shelf'); deco('crate', 33, 41, .3, 1, true); deco('barrel', 35, 41, 0, 1, true);
  put('loom', 38, 52, {}, 2); put('mirror', 39, 49, {id: 'mirror'}); against('clothes', 'n', 1, 'hatstand'); against('clothes', 'n', 3, 'bookcase'); against('clothes', 'e', 3, 'armour'); deco('rug', 39.5, 50.6, 0, .75, false, '#4f7fa8');
  put('celldoor', 55, 57, {}, 2); against('guard', 'e', 1, 'rack'); against('guard', 'n', 1, 'armour'); against('guard', 'n', 3, 'banner', '#a43b32', false); deco('table', 24, 59, .2, 1, true); against('hut', 'n', 4, 'bookcase'); against('hut', 'n', 1, 'bed', '#6d8a4a', false); k.solid.push([23, 58]); against('hut', 'n', 2, 'pots'); against('hut', 'e', 2, 'plantpot'); for (const [h, a] of [['bows', [['n', 1, 'rack'], ['n', 3, 'bookcase'], ['e', 3, 'shelf']]], ['magic', [['n', 1, 'candles'], ['s', 1, 'bookcase'], ['s', 3, 'scrolls'], ['e', 2, 'candles']]], ['rusk', [['n', 1, 'bed'], ['n', 3, 'dresser'], ['s', 2, 'fireplace']]], ['verger', [['n', 4, 'bed'], ['n', 2, 'bookcase'], ['e', 3, 'dresser']]], ['moss', [['s', 1, 'bed'], ['s', 4, 'fireplace'], ['e', 2, 'pots']]], ['harrow', [['s', 4, 'fireplace'], ['w', 3, 'dresser'], ['e', 1, 'pots']]]] as [string, [string, number, string][]][]) for (const [q, n, m] of a) against(h, q as 'n', n, m, m === 'bed' ? '#8a5a4c' : undefined); deco('target', 55, 49, -1.2, .8, true); deco('crystalball', 33, 49, 0, .9, true);
  against('cottage', 'e', 2, 'fireplace'); deco('table', 42, 58, 0, 1, true); against('cottage', 'w', 2, 'dresser'); against('cottage', 's', 1, 'pots'); against('cottage2', 'n', 1, 'bed', '#8a3f4c', false); k.solid.push([35, 23], [35, 24]); against('cottage2', 'n', 3, 'clock'); against('cottage2', 'n', 5, 'bookcase'); against('cottage2', 'e', 3, 'fireplace'); deco('rug', 37, 25.3, 0, .8, false, '#5f7a4a');
  // the chapel, where nobody is quite sure who they are thanking
  put('altar', 66, 26); deco('altar', 66, 26, 0, 1); for (const x of [65, 67]) k.solid.push([x, 26]); for (let z = 27; z < 35; z++) deco('runner', 66, z, 0, 1, false, '#5a4a86'); for (const z of [29, 31, 33]) for (const x of [64, 68]) { deco('pew', x, z, 0, .92); k.solid.push([x, z], [x === 64 ? 63 : 69, z]); } against('chapel', 'n', 1, 'candles'); against('chapel', 'n', 7, 'candles'); against('chapel', 'n', 3, 'banner', '#5a4a86', false); against('chapel', 'n', 5, 'banner', '#5a4a86', false); /* what people have left here to say thank you, down both walls: they do not know who it is for either */ against('chapel', 'w', 3, 'lectern'); against('chapel', 'e', 3, 'candletable'); deco('basket', 63.1, 25.4, .4, .9); deco('parcels', 68.9, 25.4, -.3, .8); for (const [x, z] of [[62.7, 34], [69.3, 34]]) deco('plantpot', x, z, 0, 1); for (const z of [28.6, 31, 33.2]) deco('candles', 62.75, z, Math.PI / 2, .8), deco('candles', 69.25, z, -Math.PI / 2, .8); for (const x of [63, 69]) { deco('topiary', x, 37, 0, 1, true); } for (const [x, z] of [[72, 27], [72, 30], [72, 33], [61, 31], [61, 33]] as Pt[]) if (g(x, z) === GRASS) put('grave', x, z, {id: 'yard' + x + z});
  // the dry river: it was here on Monday
  fill(48, 60, 5, 6, COB, PATH); fill(49, 60, 3, 5, COB);
  for (const [x, z] of [[48, 60], [48, 61], [48, 62], [48, 63], [48, 64], [52, 60], [52, 61], [52, 62], [52, 63], [52, 64]] as Pt[]) { set(x, z, COB); k.solid.push([x, z]); k.take(x, z); } deco('bridge', 50, 62, Math.PI / 2, 1.08); deco('rowboat', 58.5, 61.6, .4, 1); k.solid.push([58, 62], [59, 61]); deco('bones', 64, 58, 1, .7); for (const [x, z] of [[66, 57], [61, 58], [46, 64], [54, 64], [37, 60], [67, 56]] as Pt[]) deco('reeds', x, z, x, 1.1); scatter(8, 40, 52, 34, 13, [GRAVEL], 2, (x, z) => deco('boulder', x, z, R() * 6, .5 + R() * .4, true)); k.oval(38, 61, 2.4, 2, GRAVEL, .1, true);  put('sign', 40, 63, {id: 'sign_sink', rot: .3});
  // lamps, clutter and somewhere to sit
  for (const [x, z] of [[42,41],[58,41],[49,48],[51,52],[44,53],[52,59],[47,59],[61,37],[69,41],[38,43],[29,45],[49,38],[52,29],[62,46]] as Pt[]) deco('lamp', x, z, 0, 1, true);
  for (const [x, z, r] of [[52,40,-1.57],[35,53,-1.57],[45,45,0],[59,52,3.14]] as [number, number, number][]) deco('bench', x, z, r, 1, true);
  for (const [x, z] of [[39,37],[50,35],[51,33],[53,52],[59,46],[31,40],[36,47],[70,49],[70,50],[57,53],[59,57],[41,27],[48,27],[29,49],[62,52],[58,40],[58,39]] as Pt[]) deco(R() < .5 ? 'barrel' : 'crate', x, z, R(), 1, true);
  put('tally', 49, 37); deco('cart', 59, 48, .5, 1, true); deco('cart', 48, 49, -.7, .9, true); deco('wagon', 58, 59, -.12, 1, true); k.solid.push([57, 59], [59, 59]); deco('bunting', 49.5, 40.8, .15, 1.15); deco('well', 43, 54, .3, 1, true); for (const [x, z, q] of [[53, 36, .2], [59, 37, 0], [36, 48, 1.57], [38, 38, 1.57]] as [number, number, number][]) deco('plantpot', x, z, q, 1.1, true);
  // the green: one very large tree, a pond, washing, and everybody's hens
  deco('bigtree', 35, 56.4, .4, 1); for (const [x, z] of [[35, 56], [34, 56], [35, 57], [34, 57]] as Pt[]) { k.solid.push([x, z]); k.take(x, z); } for (const [x, z] of [[28, 52], [33, 52], [30, 55], [27, 54]] as Pt[]) deco('reeds', x, z, x, .8); deco('washing', 37.5, 55.2, .3, 1); deco('washing', 45, 20.6, 0, .9); k.take(36, 55, 4, 1);
  // gardens and yards, each with its own idea of a fence
  fence([[43, 28], [35, 28]], [[37, 28], [38, 28], [36, 28]], 'hedge'); fence([[48, 21], [51, 21], [51, 23]], [], 'hurdle'); fence([[41, 22], [41, 26]], [], 'hedge'); fence([[61, 29], [55, 29]], [[55, 29]], 'wall'); fence([[68, 38], [72, 38]], [[70, 38], [71, 38]], 'hedge'); fence([[74, 47], [74, 51]]); fence([[28, 40], [23, 40], [23, 42]], [[23, 42]]); fence([[27, 47], [27, 52], [20, 53]], [], 'hurdle'); fence([[19, 47], [21, 47]], [], 'hurdle'); fence([[20, 57], [20, 61], [22, 63]], [], 'hurdle'); fence([[69, 24], [73, 24]]); fence([[46, 56], [46, 61]], [[46, 57]], 'hedge'); fence([[75, 54], [75, 59], [69, 59]], [], 'hurdle'); fence([[38, 47], [42, 47]], [[42, 47], [41, 47]], 'hedge'); fence([[70, 45], [70, 48]], [], 'hurdle'); fence([[67, 45], [69, 45]], [], 'hurdle');
  for (const [x, z] of [[21, 58], [21, 59], [21, 60], [49, 22], [50, 22], [49, 23], [57, 27], [21, 54], [22, 54], [23, 54], [70, 60], [72, 60], [68, 46], [69, 46]] as Pt[]) if ([GRASS, MEADOW].includes(g(x, z))) deco('veg', x, z, 0, 1); for (const [x, z] of [[61, 53], [48, 29], [19, 50], [29, 41], [68, 55]] as Pt[]) if (!k.used.has(x + ',' + z)) deco('woodpile', x, z, .1, .9, true); deco('hay', 60, 53, .3, .8, true);
  // mill hill
  put('windarm', 74, 17, {id: 'windmill'}, 5, 5); put('vice', 72, 21); put('millstone', 80, 20); deco('sack', 80, 22, .3, 1, true); deco('sack', 79, 23, 1, 1, true); deco('kitefly', 84, 16, 0, 1); deco('kitefly', 68, 14, 2, 1);
  // quarry
  put('sign', 56, 22, {id: 'sign_quarry'}); put('humstone', 60, 21, {id: 'hum1'}); put('humstone', 47, 13, {id: 'hum2'}); put('humstone', 69, 9, {id: 'hum3'}); put('seam', 65, 6, {id: 'seam'}, 3);
  const inQ = (x: number, z: number) => z < 17;
  const rocks: [string, number, number, number, number, number][] = [['ruddle_rock',7,50,12,18,6],['kite_rock',5,48,8,20,8],['grey_rock',4,52,4,14,7],['hum_rock',3,58,4,12,7],['salt_rock',3,46,6,10,9],['hush_rock',3,47,4,10,6],['sky_rock',1,56,4,8,4]];
  rocks.forEach(([d, n, x, z, a, b]) => scatter(n, x, z, a, b, [STONE], 1, (p, q) => put(d, p, q, {rot: R() * 6}), inQ));
  scatter(10, 44, 3, 30, 16, [STONE], 1, (x, z) => deco('boulder', x, z, R() * 6, .8 + R() * .5, true));
  k.mobs.push({id: 'stoneback', x: 48, z: 9}, {id: 'stoneback', x: 51, z: 6});
  // whisper woods
  put('sign', 31, 36, {id: 'sign_woods'}); put('swaybough', 15, 12); put('swaybough', 18, 10); put('swaybough', 13, 15);
  const wood = (d: string, n: number, x: number, z: number, a: number, b: number) => scatter(n, x, z, a, b, [GRASS], 1, (p, q) => put(d, p, q, {rot: R() * 6}));
  wood('whitebeam', 16, 25, 24, 14, 13); wood('galeash', 11, 20, 14, 20, 15); wood('hornbeam', 7, 8, 14, 14, 14); wood('copperleaf', 5, 24, 5, 14, 9); wood('thunderoak', 4, 6, 20, 12, 11); wood('skyroot', 2, 20, 4, 10, 6);
  scatter(16, 6, 6, 36, 28, [GRASS], 1, (x, z) => deco(R() < .5 ? 'bush' : 'boulder', x, z, R() * 6, .7 + R() * .5, true));
  put('grave', 27, 13, {id: 'grave1'}); put('grave', 11, 24, {id: 'grave2'});
  k.mobs.push({id: 'gloamling', x: 24, z: 31}, {id: 'gloamling', x: 21, z: 28}, {id: 'gloamling', x: 27, z: 27}, {id: 'gloamling', x: 18, z: 32}, {id: 'bramblehog', x: 12, z: 28}, {id: 'bramblehog', x: 15, z: 31}, {id: 'bramblehog', x: 9, z: 25});
  // trees dotted about the hollow
  for (const [x, z] of [[33,30],[37,33],[53,22],[71,36],[36,59],[31,34],[58,31],[60,33],[64,56],[29,56],[28,47],[60,55],[66,42]] as Pt[]) if (g(x, z) === GRASS && !k.used.has(x + ',' + z)) put(x > 55 ? 'whitebeam' : 'galeash', x, z);
  // meadow
  put('sign', 33, 55, {id: 'sign_meadow'}); put('cauldron', 31, 60); put('grave', 18, 66, {id: 'crater'});
  const pl = (d: string, n: number, x = 14, z = 50, a = 28, b = 23, on = [MEADOW]) => scatter(n, x, z, a, b, on, 0, (p, q) => k.objs.push({def: d, x: p, z: q, rot: R() * 6}));
  pl('bellmint_p', 9); pl('nettle_p', 7); pl('dream_p', 6); pl('liar_p', 6); pl('honey_p', 5); pl('dusk_p', 4); pl('wind_p', 4); pl('lily_p', 3); pl('moss_p', 2, 14, 60, 10, 12); pl('vine_p', 5); pl('vine_p', 4, 24, 20, 14, 16, [GRASS]); pl('nettle_p', 3, 22, 18, 16, 16, [GRASS]); pl('bellmint_p', 3, 40, 53, 26, 8, [GRASS]);
  // the road south
  put('sign', 48, 58, {id: 'sign_south'}); put('barricade', 48, 66, {id: 'barricade'}, 5); deco('wall', 47, 66, 0, 1, true); deco('wall', 53, 66, 0, 1, true); k.mobs.push({id: 'doorkeeper', x: 50, z: 58, when: 'cell:6'});
  put('watergate', 47, 86, {id: 'watergate'}, 7, 2); for (const x of [44, 45, 46, 54, 55, 56]) if (g(x, 86)) deco('wall', x, 86, 0, 1, true); /* what is left of the river's own street: an aqueduct in pieces, two wheels, and the place where people waited */ deco('aqueduct', 43, 78.6, 1.35, 1); k.solid.push([42, 80], [43, 80], [43, 76], [44, 76]); deco('aqueduct', 57, 78.4, 1.72, 1, false, '1'); k.solid.push([57, 80], [57, 81], [56, 76], [57, 76]); deco('aqueduct', 42, 84, .5, 1, false, '2'); k.solid.push([41, 84], [41, 85]); deco('deadwheel', 58.6, 83.6, 1.2, 1); k.solid.push([58, 82], [58, 83], [58, 84], [59, 83], [59, 84]); deco('deadwheel', 39.5, 81, 2.2, .9, false, '1'); k.solid.push([39, 80], [39, 81], [40, 81], [39, 82]); deco('gatecamp', 53.8, 80.6, -.35, 1); k.solid.push([52, 79], [53, 79], [54, 79], [55, 79], [53, 81], [55, 81]);
  for (let x = 38; x < 61; x++) for (let z = 76; z < 87; z++) if ([[43, 78], [57, 78], [42, 84], [58, 83], [39, 81], [54, 80]].some(([a, b]) => Math.hypot(a - x, b - z) < 2.6)) k.take(x, z); scatter(7, 39, 76, 22, 9, [GRASS], 1, (x, z) => deco('bush', x, z, R() * 6, 1, true));
}

// ------------------------------------------------------------------ what goes in a room
type Kind = 'home'|'rich'|'tavern'|'books'|'store'|'hall'|'forge'|'show'|'shop'|'stable'|'craft';
const ROOMS: Record<Kind, string[]> = {
  home: ['bed', 'fireplace', 'dresser', 'pots', 'shelf'], rich: ['bed', 'fireplace', 'bookcase', 'clock', 'dresser', 'plantpot', 'candles'], tavern: ['shelf', 'barrel', 'fireplace', 'barrel', 'clock', 'pots', 'banner', 'shelf'], books: ['bookcase', 'bookcase', 'scrolls', 'bookcase', 'bookcase', 'scrolls', 'bookcase', 'plantpot', 'bookcase'], store: ['crate', 'barrel', 'sack', 'crate', 'crate', 'barrel', 'sack', 'crate', 'barrel'],
  hall: ['banner', 'bookcase', 'candles', 'scrolls', 'banner', 'plantpot', 'candles', 'banner'], forge: ['rack', 'armour', 'barrel', 'rack', 'crate'], show: ['shelf', 'armour', 'scrolls', 'hatstand', 'shelf', 'clock', 'candles', 'shelf', 'armour'], shop: ['shelf', 'rack', 'shelf', 'crate', 'bookcase'], stable: ['sack', 'barrel', 'crate', 'rack'], craft: ['shelf', 'crate', 'rack', 'barrel', 'pots']};
/** stands a room's furniture along its walls, clear of the door, and something in the middle */
function furnish(k: Kit, id: string, kind: Kind, c = '#8a3f4c') {
  keep(k, id); const no = WITHOUT[id] || [], b = k.buildings.find(b => b.id === id)!, slots: ['n'|'s'|'e'|'w', number][] = [], near = (x: number, z: number) => Math.max(Math.abs(x - b.door[0]), Math.abs(z - b.door[1])) < 2; for (let i = 1; i < b.w - 1; i += 2) { if (!near(b.x + i, b.z + 1)) slots.push(['n', i]); if (!near(b.x + i, b.z + b.d - 2)) slots.push(['s', i]); } for (let i = 3; i < b.d - 2; i += 2) { if (!near(b.x + 1, b.z + i)) slots.push(['w', i]); if (!near(b.x + b.w - 2, b.z + i)) slots.push(['e', i]); } slots.sort((p, q) => +(p[0] === 's') - +(q[0] === 's')); // the near wall last: it only shows you the backs of things
  const mine = HOMES[id] || []; for (let i = slots.length; i--;) { const [s, a] = slots[i], X = s === 'w' ? 1 : s === 'e' ? b.w - 2 : a, Z = s === 'n' ? 1 : s === 's' ? b.d - 2 : a; if (mine.some(h => h[1] === 'm' ? h[4] && Math.abs(X - h[2] - (h[4] - 1) / 2) < (h[4] + 1) / 2 && Math.abs(Z - h[3] - ((h[5] || 1) - 1) / 2) < ((h[5] || 1) + 1) / 2 : h[1] === s && a > h[2] - 1 && a < h[2] + h[3])) slots.splice(i, 1); }
  ROOMS[kind].filter(m => !no.includes(m)).forEach((m, i) => { const s = slots[i]; if (s) k.against(id, s[0], s[1], m, m === 'bed' || m === 'banner' ? c : undefined, m !== 'banner'); });
  const x = b.x + (b.w - 1) / 2, z = b.z + (b.d - 1) / 2; if (kind === 'home' || kind === 'rich') { if (!no.includes('rug')) k.deco('rug', x, z, 0, .85, false, c); if (!no.includes('table')) k.deco('table', Math.round(x), Math.round(z), .1, .95, true); } if (kind === 'tavern') for (const [a, d] of [[-2, 0], [2, 1]]) { const X = Math.round(x + a), Z = Math.round(z + d); k.deco('table', X, Z, .2, 1, true); k.deco('chair', X, Z + 1, Math.PI, 1); k.deco('chair', X, Z - 1, 0, 1); } if (kind === 'store' && !no.includes('middle')) for (const [a, d] of [[-1, 0], [1, 0], [1, 1]]) k.deco('crate', Math.round(x + a), Math.round(z + d), a, 1, true); if (kind === 'hall' || kind === 'books') { k.deco(kind === 'books' ? 'readtable' : 'longtable', x, z, 0, .9); for (let a = -1; a <= 1; a++) k.solid.push([Math.round(x) + a, Math.round(z)]); k.deco('rug', x, z, 0, 1.2, false, c); } if (kind === 'stable') for (const [a, d] of [[-1, 0], [0, 0], [0, 1]]) k.deco('hay', Math.round(x + a), Math.round(z + d), a, 1, true); if (kind === 'show') { k.deco('rug', x, z, 0, 1.1, false, c); }
  if ((kind === 'home' || kind === 'rich') && !no.includes('stool')) { const X = Math.round(x), Z = Math.round(z); k.deco('stool', X + .95, Z + .2, 1, 1); k.deco('stool', X - .9, Z - .15, 0, 1); }
  if (kind === 'craft' && b.w < 9 && !no.includes('workbench')) { const X = Math.round(x), Z = Math.round(z) + (b.door[1] === b.z ? 1 : -1); k.deco('workbench', X - .5, Z, 0, .95); k.solid.push([X, Z], [X - 1, Z]); k.deco('stool', X + 1.1, Z + .5, 0, 1); }
  clutter(k, id, kind, c);
}
/** the one thing in this house that is in no other: see keepsakes.ts */
function keep(k: Kit, id: string) {
  const b = k.buildings.find(b => b.id === id)!; for (const h of HOMES[id] || []) {
    if (h[1] === 'm') { const [m, , x, z, w, d, r = 0] = h; k.deco(m, b.x + x + ((w || 1) - 1) / 2, b.z + z + ((d || 1) - 1) / 2, r, m === 'skittles' ? .85 : 1); if (w) for (let i = 0; i < w; i++) for (let j = 0; j < (d || 1); j++) k.solid.push([Math.round(b.x + x) + i, Math.round(b.z + z) + j]); continue; }
    const [m, s, a, w] = h, q = a + (w - 1) / 2; if (s === 'n') k.deco(m, b.x + q, b.z + .6); else k.deco(m, s === 'w' ? b.x + .6 : b.x + b.w - 1.6, b.z + q, s === 'w' ? Math.PI / 2 : -Math.PI / 2); for (let i = 0; i < w; i++) k.solid.push(s === 'n' ? [b.x + a + i, b.z + 1] : [s === 'w' ? b.x + 1 : b.x + b.w - 2, b.z + a + i]); }
}
/** small things in the gaps along the walls: nothing here blocks the way */
const BITS: Record<Kind, string[]> = {
  home: ['basket', 'broom', 'sidetable', 'washstand', 'bookpile', 'hanging', 'basket'], rich: ['hanging', 'globe', 'sidetable', 'bookpile', 'washstand', 'basket'], tavern: ['stool', 'hanging', 'basket', 'stool', 'broom', 'sidetable'], books: ['bookpile', 'papers', 'globe', 'stool', 'bookpile', 'papers', 'sidetable', 'bookpile', 'ladderlean'], store: ['ropecoil', 'basket', 'broom', 'ropecoil', 'stool', 'ladderlean'],
  hall: ['hanging', 'sidetable', 'hanging', 'bookpile', 'plantpot', 'hanging'], forge: ['broom', 'ropecoil', 'stool', 'basket'], show: ['hanging', 'globe', 'sidetable', 'bookpile', 'papers', 'plantpot'], shop: ['basket', 'stool', 'broom', 'bookpile', 'ropecoil'], stable: ['broom', 'ropecoil', 'basket', 'stool', 'ladderlean'], craft: ['basket', 'broom', 'ropecoil', 'stool', 'papers', 'basket']};
export function clutter(k: Kit, id: string, kind: Kind, c = '#8a3f4c') {
  if (HOMES[id] && !k.decor.some(d => d.m === HOMES[id][0][0] && k.buildings.some(b => b.id === id && d.x > b.x && d.x < b.x + b.w && d.z > b.z && d.z < b.z + b.d))) keep(k, id);
  const b = k.buildings.find(b => b.id === id)!, l = k.decor.filter(d => d.m !== 'rug' && d.m !== 'runner' && d.x > b.x && d.x < b.x + b.w - 1 && d.z > b.z && d.z < b.z + b.d - 1), o = k.objs.filter(d => d.x > b.x - 1 && d.x < b.x + b.w && d.z > b.z - 1 && d.z < b.z + b.d), wide = /^(range|desk|counterlong|workbench)$/, mine = HOMES[id] || [];
  const kept = (x: number, z: number) => mine.some(h => { const [X, Z, w, d] = h[1] === 'm' ? [h[2], h[3], h[4] || 1, h[5] || 1] : h[1] === 'n' ? [h[2], 1, h[3], 1] : [h[1] === 'w' ? 1 : b.w - 2, h[2], 1, h[3]]; return x > b.x + X - .95 && x < b.x + X + w - .05 && z > b.z + Z - .95 && z < b.z + Z + d - .05; });
  const free = (x: number, z: number) => !kept(x, z) && Math.max(Math.abs(x - b.door[0]), Math.abs(z - b.door[1])) > 1.4 && !l.some(d => Math.hypot(d.x - x, d.z - z) < .85 || wide.test(d.m) && Math.hypot(d.x + 1 - x, d.z - z) < .95) && !o.some(d => Math.max(Math.abs(d.x - x), Math.abs(d.z - z)) < 1.3 || Math.max(Math.abs(d.x + 1 - x), Math.abs(d.z - z)) < 1.1);
  const at: [number, number, number][] = []; for (let i = 1; i < b.w - 1; i++) at.push([b.x + i, b.z + .6, 0]); for (let i = 2; i < b.d - 2; i++) at.push([b.x + .6, b.z + i, Math.PI / 2], [b.x + b.w - 1.6, b.z + i, -Math.PI / 2]); for (let i = 1; i < b.w - 1; i++) at.push([b.x + i, b.z + b.d - 1.6, Math.PI]);
  const bits = BITS[kind], from = Math.abs(b.x * 7 + b.z * 3) % bits.length; let n = 0, last = -2; at.forEach(([x, z, r], i) => { if (n > (b.w + b.d) * .62 || i - last < 2 && n % 3 === 0 || !free(x, z)) return; const m = bits[(from + n) % bits.length]; if (m === 'hanging' && r === Math.PI) { n++; return; } const o = m === 'hanging' && b.style === 'keep' ? .17 : 0; /* castle walls have ribs */ k.deco(m, x + Math.sin(r) * o, z + Math.cos(r) * o, r + (/pile|papers|basket|coil/.test(m) ? n * .7 : 0), m === 'globe' ? .9 : 1, false, m === 'hanging' ? c : undefined); n++; last = i; });
}
/** what each shop's shelves are stocked with: see view/fittings.ts */
const STOCK: Record<string, string> = {inn: 'tankards', becalmed: 'tankards', drydock: 'tankards', general: 'tins', tools: 'tools', trades: 'tools', clothes: 'cloth', dyer: 'cloth', bakery: 'loaves', kitchen: 'pans', cook2: 'pans', west_c: 'paint', candle: 'wax', magic: 'charms', bows: 'arrows', tannery: 'cloth', cottage: 'pans', hut: 'charms'};
/** Furniture a trade could not do without, put in by hand once the general furnishing is done. Places are counted from the corner of the building. */
function dress(k: Kit) {
  const B = (id: string) => k.buildings.find(b => b.id === id)!;
  for (const [id, c] of Object.entries(STOCK)) { const b = B(id); if (b) for (const d of k.decor) if (d.m === 'shelf' && d.x > b.x && d.x < b.x + b.w - 1 && d.z > b.z && d.z < b.z + b.d - 1) d.c = c; }
  /** clears the ground it needs, then stands it there: w by d tiles that nobody can walk through (0 for something on a wall) */
  const add = (id: string, m: string, x: number, z: number, w = 1, d = 1, r = 0, c?: string, nx = 0, nz = 0) => { const b = B(id), X = b.x + x, Z = b.z + z; for (let i = k.decor.length; i--;) { const q = k.decor[i]; if (w && !/rug|runner|hanging|banner/.test(q.m) && q.x > X - .75 && q.x < X + w - .25 && q.z > Z - .75 && q.z < Z + d - .25) k.decor.splice(i, 1); } for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) k.solid.push([X + i, Z + j]); k.deco(m, X + (Math.max(w, 1) - 1) / 2 + nx, Z + (Math.max(d, 1) - 1) / 2 + nz, r, 1, false, c); };
  const Q = Math.PI / 2, lose = (id: string, m: string, all = false) => { const b = B(id); for (let i = k.decor.length; i--;) { const q = k.decor[i]; if (q.m !== m || q.x < b.x || q.x > b.x + b.w - 1 || q.z < b.z || q.z > b.z + b.d - 1) continue; k.decor.splice(i, 1); for (let j = k.solid.length; j--;) if (k.solid[j][0] === Math.round(q.x) && k.solid[j][1] === Math.round(q.z)) k.solid.splice(j, 1); if (!all) return; } };
  lose('inn', 'table'); lose('inn', 'chair'); lose('inn', 'pots'); lose('inn', 'barrel', true); add('inn', 'tavtable', 6, 4, 2, 1); add('inn', 'tavtable', 2, 5, 2, 1); add('inn', 'settle', 8, 5, 1, 2, -Q, '#8a3a2c', .2);
  add('smithy', 'bladewall', 6, 4, 0, 0, -Q, undefined, -.42); add('smithy', 'bellows', 5, 3, 1, 1, -Q); add('smithy', 'coalheap', 5, 4); add('smithy', 'quench', 4, 5); add('smithy', 'crate', 5, 5);
  lose('stables', 'hay', true); add('stables', 'stall', 3, 3, 1, 2, 0, 'Dobbin', -.1); add('stables', 'manger', 1, 3, 1, 1, Q, undefined, -.1); add('stables', 'hay', 2, 3); add('stables', 'manger', 6, 4, 1, 1, -Q, undefined, .1); add('stables', 'hay', 5, 5);
  add('barracks', 'bunk', 6, 2, 1, 2, -Q, '#2f5f8f'); add('barracks', 'cardtable', 3, 3); k.deco('stool', B('barracks').x + 2.1, B('barracks').z + 2.9, 0, 1); k.deco('stool', B('barracks').x + 3.9, B('barracks').z + 3.3, 1, 1); add('barracks', 'footlocker', 1, 2);
 
  add('guard', 'cardtable', 4, 2); add('foundry', 'quench', 3, 3); add('foundry', 'coalheap', 7, 2); add('foundry', 'bladewall', 5, 0, 0, 0, 0, undefined, 1.5, .58);
}
/** the two quarries: faces where the hill was cut, a crane, and everything that was left lying about */
function pits(k: Kit) {
  const near = (x: number, z: number, r: number) => k.objs.some(o => Math.hypot(o.x - x, o.z - z) < r) || k.buildings.some(b => x > b.x - 2 && x < b.x + b.w + 1 && z > b.z - 2 && z < b.z + b.d + 1), stand = (m: string, x: number, z: number, r: number, l: Pt[], s = 1) => { if (l.some(([a, b]) => near(a, b, .9) || [PATH, GRAVEL].includes(k.g(a, b)))) return; for (let i = k.decor.length; i--;) { const d = k.decor[i]; if (l.some(([a, b]) => Math.hypot(d.x - a, d.z - b) < 1)) k.decor.splice(i, 1); } k.deco(m, x, z, r, s); k.solid.push(...l); };
  for (const [cx, cz, rx, rz, from, to] of [[102, 45, 13, 8.4, 1.98, 4.4], [118, 22.5, 14.4, 7.2, 2.0, 4.3]]) { let last: Pt = [-99, 0]; for (let a = from; a < to; a += .02) { const X = Math.sin(a), Z = Math.cos(a), x = cx + X * (rx + .1), z = cz + Z * (rz + .1); if (Math.hypot(x - last[0], z - last[1]) < 3.05) continue; const nx = X / rx, nz = Z / rz, r = Math.atan2(-nx, -nz), l: Pt[] = []; for (const t of [-1, 0, 1]) { const q: Pt = [Math.round(x + Math.cos(r) * t), Math.round(z - Math.sin(r) * t)]; if (!l.some(p => p[0] === q[0] && p[1] === q[1])) l.push(q); } const n = k.decor.length; stand('cutface', x, z, r, l, 1.12 + Math.sin(a * 9) * .14); if (k.decor.length >= n && k.decor[k.decor.length - 1]?.m === 'cutface') last = [x, z]; } }
  const spots = (m: string, r: number, w: number, list: Pt[]) => { for (const [x, z] of list) stand(m, x, z, r + x, Array.from({length: w * w}, (_, i) => [x + i % w - (w >> 1), z + (i / w | 0) - (w >> 1)] as Pt)); };
  spots('crane', .4, 1, [[99, 43], [122, 26]]); spots('spoil', 0, 2, [[92, 51], [111, 50], [105, 26], [129, 27]]); spots('blockstack', 0, 1, [[108, 48], [96, 51], [112, 27]]); spots('minecart', .6, 1, [[106, 43], [116, 27]]);
  /* three things to steer by: a boat on trestles by the dry dock, a barge that sat down in the river, and the oak in the meadow */ const block = (x: number, z: number, w: number, d: number) => Array.from({length: w * d}, (_, i) => [x + i % w, z + (i / w | 0)] as Pt); for (const [m, x, z, r, l] of [['mendboat', 158.5, 111, Math.PI / 2, block(155, 110, 7, 3)], ['strandbarge', 181.5, 101.4, .12, [...block(179, 101, 6, 1), ...block(179, 102, 5, 1), ...block(179, 100, 2, 1)]], ['swingoak', 75, 102, 0, [[75, 102], [76, 102], [74, 102], [75, 103], [75, 101], [77, 102]]]] as [string, number, number, number, Pt[]][]) { for (let i = k.decor.length; i--;) { const d = k.decor[i]; if (l.some(([a, b]) => Math.hypot(d.x - a, d.z - b) < 1)) k.decor.splice(i, 1); } for (let i = k.objs.length; i--;) if (l.some(([a, b]) => k.objs[i].x === a && k.objs[i].z === b)) k.objs.splice(i, 1); k.deco(m, x, z, r, 1); k.solid.push(...l); } k.deco('lamp', 162.4, 112, 0);
  /* the wagon way: wooden rails from the face to the cart, and out toward the road. Then what boots and barrows leave */ const lay = (l: [string, number, number, number, string?][]) => { for (const [m, x, z, r, c] of l) k.decor.push({m, x, z, rot: r, k: 1, c}); };
  lay([['wagonway', 104.6, 44.2, .62], ['wagonway', 101.6, 46.8, .8], ['wagonway', 99.6, 49.8, 1.2, 'end'], ['wagonway', 114.6, 25.6, -.5], ['wagonway', 117.8, 24.4, -.2, 'end'], ['puddle', 98.2, 46.4, .4], ['puddle', 107.4, 46.8, 1.7], ['puddle', 103.4, 51.6, 2.4], ['puddle', 93.6, 44.4, 0], ['rubble', 95.4, 48.2, 0], ['rubble', 109.6, 45.2, 1], ['rubble', 101, 40.6, 2], ['rubble', 91.4, 47.8, 3], ['rubble', 106.2, 40.8, 4], ['chalkheap', 110.4, 23.6, 0], ['chalkheap', 125.6, 20.4, 1.4], ['chalkheap', 119.4, 18.2, 2.2], ['flints', 113, 21.2, 0], ['flints', 122, 23.4, 1], ['flints', 128, 24, 2], ['flints', 107.4, 25.2, 3]]);
  k.deco('windhorn', 139, 14, .5); for (let x = 138; x < 141; x++) for (let z = 13; z < 16; z++) { k.solid.push([x, z]); } for (let i = k.objs.length; i--;) if (/tree|beam|ash|oak|root|leaf/.test(String(k.objs[i].def)) && Math.hypot(k.objs[i].x - 139, k.objs[i].z - 14) < 3) k.objs.splice(i, 1); for (let i = k.decor.length; i--;) { const d = k.decor[i]; if (d.m !== 'windhorn' && Math.hypot(d.x - 139, d.z - 14) < 2.4) k.decor.splice(i, 1); }
}
/** Homes laid out by hand, so that no two are the same room. `thing where[+along][xdeep][~] [turn] [colour]`: where is n, w, e or s and the tile along that wall, or a spot on the floor, counted from the corner of the house; ~ means you can walk over it. Shapes in view/homely.ts and view/keepsakes.ts. */
const LAID: Record<string, string> = {
  // somebody who is quite certain it will rain
  bank_a: 'boxbed n1+2 #4f7f86, stove n4, larder n5~, trunk n5 #4f7f86, umbrellas e2, marbles 2,3~, supper 4,3 #c99a3a, stool 5,3~ 1, broom w2~, gallery w2~',
  // the scarf has been going since the river stopped
  bank_b: 'scarf 2,2, cot 1,1x2 #8a4a5a, larder n2~, stove n3, spinwheel e2, basket e3~, gallery n4~, sidetable n4, basket w3~',
  // a cage with its door open, and a chair to watch it from
  bank_d: 'boxbed n1+2 #8a5a2c, stove n3, birdcage 3,2, armchair w3 #a8703a, hanging w2~ #8a5a2c, sidetable e2, rug 2,2.2~ #8a5a2c',
  // the whole town, built by one person who does not go out in it
  bank_e: 'bigbed 1,1+2x2 #3f5f8a, tinytown 3.5,2+2, clock n3, stove n4, bookcase n5, armchair e3 #3f5f8a, papers 2,3~, stool 4,3~ 0, hanging e2~ #3f5f8a',
  // everybody was coming
  bank_f: 'cookery n1+2 #a87a8a, stove n3, dresser n4, cake 2.5,3, stool 1.6,3.6~ 0, stool 4,3~ 1, cot 1,3x2 #a84a6a, gallery w2~, hanging e2~ #a84a6a, basket e4~, rug 3,3~ #a84a6a',
  // they write to everyone who ever left
  verger: 'trunk n1 #7a4a34, stove n2, bigbed 3,1+2x2 #7a4a6a, parcels 4,3, sidetable 3,3, armchair w3 .4 #7a4a6a, papers 2,3~, bookpile 1,2.9~, gallery n1~',
  // a painter: the bed is behind the screen, and the good light is not
  moss: 'cot 1,2x2 #7a8a4a, foldscreen 2,3 1.5708, gallery n2~, easel 4,2, stool 5,2~, gallery n4~, stove n5, shelf e3 paint, papers 3,3~, dresser n1',
  // she draws a face on everything she grows
  harrow: 'boxbed n3+2 #a8703a, stove w1, dresser w3, faces e2+2, basket 2,3~, sack 3,3, larder w2~, runner 2,1.6~ #a8703a',
  // he sleeps in the boat, in case
  net_b: 'boatbed 1.5,1+2, stove n3, ropewall n4~, barrel n4, supper 3,3 #2f6f86, stool 2,3~ 0, lobsterpot 1,3, ropecoil w2~, nets 4,3.6~ 3.1416',
  // one shell for every walk they took
  net_c: 'boxbed n1+2 #3f8f96, stove n4, gallery n5~, sidetable n5, shells w2+2, tub 3.5,3+2, lobsterpot 5,4, armchair e2 #3f8f96, basket w4~, washstand s1',
  // the pig has the good spot by the fire
  net_e: 'bigbed 1,1+2x2 #a86a5a, larder n4~, stove n5, pigbasket 5,2, cookery 4.5,3+2 3.1416 #8a7a5a, armchair w3 .6 #a86a5a, basket 2,3~',
  // a coat with forty pockets, and what goes in them
  west_b: 'cot 1,1x2 #5a7a8a, stove n2, trunk n3 #5a7a8a, pocketcoat n4, workbench 3.5,3+2, stool e2~ 0, papers w3~, foldscreen 1,3 0 #8fb0b8, hanging n3~ #5a7a8a',
  // bread for everybody, and one chair that is hers
  cottage: 'breadrack n1, dresser w2, bookpile n5, fireplace e2, supper 3,2 #d9793f, stool 2.1,2.8~ 0, stool 3.9,2.8~ 1, sack s1, sack s5, basket s4~, rug 3,2.5~ #d9793f',
  // one long room, one long game, and nobody has ever moved the pins
  west_e: 'cot 1,1x2 #8a5a7a, basket n2~, hanging n3~ #8a5a7a, dresser e1, skittles 4.2,2.9~ @.85, sidetable w3, stool 3,3.4~ 0, broom e3~',
  // seven hens. They came with the house, or it came with them
  west_a: 'cot 1,1x2 #c99a3a, stove n2, hens n3+2 @.82, sidetable n5, supper 3,3 #5a7a4a, stool 2.1,2.9~ 0, stool 4,3.2~ 1, dresser e2, basket e3~, washstand w3, strawbits 4,2~, rug 3,2.7~ #a8483a, broom e4~',
  // supper for eight, for a house of one
  west_d: 'boxbed n1+2 #b86a4a, cookery n4+2 #b8946a, steamers e2, supper 2,3 #b86a4a, stool 1,3~ 0, stool 3,3~ 1, sack e3, larder w2~, basket 4,3~',
  // she knows what everything in here does, and has written none of it down
  hut: 'rootbench n1+2, herbline n1+2~, bookcase n4, cot 1,2x2 #5f7a4a, cauldron e3, basket e2~, broom s2~',
  // a family that keeps count
  cottage2: 'cot 1,1x2 #5f7a4a, growthpost n3~, stove n4, bookpile n5, clock e2, potswan 1,4, armchair e4 #5f7a4a, supper 3.5,3 #5f7a4a, stool 2.4,3~ 0, basket w3~, rug 3,3~ #5f7a4a',
  // a mason: the bridge on the bench is the one he would have built
  rusk: 'cot 1,1x2 #6a8a9a, stove n2, bookpile n3, dresser n4, bridgemodel 2.5,3+2, blockstack 1,3, papers 2,2~, hanging w2~ #4f6f86, runner 4,3~ #4f6f86',
  // the second cousin of a second cousin still writes
  bank_c: 'boxbed n1+2 #5f7a4a, stove n3, clock n4, washstand n5, bookcase w3, supper 3.5,2 #5f7a4a, stool 5,2~ 1, larder e2~, basket e3~, rug 3,3~ #5f7a4a',
  net_a: 'cot 1,1x2 #2f6f86, bookpile n2, netloom n3+2, stove n5, supper 3,3 #4f86a0, stool 2,3~ 0, stool 4,3~ 1, lobsterpot 5,4, ropecoil w3~, dresser e2, washstand 1,4 1.5708, rug 3,3~ #2f6f86',
  // one big kitchen, one big bed, and boots for whoever turns up
  farmhouse: 'dresser n1, larder n2~, cookery n5+2 #c9a05a, supper 4.5,3 #a8703a, stool 3.4,3~ 0, stool 5.6,3~ 1, stool 4.5,3.9~ 2, bigbed 1,3+2x2 #a8703a, bootrow e3+2, basket e2~, sack e1, runner 4,1~ #a8703a, runner 4,2~ #a8703a, hanging w2~ #a8703a, broom s4~',
  barn: 'hayloft n1+3, hay 5,1, hens e3, sack e2, barrel e4, hay 1,4, ropecoil 2,3.6~, basket s2~, strawbits 3,3~, strawbits 2,4~',
  guard: 'spears n1, coatpegs n2+2~, rack n4, cardtable 4,3, stool 3.2,3.4~ 0, broom e2~, basket w1~',
  // ---- shops and trades: each one has the things that only that trade has
  // a drawer for every wind there ever was, and somebody has been trying to make one with a bellows
  weatherw: 'cardindex n1+2, kiteframe n4, bellows e2, desk 2,3+2, stool 2.5,4.1~ 0, bookpile 1,5, windsock 5,5, hanging w2~ #2f6fa0, papers s1~, rug 3,5~ #2f6fa0',
  // all the rain that is left, in jars, and a seat by the stove to look at it from
  weathere: 'rainjars n1+2, umbrellas n3, stove n5, readtable 2,3, stool 1,3.2~ 0, stool 3,3.2~ 1, raingauge 5,5, basket s1~, papers e3~, scarf w2~, rug 3,5~ #5f7f9a',
  // the Office of Fog is one jar, one chair and one sheet that nobody lifts
  towerw: 'readtable 1,1, barometer n2~, sheeted 3,1, stool 2,1.6~ 0, candles e3, hanging w3~ #8fa0b0, rug 2,2.6~ #8fa0b0',
  // the smaller branch
  bank2: 'depositwall n1+2, bookcase n4, depositwall e1+2, scales w3, tinycounter 3,3, stool 2.2,1.6~ 0, queuerope 3,5~, rug 3,2~ #2f5f6f, plantpot s1, plantpot s5',
  // every trade has a corner, and one table to argue at
  trades: 'hanging n2~ #a8483a, handloom 1.5,1+2, basket n3~, bellows n6, bookcase n7, ingots e2, hanging e3~ #3f4a58, dipping w5+2, hanging w4~ #c99a3a, workbench 6.5,6+2 3.1416, sawhorse e5, hanging e4~ #5a7a4a, longtable 3,4+3, stool 3,4.9~ 0, stool 5,4.9~ 1, stool 4,3.1~ 2, stool 2.8,3.1~ 0, rug 4,4~ #7a4a34, ropecoil s4~',
  // somebody sleeps up here in case one falls, and has worn out the floor by the glass
  towere: 'cot 1,1x2 #2f3f7a, scope 3,1, scrolls e3, papers w3~, stool 2,1.4~ 0, rug 2,2.6~ #2f3f7a',
  // a fleet's worth of lamps, and no fleet
  wares: 'lamprack n1+2, lamprack n3+2, lamprack n6+2, bigcrate 1.5,3.5+2x2, hoist 6,3, lectern e5, papers 6,5.5~, sack e6, ropecoil s2~, broom e4~, ladderlean w5~',
  // the racks argue. The crate by the wall does not, and has been given room
  wares2: 'crate n2, chalkring 2,1.2~, palletrack n5+2, palletrack n7+2, palletrack 2,4+2, palletrack 5,4+2, barrel s1, sack s3, bigcrate 6.5,6+2, basket s4~, stool 8,5~ 0, papers 8,4.4~, ladderlean w3~, ropecoil w5~',
  // everything in its place, except whatever Gunnel lent to Fitch
  tools: 'toolwall n1+2, shelf n3 tools, shelf n4 tools, handles 1,4, bookpile 2,4, sawhorse 4,4, broom w2~, ropecoil w3~',
  // the stars are fakes, and they are what everybody comes in for
  general: 'shelf n1 tins, bookcase n2, showcase n3+2 #2a3560, shelf n5 tins, sack w2, barrel e3, crate e4, basket e2~, broom w3~, ropecoil 4,4.4~',
  clothes: 'hatstand n1, shelf n3 cloth, shelf n4 cloth, mannequin 4,3 -.7 #7a3f5a, mannequin 3,4 .4 #3f6f8f, papers s4~, rug 2.5,2.6~ #c99a3a, stool w2~, basket 2,3.5~',
  bows: 'bowwall n1+2, shelf n3 arrows, target e3, arrowtub e2, bookpile s2~, ropecoil s1~',
  magic: 'shelf n1 charms, candles n3, herbline w1+2~, globe w3, crystalball 3,3, scrolls e2, bookcase s1, rug 2,2~ #5a3f7a, stool 2,3.4~',
  // nobody has ever bought the one with the nest in it. She will not sell it, that is why
  armoury: 'dentrow e2+2, armour n1 crested, armour n2 dented, armour n5 copper, armour w2 leather, armour w4 nest, showcase s1+2 #8a2f2a, crate s3, barrel s5, spears e4, rug 3,3~ #a83a30, broom w3~, basket s4~',
  candle: 'dipping n1+2, shelf n3 wax, candletable w2+2, stool 2.4,2~, candles e3, basket e2~',
  gardener: 'cot 1,1x2 #5f7a4a, seedtrays n2+2, herbline n2+2~, stove n4, table 3,2, stool 4,2.3~, stool 2.2,2.2~, potswan 1,3, marrow 3,3, broom e3~',
  cook2: 'shelf n1 pans, basket n2~, menuboard n3~, fryers e2+2, bigfish w2+2~, supper 1,3 #c9782a, stool 1,4.3~, stool 2,3~, barrel s5, pots s4, broom s1~',
  // the smell is included
  tannery: 'tanframe n1+2 #c49a6a, hides n3+2, tanframe n5+2 #8a5f3f, tanvat 1,3, tanvat 1,4, papers s2~, workbench 3.5,3+2, stool 5,3.4~, sack s6, mannequin s5 #7a5232, ropecoil w2~, broom s3~',
  // the first oven is the small one. Nobody asks what happened to it
  bakery: 'shelf n1 loaves, papers n2~, breadrack n5, oven e2+2, dough s1+2, sack s5, sack s4, basket s3~, stool 2,2.4~'};
function laid(k: Kit) {
  for (const [id, m, c] of [['guard', 'spears', ''], ['barracks', 'armour', 'leather'], ['smithy', 'armour', 'copper'], ['foundry', 'handles', '']]) { const b = k.buildings.find(q => q.id === id)!; for (const d of k.decor) if (d.m === 'armour' && d.x > b.x && d.x < b.x + b.w - 1 && d.z > b.z && d.z < b.z + b.d - 1) { d.m = m; d.c = c || undefined; } }
  // the homes with a book to find keep their places, but not everybody owns the same bed, fire and table
  for (const [id, swap] of Object.entries({net_a: {bed: 'cot #2f6f86', fireplace: 'stove', table: 'supper #4f86a0'}, west_a: {bed: 'cot #c99a3a', table: 'supper #5a7a4a', shelf: 'dresser'}, bank_c: {table: 'supper #5f7a4a', fireplace: 'stove'}, cottage2: {bed: 'cot #5f7a4a', fireplace: 'stove'}, rusk: {bed: 'cot #6a8a9a', washstand: 'trunk #4f6f86'}, west_e: {bed: 'cot #8a5a7a'}, farmhouse: {table: 'supper #a8703a', bed: 'cot #8a5a2c'}, net_d: {bed: 'cot #a8483a'}} as Record<string, Record<string, string>>)) { const b = k.buildings.find(q => q.id === id); if (b) for (const d of k.decor) if (swap[d.m] && d.x > b.x && d.x < b.x + b.w - 1 && d.z > b.z && d.z < b.z + b.d - 1) { const [m, c] = swap[d.m].split(' '); d.m = m; if (c) d.c = c; } }
  for (const [id, plan] of Object.entries(LAID)) { k.lay(id, plan); }
}
/** the big rooms, each made for the one thing that happens in it */
function grand(k: Kit) {
  const big = (m: string, x: number, z: number, r = 0, s = 1, w = 1, d = 1) => { k.deco(m, x + (w - 1) / 2, z + (d - 1) / 2, r, s); for (let a = 0; a < w; a++) for (let q = 0; q < d; q++) k.solid.push([x + a, z + q]); };
  // the Weather House, laid out by hand: a carpet to the door, a brass sky at the far end between the maps, the big table, and clerks at their desks down both sides
  { const inside = (x: number, z: number) => x > 150 && x < 162 && z > 46 && z < 58; for (let i = k.decor.length; i--;) if (inside(k.decor[i].x, k.decor[i].z)) k.decor.splice(i, 1); for (let i = k.solid.length; i--;) if (inside(k.solid[i][0], k.solid[i][1])) k.solid.splice(i, 1); }
  for (const x of [153, 159]) for (const z of [49, 52, 55]) big('column', x, z); for (let z = 54; z < 58; z++) k.deco('runner', 156, z, 0, 1.2, false, '#2f6fa0'); big('orrery', 155, 48, 0, 1.05, 3, 2); k.deco('skymap', 153.4, 46.7, 0, 1); k.deco('skymap', 158.6, 46.7, 0, 1); k.deco('hanging', 156, 46.8, 0, 1, false, '#2f6fa0');
  k.deco('rug', 156, 52, 0, 1.3, false, '#2f6fa0'); k.deco('maptable', 156, 52, 0, 1); for (let a = -1; a <= 1; a++) k.solid.push([156 + a, 52]); k.deco('papers', 155.4, 51.1, .4, 1); k.deco('stool', 157.2, 53, 0, 1); k.deco('stool', 154.8, 53, 1, 1);
  for (const [x, w, s] of [[151, 150.8, 1], [160, 161.2, -1]]) { const far = s > 0 ? 151 : 161, r = s * Math.PI / 2; for (const z of [51, 55]) { big('desk', x, z, 0, 1, 2); k.deco('stool', x + .5 + s * .6, z + .95, z, 1); k.deco('papers', x + .5, z + 1.1, z, .8); } big('bookcase', far - s * .3, 47, r); big('bookcase', far - s * .3, 48, r); k.deco('hanging', w, 49.6, r, 1, false, '#2f6fa0'); k.deco('hanging', w, 53, r, 1, false, '#2f6fa0'); k.deco('hanging', w, 56.6, r, 1, false, '#2f6fa0'); k.deco('globe', far - s * .1, 53, r, 1); k.deco('candles', far - s * .3, 57, 0, 1, true); k.deco('plantpot', 156 + s * 2.6, 57, 0, 1, true); k.deco('bookpile', far + s * .9, 48.4, s, .9); }
  // the library: aisles, and the half that is still being built
  for (const x of [133, 134]) for (const z of [61, 64]) { big('bookcase', x, z); k.deco('bookcase', x, z - .55, Math.PI, 1); } big('sawhorse', 139, 64); k.deco('ladderlean', 139.6, 61, -1.57, 1); k.deco('woodpile', 138, 65.4, 1.57, .7); k.deco('papers', 137.5, 64.3, 0, 1.2); k.deco('globe', 137.6, 60, 0, 1);
  // the Trades Hall: one of everything that anybody in it makes
  big('workbench', 133, 80, 0, .9, 2); k.deco('handloom', 137, 80.3, -.5, .95); k.solid.push([137, 80]); k.deco('ropecoil', 133, 83.3, 0, 1); k.deco('stool', 134.2, 82.7, 0, 1); k.deco('stool', 135.8, 82.8, 1, 1); k.deco('stool', 136.2, 80.9, 1, 1);
  // the rope walk, and next to it nobody's fault
  big('ropewalk', 158, 120, 0, 1, 5); k.deco('ropewall', 158.6, 118.6, 0, 1); k.deco('ropewall', 164.4, 118.6, 0, 1); for (const [x, z] of [[164, 121.2], [165.3, 120.2], [165.2, 121.3], [157.2, 121.2]]) k.deco('ropecoil', x, z, x, 1.1); k.deco('stool', 163.4, 120.2, 0, 1);
  // the dyer, the kite loft and the tannery
  for (const [x, z] of [[140, 123], [142, 123]]) big('vat', x, z);
}
type Row = [id: string, name: string, x: number, z: number, w: number, d: number, door: Pt, wall: string, roof: string, style: string, trim: string, kind: Kind, floor?: number];
const build = (k: Kit, y: number, rows: Row[]) => { for (const [id, name, x, z, w, d, door, wall, roof, style, trim, kind, floor = FLOOR] of rows) { k.house(id, name, x, z, w, d, door, wall, roof, {style, trim, floor, ...(style === 'keep' ? {banner: trim} : {}), ...(y ? {y} : {})}); furnish(k, id, kind, trim); } for (const r of rows) { const [x, z] = r[6], X = x === r[2] ? -1 : x === r[2] + r[4] - 1 ? 1 : 0, Z = X ? 0 : z === r[3] ? -1 : 1; for (let i = 1; i < 4; i++) for (const s of [0, X ? 0 : 0]) if ([GRASS, MEADOW].includes(k.g(x + X * i + s, z + Z * i))) k.set(x + X * i + s, z + Z * i, PATH); } };

// ------------------------------------------------------------------ High Town
/** On the rise, behind its wall: the Weather House, which has had nothing to do for ten years, and everybody who works there */
function highTown(k: Kit) {
  const {put, deco, fence, oval, g, take} = k;
  build(k, RISE, [
    ['weather', 'The Weather House', 150, 46, 13, 13, [156, 58], '#ddd8c8', '#5a7fa8', 'keep', '#2f6fa0', 'hall', CHEQUER], ['weatherw', 'Office of Wind', 142, 50, 7, 8, [145, 57], '#d2ccba', '#4f7f9a', 'stone', '#2f6fa0', 'books', FLAG], ['weathere', 'Office of Rain (and Drizzle)', 164, 50, 7, 8, [167, 57], '#d2ccba', '#4f7f9a', 'stone', '#2f6fa0', 'books', FLAG],
    ['towerw', 'West Weather Tower', 136, 49, 5, 5, [138, 53], '#cfc9bb', '#3f6a94', 'tower', '#e8b84a', 'books'], ['towere', 'East Weather Tower', 172, 49, 5, 5, [174, 53], '#cfc9bb', '#3f6a94', 'tower', '#e8b84a', 'books'],
    ['library', 'The Unfinished Library', 131, 58, 11, 10, [136, 67], '#e8dcc0', '#8a4a3c', 'timber', '#7a3f2c', 'books'], ['museum', 'The House of Fallen Things', 171, 58, 11, 10, [176, 67], '#d8c8b0', '#6a5a9a', 'stone', '#5a4a86', 'show', CHEQUER],
    ['trades', 'The Trades Hall', 131, 78, 9, 8, [135, 78], '#e6d2a8', '#7a4a34', 'timber', '#8a3f2c', 'hall'], ['becalmed', 'The Becalmed Ship', 144, 79, 10, 8, [149, 79], '#c98d5a', '#3f6a6a', 'plank', '#e8b84a', 'tavern', PLANK],
    ['armoury', 'Dent and Daughters', 157, 79, 7, 7, [160, 79], '#b8b0a4', '#7a5a4c', 'stone', '#a83a30', 'forge', FLAG], ['bank2', 'Stillwind Bank, Smaller Branch', 176, 78, 7, 7, [179, 78], '#c6c2b4', '#4a6573', 'keep', '#2f5f6f', 'shop', CHEQUER], ['clock', 'The Clockmaker’s', 169, 78, 6, 6, [171, 78], '#efe0c4', '#5f7a9a', 'plaster', '#8a6a2a', 'craft', TILE],
    ['bank_a', 'Number 1, Riverside', 132, 87, 7, 5, [135, 91], '#f0dcb8', '#b0603a', 'plaster', '#4f7f86', 'home', TILE], ['bank_b', 'Number 2, Riverside', 145, 88, 6, 5, [148, 92], '#e4ccd0', '#8a4a5a', 'timber', '#7a3f4c', 'home'], ['bank_c', 'Number 3, Riverside', 152, 88, 7, 5, [155, 92], '#d8e0cc', '#6a8a5a', 'plaster', '#5f7a4a', 'rich', TILE], ['bank_d', 'Number 4, Riverside', 160, 87, 5, 5, [162, 91], '#f3e2c0', '#c0823f', 'timber', '#8a5a2c', 'home'], ['bank_e', 'Number 5, Riverside', 169, 87, 7, 5, [172, 91], '#ccd8e0', '#5a6a9a', 'plaster', '#3f5f8a', 'rich', TILE], ['bank_f', 'Number 7, Riverside', 178, 88, 6, 6, [181, 93], '#e8d0b0', '#a85a3a', 'timber', '#6a4a2c', 'home'],
    ['barracks', 'The Wall Watch', 176, 40, 8, 6, [179, 45], '#beb6a4', '#a0483c', 'stone', '#a43b32', 'forge', FLAG], ['candle', 'Wax and Wane', 126, 64, 5, 5, [128, 68], '#f0e0c0', '#a89050', 'thatch', '#d9793f', 'craft'], ['gardener', 'The Gardener’s Lodge', 138, 40, 6, 5, [143, 42], '#e4e0c0', '#7a9458', 'thatch', '#5f7a4a', 'home']]);
  // the palace court, the square, and the great vane that has pointed the same way for ten years
  put('vane', 155, 70, {id: 'vane'}, 3, 3); for (const x of [149, 163]) for (const z of [60, 63, 66]) deco('topiary', x, z, 0, 1.1, true); for (const [x, z] of [[152, 60], [160, 60]] as Pt[]) deco('statue', x, z, 0, .8, true); for (const [x, z] of [[153, 59], [159, 59], [152, 65], [160, 65], [148, 70], [164, 70], [148, 75], [164, 75], [130, 69], [130, 75], [139, 69], [139, 75], [172, 69], [172, 75], [183, 70], [183, 76], [144, 93], [160, 93], [176, 94], [131, 92], [141, 82], [165, 82]] as Pt[]) deco('lamp', x, z, 0, 1, true);
  for (const [x, z, r] of [[150, 68, 0], [162, 68, 0], [150, 76, Math.PI], [162, 76, Math.PI], [146, 69, .3], [167, 69, -.3], [152, 95, 0], [164, 95, 0]] as [number, number, number][]) deco('bench', x, z, r, 1, true); deco('bunting', 156.5, 76.4, 0, 1.3); deco('bunting', 146, 77, 0, 1.1);
  put('stall_pie', 159, 74, {}, 3, 1); put('stall_flower', 151, 74, {}, 3, 1); put('noticeboard', 168, 74, {id: 'board2'}); put('bankbox', 178, 82); put('bankbox', 180, 82); put('sign', 133, 70, {id: 'sign_high'}); put('hearth', 151, 80, {id: 'ship_hearth'}); put('exhibit', 173, 61, {id: 'ex_boot'}); put('exhibit', 176, 61, {id: 'ex_spoon'}); put('exhibit', 179, 61, {id: 'ex_hat'}); put('exhibit', 173, 64, {id: 'ex_cup'}); put('exhibit', 179, 64, {id: 'ex_empty'}); put('ledger', 156, 50, {id: 'forecast'}); put('ledger', 135, 61, {id: 'unfinished'}); put('mirror', 146, 84, {id: 'ship_mirror'});
  // the gardens behind: hedges in a square, with a dry fountain in the middle
  oval(157, 37, 15, 6, GRASS, 0, true); const hedge = (x: number, z: number) => { if (g(x, z) === GRASS && !k.used.has(x + ',' + z)) { deco('hedge', x, z, 0, 1, true); } }; for (let x = 146; x <= 168; x++) for (const z of [32, 42]) if (Math.abs(x - 157) > 1) hedge(x, z); for (let z = 33; z < 42; z++) for (const x of [146, 168]) if (Math.abs(z - 37) > 1) hedge(x, z); for (let x = 149; x <= 165; x++) for (const z of [35, 39]) if (Math.abs(x - 157) > 2) hedge(x, z);
  deco('fountain', 157, 37, 0, 1.2); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { k.solid.push([157 + a, 37 + b]); take(157 + a, 37 + b); } for (const [x, z] of [[153, 37], [161, 37]] as Pt[]) deco('bench', x, z, x < 157 ? 1.57 : -1.57, 1, true); for (const [x, z] of [[148, 34], [166, 34], [148, 40], [166, 40]] as Pt[]) deco('topiary', x, z, 0, 1.2, true); for (const [x, z] of [[143, 35], [171, 35], [173, 42], [141, 46], [130, 57], [184, 56], [184, 62]] as Pt[]) if (g(x, z) === GRASS) put('whitebeam', x, z);
  // the two lawns in front: the winds that are out, and the dent that the House of Fallen Things is proudest of
  for (const [m, x, z] of [['windrose', 145, 64], ['firstdent', 167, 65]] as [string, number, number][]) { deco(m, x, z); for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) if (Math.abs(a) + Math.abs(b) < 4) k.solid.push([x + a, z + b]); take(x - 2, z - 2, 5, 5); } for (const [x, z] of [[142, 60], [142, 68], [148, 68], [164, 60], [170, 60]] as Pt[]) deco('flower', x, z, x, 1.6);
  // window boxes will not do for everybody
  for (const [x, z] of [[134, 77], [137, 77], [147, 78], [151, 78], [159, 78], [162, 78], [134, 68], [138, 68], [174, 68], [178, 68], [154, 59.4], [158, 59.4]] as Pt[]) deco('plantpot', x, z, 0, 1.1, true); for (const [x, z] of [[141, 85], [155, 86], [165, 85], [175, 86], [184, 84], [130, 84]] as Pt[]) deco(x % 2 ? 'barrel' : 'crate', x, z, x, 1, true); deco('cart', 145, 77.4, 1.4, .95, true);
  wall(k, 186, 40, 97, 72); fence([[128, 58], [128, 62]], [], 'hedge');
}
/** the city wall: a run from north to south, with a gate where the road goes through and a tower every so often */
function wall(k: Kit, x: number, z0: number, z1: number, gate: number) {
  for (let z = z0; z <= z1; z++) { if (!k.g(x, z)) continue; if (Math.abs(z - gate) < 2) { k.set(x, z, COB); k.take(x - 1, z, 3, 1); continue; } k.solid.push([x, z]); k.take(x, z); if (Math.abs(z - gate) === 2) continue; k.deco('rampart', x, z, Math.PI / 2, 1); }
  k.deco('gatehouse', x, gate, Math.PI / 2, 1); for (let z = gate - 9; z >= z0; z -= 11) k.deco('walltower', x, z, 0, 1); for (let z = gate + 9; z <= z1; z += 11) k.deco('walltower', x, z, 0, 1);
}

// ------------------------------------------------------------------ Southbank and the harbour
/** Rope, fish and opinions. Boats that sailed the river now hang off the edge of the world and fish the clouds instead */
function southbank(k: Kit) {
  const {put, deco, fill, set, g, take} = k; fill(107, 114, 15, 3, PLANK); fill(110, 124, 12, 2, PLANK); for (let z = 108; z < 130; z++) for (let x = 116; x < 125; x++) if (g(x, z) === GRASS) set(x, z, x < 122 ? PLANK : COB);
  build(k, 0, [
    ['wares', 'Warehouse One', 126, 104, 9, 8, [130, 111], '#b07a4a', '#6a5a50', 'plank', '#3f6a8a', 'store', PLANK], ['wares2', 'Warehouse Three (There Is No Two)', 126, 119, 10, 8, [135, 122], '#a86a3e', '#5a6a6a', 'plank', '#8a3a2c', 'store', PLANK], ['drydock', 'The Dry Dock', 149, 103, 9, 7, [153, 109], '#e6cfa0', '#9a4a34', 'timber', '#2f5f6f', 'tavern', PLANK],
    ['ropes', 'The Loose End', 156, 118, 12, 5, [161, 118], '#d8b888', '#7a6a4a', 'plank', '#4a6a4a', 'craft', PLANK], ['foundry', 'Cinder Yard', 174, 116, 9, 7, [178, 116], '#a89a8c', '#5f554e', 'stone', '#5a4632', 'forge', FLAG], ['dyer', 'Madder and Woad', 138, 119, 7, 6, [141, 119], '#f0dcc0', '#7a4fa0', 'plaster', '#c23a6a', 'craft', TILE],
    ['net_a', 'Netmender’s cottage', 160, 104, 7, 6, [163, 109], '#e8dcc0', '#4f7f8a', 'thatch', '#2f7f9a', 'home'], ['net_b', 'Tar cottage', 139, 126, 6, 5, [144, 128], '#dcd0b4', '#7a5a3a', 'thatch', '#3f5f78', 'home'], ['net_c', 'Barnacle cottage', 154, 127, 7, 6, [157, 127], '#f0e0c8', '#b0603a', 'plaster', '#4f7f86', 'home', TILE], ['net_d', 'The Lodgers', 164, 127, 6, 6, [167, 127], '#d8c0a0', '#6a7a8a', 'timber', '#6a4a2c', 'rich'], ['net_e', 'Low cottage', 173, 127, 7, 5, [176, 127], '#e4d8b8', '#a89050', 'thatch', '#7a8a4a', 'home'], ['cook2', 'The Fry House', 174, 106, 7, 6, [177, 111], '#f4e4c0', '#c0622f', 'plaster', '#d9793f', 'craft', TILE]]);
  // the harbour front: boats tied up to nothing much, a crane, and nets drying
  for (const [x, z, r, s] of [[110, 111.6, .1, 1], [116, 118.7, 3.1, 1], [112, 121.8, .05, .9], [117, 127.6, 3.2, 1]] as number[][]) { k.decor.push({m: 'skiff', x, z, rot: r, k: s, y: -.35}); } deco('crane', 121, 110, -.5, 1, true); for (const [x, z] of [[121, 119], [120, 121], [122, 108], [121, 128]] as Pt[]) if (g(x, z)) deco('coil', x, z, x, 1, true); for (const [x, z] of [[123, 108], [124, 112], [123, 126], [124, 124], [120, 113], [119, 123]] as Pt[]) if (g(x, z)) deco(z % 2 ? 'crate' : 'barrel', x, z, x, 1, true); for (const [x, z, r] of [[113, 109, 0], [118, 116, .6], [114, 124, -.3], [119, 130, .2], [111, 119, 0]] as number[][]) { const e = [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [0, -1], [1, 1], [1, -1]].map(([a, b]) => [x + a, z + b] as Pt).find(([a, b]) => g(a, b) === PLANK && !k.used.has(a + ',' + b)); if (e) deco('moorpost', e[0], e[1], r, 1, true); } deco('nets', 123, 121, 1.57, 1, true); deco('nets', 122, 112.4, 0, 1, true);
  const edge: Pt[] = []; for (let x = 104; x < 126; x++) for (let z = 106; z < 132; z++) if (!g(x, z) && [[1, 0], [0, 1], [0, -1], [-1, 0]].some(([a, b]) => g(x + a, z + b) === PLANK) && openSky(g, x, z)) edge.push([x, z]); const spots = (d: string, n: number) => { for (let i = 0; i < n; i++) { let e = edge[0]; for (let t = 0; t < 60; t++) { e = edge[Math.floor(k.R() * edge.length)]; if (!k.objs.some(o => /_f$/.test(o.def) && Math.max(Math.abs(o.x - e[0]), Math.abs(o.z - e[1])) < 4)) break; } k.objs.push({def: d, x: e[0], z: e[1], alts: edge}); } }; spots('minnow_f', 2); spots('herring_f', 2); spots('skate_f', 2); spots('eel_f', 1);
  // Netmarket
  put('stall_smoke', 141, 110, {}, 3, 1); put('stall_rope', 147, 111, {}, 3, 1); put('noticeboard', 150, 116, {id: 'board3'}); deco('well', 145, 115, .2, 1, true); put('sign', 139, 105, {id: 'sign_south2'}); deco('bunting', 145, 112.4, .1, 1.2);
  put('furnace', 180, 119, {}, 2, 2); put('anvil', 178, 119, {id: 'anvil2'}); put('trough', 176, 118); put('range', 178, 107, {id: 'fry_range'}, 2); put('hearth', 155, 104, {id: 'dock_hearth'}); put('loom', 141, 122, {id: 'loom2'}, 2); put('bankbox', 176, 107, {id: 'bank_fry'});
  for (const [x, z] of [[137, 112], [137, 117], [148, 109], [159, 111], [169, 116], [172, 112], [184, 112], [153, 120], [146, 126], [160, 126], [171, 126], [125, 113], [125, 118], [182, 126], [152, 133]] as Pt[]) deco('lamp', x, z, 0, 1, true); for (const [x, z, r] of [[139, 116, 0], [152, 111, 0], [147, 117, 3.14], [167, 116, 0]] as [number, number, number][]) deco('bench', x, z, r, 1, true); for (const [x, z] of [[136, 108], [136, 105], [148, 105], [158, 108], [168, 107], [169, 119], [173, 118], [136, 124], [146, 120], [162, 129], [171, 130], [184, 118], [181, 108]] as Pt[]) deco(x % 3 ? 'barrel' : 'crate', x, z, x, 1, true);
  deco('washing', 150, 129.5, .1, 1); take(149, 129, 4, 1); deco('washing', 170, 131, 0, 1); deco('wagon', 183, 110, .1, 1, true); k.solid.push([182, 110], [184, 110]); for (const [x, z] of [[162, 132], [163, 132], [174, 132], [175, 132], [176, 132], [156, 133], [157, 133], [141, 131], [142, 131]] as Pt[]) if (g(x, z) === GRASS) deco('veg', x, z, 0, 1); for (const [x, z] of [[134, 134], [148, 136], [160, 137], [172, 135], [181, 132], [153, 100], [136, 100], [178, 100]] as Pt[]) if (g(x, z) === GRASS && !k.used.has(x + ',' + z)) put(x % 2 ? 'galeash' : 'whitebeam', x, z);
  for (const [x, z] of [[127, 115], [139, 132], [183, 130]] as Pt[]) k.mobs.push({id: 'wharfrat', x, z}); for (const [x, z] of [[128, 131], [131, 133], [126, 129], [134, 129], [130, 129]] as Pt[]) k.mobs.push({id: 'wharfrat', x, z});
  wall(k, 186, 105, 133, 114);
}

// ------------------------------------------------------------------ the West End
/** where the city runs out of money for cobbles and keeps chickens instead */
function westEnd(k: Kit) {
  const {put, deco, fence, g} = k;
  build(k, 0, [
    ['west_a', 'Thimble cottage', 55, 70, 7, 6, [58, 75], '#efdcb4', '#bd974a', 'thatch', '#a4532f', 'home'], ['west_b', 'Pocket cottage', 47, 71, 6, 5, [49, 75], '#e4e0c4', '#8a9a4e', 'thatch', '#4f7f86', 'home'], ['west_c', 'The Kite Loft', 37, 69, 7, 7, [40, 75], '#d8c0a0', '#7a4a5a', 'plank', '#e8a93a', 'craft', PLANK], ['west_d', 'Dumpling cottage', 54, 84, 7, 5, [57, 84], '#f0e0c8', '#b0603a', 'plaster', '#5f7a4a', 'home', TILE], ['west_e', 'Long cottage', 41, 84, 8, 5, [45, 84], '#e6d4b4', '#a89050', 'thatch', '#7a3f4c', 'home'],
    ['stables', 'Plod’s Stables', 30, 86, 8, 7, [37, 89], '#b0623a', '#7a6a5a', 'plank', '#5a4632', 'stable', STRAW], ['tannery', 'Hyde and Seeker', 41, 93, 8, 6, [48, 96], '#c8a880', '#6a5a4a', 'timber', '#4a6a4a', 'craft', FLAG], ['bakery', 'The Second Oven', 57, 92, 7, 6, [57, 95], '#f4e2bc', '#c07a3a', 'plaster', '#d9793f', 'craft', TILE]]);
  put('range', 60, 93, {id: 'west_range'}, 2); put('hearth', 46, 85, {id: 'west_hearth'}); put('sign', 62, 77, {id: 'sign_west'}); fence([[29, 94], [29, 101], [46, 101]], [[38, 101]], 'rail'); fence([[38, 93], [38, 94]], [], 'rail'); fence([[53, 90], [61, 90]], [[56, 90]], 'hedge'); fence([[46, 69], [54, 69]], [], 'hurdle'); fence([[40, 83], [36, 83]], [], 'hurdle'); fence([[62, 70], [62, 74]], [], 'hedge');
  for (const [x, z] of [[60, 77], [52, 77], [44, 78], [36, 77], [52, 86], [53, 95], [36, 82]] as Pt[]) deco('lamp', x, z, 0, 1, true); for (const [x, z] of [[53, 76], [61, 82], [45, 76], [39, 91], [49, 93], [56, 91], [36, 75], [50, 83]] as Pt[]) deco(x % 2 ? 'barrel' : 'crate', x, z, x, 1, true); for (const [x, z] of [[48, 68], [49, 68], [50, 68], [51, 68], [49, 67], [50, 67], [55, 82], [59, 82], [42, 91], [43, 91], [44, 91]] as Pt[]) if ([GRASS, MEADOW].includes(g(x, z))) deco('veg', x, z, 0, 1);
  deco('washing', 50, 91, 0, 1); deco('cart', 40, 78, .3, 1, true); deco('woodpile', 62, 86, 0, 1, true); deco('hay', 31, 95, 0, 1, true); deco('hay', 33, 99, 1, 1, true); deco('kitemast', 47, 82); for (let x = 46; x < 49; x++) for (let z = 81; z < 84; z++) k.solid.push([x, z]); k.take(45, 80, 5, 4); deco('bigtree', 39, 81, 0, .62); k.solid.push([39, 81]); deco('bench', 53, 82, 3.14, 1, true); deco('kitefly', 34, 74, .4, 1); deco('kitefly', 41, 66, 2, 1); deco('well', 60, 80.4, 0, 1, true);
  for (const [x, z] of [[63, 67], [57, 66], [35, 68], [52, 98], [58, 101], [47, 104], [62, 90]] as Pt[]) if (g(x, z) === GRASS && !k.used.has(x + ',' + z)) put(x % 2 ? 'whitebeam' : 'galeash', x, z);
}

// ------------------------------------------------------------------ the farms, outside the east gate
function farms(k: Local) {
  const {put, deco, fill, road, g, set, house, against, fence, R} = k; void R; void fill;
  road([[70, 50], [73, 41], [72, 52], [77, 57], [82, 62]], 1.2, PATH); road([[73, 42], [77, 38]], 1, PATH);
  house('barn','Stook’s barn',75,31,7,6,[78,36],'#b8623a','#8a7464',{style:'plank',floor:STRAW,trim:'#7a3a22'}); house('farmhouse', 'Harrowgate Farm', 73, 91, 8, 6, [77, 91], '#f0dcb0', '#a85a3a', {style: 'timber', floor: TILE, trim: '#5f7a4a'}); against('farmhouse', 'n', 1, 'dresser'); against('farmhouse', 's', 2, 'bed', '#5f7a4a'); against('farmhouse', 's', 5, 'fireplace'); deco('table', 78, 94, 0, 1, true);
  for (const [x, z] of [[78, 37], [78, 38], [77, 39]] as Pt[]) set(x, z, PATH); deco('hay', 77, 32, 0, 1, true); deco('hay', 80, 33, .4, 1, true); deco('hay', 76, 35, 1, 1, true); against('barn', 'n', 3, 'sack'); against('barn', 'e', 3, 'barrel'); fence([[76, 38], [82, 38]], [[78, 38], [77, 38]]); deco('scarecrow', 85, 41, .4, 1, true); deco('scarecrow', 78, 49, -.4, 1, true); deco('kitefly', 90, 32, 1, 1);
  put('sign', 72, 44, {id: 'sign_field'}); for (const [x, z] of [[78,42],[81,46],[77,47],[83,42],[80,50],[84,48]] as Pt[]) k.mobs.push({id: 'nibbler', x, z}); for (const [x, z] of [[88,43],[90,47],[87,51],[91,51],[85,54]] as Pt[]) k.mobs.push({id: 'chaffling', x, z}); for (const [x, z] of [[84,32],[88,35],[92,38],[86,28]] as Pt[]) k.mobs.push({id: 'crowkite', x, z});
  for (let x = 82; x <= 92; x++) for (const z of [57, 67]) if (g(x, z)) deco('wall', x, z, 0, 1, true); for (let z = 58; z <= 66; z++) for (const x of [82, 92]) if (g(x, z) && !(x === 82 && (z === 62 || z === 61))) deco('wall', x, z, 1.5708, 1, true);
  put('oldpost', 87, 59, {id: 'oldpost'}); k.mobs.push({id: 'tatter', x: 87, z: 62}); deco('crookgate', 82, 61.5, 1.5708, 1); for (const [x, z, r, v] of [[85, 58.5, 0, 0], [89.2, 58.6, .05, 1], [91, 61.6, 1.55, 2], [90.9, 65, 1.6, 0], [84.7, 65.6, .04, 2], [88.2, 65.7, -.05, 1], [84.6, 59.8, .08, 2], [89.3, 60, -.06, 0], [83.3, 64.4, 1.5, 1]] as number[][]) deco('deadbed', x, z, r, 1, false, String(v)); deco('coldframe', 90.6, 58.4, 0, 1, true); deco('coldframe', 83.4, 65.9, 3.1, .95, true); deco('crowrail', 87, 67.1, 3.14, 1.05); deco('crowrail', 92.2, 64, -1.57, 1); for (let i = 0; i < 6; i++) deco('hay', 73 + i % 2, 47 + i * 1.5 | 0, i, 1, true);
  // the far orchard, planted in straight lines by somebody who trusted straight lines
  // thirty-six of them, in six rows of six. One of Wilmot's is no longer where he put it (see 'pear' in secrets.ts), and round the back is the circle his wife liked
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const x = 83 + i * 3, z = 92 + j * 3; if (i + j) put('pear_tree', x, z); if (i % 2 && j < 5) set(x + 1, z + 1, MEADOW); }
  for (let z = 90; z < 109; z++) for (const x of [90, 91]) if (g(x, z)) set(x, z, PATH); for (let x = 82; x < 100; x++) if (g(x, 99) && g(x, 100)) set(x, 99, PATH);
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + .3; put('pear_tree', Math.round(75 + Math.sin(a) * 3.1), Math.round(103 + Math.cos(a) * 2.7)); } /* the bench in the middle is a thing to look at: see 'ring' in secrets.ts */ deco('flower', 74, 102, 0, 1); deco('flower', 76, 104, 2, 1);
  deco('fruitladder', 86.75, 96, -1.57, 1, true); deco('fruitladder', 94.75, 102, 1.4, 1, true); deco('fruitcrate', 88, 94, .3, 1, true); deco('fruitcrate', 85, 100, 1.2, 1, true); deco('fruitcrate', 94, 96, 2.2, 1, true); deco('basket', 93, 100, 1, 1.1, true); deco('basket', 97, 104, 2, 1.1, true); deco('fruitpress', 81, 100, .3, 1, true); deco('barrel', 81, 102, 0, 1, true); deco('barrel', 80, 101, 1, 1, true); for (const [x, z] of [[80, 106], [82, 107], [84, 108]] as Pt[]) deco('beehive', x, z, .3, 1, true); deco('scarecrow', 94, 99, .2, 1, true); deco('cart', 81, 93, .4, 1, true); deco('hay', 71, 95, .4, 1, true); fence([[70, 97], [70, 110]], [[70, 103], [70, 104]]); k.mobs.push({id: 'crowkite', x: 90, z: 99}, {id: 'crowkite', x: 96, z: 94}, {id: 'crowkite', x: 87, z: 104}, {id: 'crowkite', x: 93, z: 106}, {id: 'nibbler', x: 82, z: 97});
}

// ------------------------------------------------------------------ Cloud’s Edge
function cliff(k: Local) {
  const {put, deco, fill, g, R} = k; fill(6, 45, 6, 3, PLANK); deco('kitefly', 8, 40, 1, 1);
  put('sign', 15, 43, {id: 'sign_cliff'}); const edge: Pt[] = [];
  for (let x = 1; x < 24; x++) for (let z = 34; z < 58; z++) if (!g(x, z) && [[1,0],[0,1],[0,-1],[-1,0]].some(([a, b]) => g(x + a, z + b)) && (x < 14) && openSky(g, x, z)) edge.push([x, z]);
  const spots = (d: string, n: number) => { for (let i = 0; i < n; i++) { let e = edge[0]; for (let t = 0; t < 60; t++) { e = edge[Math.floor(R() * edge.length)]; if (!k.objs.some(o => /_f$/.test(o.def) && Math.max(Math.abs(o.x - e[0]), Math.abs(o.z - e[1])) < 3)) break; } k.objs.push({def: d, x: e[0], z: e[1], alts: edge}); } };
  spots('minnow_f', 3); spots('herring_f', 3); spots('skate_f', 2); spots('eel_f', 2); spots('pike_f', 1); spots('moonfin_f', 1); deco('barrel', 12, 48, 0, 1, true); deco('crate', 13, 49, .4, 1, true); deco('bench', 15, 48, .2, 1, true);
}

/** the river bed itself: gravel, reeds, boats where they were left, and three bridges with nothing under them */
function river(k: Kit) {
  const {set, g, deco, scatter, R, oval} = k; for (let i = 1; i < RIVER.length; i++) { const [a, b] = RIVER[i - 1], [c, d] = RIVER[i], n = Math.ceil(Math.hypot(c - a, d - b) * 2); for (let q = 0; q <= n; q++) { const x = a + (c - a) * q / n, z = b + (d - b) * q / n, r = x > 118 ? 2.2 : 1.75; for (let p = -3; p <= 3; p++) for (let s = -3; s <= 3; s++) { const X = Math.round(x + p), Z = Math.round(z + s); if (Math.hypot(X - x, Z - z) < r && [GRASS, MEADOW, PATH].includes(g(X, Z)) && !k.used.has(X + ',' + Z) && !BRIDGES.some(b => Math.abs(X - b) < 3)) set(X, Z, GRAVEL); } } }
  for (const [x, z] of [[142, 99], [170, 102]] as Pt[]) { for (let a = -2; a <= 2; a++) for (let b = -3; b <= 3; b++) set(x + a, z + b, COB); for (const a of [-2, 2]) for (let b = -2; b <= 2; b++) { k.solid.push([x + a, z + b]); k.take(x + a, z + b); } deco('bridge', x, z, Math.PI / 2, 1.08); }
  /* what a river leaves behind when it goes, and what people still do about it */ for (const [m, x, z, r] of [['depthpost', 146, 97, .2], ['drychair', 157, 98, .5], ['buoy', 164, 98, .8], ['toyfleet', 176, 101, .3]] as [string, number, number, number][]) { let at: Pt | null = null; for (let q = 0; q < 6 && !at; q++) for (let a = -q; a <= q && !at; a++) for (let b = -q; b <= q && !at; b++) if (g(x + a, z + b) === GRAVEL && !k.used.has((x + a) + ',' + (z + b))) at = [x + a, z + b]; if (at) deco(m, at[0], at[1], r, 1, true); }
  scatter(22, 120, 90, 96, 20, [GRAVEL], 2, (x, z) => deco('boulder', x, z, R() * 6, .5 + R() * .4, true)); scatter(16, 118, 88, 98, 22, [GRASS], 0, (x, z) => deco('reeds', x, z, x, 1.1), (x, z) => toRiver(x, z) < 3.4); deco('rowboat', 152, 98.6, .3, 1); k.solid.push([151, 99], [152, 98]); deco('rowboat', 182, 101.4, 1.2, 1); k.solid.push([182, 101], [182, 102]); deco('bones', 163, 100, 1, .8); oval(82, 95, 2.4, 2, GRAVEL, .1, true);
}

// ------------------------------------------------------------------ the country all round
function wilds(k: Kit) {
  const {put, deco, scatter, R, fence, g} = k, wood = (d: string, n: number, x: number, z: number, a: number, b: number) => scatter(n, x, z, a, b, [GRASS], 1, (p, q) => put(d, p, q, {rot: R() * 6}));
  // the deep woods: older, darker, and worth the walk
  wood('hornbeam', 12, 20, 40, 34, 26); wood('galeash', 16, 14, 26, 46, 38); wood('copperleaf', 8, 22, 18, 40, 22); wood('thunderoak', 7, 14, 34, 24, 26); wood('skyroot', 4, 18, 18, 26, 16); wood('whitebeam', 14, 42, 48, 24, 20); scatter(34, 12, 18, 54, 48, [GRASS], 1, (x, z) => deco(['bush', 'boulder', 'deadlog', 'bush', 'mushrooms'][Math.floor(R() * 5)], x, z, R() * 6, .7 + R() * .6, true)); for (const [x, z] of [[27, 32], [33, 32], [28, 37], [33, 37]] as Pt[]) deco('reeds', x, z, x, 1);
  k.mobs.push(...([['bramblehog', 48, 44], ['bramblehog', 52, 40], ['thornback', 24, 46], ['thornback', 28, 50], ['thornback', 22, 52], ['thornback', 36, 28], ['gloamling', 40, 58], ['gloamling', 37, 54], ['longshade', 24, 28], ['longshade', 28, 25], ['longshade', 33, 23]] as [string, number, number][]).map(([id, x, z]) => ({id, x, z})));
  // the downs: sheep, stone and a great deal of sky. Nothing may grow on the chalk kite
  for (let x = 143; x < 168; x++) for (let z = 17; z < 34; z++) if (chalkKite(x, z) < 1.6) k.used.add(x + ',' + z);
  for (const [d, n] of [['grey_rock', 6], ['hum_rock', 5], ['salt_rock', 5], ['hush_rock', 5], ['sky_rock', 2], ['kite_rock', 3]] as [string, number][]) scatter(n, 104, 17, 29, 13, [STONE], 1, (x, z) => put(d, x, z, {rot: R() * 6})); scatter(30, 84, 12, 74, 24, [GRASS, STONE], 1, (x, z) => deco('boulder', x, z, R() * 6, .7 + R() * .8, true)); wood('galeash', 10, 84, 12, 72, 22); wood('hornbeam', 5, 130, 14, 28, 18); deco('kitefly', 128, 26, 1, 1.2); deco('kitefly', 144, 22, 2.4, 1);
  k.mobs.push(...([['stoneback', 112, 28], ['stoneback', 122, 30], ['mossback', 118, 20], ['mossback', 126, 21], ['mossback', 109, 21], ['galecrow', 138, 24], ['galecrow', 146, 28], ['galecrow', 142, 20], ['galecrow', 150, 26], ['crowkite', 134, 34], ['crowkite', 128, 34]] as [string, number, number][]).map(([id, x, z]) => ({id, x, z}))); put('sign', 103, 37, {id: 'sign_downs'});
  // the heath, and what is left of the old weather station: a wall with a window, a mast, a made bed and a desk
  for (let x = 20; x < 33; x++) for (let z = 117; z < 131; z++) k.used.add(x + ',' + z);
  deco('stationwall', 26, 119, 0, 1); for (let x = 24; x < 29; x++) k.solid.push([x, 119]); deco('stationmast', 29, 122, 0, 1, true); deco('stationbed', 23, 126, 0, 1, true); k.solid.push([23, 125], [23, 127]); deco('stationdesk', 28, 127, Math.PI, 1, true); k.solid.push([27, 127], [29, 127]); deco('stool', 28, 126, .4, 1);
  /* the Old Lady: the biggest kite there ever was, on the rise by the path. Five stones that sang, and trees that still lean */
  for (let x = 34; x < 45; x++) for (let z = 108; z < 120; z++) if (Math.hypot(x - 39, z - 113.5) < 5.6) k.used.add(x + ',' + z); deco('kitebones', 38.6, 112.6, .55, 1.2); for (const [x, z] of [[37, 110], [37, 111], [38, 112], [39, 113], [39, 114], [40, 115]] as Pt[]) k.solid.push([x, z]);
  for (let x = 45; x < 57; x++) for (let z = 126; z < 137; z++) if (Math.hypot(x - 51, z - 131) < 5.6) k.used.add(x + ',' + z); deco('singstone', 51, 128, 0, 1.1, true, '0'); deco('singstone', 54, 130, -1.1, 1, true, '1'); deco('singstone', 53, 134, 2.5, 1, true, '2'); deco('singstone', 49, 134, .4, 1, true, '3'); deco('singstone', 47, 130, 1.2, 1.05, true, '1');
  for (const [x, z, r, s] of [[33, 116, .1, 1.1], [45, 109, .2, 1], [57, 116, 0, 1.2], [22, 113, .25, 1], [42, 128, .1, 1.05], [31, 135, .2, 1]]) deco('windtree', x, z, r, s, true);
  wood('hornbeam', 3, 20, 106, 40, 30); wood('copperleaf', 2, 18, 108, 30, 28); wood('galeash', 9, 20, 104, 46, 34); scatter(30, 18, 104, 48, 36, [GRASS, MEADOW], 1, (x, z) => deco(R() < .6 ? 'boulder' : 'bush', x, z, R() * 6, .7 + R() * .7, true)); fence([[21, 119], [31, 119], [31, 129]], [[24, 119], [25, 119], [26, 119], [27, 119], [28, 119], [29, 119], [31, 124], [31, 125]], 'wall'); fence([[21, 119], [21, 126]], [[21, 122]], 'wall'); fence([[24, 129], [31, 129]], [], 'wall'); put('ledger', 24, 121, {id: 'station'}); put('sign', 47, 115, {id: 'sign_heath'});
  k.mobs.push(...([['bramblehog', 40, 118], ['bramblehog', 46, 124], ['bramblehog', 52, 120], ['gloamling', 27, 126], ['gloamling', 24, 123], ['gloamling', 29, 121], ['longshade', 26, 133], ['thornback', 36, 132], ['thornback', 42, 134], ['stoneback', 54, 130]] as [string, number, number][]).map(([id, x, z]) => ({id, x, z})));
  // the windbreak north of the barley, and single trees everywhere else, so no stretch of grass is only grass
  wood('thunderoak', 5, 190, 36, 24, 18); wood('hornbeam', 7, 188, 34, 28, 20); wood('copperleaf', 5, 190, 36, 24, 20); wood('whitebeam', 6, 188, 96, 30, 18); wood('galeash', 8, 176, 24, 34, 24); wood('copperleaf', 4, 130, 126, 50, 14); wood('hornbeam', 4, 130, 130, 50, 12); wood('whitebeam', 8, 26, 62, 34, 40); wood('galeash', 6, 60, 98, 22, 20); wood('whitebeam', 6, 104, 88, 20, 30); fence([[200, 38], [207, 38], [207, 45]], [[204, 38]], 'wall'); fence([[200, 38], [200, 42]], [], 'wall'); k.mobs.push({id: 'thornback', x: 196, z: 40}, {id: 'thornback', x: 202, z: 45}, {id: 'bramblehog', x: 192, z: 46}, {id: 'crowkite', x: 206, z: 48});
  const pl = (d: string, n: number, x: number, z: number, a: number, b: number, on = [GRASS, MEADOW]) => scatter(n, x, z, a, b, on, 0, (p, q) => k.objs.push({def: d, x: p, z: q, rot: R() * 6})); pl('nettle_p', 6, 30, 104, 36, 30); pl('dusk_p', 5, 20, 26, 34, 34); pl('wind_p', 6, 88, 14, 60, 18, [GRASS]); pl('honey_p', 4, 190, 104, 26, 20, [GRASS]); pl('lily_p', 3, 30, 110, 30, 22); pl('moss_p', 2, 20, 120, 14, 12, [DIRT]); pl('vine_p', 6, 18, 24, 50, 40, [GRASS]); pl('bellmint_p', 5, 130, 98, 50, 34, [GRASS]); void g;
}

// ------------------------------------------------------------------ the Sinkhole, forty below
function sinkhole(k: Local) {
  const {put, deco, fill, road, g, set} = k;
  k.oval(114, 42, 6, 5.5, CAVE, .06); k.oval(128, 38, 8, 6, CAVE, .06); k.oval(142, 28, 7.5, 8, CAVE, .05); k.oval(124, 18, 9, 7, CAVE, .05); fill(118, 38, 5, 4, CAVE); fill(133, 32, 5, 5, CAVE); fill(130, 20, 7, 4, CAVE); k.oval(112, 16, 5, 5, CAVE, .05); fill(114, 15, 4, 3, CAVE); road([[114, 42], [121, 40], [128, 38], [135, 34], [142, 29], [134, 22], [124, 18]], 1.2, CAVE); for (let x = 108; x < 152; x++) for (let z = 4; z < 52; z++) if (g(x, z) && Math.abs(Math.hypot(x - 128, (z - 38) * 1.4) - 5) < 1.4) set(x, z, GRAVEL); k.oval(143, 27, 3.2, 3.6, WATER, .06, true);
   for (const [x, z] of [[110, 40], [118, 44], [122, 41], [131, 34], [134, 37], [137, 24], [146, 33], [131, 17], [120, 22], [117, 14], [109, 13]] as Pt[]) if (g(x, z)) deco('torch', x, z, 0, 1, true); for (const [x, z, c] of [[124, 34, '#6fc0d8'], [139, 32, '#6fc0d8'], [147, 24, '#8f78d8'], [126, 13, '#6fc0d8'], [110, 19, '#8f78d8']] as [number, number, string][]) if (g(x, z)) deco('crystals', x, z, x, 1.2, true, c); for (const [x, z] of [[112, 45], [126, 42], [138, 21], [145, 21], [118, 20], [129, 23]] as Pt[]) if (g(x, z)) deco('stalagmite', x, z, x, 1.1, true); deco('rowboat', 130, 40, 1.2, 1); k.solid.push([130, 40], [130, 41]); deco('bones', 121, 16, 1, 1); deco('mushrooms', 140, 34, 0, 1.6); deco('mushrooms', 112, 38, 2, 1.4);
  /* what the miners left, and what the water made: a hole forty paces down ought to be full of things */
  const open = (x: number, z: number, r = 1) => { for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) if (!g(x + a, z + b) || k.used.has((x + a) + ',' + (z + b))) return false; return true; };
  for (const [x, z] of [[115, 41], [125, 36], [130, 35], [138, 29], [146, 29], [121, 19], [127, 21], [130, 18], [113, 17]] as Pt[]) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, -1]]) if (open(x + a, z + b)) { deco('cavepillar', x + a, z + b, x * 1.7, .9 + (x % 4) * .08, true); break; }
  for (let i = 0; i < 6; i++) if (g(113 + i, 43)) deco('rails', 113 + i, 43, 0, 1); if (open(119, 43, 0)) deco('minecart', 119, 43, 0, 1, true); for (const [x, z] of [[116, 39], [133, 35], [134, 22]] as Pt[]) if (g(x, z)) deco('prop', x, z, x > 130 ? 1.2 : 0, 1.15);
  for (let i = 0, n = 0; i < 400 && n < 26; i++) { const x = 108 + (i * 17) % 42, z = 6 + (i * 29) % 44; if (!g(x, z) || !open(x, z, 0)) continue; const wall = !g(x + 1, z) || !g(x - 1, z) || !g(x, z + 1) || !g(x, z - 1); if (wall !== (n % 3 < 2)) continue; deco(wall ? 'glowcaps' : 'puddle', x + .2, z - .1, i, .9 + i % 4 * .14); n++; }
  put('mural', 124, 12, {id: 'mural'}); k.solid.push([123, 12], [125, 12]); put('hoard', 110, 15, {id: 'hoard'}); k.mobs.push(...[[128, 36], [125, 39], [140, 31], [138, 27], [125, 19], [121, 18], [128, 17]].map(([x, z]) => ({id: 'dripling', x, z})));
}

/** the Whisper Woods, closed in: more trunks than there is room for, and small lights that nobody put there */
function thicket({put, deco, scatter, R}: Kit) {
  for (const [d, n, x, z, a, b] of [['hornbeam', 13, 10, 8, 52, 46], ['galeash', 12, 8, 10, 56, 46], ['thunderoak', 6, 10, 12, 46, 40], ['copperleaf', 4, 14, 10, 46, 36]] as [string, number, number, number, number, number][]) scatter(n, x, z, a, b, [GRASS], 1, (p, q) => { if (inWoods(p, q) > .5) put(d, p, q, {rot: R() * 6}); });
  scatter(46, 8, 8, 58, 48, [GRASS], 0, (x, z) => { if (inWoods(x, z) > .5) deco('glowcaps', x + R() * .4 - .2, z + R() * .4 - .2, R() * 6, .8 + R() * .7); }); scatter(16, 8, 8, 58, 48, [GRASS], 1, (x, z) => { if (inWoods(x, z) > .5) deco('oldstump', x, z, R() * 6, .9 + R() * .4, true); });
}
/** flowers, bushes and mushrooms, wherever nothing else is */
function charms({deco, scatter, R}: Kit) {
  scatter(700, 8, 12, 212, 128, [GRASS, MEADOW], 0, (x, z) => deco(R() < .05 ? 'mushrooms' : 'flower', x + R() * .6 - .3, z + R() * .6 - .3, R() * 6, .8 + R() * .6));
  scatter(130, 8, 12, 212, 128, [GRASS, MEADOW], 1, (x, z) => deco(R() < .6 ? 'bush' : R() < .6 ? 'boulder' : 'deadlog', x, z, R() * 6, .7 + R() * .4, true));
}
export type {Building};
