/** Where everything stands. x runs west to east, z runs north to south, one unit is one tile. */
import type {Building, Decor, Pt} from '../sim/world';
import {rng} from '../sim/rng';
const V = 0, GRASS = 1, PATH = 2, COB = 3, FLOOR = 4, WHEAT = 5, STONE = 6, DIRT = 7, MEADOW = 8, WATER = 9, STRAW = 10, PLANK = 11;
export interface PlacedObj { def: string; x: number; z: number; id?: string; rot?: number; alts?: Pt[] }
export interface MapPlan { w: number; h: number; ground: Uint8Array; objs: PlacedObj[]; buildings: Building[]; decor: Decor[]; solid: Pt[]; mobs: {id: string; x: number; z: number; when?: string}[]; start: Pt; extraStarts: Pt[]; wake: Pt; height(x: number, z: number): number; area(x: number, z: number): {id: string; name: string} }
const cache: Record<string, () => MapPlan> = {cradle, windreach};
export const buildMap = (id: string) => cache[id]();

function kit(w: number, h: number, seed: number) {
  const ground = new Uint8Array(w * h), objs: PlacedObj[] = [], decor: Decor[] = [], solid: Pt[] = [], buildings: Building[] = [], mobs: MapPlan['mobs'] = [], R = rng(seed), used = new Set<string>();
  const g = (x: number, z: number) => x < 0 || z < 0 || x >= w || z >= h ? 0 : ground[z * w + x];
  const set = (x: number, z: number, v: number) => { if (x >= 0 && z >= 0 && x < w && z < h) ground[z * w + x] = v; };
  const fill = (x: number, z: number, W: number, D: number, v: number, only?: number) => { for (let a = x; a < x + W; a++) for (let b = z; b < z + D; b++) if (only === undefined || g(a, b) === only) set(a, b, v); };
  const oval = (cx: number, cz: number, rx: number, rz: number, v: number, wob = 0, land = false) => { for (let x = 0; x < w; x++) for (let z = 0; z < h; z++) { const dx = (x - cx) / rx, dz = (z - cz) / rz, a = Math.atan2(dz, dx); if (Math.hypot(dx, dz) < 1 + wob * (Math.sin(a * 5 + cx) + Math.sin(a * 9 + cz) * .6) && (!land || g(x, z))) set(x, z, v); } };
  const road = (pts: Pt[], r: number, v: number) => { for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, d] = pts[i], n = Math.ceil(Math.hypot(c - a, d - b) * 2); for (let k = 0; k <= n; k++) { const x = a + (c - a) * k / n + Math.sin(k * .35) * .4, z = b + (d - b) * k / n + Math.cos(k * .3) * .4; for (let p = Math.floor(x - r); p <= x + r; p++) for (let q = Math.floor(z - r); q <= z + r; q++) if (Math.hypot(p - x, q - z) <= r && [GRASS, MEADOW, WHEAT, DIRT, STONE].includes(g(p, q))) set(p, q, v); } } };
  const take = (x: number, z: number, W = 1, D = 1) => { for (let a = 0; a < W; a++) for (let b = 0; b < D; b++) used.add((x + a) + ',' + (z + b)); };
  const put = (def: string, x: number, z: number, o: Partial<PlacedObj> = {}, W = 1, D = 1) => { objs.push({def, x, z, ...o}); take(x, z, W, D); };
  const deco = (m: string, x: number, z: number, rot = 0, k = 1, block = false, c?: string) => { decor.push({m, x, z, rot, k, c}); if (block) { solid.push([Math.round(x), Math.round(z)]); take(Math.round(x), Math.round(z)); } };
  /** scatter n things in a box on the given ground, keeping them apart so there is always a way through */
  const scatter = (n: number, x: number, z: number, W: number, D: number, on: number[], gap: number, f: (x: number, z: number) => void, ok?: (x: number, z: number) => boolean) => {
    for (let t = 0; n > 0 && t < 4000; t++) { const a = x + Math.floor(R() * W), b = z + Math.floor(R() * D); if (!on.includes(g(a, b)) || (ok && !ok(a, b))) continue; let bad = false; for (let p = -gap; p <= gap; p++) for (let q = -gap; q <= gap; q++) if (used.has((a + p) + ',' + (b + q))) bad = true; if (bad) continue; take(a, b); f(a, b); n--; }
  };
  const house = (id: string, name: string, x: number, z: number, W: number, D: number, door: Pt, wall: string, roof: string) => { fill(x, z, W, D, FLOOR); buildings.push({id, name, x, z, w: W, d: D, door, wall, roof}); take(x - 1, z - 1, W + 2, D + 2); };
  return {ground, objs, decor, solid, buildings, mobs, R, g, set, fill, oval, road, take, put, deco, scatter, house, used};
}

