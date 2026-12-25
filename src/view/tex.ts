/** The painted surfaces: one picture holding them all, made by tools/paint-surfaces.ts, plus the noise used to paint interface panels. */
import * as T from 'three';
export const SIZE = 256;
/** surfaces for objects (grey, tinted by the model's own colour) then for the ground (full colour) */
export const LAY = {plain: 0, wood: 1, bark: 2, leaf: 3, stone: 4, brick: 5, plaster: 6, shingle: 7, straw: 8, cloth: 9, metal: 10, fur: 11, skin: 12, ashlar: 13, boards: 14, pantile: 15, weave: 16} as const;
/** ground layer = GROUND + ground type (see G in sim/world.ts) */
export const GROUND = 17, DEPTH = GROUND + 18;
const H = (x: number, y: number, s: number) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1442695040); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967295; };
const sm = (t: number) => t * t * (3 - 2 * t), mod = (a: number, n: number) => ((a % n) + n) % n;
/** smooth noise that repeats fx by fy times across the tile */
export const noise = (u: number, v: number, fx: number, fy: number, s: number) => { const x = u * fx, y = v * fy, i = Math.floor(x), j = Math.floor(y), a = sm(x - i), b = sm(y - j), h = (p: number, q: number) => H(mod(p, fx), mod(q, fy), s); return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; };
export const fbm = (u: number, v: number, f: number, s: number) => noise(u, v, f, f, s) * .5 + noise(u, v, f * 2, f * 2, s + 1) * .3 + noise(u, v, f * 4, f * 4, s + 2) * .2;
let made: T.DataArrayTexture | null = null;
export function surfaces() {
  if (made) return made; const t = made = new T.DataArrayTexture(new Uint8Array(SIZE * SIZE * 4 * DEPTH).fill(128), SIZE, SIZE, DEPTH); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
/** unpacks the picture into the graphics card's stack of surfaces. Must finish before anything is drawn. */
export async function loadSurfaces(url: string) {
  const m = new Image(); m.src = url; await m.decode(); const c = document.createElement('canvas'); c.width = SIZE; c.height = SIZE * DEPTH; const x = c.getContext('2d', {willReadFrequently: true})!; x.drawImage(m, 0, 0); const t = surfaces(); (t.image.data as Uint8Array).set(x.getImageData(0, 0, SIZE, SIZE * DEPTH).data); t.needsUpdate = true;
}
/** paints one surface on a canvas, for the stone and paper of the interface */
export function paint(w: number, h: number, f: (u: number, v: number, x: number, y: number) => number[]) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d')!, m = x.createImageData(w, h); for (let j = 0, i = 0; j < h; j++) for (let q = 0; q < w; q++, i += 4) { const p = f(q / w, j / h, q, j); m.data[i] = p[0]; m.data[i + 1] = p[1]; m.data[i + 2] = p[2]; m.data[i + 3] = p[3] ?? 255; } x.putImageData(m, 0, 0); return c.toDataURL(); }
