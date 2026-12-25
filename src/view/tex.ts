/** Every surface in the game, painted in code: a stack of small tiling pictures the 3D materials pick from. */
import * as T from 'three';
export const SIZE = 128;
/** surfaces for objects (grey, tinted by the model's own colour) then for the ground (full colour) */
export const LAY = {plain: 0, wood: 1, bark: 2, leaf: 3, stone: 4, brick: 5, plaster: 6, shingle: 7, straw: 8, cloth: 9, metal: 10, fur: 11, skin: 12} as const;
export const GROUND = 13; // ground layer = GROUND + ground type (1..11), 12 = pond bed
type Px = (u: number, v: number) => number | number[];
const H = (x: number, y: number, s: number) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 2147483647 ^ 0x5bd1e995); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967295; };
const sm = (t: number) => t * t * (3 - 2 * t), mod = (a: number, n: number) => ((a % n) + n) % n, cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** smooth noise that repeats fx by fy times across the tile */
const N = (u: number, v: number, fx: number, fy: number, s: number) => { const x = u * fx, y = v * fy, i = Math.floor(x), j = Math.floor(y), a = sm(x - i), b = sm(y - j), h = (p: number, q: number) => H(mod(p, fx), mod(q, fy), s); return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; };
const F = (u: number, v: number, f: number, s: number) => N(u, v, f, f, s) * .5 + N(u, v, f * 2, f * 2, s + 1) * .3 + N(u, v, f * 4, f * 4, s + 2) * .2;
/** cells: distance to the nearest edge, and which cell */
const cells = (u: number, v: number, n: number, s: number) => { const x = u * n, y = v * n, i = Math.floor(x), j = Math.floor(y); let a = 9, b = 9, id = 0; for (let p = -1; p < 2; p++) for (let q = -1; q < 2; q++) { const c = mod(i + p, n), d = mod(j + q, n), k = Math.hypot(i + p + .15 + H(c, d, s) * .7 - x, j + q + .15 + H(c, d, s + 1) * .7 - y); if (k < a) { b = a; a = k; id = H(c, d, s + 2); } else if (k < b) b = k; } return [b - a, id, a]; };
const planks = (u: number, v: number, n: number, s: number) => { const r = Math.floor(u * n), f = u * n - r, off = H(r, 0, s), y = mod(v + off, 1), g = Math.min(f, 1 - f) * n * 2, end = Math.min(y, 1 - y) * 30; const grain = N(u, v, 40, 3, s + r) * .5 + N(u, v, 80, 6, s) * .5; return cl(Math.min(g * 1.1, end), .25, 1) * (.78 + H(r, 1, s) * .22 + (grain - .5) * .34); };
const mix = (a: number[], b: number[], t: number) => a.map((x, i) => x + (b[i] - x) * cl(t)), k = (c: number[], m: number) => c.map(x => x * m), hex = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const blades = (u: number, v: number, s: number) => { let m = 0; for (let l = 0; l < 3; l++) { const f = 26 + l * 6, sl = u + Math.sin(v * 6.283 + l * 2) * .03, i = Math.floor(sl * f), h = H(mod(i, f), Math.floor(v * 7 + l * .33) % 7, s + l), y = (v * 7 + l * .33 + h) % 1; const w = Math.abs(sl * f - i - .5) * 2; if (w < y * .95) m = Math.max(m, y * (.45 + h * .55)); } return m; };
const G = {g1: hex('#4d5f2c'), g2: hex('#677a39'), g3: hex('#87874a'), d1: hex('#6e5334'), d2: hex('#93744c'), s1: hex('#5f5b54'), s2: hex('#8f897d')};
const grass = (u: number, v: number, dry: number): number[] => { const m = F(u, v, 4, 5), b = blades(u, v, 9); return k(mix(mix(G.g1, G.g2, m * 1.1 - .1), G.g3, dry + (N(u, v, 9, 9, 3) - .55) * .5), .74 + b * .42 + (N(u, v, 64, 64, 8) - .5) * .12); };
const pebbles = (u: number, v: number, n: number, s: number, few: number) => { const [e, id, d] = cells(u, v, n, s); return id < few && d < .3 ? 1.18 - d * 1.1 : id < few && d < .42 ? .72 : 1; };
const P: Px[] = [];
P[LAY.plain] = (u, v) => .97 + (F(u, v, 8, 1) - .5) * .12;
P[LAY.wood] = (u, v) => .62 + N(u, v, 22, 2, 1) * .28 + N(u, v, 60, 4, 2) * .3 + (N(u, v, 6, 1, 4) - .5) * .25;
P[LAY.bark] = (u, v) => { const w = u + (N(u, v, 6, 6, 3) - .5) * .06, a = Math.abs(mod(w * 9 + N(u, v, 3, 5, 1) * 1.6, 1) - .5) * 2; return .5 + sm(a) * .5 + (N(u, v, 40, 14, 2) - .5) * .35; };
P[LAY.leaf] = (u, v) => { let m = .42; for (let l = 0; l < 3; l++) { const w = (N(u, v, 6, 6, l + 50) - .5) * .06, [, id, d] = cells(u + w, v - w, 10 + l * 3, 4 + l * 9); if (id > .3 + l * .12) m = Math.max(m, d < .4 ? (.62 + l * .13) * (.8 + id * .45) * (1.12 - d * .9) : 0); } return m + (N(u, v, 50, 50, 6) - .5) * .16; };
P[LAY.stone] = (u, v) => { const [e] = cells(u + (N(u, v, 5, 5, 2) - .5) * .12, v + (N(u, v, 5, 5, 3) - .5) * .12, 3, 6); return .66 + F(u, v, 6, 5) * .62 - (e < .05 ? .26 : 0) + (N(u, v, 64, 64, 1) - .5) * .16; };
P[LAY.brick] = (u, v) => { const r = Math.floor(v * 6), o = (r % 2) * .5 + H(r, 3, 2) * .2, x = mod(u * 3 + o, 3), c = Math.floor(x), f = x - c, y = v * 6 - r, w = N(u, v, 24, 24, 5) * .06, m = Math.min(f, 1 - f) * 2.2, n = Math.min(y, 1 - y) * 1.1, e = Math.min(m, n) - w; return e < .06 ? .44 : cl(.6 + e * 1.4, 0, .98) * (.78 + H(r, c, 7) * .34) + (F(u, v, 10, 9) - .5) * .3; };
P[LAY.plaster] = (u, v) => .86 + (F(u, v, 3, 12) - .5) * .42 + (N(u, v, 50, 50, 3) - .5) * .13 - (Math.abs(N(u, v, 7, 7, 31) - .5) < .012 ? .14 : 0);
P[LAY.shingle] = (u, v) => { const r = Math.floor(v * 7), y = v * 7 - r, x = mod(u * 7 + (r % 2) * .5 + H(r, 1, 4) * .25, 7), c = Math.floor(x), f = x - c, e = Math.min(f, 1 - f), h = H(r, c, 3), y2 = y - (h - .5) * .18; return (y2 < .1 ? .42 : e < .05 ? .55 : .74 + y2 * .3) * (.78 + h * .42) + (N(u, v, 60, 12, 2) - .5) * .2; };
P[LAY.straw] = (u, v) => { const r = Math.floor(v * 4), y = v * 4 - r; return (.5 + N(u, v, 60, 5, r + 1) * .55 + N(u, v, 110, 9, 2) * .22) * (.72 + y * .4); };
P[LAY.cloth] = (u, v) => .86 + (F(u, v, 5, 21) - .5) * .4 + (Math.sin(u * 402) * Math.sin(v * 402)) * .055;
P[LAY.metal] = (u, v) => .84 + (N(u, v, 5, 5, 2) - .5) * .5 + (N(u, v, 90, 5, 4) - .5) * .22 + (N(u, v, 60, 60, 8) > .9 ? -.18 : 0);
P[LAY.fur] = (u, v) => .6 + N(u, v, 34, 9, 1) * .4 + N(u, v, 70, 16, 2) * .28;
P[LAY.skin] = (u, v) => .98 + (F(u, v, 5, 41) - .5) * .1;
const g = (t: number, f: Px) => P[GROUND + t] = f;
g(1, (u, v) => grass(u, v, .06)); g(8, (u, v) => { const c = grass(u, v, .42), [e, id, d] = cells(u, v, 11, 77); return id < .1 && d < .16 ? hex(id < .04 ? '#d8c25a' : id < .07 ? '#cfd0e0' : '#b06a72') : c; });
g(2, (u, v) => k(mix(hex('#8a6d48'), hex('#a98c60'), F(u, v, 4, 3) * 1.3 - .15), (.86 + (N(u, v, 50, 50, 1) - .5) * .3) * pebbles(u, v, 13, 5, .3)));
g(3, (u, v) => { const w = (N(u, v, 9, 9, 4) - .5) * .05, [e, id] = cells(u + w, v - w, 7, 12), q = cl(e * 3.4); return e < .07 ? k(hex('#4b4338'), .8 + N(u, v, 40, 40, 1) * .4) : k(mix(hex('#77705f'), hex('#a0988a'), id), .7 + q * .32 + (F(u, v, 12, 2) - .5) * .34); });
g(4, (u, v) => k(hex('#a87b4c'), planks(v, u, 5, 3))); g(11, (u, v) => k(hex('#8c6a46'), planks(v, u, 4, 9)));
g(5, (u, v) => { const r = mod(u * 5, 1), f = Math.abs(r - .5) * 2; return k(mix(hex('#6a4f2c'), hex('#8f7038'), F(u, v, 6, 3)), .66 + f * .36 + (N(u, v, 60, 40, 1) - .5) * .4); });
g(6, (u, v) => { const [e, id] = cells(u + (N(u, v, 6, 6, 1) - .5) * .1, v, 4, 31); return k(mix(hex('#6a645b'), hex('#8c8578'), F(u, v, 5, 7)), (e < .045 ? .66 : .9 + id * .12) * (.84 + N(u, v, 50, 50, 2) * .3) * pebbles(u, v, 15, 8, .16)); });
g(7, (u, v) => k(mix(hex('#5f4629'), hex('#81613a'), F(u, v, 5, 6)), (.84 + (N(u, v, 60, 60, 3) - .5) * .42) * pebbles(u, v, 11, 17, .18)));
g(9, (u, v) => k(mix(hex('#5b5338'), hex('#7a6e4a'), F(u, v, 6, 6)), .9 * pebbles(u, v, 9, 3, .5)));
g(10, (u, v) => { let m = 0; for (let l = 0; l < 4; l++) { const c = l * .8 + .3, x = u * Math.round(Math.cos(c) * 3 + 4) + v * Math.round(Math.sin(c) * 5), y = N(x % 1, mod(v + u * l, 1), 32, 3, l + 2); m = Math.max(m, y * (.7 + l * .1)); } return k(mix(hex('#80602c'), hex('#d9b256'), m * 1.7 - .55), .8 + N(u, v, 60, 60, 1) * .25); });
g(12, P[GROUND + 1] as Px);
let made: T.DataArrayTexture | null = null;
export const DEPTH = GROUND + 13;
export function surfaces() {
  if (made) return made; const d = new Uint8Array(SIZE * SIZE * 4 * DEPTH); d.fill(255);
  for (let l = 0; l < DEPTH; l++) { const f = P[l]; if (!f) continue; let i = l * SIZE * SIZE * 4; for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++, i += 4) { const c = f(x / SIZE, y / SIZE); if (typeof c === 'number') d[i] = d[i + 1] = d[i + 2] = cl(c / 2) * 255; else { d[i] = cl(c[0], 0, 255); d[i + 1] = cl(c[1], 0, 255); d[i + 2] = cl(c[2], 0, 255); } } }
  const t = made = new T.DataArrayTexture(d, SIZE, SIZE, DEPTH); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
/** paints one surface on a canvas, for the stone and paper of the interface */
export function paint(w: number, h: number, f: (u: number, v: number, x: number, y: number) => number[]) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d')!, m = x.createImageData(w, h); for (let j = 0, i = 0; j < h; j++) for (let q = 0; q < w; q++, i += 4) { const p = f(q / w, j / h, q, j); m.data[i] = p[0]; m.data[i + 1] = p[1]; m.data[i + 2] = p[2]; m.data[i + 3] = p[3] ?? 255; } x.putImageData(m, 0, 0); return c.toDataURL(); }
export {F as fbm, N as noise, cells, hex, mix as blend};