// =================================================================== the Cradle
function cradle(): MapPlan {
  const w = 48, h = 44, k = kit(w, h, 5), {put, deco, fill, road, g, set} = k;
  k.oval(24, 22, 20.5, 16.5, GRASS, .03); fill(5, 29, 9, 7, GRASS);
  // the first cell
  fill(6, 30, 7, 6, STRAW); for (let x = 5; x <= 13; x++) { set(x, 29, V); set(x, 36, V); } for (let z = 29; z <= 36; z++) { set(5, z, V); if (z !== 32) set(13, z, V); } set(13, 32, FLOOR);
  road([[14,32],[20,31],[28,33],[35,31],[37,24],[36,17],[30,15],[23,15],[16,16],[11,18],[12,22],[20,23]], 1.3, DIRT); road([[20,31],[21,23]], 1.2, DIRT); road([[21,23],[28,24],[36,22]], 1, DIRT);
  k.oval(21, 22, 3.6, 3.6, COB, 0, true);
  fill(26, 8, 8, 4, WATER); fill(25, 12, 10, 1, COB);
  k.oval(16, 12, 4, 2.8, DIRT, .03, true);
  deco('lamp', 15, 33, 0, 1, true);
  put('arrivals', 7, 34); put('scratches', 6, 30);
  for (const [x, z] of [[34,27],[37,27],[39,29],[36,32],[33,34],[39,25]] as Pt[]) put('whitebeam', x, z);
  for (const [x, z] of [[41,21],[42,18],[41,24],[40,16]] as Pt[]) put('ruddle_rock', x, z);
  put('furnace', 34, 19, {}, 2, 2); put('anvil', 34, 22); deco('barrel', 33, 21, 0, 1, true);
  put('sprat_f', 28, 11, {alts: [[28,11],[31,11],[29,11]]}); put('sprat_f', 32, 11, {alts: [[32,11],[27,11]]});
  put('hearth', 23, 12); deco('table', 21, 13, .2, 1, true); deco('barrel', 24, 11, 0, 1, true);
  put('bankbox', 7, 19); put('dummy', 13, 11); put('portal', 20, 21, {}, 3, 3); deco('crate', 29, 33, .3, 1, true); deco('crate', 30, 32, .1, 1, true); deco('barrel', 27, 34, 0, 1, true);
  for (const [x, z] of [[15,12],[18,11],[17,13],[14,13]] as Pt[]) k.mobs.push({id: 'cagerat', x, z});
  // cells turned into homes, a pub and tiny shops
  [[10,25,.9,'#8a5a32','home'],[24,26,3.1,'#7a6a3a','pub'],[29,20,-1.5,'#a4532f','home'],[14,27,2.6,'#5f7a4a','home'],[27,28,.2,'#8a5a32','home']].forEach(([x, z, r, c]) => { deco('cellhome', x as number, z as number, r as number, 1, true, c as string); for (const [a, b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]) k.solid.push([(x as number) + a, (z as number) + b]); k.take((x as number) - 1, (z as number) - 1, 3, 3); });
  deco('washing', 26, 22, .4, 1); deco('lamp', 18, 26, 0, 1, true); deco('lamp', 31, 24, 0, 1, true); deco('lamp', 12, 16, 0, 1, true); deco('lamp', 24, 18, 0, 1, true); deco('bench', 17, 25, 1.2, 1, true); deco('bench', 25, 23, 0, 1, true);
  k.scatter(60, 6, 6, 36, 32, [GRASS], 0, (x, z) => deco(k.R() < .7 ? 'tuft' : 'flower', x, z, k.R() * 6, .8 + k.R() * .5));
  for (let x = 0; x < w; x++) for (let z = 0; z < h; z++) if (!g(x, z)) { let near = false; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (g(x + a, z + b)) near = true; if (near) deco((x >= 5 && x <= 13 && z >= 29 && z <= 36) ? 'cellwall' : 'weave', x, z, k.R() * 6, .9 + k.R() * .3); }
  return {w, h, ...k, start: [8, 32], extraStarts: [], wake: [20, 25], height: (x, z) => .16 * Math.sin(x * .45) * Math.cos(z * .5) * Math.min(1, Math.hypot(x - 21, z - 22) / 6), area: () => ({id: 'cradle', name: 'The Cradle'})};
}

// =================================================================== the Windreach: Stillwind and around
function windreach(): MapPlan {
  const w = 104, h = 96, k = kit(w, h, 11), {put, deco, fill, road, g, set, R, house, scatter} = k;
  // the plateau
  k.oval(52, 38, 45, 26, GRASS, .02); k.oval(58, 13, 15, 10, GRASS, .02); k.oval(24, 20, 21, 17, GRASS, .02); k.oval(76, 20, 14, 13, GRASS, .02); k.oval(28, 61, 15, 12, MEADOW, .02); k.oval(82, 46, 17, 21, GRASS, .02); k.oval(87, 62, 11, 9, GRASS, .01);
  for (let x = 43; x < 62; x++) for (let z = 65; z < 96; z++) set(x, z, V);
  k.oval(50, 82, 12, 7.5, GRASS, .03); fill(47, 60, 7, 9, GRASS); fill(49, 69, 3, 7, PLANK); fill(5, 45, 6, 3, PLANK);
  // quarry floor, fields, pond
  k.oval(58, 11, 13, 8, STONE, .03, true); k.oval(83, 46, 11, 10, WHEAT, .02, true); k.oval(20, 21, 3.2, 2.4, WATER, .04, true); fill(83, 58, 9, 9, DIRT);
  // roads
  k.oval(50, 44, 8, 7, COB, .02);
  road([[50,50],[50,68]], 1.5, PATH); road([[50,76],[50,84]], 1.6, PATH); road([[43,44],[28,43],[14,46],[10,46]], 1.4, PATH); road([[42,46],[34,53],[30,56],[30,62]], 1.2, PATH);
  road([[50,38],[50,30],[56,23],[58,18]], 1.4, PATH); road([[57,44],[60,45],[70,42],[74,40]], 1.4, PATH); road([[70,42],[71,32],[72,25]], 1.2, PATH); road([[73,41],[72,52],[78,57],[82,62]], 1.2, PATH);
  road([[36,43],[33,34],[30,27],[25,24],[24,16],[17,14]], 1.2, PATH);
  // ---- buildings
  house('inn','The Last Landing',40,30,9,7,[44,36],'#f1dfbc','#b9602f'); house('general','Hask’s Honest Goods',52,31,7,6,[55,36],'#e6d3b8','#6d5a94'); house('bank','Stillwind Bank',60,37,7,7,[60,41],'#dfe0d4','#55707f');
  house('smithy','Tuck’s Smithy',60,46,7,7,[60,49],'#cbbba6','#6b5a50'); house('tools','Tooke’s Tools',35,38,6,6,[40,41],'#ecd3a4','#8b6a3a'); house('clothes','Stitch and Sons',35,46,6,6,[40,48],'#f3e4c6','#4f7fa8');
  house('guard','Guardhouse',53,54,6,5,[55,54],'#d5cdbb','#a43b32'); house('hut','Sorrel’s hut',22,57,6,5,[25,61],'#d9c79a','#6d8a4a'); house('barn','Stook’s barn',75,31,7,6,[78,36],'#c98d62','#a4532f');
  [[55,37],[59,41],[59,49],[41,41],[41,48],[55,53],[25,62],[78,37],[44,37],[78,38],[77,39]].forEach(([x, z]) => set(x, z, g(x, z) === COB ? COB : PATH));
  // town square
  put('lantern', 49, 43, {id: 'lantern'}, 3, 3); put('noticeboard', 46, 40, {id: 'board'}); put('sign', 53, 48, {id: 'sign_town', rot: -.3}); put('stall', 46, 52, {}, 3, 1); put('hearth', 43, 52); put('kitepole', 45, 47); put('feast', 41, 39, {}, 4, 1);
  put('hearth', 41, 31); put('hearth', 47, 31); deco('table', 42, 34, 0, 1, true); deco('table', 46, 34, .3, 1, true); deco('barrel', 47, 35, 0, 1, true); deco('barrel', 41, 35, 0, 1, true);
  put('counter', 54, 34, {id: 'c_general'}, 2); deco('shelf', 53, 32, 0, 1, true); deco('shelf', 57, 32, 0, 1, true); deco('crate', 57, 35, .2, 1, true);
  put('bankbox', 62, 39); put('bankbox', 62, 42); deco('shelf', 65, 38, 0, 1, true); deco('table', 64, 42, 0, 1, true);
  put('furnace', 64, 50, {}, 2, 2); put('anvil', 63, 48); put('trough', 61, 51); put('orderbook', 65, 47); deco('crate', 61, 47, .2, 1, true);
  deco('shelf', 36, 39, 0, 1, true); deco('shelf', 38, 39, 0, 1, true); deco('crate', 36, 42, .3, 1, true); deco('barrel', 38, 42, 0, 1, true);
  put('loom', 36, 50, {}, 2); deco('shelf', 36, 47, 0, 1, true); deco('shelf', 38, 47, 0, 1, true);
  put('celldoor', 55, 57, {}, 2); deco('shelf', 57, 55, 0, 1, true); deco('crate', 54, 57, .2, 1, true); deco('table', 24, 59, .2, 1, true); deco('shelf', 26, 58, 0, 1, true); deco('hay', 77, 32, 0, 1, true); deco('hay', 80, 33, .4, 1, true); deco('hay', 76, 35, 1, 1, true);
  for (const [x, z] of [[44,40],[56,47],[44,49],[57,40],[52,52],[48,56],[42,37],[53,62],[47,62]] as Pt[]) deco('lamp', x, z, 0, 1, true);
  for (const [x, z, r] of [[47,46,1.2],[53,42,-1.2],[52,38,0]] as [number, number, number][]) deco('bench', x, z, r, 1, true);
  for (const [x, z] of [[39,37],[49,36],[51,34],[59,45],[34,45],[41,51],[67,45],[52,57]] as Pt[]) deco(R() < .5 ? 'barrel' : 'crate', x, z, R(), 1, true);
  put('tally', 48, 37); deco('cart', 57, 49, .5, 1, true);
  // mill hill
  put('windarm', 74, 17, {id: 'windmill'}, 5, 5); put('vice', 72, 21); put('millstone', 80, 20); deco('sack', 80, 22, .3, 1, true); deco('sack', 79, 23, 1, 1, true); deco('kitefly', 84, 16, 0, 1); deco('kitefly', 68, 14, 2, 1); deco('kitefly', 8, 40, 1, 1); deco('kitefly', 90, 32, 1, 1);
  // quarry
  put('sign', 56, 22, {id: 'sign_quarry', rot: .2}); put('humstone', 60, 21, {id: 'hum1'}); put('humstone', 47, 13, {id: 'hum2'}); put('humstone', 69, 9, {id: 'hum3'}); put('seam', 65, 6, {id: 'seam'}, 3);
  const inQ = (x: number, z: number) => z < 17;
  const rocks: [string, number, number, number, number, number][] = [['ruddle_rock',7,50,12,18,6],['kite_rock',5,48,8,20,8],['grey_rock',4,52,4,14,7],['hum_rock',3,58,4,12,7],['salt_rock',3,46,6,10,9],['hush_rock',3,47,4,10,6],['sky_rock',1,56,4,8,4]];
  rocks.forEach(([d, n, x, z, a, b]) => scatter(n, x, z, a, b, [STONE], 1, (p, q) => put(d, p, q, {rot: R() * 6}), inQ));
  scatter(10, 44, 3, 30, 16, [STONE], 1, (x, z) => deco('boulder', x, z, R() * 6, .8 + R() * .5, true));
  k.mobs.push({id: 'stoneback', x: 48, z: 9}, {id: 'stoneback', x: 51, z: 6});
  // whisper woods
  put('sign', 35, 36, {id: 'sign_woods', rot: .3}); put('swaybough', 15, 12); put('swaybough', 18, 10); put('swaybough', 13, 15);
  const wood = (d: string, n: number, x: number, z: number, a: number, b: number) => scatter(n, x, z, a, b, [GRASS], 1, (p, q) => put(d, p, q, {rot: R() * 6}));
  wood('whitebeam', 16, 25, 24, 14, 13); wood('galeash', 11, 20, 14, 20, 15); wood('hornbeam', 7, 8, 14, 14, 14); wood('copperleaf', 5, 24, 5, 14, 9); wood('thunderoak', 4, 6, 20, 12, 11); wood('skyroot', 2, 20, 4, 10, 6);
  scatter(16, 6, 6, 36, 28, [GRASS], 1, (x, z) => deco(R() < .5 ? 'bush' : 'boulder', x, z, R() * 6, .7 + R() * .5, true));
  put('grave', 27, 13, {id: 'grave1'}); put('grave', 11, 24, {id: 'grave2'});
  k.mobs.push({id: 'gloamling', x: 27, z: 37}, {id: 'gloamling', x: 24, z: 34}, {id: 'gloamling', x: 30, z: 39}, {id: 'gloamling', x: 21, z: 37}, {id: 'bramblehog', x: 12, z: 28}, {id: 'bramblehog', x: 15, z: 31}, {id: 'bramblehog', x: 9, z: 25});
  // trees dotted about the hollow
  for (const [x, z] of [[33,30],[37,33],[68,34],[70,47],[44,58],[38,56],[58,27],[62,30],[66,26],[60,58],[64,56],[70,55]] as Pt[]) if (g(x, z) === GRASS && !k.used.has(x + ',' + z)) put(x > 55 ? 'whitebeam' : 'galeash', x, z);
  // cliff fishing: spots drift along the edge
  put('sign', 15, 43, {id: 'sign_cliff'}); const edge: Pt[] = [];
  for (let x = 1; x < 24; x++) for (let z = 34; z < 58; z++) if (!g(x, z) && [[1,0],[0,1],[0,-1],[-1,0]].some(([a, b]) => g(x + a, z + b)) && (x < 14)) edge.push([x, z]);
  const spots = (d: string, n: number) => { for (let i = 0; i < n; i++) { const e = edge[Math.floor(R() * edge.length)]; k.objs.push({def: d, x: e[0], z: e[1], alts: edge}); } };
  spots('minnow_f', 3); spots('herring_f', 3); spots('skate_f', 2); spots('eel_f', 2); spots('pike_f', 1); spots('moonfin_f', 1); deco('barrel', 12, 48, 0, 1, true); deco('crate', 13, 49, .4, 1, true); deco('bench', 15, 48, .2, 1, true);
  // meadow
  put('sign', 33, 55, {id: 'sign_meadow'}); put('cauldron', 31, 60); put('grave', 18, 66, {id: 'crater'});
  const pl = (d: string, n: number, x = 14, z = 50, a = 28, b = 23, on = [MEADOW]) => scatter(n, x, z, a, b, on, 0, (p, q) => k.objs.push({def: d, x: p, z: q, rot: R() * 6}));
  pl('bellmint_p', 9); pl('nettle_p', 7); pl('dream_p', 6); pl('liar_p', 6); pl('honey_p', 5); pl('dusk_p', 4); pl('wind_p', 4); pl('lily_p', 3); pl('moss_p', 2, 14, 60, 10, 12); pl('vine_p', 5); pl('vine_p', 4, 24, 20, 14, 16, [GRASS]); pl('nettle_p', 3, 22, 18, 16, 16, [GRASS]); pl('bellmint_p', 3, 40, 53, 26, 8, [GRASS]);
  // fields
  put('sign', 72, 44, {id: 'sign_field'}); for (const [x, z] of [[78,42],[81,46],[77,47],[83,42],[80,50],[84,48]] as Pt[]) k.mobs.push({id: 'nibbler', x, z}); for (const [x, z] of [[88,43],[90,47],[87,51],[91,51],[85,54]] as Pt[]) k.mobs.push({id: 'chaffling', x, z}); for (const [x, z] of [[84,32],[88,35],[92,38],[86,28]] as Pt[]) k.mobs.push({id: 'crowkite', x, z});
  for (let x = 82; x <= 92; x++) for (const z of [57, 67]) if (g(x, z)) deco('wall', x, z, 0, 1, true); for (let z = 58; z <= 66; z++) for (const x of [82, 92]) if (g(x, z) && !(x === 82 && (z === 62 || z === 61))) deco('wall', x, z, 1.5708, 1, true);
  deco('post', 87, 59, 0, 1, true); k.mobs.push({id: 'tatter', x: 87, z: 62}); for (let i = 0; i < 6; i++) deco('hay', 73 + i % 2, 47 + i * 1.5 | 0, i, 1, true);
  // the road south
  put('sign', 48, 61, {id: 'sign_south'}); put('barricade', 48, 66, {id: 'barricade'}, 5); deco('wall', 47, 66, 0, 1, true); deco('wall', 53, 66, 0, 1, true); k.mobs.push({id: 'doorkeeper', x: 50, z: 58, when: 'cell:6'});
  put('watergate', 47, 86, {id: 'watergate'}, 7, 2); for (const x of [44, 45, 46, 54, 55, 56]) if (g(x, 86)) deco('wall', x, 86, 0, 1, true); scatter(5, 39, 76, 22, 9, [GRASS], 1, (x, z) => deco('bush', x, z, R() * 6, 1, true));
  // small charms of the landscape
  scatter(330, 2, 2, 100, 86, [GRASS, MEADOW], 0, (x, z) => deco(R() < .7 ? 'tuft' : 'flower', x + R() * .6 - .3, z + R() * .6 - .3, R() * 6, .7 + R() * .6));
  const flat = (x: number, z: number, cx: number, cz: number, rx: number, rz: number) => Math.max(0, Math.min(1, Math.hypot((x - cx) / rx, (z - cz) / rz) * 2 - 1.6));
  const height = (x: number, z: number) => {
    let a = .62 + .6 * Math.sin(x * .19) * Math.cos(z * .23) + .3 * Math.sin(x * .41 + z * .3) + (x < 42 && z < 36 ? .35 * Math.sin(x * .33 + 1) * Math.sin(z * .37) : 0);
    a *= flat(x, z, 50, 44, 21, 19) * flat(x, z, 78, 34, 7, 6) * flat(x, z, 25, 59, 6, 6) * flat(x, z, 87, 62, 9, 9) * (z > 58 && x > 42 && x < 60 ? 0 : 1);
    const m = Math.hypot(x - 76.5, z - 19.5); return a + 2.6 * Math.max(0, Math.min(1, (13 - m) / 8)) * (z < 32 ? 1 : 0);
  };
  const area = (x: number, z: number) => z > 65 && x > 40 && x < 64 ? {id: 'gate', name: 'The Water Gate road'} : x < 40 && z < 34 ? {id: 'woods', name: 'The Whisper Woods'} : z < 23 && x < 72 ? {id: 'quarry', name: 'Stillwind Quarry'} : x > 66 && z < 28 ? {id: 'hill', name: 'Mill Hill'} : x < 21 && z < 58 ? {id: 'cliff', name: 'Cloud’s Edge'} : x < 42 && z > 52 ? {id: 'meadow', name: 'Sorrel’s Meadow'} : x > 81 && z > 56 ? {id: 'patch', name: 'The Walled Patch'} : x > 69 ? {id: 'fields', name: 'The Barley Fields'} : {id: 'town', name: 'Stillwind'};
  return {w, h, ...k, start: [50, 48], extraStarts: [[50, 80]], wake: [50, 48], height, area};
}
