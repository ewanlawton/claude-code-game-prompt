import * as T from 'three';
import {LAY, surfaces} from './tex';
/** Builds low-poly shapes and merges them into one mesh, with a colour and a surface on every face. */
const cache = new Map<string, Float32Array>();
const raw = (key: string, make: () => T.BufferGeometry) => { let a = cache.get(key); if (!a) { let g = make(); if (g.index) g = g.toNonIndexed(); a = (g.attributes.position.array as Float32Array).slice(); cache.set(key, a); } return a; };
const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), P = new T.Vector3(), S = new T.Vector3(), V = new T.Vector3(), C = new T.Color();
let seed = 1; export const reseed = (n: number) => { seed = n; }; export const rand = () => { seed = (seed * 16807 + 11) % 2147483647; return (seed & 0xffffff) / 0xffffff; };
export type Surface = keyof typeof LAY;
/** leaves: flat cards that always face you, each a little spray of foliage. Four corners each: centre, light direction, colour, and (corner x, corner y, size, kind + twist). */
export class Cards {
  p: number[] = []; n: number[] = []; c: number[] = []; q: number[] = [];
  /** kind: 0 broad leaves, 1 needles, 2 hanging strands, 3 small dense leaves */
  card(x: number, y: number, z: number, nx: number, ny: number, nz: number, r: number, g: number, b: number, size: number, kind = 0) { const l = Math.hypot(nx, ny, nz) || 1, t = kind + rand() * .98; for (const [a, e] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { this.p.push(x, y, z); this.n.push(nx / l, ny / l, nz / l); this.c.push(r, g, b); this.q.push(a, e, size, t); } return this; }
  add(o: Cards, x: number, y: number, z: number, ry: number, k: number, tint: number) { const co = Math.cos(ry), si = Math.sin(ry); for (let i = 0; i < o.p.length; i += 3) { const a = o.p[i] * k, b = o.p[i + 2] * k, e = o.n[i], f = o.n[i + 2]; this.p.push(a * co + b * si + x, o.p[i + 1] * k + y, -a * si + b * co + z); this.n.push(e * co + f * si, o.n[i + 1], -e * si + f * co); this.c.push(o.c[i] * tint, o.c[i + 1] * tint, o.c[i + 2] * tint); } for (let i = 0; i < o.q.length; i += 4) this.q.push(o.q[i], o.q[i + 1], o.q[i + 2] * k, o.q[i + 3]); }
  build() { const b = new T.BufferGeometry(), n = this.p.length / 12, ix = new Uint32Array(n * 6); for (let i = 0; i < n; i++) ix.set([0, 1, 2, 0, 2, 3].map(q => q + i * 4), i * 6); b.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); b.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); b.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); b.setAttribute('card', new T.Float32BufferAttribute(this.q, 4)); b.setIndex(new T.BufferAttribute(ix, 1)); b.computeBoundingSphere(); b.boundingSphere!.radius += 1.2; return b; }
}
/** the same rings somewhere else: for turning a cup on a table without moving the table */
/** rope lying in a coil, with the lay of the rope showing */ export const twist = (g: Geo, x: number, y: number, z: number, r: number, n: number, th: number, c: string) => { for (let k = 0; k < n; k++) { const N = 26, p: number[][] = []; for (let i = 0; i <= N; i++) { const a = i / N * 6.2832 + k, R = r * (1 - k * .05) + Math.sin(i * 2.4 + k * 4) * th * .16; p.push([x + Math.sin(a) * R, y + th + k * th * 1.65 + i / N * th * .3, z + Math.cos(a) * R, th]); } g.tube(p, k % 2 ? c : shade(c, .9), 7); for (let i = 0; i < 30; i++) { const a = i / 30 * 6.2832 + k; g.box(th * .28, th * 1.7, th * .35, shade(c, .72), x + Math.sin(a) * (r * (1 - k * .05) + th * .84), y + th + k * th * 1.65, z + Math.cos(a) * (r * (1 - k * .05) + th * .84), 0, a, .75); } } return g; };
export const off = (r: number[][], x: number, z: number, y = 0) => r.map(q => [q[0] + y, q[1], q[2], (q[3] || 0) + x, (q[4] || 0) + z]);
export class Geo {
  /** thickens thin rods when a model is photographed for a small icon */
  static fat = 1;
  p: number[] = []; c: number[] = []; l: number[] = []; n: number[] = []; g: Geo | null = null; f: Cards | null = null; lay = 0; crease = .5;
  /** shapes added to `glow` shine by themselves */
  get glow() { return this.g ||= new Geo(); }
  /** leaf cards */
  get leaves() { return this.f ||= new Cards(); }
  /** the surface used from here on */
  /** thin tall things (posts, bunting, the great vane) never melt away in front of you: half a lamp looks worse than a whole one */
  whole() { for (const g of [this, this.g]) if (g) g.l = g.l.map(l => l < 50 ? l + 100 : l); return this; }
  as(s: Surface) { this.lay = LAY[s]; return this; }
  /** faces that meet at less than this angle (a cosine) are shaded as one smooth surface */
  soft(c: number) { this.fix(); this.crease = c; return this; }
  private put(a: Float32Array, col: string, x: number, y: number, z: number, rx: number, ry: number, rz: number, sx: number, sy: number, sz: number, jit = 0) {
    M.compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), S.set(sx, sy, sz)); C.set(col); const seen = jit ? new Map<string, number[]>() : null;
    for (let i = 0; i < a.length; i += 3) { let q = a[i], w = a[i + 1], e = a[i + 2]; if (seen) { const k = q.toFixed(2) + w.toFixed(2) + e.toFixed(2); let d = seen.get(k); if (!d) seen.set(k, d = [(rand() - .5) * jit, (rand() - .5) * jit, (rand() - .5) * jit]); q += d[0]; w += d[1]; e += d[2]; } V.set(q, w, e).applyMatrix4(M); this.p.push(V.x, V.y, V.z); this.c.push(C.r, C.g, C.b); this.l.push(this.lay); } return this;
  }
  box(w: number, h: number, d: number, col: string, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, jit = 0) { return this.put(raw('box', () => new T.BoxGeometry(1, 1, 1)), col, x, y, z, rx, ry, rz, w, h, d, jit); }
  cyl(a: number, b: number, h: number, col: string, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, n = 7, jit = 0) { const k = Math.round(a / Math.max(b, .001) * 20) / 20; return a > b ? this.put(raw(`cy${Math.round(b / a * 20)}i${n}`, () => new T.CylinderGeometry(1, Math.round(b / a * 20) / 20, 1, n)), col, x, y, z, rx, ry, rz, a, h, a, jit) : this.put(raw(`cy${k}_${n}`, () => new T.CylinderGeometry(k, 1, 1, n)), col, x, y, z, rx, ry, rz, b, h, b, jit); }
  cone(r: number, h: number, col: string, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, n = 6) { return this.put(raw('co' + n, () => new T.ConeGeometry(1, 1, n)), col, x, y, z, rx, ry, rz, r, h, r); }
  ico(r: number, col: string, x = 0, y = 0, z = 0, d = 0, jit = 0, sy = 1, sx = 1, sz = 1) { return this.put(raw('ic' + d, () => new T.IcosahedronGeometry(1, d)), col, x, y, z, 0, rand() * 6, 0, r * sx, r * sy, r * sz, jit); }
  ball(r: number, col: string, x = 0, y = 0, z = 0, sy = 1, cut = Math.PI, rx = 0) { return this.put(raw('ba' + cut.toFixed(2), () => new T.SphereGeometry(1, 9, 6, 0, Math.PI * 2, 0, cut)), col, x, y, z, rx, 0, 0, r, r * sy, r); }
  tor(r: number, t: number, col: string, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, n = 10) { return this.put(raw(`to${(t / r).toFixed(2)}${n}`, () => new T.TorusGeometry(1, +(t / r).toFixed(2), 5, n)), col, x, y, z, rx, ry, rz, r, r, r); }
  tri(a: number[], b: number[], c: number[], col: string) { C.set(col); this.p.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]); for (let i = 0; i < 3; i++) { this.c.push(C.r, C.g, C.b); this.l.push(this.lay); } return this; }
  quad(a: number[], b: number[], c: number[], d: number[], col: string) { return this.tri(a, b, c, col).tri(a, c, d, col); }
  /** A skin stretched over rings, bottom to top: [y, half width, half depth, x, z]. Bodies, trunks, hats and heads are made of these.
   *  `arc` leaves part open: [from, to] in turns, 0 is the front (+z), going towards +x. */
  loft(r: number[][], col: string | string[], n = 8, arc?: [number, number], both = false) {
    const full = !arc, [a0, a1] = arc || [0, 1], pt = (q: number[], i: number) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI * 2; return [(q[3] || 0) + Math.sin(a) * q[1], q[0], (q[4] || 0) + Math.cos(a) * q[2]]; };
    for (let j = 1; j < r.length; j++) { const A = r[j - 1], B = r[j], c = typeof col === 'string' ? col : col[Math.min(j - 1, col.length - 1)]; for (let i = 0; i < n; i++) { const a = pt(A, i), b = pt(A, i + 1), d = pt(B, i + 1), e = pt(B, i); if (A[1] > 1e-4) this.tri(a, b, d, c); if (B[1] > 1e-4) this.tri(a, d, e, c); if (both) { this.tri(b, a, d, c); this.tri(d, a, e, c); } } }
    if (full) for (const [q, up] of [[r[0], 0], [r[r.length - 1], 1]] as [number[], number][]) if (q[1] > 1e-3) { const m = [q[3] || 0, q[0], q[4] || 0], c = typeof col === 'string' ? col : col[up ? col.length - 1 : 0]; for (let i = 0; i < n; i++) up ? this.tri(m, pt(q, i), pt(q, i + 1), c) : this.tri(m, pt(q, i + 1), pt(q, i), c); }
    return this;
  }
  /** a bent branch, tail or horn through points [x, y, z, radius] */
  tube(q: number[][], col: string | string[], n = 6) {
    const ring = q.map((p, i) => { const a = q[Math.max(0, i - 1)], b = q[Math.min(q.length - 1, i + 1)], d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), u = new T.Vector3(Math.abs(d.y) > .9 ? 1 : 0, Math.abs(d.y) > .9 ? 0 : 1, 0).cross(d).normalize(), v = d.clone().cross(u); return Array.from({length: n + 1}, (_, k) => { const t = k / n * Math.PI * 2, c = Math.cos(t) * p[3] * Geo.fat, s = Math.sin(t) * p[3] * Geo.fat; return [p[0] + u.x * c + v.x * s, p[1] + u.y * c + v.y * s, p[2] + u.z * c + v.z * s]; }); });
    for (let i = 1; i < q.length; i++) { const c = typeof col === 'string' ? col : col[Math.min(i - 1, col.length - 1)]; for (let k = 0; k < n; k++) this.quad(ring[i - 1][k], ring[i - 1][k + 1], ring[i][k + 1], ring[i][k], c); }
    const e = q[q.length - 1], c = typeof col === 'string' ? col : col[col.length - 1]; if (e[3] > .005) for (let k = 0; k < n; k++) this.tri([e[0], e[1], e[2]], ring[q.length - 1][k], ring[q.length - 1][k + 1], c); return this;
  }
  /** works out the shading direction of everything added since last time */
  fix() {
    const p = this.p, n = this.n, from = n.length; if (from === p.length) return this; const at = new Map<string, number[]>(), f: number[] = [];
    for (let i = from; i < p.length; i += 9) { const ax = p[i + 3] - p[i], ay = p[i + 4] - p[i + 1], az = p[i + 5] - p[i + 2], bx = p[i + 6] - p[i], by = p[i + 7] - p[i + 1], bz = p[i + 8] - p[i + 2]; f.push(ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx); }
    const fl = new Float32Array(f.length / 3); for (let i = 0; i < fl.length; i++) fl[i] = Math.hypot(f[i * 3], f[i * 3 + 1], f[i * 3 + 2]) || 1e-9;
    const key = (i: number) => Math.round(p[i] * 500) + '_' + Math.round(p[i + 1] * 500) + '_' + Math.round(p[i + 2] * 500), ks: string[] = [];
    for (let i = from; i < p.length; i += 3) { const k = key(i), t = (i - from) / 9 | 0; ks.push(k); const a = at.get(k); if (a) { if (a[a.length - 1] !== t) a.push(t); } else at.set(k, [t]); }
    for (let i = from, q = 0; i < p.length; i += 3, q++) { const t = (i - from) / 9 | 0, a = f[t * 3], b = f[t * 3 + 1], c = f[t * 3 + 2]; let x = 0, y = 0, z = 0; for (const u of at.get(ks[q])!) { const d = f[u * 3], e = f[u * 3 + 1], g = f[u * 3 + 2]; if ((a * d + b * e + c * g) / (fl[t] * fl[u]) >= this.crease - 1e-6 || u === t) { x += d; y += e; z += g; } } const l = Math.hypot(x, y, z) || 1; n.push(x / l, y / l, z / l); }
    return this;
  }
  /** darkens the bottom of a model a little, as if it really stood on the ground */
  grounded(h = .55, k = .62) { for (let i = 0; i < this.p.length; i += 3) { const s = k + (1 - k) * Math.min(1, Math.max(0, this.p[i + 1] / h)); this.c[i] *= s; this.c[i + 1] *= s; this.c[i + 2] *= s; } return this; }
  /** copies another shape in, moved, turned, scaled and slightly tinted */
  add(o: Geo, x = 0, y = 0, z = 0, ry = 0, k = 1, tint = 1): this {
    this.fix(); o.fix(); const co = Math.cos(ry), si = Math.sin(ry), c = co * k, s = si * k; for (let i = 0; i < o.p.length; i += 3) { const a = o.p[i], b = o.p[i + 2], e = o.n[i], f = o.n[i + 2]; this.p.push(a * c + b * s + x, o.p[i + 1] * k + y, -a * s + b * c + z); this.n.push(e * co + f * si, o.n[i + 1], -e * si + f * co); } for (let i = 0; i < o.c.length; i++) this.c.push(o.c[i] * tint); for (let i = 0; i < o.l.length; i++) this.l.push(o.l[i]);
    if (o.g) this.glow.add(o.g, x, y, z, ry, k); if (o.f) this.leaves.add(o.f, x, y, z, ry, k, tint); return this;
  }
  /** turns the whole shape */
  turn(rx: number, ry = 0, rz = 0) { this.fix(); M.makeRotationFromEuler(E.set(rx, ry, rz)); for (const a of [this.p, this.n, this.f?.p || [], this.f?.n || []]) for (let i = 0; i < a.length; i += 3) { V.set(a[i], a[i + 1], a[i + 2]).applyMatrix4(M); a[i] = V.x; a[i + 1] = V.y; a[i + 2] = V.z; } this.g?.turn(rx, ry, rz); return this; }
  move(x: number, y: number, z: number, k = 1) { for (let i = 0; i < this.p.length; i += 3) { this.p[i] = this.p[i] * k + x; this.p[i + 1] = this.p[i + 1] * k + y; this.p[i + 2] = this.p[i + 2] * k + z; } if (this.f) { const {p, q} = this.f; for (let i = 0; i < p.length; i += 3) { p[i] = p[i] * k + x; p[i + 1] = p[i + 1] * k + y; p[i + 2] = p[i + 2] * k + z; } for (let i = 2; i < q.length; i += 4) q[i] *= k; } this.g?.move(x, y, z, k); return this; }
  build() { this.fix(); const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); b.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); b.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); b.setAttribute('lay', new T.Float32BufferAttribute(this.l, 1)); b.computeBoundingSphere(); return b; }
}
/** how many times each surface repeats per metre */
const SCALE = [.7, .8, .8, .62, .5, .7, .4, .55, .8, 1.3, 1.1, 1.6, 2, .5, .6, .62, .75];
/** how strongly each surface's painted detail shows: low is smooth and calm, high is rugged */
const DEEP = [.5, .62, .7, .4, .62, .7, .5, .8, .7, .45, .4, .55, .3, .62, .72, .8, .6];
/** anything between the camera and this spot thins out, so trees and roofs never hide the player */
export const PEEK = {/** what you are fighting, or heading for: leaves part for it too. w is 1 while there is one */ foe: {value: new T.Vector4()}, eye: {value: new T.Vector3()}, foc: {value: new T.Vector3()}, on: {value: 0}, /** 1 when the screen can blend see-through things smoothly, 0 when it has to use dots */ fine: {value: 1}};
export const time = {value: 0};
/** 0 while the world is drawn, so that people and creatures can be told apart and inked; 1 for pictures */
export const TAG = {value: 0};
/** light that every surface shares: the bright rim from the sky, and the shadows of passing clouds */
export const AIR = {rim: {value: new T.Color('#9fc4e8')}, cloud: {value: 0}, sun: {value: new T.Color('#fff1d2')}, /** 0 at noon, 1 when the lamps are lit: windows are glass by day and warm by night */ lit: {value: 1}};
export const NOISE = `float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
float fb(vec2 p){ return vn(p) * .5 + vn(p * 2.1 + 7.) * .3 + vn(p * 4.3 + 3.) * .2; }
/** 1 in the sun, less where a cloud is passing over */
float drift(vec2 p, float t){ return smoothstep(.36, .66, vn(p * .042 + vec2(t * .022, t * .011)) * .7 + vn(p * .1 + vec2(t * .03, 3.)) * .3); }`;
export const MAT = new T.MeshLambertMaterial({vertexColors: true, alphaToCoverage: true}), GLOW = new T.MeshBasicMaterial({toneMapped: false, vertexColors: true, fog: true});
/** the same surface for people and creatures, which never thin out */
export const BODY = new T.MeshLambertMaterial({vertexColors: true});
/** softer light: it wraps a little way round corners instead of stopping dead */
export const WRAP = T.ShaderChunk.lights_lambert_pars_fragment.replace('saturate( dot( geometryNormal, directLight.direction ) )', 'saturate( ( dot( geometryNormal, directLight.direction ) + .22 ) / 1.22 )');
/** the light on blades of grass does not depend on which side of them you see */
export const FLAT = T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0');
const THIN = `{ vec3 d = pFoc - pEye, w = vWP - pEye; float t = dot(w, d) / dot(d, d); if (t < .86) { float r = length(w - d * clamp(t, 0., 1.)) / (1.1 + 1.1 * max(t, 0.)); keep = smoothstep(.72, 1.06, r); keep = min(keep, smoothstep(.47, .6, length(w) / length(d))); keep = max(keep, smoothstep(.2, -.1, vWP.y - pFoc.y)); } }`;
/** the crown you are standing under parts too: a spray of leaves hangs in front of the point it grows from */
const NEARLEAF = THIN.replace('t < .86', 't < 1.06');
/** lamps and embers thin out with whatever holds them. A lit window is told by its colour (PANE): by day it shows the sky instead */
export const PANE = '#dca14c', DARKPANE = '#22324a'; const PC = new T.Color(PANE), DC = new T.Color(DARKPANE), DAYPANE = `{ vec3 pc = vColor.rgb; if (distance(pc, vec3(${PC.r.toFixed(4)}, ${PC.g.toFixed(4)}, ${PC.b.toFixed(4)})) < .035 || distance(pc, vec3(${DC.r.toFixed(4)}, ${DC.g.toFixed(4)}, ${DC.b.toFixed(4)})) < .008) diffuseColor.rgb = mix(mix(vec3(.10, .21, .34), vec3(.30, .47, .60), clamp(sin(vWP.y * 2.6 + vWP.x * 1.7 + vWP.z * 1.7) * 1.4 + .3, 0., 1.)), diffuseColor.rgb, lit); STAINED }`;
GLOW.onBeforeCompile = s => { Object.assign(s.uniforms, {pEye: PEEK.eye, pFoc: PEEK.foc, pOn: PEEK.on, lit: AIR.lit}); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float lay; varying float vLay; varying vec3 vWP;').replace('#include <project_vertex>', '#include <project_vertex>\nvLay = lay; vWP = (modelMatrix * vec4(transformed, 1.)).xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vLay; varying vec3 vWP; uniform vec3 pEye, pFoc; uniform float pOn, lit;').replace('#include <color_fragment>', `#include <color_fragment>\n${DAYPANE.replace('STAINED', '')}\nif (pOn > .5) { float keep = 1.; ${THIN} if (vLay > 50.) keep = 1.; if (keep < .5) discard; }`); };
/** which walls of a house stay up while you are inside: the ones furthest from the camera. `box` is the house: width, depth, height of the walls */
export interface Walls { k: {value: number}; up: {value: T.Vector4}; box: {value: T.Vector3} }
const STAY = `float stay = 0.; if (vOP.y < wBox.z + .015) { /* at a corner only the wall's own thickness stays, or a scrap of the cut wall would stand there */ float nx = min(abs(vOP.x), abs(vOP.x - wBox.x)) < .5 ? .2 : .36, nz = min(abs(vOP.z), abs(vOP.z - wBox.y)) < .5 ? .2 : .36; if (abs(vOP.z) < nx) stay = max(stay, wUp.x); if (abs(vOP.z - wBox.y) < nx) stay = max(stay, wUp.y); if (abs(vOP.x) < nz) stay = max(stay, wUp.z); if (abs(vOP.x - wBox.x) < nz) stay = max(stay, wUp.w); }`, MINE = 'if (vLay > 50.) stay = 0.;';
const surface = (peek: boolean, roof?: Walls) => (s: any) => { if (roof) Object.assign(s.uniforms, {roofK: roof.k, wUp: roof.up, wBox: roof.box});
  s.uniforms.surf = {value: surfaces()}; s.uniforms.pEye = PEEK.eye; s.uniforms.pFoc = PEEK.foc; s.uniforms.pOn = PEEK.on; s.uniforms.pA = PEEK.fine; s.uniforms.rim = AIR.rim; s.uniforms.cloud = AIR.cloud; s.uniforms.time = time;
  s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute float lay; varying float vLay; varying vec3 vOP; varying vec3 vWP; varying float vSun; uniform float cloud, time; ${NOISE}`).replace('#include <begin_vertex>', '#include <begin_vertex>\nvLay = lay; vOP = position; vWP = (modelMatrix * vec4(position, 1.)).xyz; vSun = mix(1., drift(vWP.xz, time), cloud);');
  s.fragmentShader = s.fragmentShader.replace('#include <lights_lambert_pars_fragment>', WRAP).replace('#include <common>', `#include <common>
precision highp sampler2DArray; uniform sampler2DArray surf; varying float vLay; varying vec3 vOP; varying vec3 vWP; varying float vSun; uniform vec3 pEye, pFoc, rim; uniform float pOn, pA; ${roof ? 'uniform float roofK; uniform vec4 wUp; uniform vec3 wBox;' : ''} const float SC[17] = float[17](${SCALE.map(n => n.toFixed(2)).join(',')}); const float DEEP[17] = float[17](${DEEP.map(n => n.toFixed(2)).join(',')});`).replace('#include <color_fragment>', `#include <color_fragment>
${!peek && !roof ? `if (pOn > .5) { /* a big creature, or somebody chatty, standing right in front of you: see through them */ vec3 pd = pFoc - pEye, pw = vWP - pEye; float pl = length(pd), pt = dot(pw, pd) / (pl * pl); if (pt > .3 && (1. - pt) * pl > .75) { float pr = length(pw - pd * pt), th = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))); if (th > mix(.38, 1., smoothstep(.55, 1.05, pr))) discard; } }` : ''}
int L = int(mod(vLay + .5, 100.));
${roof ? `if (roofK < .995) { ${STAY} ${MINE} float rk = max(roofK, stay), th = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))); float ke = rk + (th - .5) * .2 * step(rk, .99); if (pA > .5) { if (ke < .04) discard; diffuseColor.a = clamp(ke, 0., 1.); } else if (th > rk) discard; }` : ''}
${peek ? `if (pOn > .5) { float keep = 1.; ${THIN} ${roof ? '' : 'if (vLay > 50.) keep = smoothstep(2.2, 4.2, length(vWP - pEye));'} float th = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))); if (pA > .5) { keep += (th - .5) * .24 * step(keep, .99); if (keep < .05) discard; diffuseColor.a = keep; } else if (th > keep) discard; }` : ''}
{ vec3 dx = dFdx(vOP), dy = dFdy(vOP), n = cross(dx, dy); vec3 a = abs(n); vec2 uv, gx, gy;
if (L == 7 || L == 8 || L == 15) { n = normalize(n); vec3 t = abs(n.y) > .98 ? vec3(1., 0., 0.) : normalize(vec3(n.z, 0., -n.x)), b = cross(n, t); if (b.y < 0.) b = -b; uv = vec2(dot(vOP, t), dot(vOP, b)); gx = vec2(dot(dx, t), dot(dx, b)); gy = vec2(dot(dy, t), dot(dy, b)); }
else if (a.y > a.x && a.y > a.z) { uv = vOP.xz; gx = dx.xz; gy = dy.xz; } else if (a.x > a.z) { uv = vOP.zy; gx = dx.zy; gy = dy.zy; } else { uv = vOP.xy; gx = dx.xy; gy = dy.xy; }
float k = SC[L]; diffuseColor.rgb *= mix(1., textureGrad(surf, vec3(uv * k, float(L)), gx * k, gy * k).r * 2., DEEP[L]);
${roof ? `/* weather on houses: patchy tiles, damp at the foot of a wall, rain streaks under the eaves */ float pt = sin(vWP.x * .9 + sin(vWP.z * .7) * 1.6) * sin(vWP.z * .8 + sin(vWP.x * .6 + vWP.y) * 1.7); vec3 wn = normalize(n); if (abs(wn.y) > .3) diffuseColor.rgb *= (1. + pt * .13) * mix(vec3(.93, 1.03, .95), vec3(1.05, 1., .94), pt * .5 + .5); else { float al = a.x > a.z ? vWP.z : vWP.x, sk = sin(al * 7.3 + sin(al * 3.1) * 2.) * .5 + .5; diffuseColor.rgb *= 1. + pt * .05; diffuseColor.rgb *= mix(vec3(.74, .76, .72), vec3(1.), smoothstep(.0, 1., vOP.y + sk * .3 - .1)); diffuseColor.rgb *= 1. - .2 * sk * smoothstep(1.1, 0., wBox.z - vOP.y) * step(vOP.y, wBox.z); }` : ''} }`).replace('#include <opaque_fragment>', `outgoingLight -= reflectedLight.directDiffuse * (1. - vSun) * .42;
{ vec3 V = normalize(vViewPosition), U = (viewMatrix * vec4(0., 1., 0., 0.)).xyz; float f = 1. - saturate(dot(normal, V)), up = dot(normal, U); outgoingLight *= mix(vec3(.74, .78, 1.0), vec3(1.1, 1.05, .95), smoothstep(-.7, .9, up)); outgoingLight += rim * f * f * f * (up * .5 + .5) * (.12 + diffuseColor.rgb * .9);
#if NUM_DIR_LIGHTS > 0
if (L == 10 || L == 12) { float h = saturate(dot(normal, normalize(directionalLights[0].direction + V))); outgoingLight += directionalLights[0].color * (L == 10 ? diffuseColor.rgb * (pow(h, 26.) * 1.3 + pow(h, 5.) * .16) : vec3(pow(h, 22.) * .05)); }
#endif
}
#include <opaque_fragment>`);
};
MAT.onBeforeCompile = surface(true); BODY.onBeforeCompile = s => { surface(false)(s); s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = outgoingLight * 1.12 + diffuseColor.rgb * .05;\n/* white shirts and bright steel keep their folds in full sun: past a point, more light adds less and less */ { float pk = max(max(outgoingLight.r, outgoingLight.g), outgoingLight.b); if (pk > .42) outgoingLight *= (.42 + (pk - .42) / (1. + (pk - .42) * 1.25)) / pk; }\n#include <opaque_fragment>\n gl_FragColor.a = tagged;').replace('void main() {', 'uniform float tagged; void main() {'); s.uniforms.tagged = TAG; }; BODY.customProgramCacheKey = () => 'body';
/** people: the same surface with a painted picture on it */
export const folk = (map: T.Texture) => { const m = new T.MeshLambertMaterial({vertexColors: true, map}); m.onBeforeCompile = BODY.onBeforeCompile; m.customProgramCacheKey = () => 'folk'; m.userData.folk = true; return m; };
/** the player and whatever the player holds: the same paint, but never see-through, however the camera leans */
const OWN = new Map<T.Material, T.Material>(); export const mine = (root: T.Object3D) => root.traverse(o => { const q = o as T.Mesh, m = q.material as T.Material; if (!q.isMesh || Array.isArray(m) || m.userData.own) return; const body = m === BODY || m === MAT; if (!body && !m.userData.folk) return; let c = OWN.get(m); if (!c) { c = body ? new T.MeshLambertMaterial({vertexColors: true}) : m.clone(); c.userData.own = c.userData.folk = true; c.onBeforeCompile = (s: any) => { BODY.onBeforeCompile(s, null as any); s.fragmentShader = s.fragmentShader.replace('if (pOn > .5) { /* a big creature', 'if (false) { /* a big creature'); }; c.customProgramCacheKey = () => body ? 'hero' : 'herofolk'; if (body) OWN.set(m, c); else { OWN.set(m, c); m.addEventListener('dispose', function gone() { OWN.delete(m); c!.dispose(); m.removeEventListener('dispose', gone); }); } } q.material = c; });
/** one for each roof, because a roof melts away as a whole when it would hide you */
export const roofGlow = (w: Walls) => { const m = new T.MeshBasicMaterial({toneMapped: false, vertexColors: true}); m.customProgramCacheKey = () => 'roofglow'; m.onBeforeCompile = s => { Object.assign(s.uniforms, {roofK: w.k, wUp: w.up, wBox: w.box, lit: AIR.lit}); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP = position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP; uniform float roofK; uniform vec4 wUp; uniform vec3 wBox; uniform float lit;').replace('#include <color_fragment>', `#include <color_fragment>\n${DAYPANE.replace(/vWP/g, 'vOP').replace('STAINED', 'else diffuseColor.rgb *= mix(.6, 1., lit);')}\nif (roofK < .55) { ${STAY} if (stay < .5) discard; }`); }; return m; };
export const roofMat = (k: Walls) => { const m = new T.MeshLambertMaterial({vertexColors: true, alphaToCoverage: true}); m.onBeforeCompile = surface(false, k); m.customProgramCacheKey = () => 'roof'; return m; };
/** cave walls: cut low between you and the camera, so the near side of a cave never hides anything */
export const CAVE = new T.MeshLambertMaterial({vertexColors: true, side: T.DoubleSide}); CAVE.customProgramCacheKey = () => 'cave';
/** the shelf round the room is cut a little higher than the rocks, so that no stumps stick out of it */ export const SHELF = CAVE.clone(); SHELF.customProgramCacheKey = () => 'shelf';
const rock = (cut: string) => (s: any) => { surface(false)(s); s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${NOISE}`).replace('#include <alphatest_fragment>', `#include <alphatest_fragment>
{ /* rock in beds: broad bands that dip and swell, a fine grain along them, dark cracks across them, and a glitter of something */ vec3 cn = abs(cross(dFdx(vWP), dFdy(vWP))); bool flat_ = cn.y > cn.x + cn.z; float al = cn.x > cn.z ? vWP.z + vWP.x * .3 : vWP.x + vWP.z * .3; vec2 rp = flat_ ? vWP.xz * vec2(1., .8) : vec2(al, vWP.y); float dip = (vn(vec2(al * .32, 3.)) - .5) * 1.5, by = flat_ ? rp.y : rp.y + dip + al * .06;
float band = vn(vec2(rp.x * .3, by * 2.3)), grain = vn(vec2(rp.x * 1.6, by * 8.)), fine = vn(rp * 11.), c1 = abs(vn(vec2(rp.x * .95 + by * .25, by * .7 + 7.)) - .5), c2 = abs(vn(vec2(rp.x * .35 + 9., by * 1.9)) - .5);
vec3 rk = mix(vec3(.66, .60, .74), vec3(1.2, 1.08, .98), smoothstep(.2, .8, band)); rk *= .84 + grain * .22 + fine * .12; if (flat_) rk = mix(rk, vec3(.92), .6); else rk *= 1. - .45 * smoothstep(.022, .0, c1) * smoothstep(.35, .6, vn(rp * .8 + 4.)) - .34 * smoothstep(.03, .0, c2); rk += vec3(.5, .62, .8) * step(.992, h21(floor(rp * 14.))) * .55; diffuseColor.rgb *= rk; }`).replace('#include <opaque_fragment>', `{ /* rock nobody can stand on melts into the dark, so the cave has no hard black edge round it */ float far = smoothstep(.034, .008, dot(vColor.rgb, vec3(.3, .5, .2))); outgoingLight = mix(outgoingLight, vec3(.0168, .0116, .0395), far); /* where a rock is cut open you would see that it is hollow: fill the cut */ if (!gl_FrontFacing && vWP.y > -39.62) outgoingLight = vec3(.078, .054, .125) * (.8 + .4 * vn(vWP.xz * 2.3)); }
#include <opaque_fragment>`).replace(/void main\(\) \{/, `void main() {
{ vec2 cd = normalize(pEye.xz - pFoc.xz + .0001); float ct = dot(vWP.xz - pFoc.xz, cd); if (vWP.y > pFoc.y - 1. + mix(3.6, ${cut}, smoothstep(-.9, 1.3, ct))) discard; }`); }; CAVE.onBeforeCompile = rock('.12'); SHELF.onBeforeCompile = rock('.5');
/** the vertex half of every leaf card: turns it to face you, twists it, and lets the wind move it */
const LEAFY = `vec4 mvPosition = vec4(position, 1.); { vec3 w = (modelMatrix * vec4(position, 1.)).xyz; float kd = floor(card.w), tw = fract(card.w); float gu = vn(w.xz * .16 + vec2(time * .42, time * .26)); mvPosition.xz += (vec2(gu - .4, sin(time * 1.3 + w.x) * .12) * .16 + sin(time * 2.6 + tw * 40.) * .012) * smoothstep(.3, 2.5, w.y - (modelMatrix * vec4(0., 0., 0., 1.)).y + 2.); mvPosition = modelViewMatrix * mvPosition; float a = (kd == 0. || kd == 3. ? tw * 6.283 : (tw - .5) * .7) + (gu - .5) * .3; vec2 c = card.xy * card.z * (kd == 2. ? vec2(.55, 1.5) : vec2(1.)); if (kd == 2.) c.y -= card.z * 1.2; mvPosition.xy += mat2(cos(a), sin(a), -sin(a), cos(a)) * c; mvPosition.z += card.z * .25; vCard = (card.xy * .5 + .5 + vec2(mod(kd, 2.), floor(kd * .5))) * .5; } gl_Position = projectionMatrix * mvPosition;`;
/** leaf cards */
/** thin edges must not leave a hole in the picture's see-through channel, or the outline pass draws ink round them */
export const FULL = {blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.ZeroFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor} as const;
export const LEAF = new T.MeshLambertMaterial({vertexColors: true, alphaTest: .42, alphaToCoverage: true, ...FULL});
LEAF.onBeforeCompile = s => {
  Object.assign(s.uniforms, {time, pFoe: PEEK.foe, sprays: {value: sprays()}, pEye: PEEK.eye, pFoc: PEEK.foc, pOn: PEEK.on, pA: PEEK.fine, cloud: AIR.cloud, rim: AIR.rim});
  s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 card; varying vec2 vCard; varying vec3 vWP; varying float vSun; uniform float time, cloud; ${NOISE}`).replace('#include <project_vertex>', LEAFY + ' vWP = (modelMatrix * vec4(position, 1.)).xyz; vSun = mix(1., drift(vWP.xz, time), cloud);');
  s.fragmentShader = s.fragmentShader.replace('#include <lights_lambert_pars_fragment>', WRAP).replace('#include <common>', '#include <common>\nuniform sampler2D sprays; varying vec2 vCard; varying vec3 vWP; varying float vSun; uniform vec3 pEye, pFoc, rim; uniform vec4 pFoe; uniform float pOn, pA; float keep = 1.;').replace('#include <color_fragment>', `#include <color_fragment>
{ vec4 t = texture2D(sprays, vCard); float lod = max(0., log2(max(length(dFdx(vCard)), length(dFdy(vCard))) * 512.)); diffuseColor.rgb *= .62 + t.r * .62; diffuseColor.a = t.a * (1. + lod * .22); if (pOn > .5) { ${NEARLEAF} } if (pFoe.w > .01) { float was = keep; keep = 1.; ${THIN.replace(/pFoc/g, 'pFoe.xyz')} keep = min(was, mix(1., keep, pFoe.w)); } }`).replace('#include <alphatest_fragment>', `#include <alphatest_fragment>
if (keep < .99) { float th = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))); if (pA > .5) { diffuseColor.a *= clamp(keep + (th - .5) * .24, 0., 1.); if (diffuseColor.a < .05) discard; } else if (th > keep) discard; }`).replace('#include <opaque_fragment>', `outgoingLight -= reflectedLight.directDiffuse * (1. - vSun) * .42;
#if NUM_DIR_LIGHTS > 0
{ vec3 V = normalize(vViewPosition); outgoingLight += diffuseColor.rgb * directionalLights[0].color * pow(saturate(dot(-V, directionalLights[0].direction) * .5 + .5), 3.) * .1; }
#endif
#include <opaque_fragment>`);
};
/** one flat colour, for drawing the shape of whatever is lit up */
export const maskOf = (r: number, g: number) => { const c = new T.Color(r, g, 0), plain = new T.MeshBasicMaterial({color: c, fog: false, side: T.DoubleSide, toneMapped: false}), leaf = new T.ShaderMaterial({uniforms: {time, sprays: {value: sprays()}, c: {value: c}}, vertexShader: `attribute vec4 card; varying vec2 vCard; uniform float time; ${NOISE} void main(){ ${LEAFY} }`, fragmentShader: 'uniform sampler2D sprays; uniform vec3 c; varying vec2 vCard; void main(){ if (texture2D(sprays, vCard).a < .4) discard; gl_FragColor = vec4(c, 1.); }'}); return {plain, leaf}; };
/** the four sprays of foliage, drawn once on a canvas: broad leaves, needles, hanging strands, small leaves */
let spray: T.CanvasTexture | null = null;
function sprays() {
  if (spray) return spray; const c = document.createElement('canvas'), S = 512, H = S / 2; c.width = c.height = S; const x = c.getContext('2d')!; let sd = 7; const R = () => (sd = (sd * 16807 + 11) % 2147483647, (sd & 0xffffff) / 0xffffff);
  const leaf = (X: number, Y: number, a: number, L: number, w: number, v: number) => { x.save(); x.translate(X, Y); x.rotate(a); const g = x.createLinearGradient(-w, 0, w, 0), k = (q: number) => { const n = Math.min(255, v * q) | 0; return `rgb(${n},${n},${n})`; }; g.addColorStop(0, k(1.12)); g.addColorStop(.49, k(1)); g.addColorStop(.51, k(.8)); g.addColorStop(1, k(.72)); x.fillStyle = g; x.beginPath(); x.moveTo(0, -L / 2); x.bezierCurveTo(w * 1.2, -L * .2, w * .9, L * .3, 0, L / 2); x.bezierCurveTo(-w * .9, L * .3, -w * 1.2, -L * .2, 0, -L / 2); x.fill(); x.restore(); };
  const at = (i: number, f: () => void) => { x.save(); x.beginPath(); x.rect(i % 2 * H + 1, (1 - (i >> 1)) * H + 1, H - 2, H - 2); x.clip(); x.translate(i % 2 * H + H / 2, (1 - (i >> 1)) * H + H / 2); f(); x.restore(); };
  at(0, () => { for (let i = 0; i < 74; i++) { const q = 1 - i / 74, r = Math.sqrt(q) * 92, a = i * 2.4 + R(), v = 120 + (1 - q) * 95 + R() * 40; leaf(Math.sin(a) * r, -Math.cos(a) * r, a + (R() - .5) * 1.3, 44 + R() * 16, 13 + R() * 5, v); } });
  at(1, () => { for (let l = 0; l < 5; l++) for (let i = -8; i <= 8; i++) { const a = i * .17 + (R() - .5) * .12, L = 74 + R() * 40 - Math.abs(i) * 3, y0 = -74 + l * 28; leaf(Math.sin(a) * L * .62, y0 + Math.cos(a) * L * .55, Math.PI - a, L, 5.5, 105 + l * 26 + R() * 36); } });
  at(2, () => { for (let i = 0; i < 9; i++) { const X = -92 + i * 23 + (R() - .5) * 10, L = 190 + R() * 55, sw = (R() - .5) * 26; for (let q = 0; q < 24; q++) { const t = q / 23; leaf(X + sw * t * t + (q % 2 ? 7 : -7), -122 + t * L, Math.PI + (q % 2 ? -.7 : .7), 30 - t * 9, 7.5 - t * 2, 130 + R() * 80); } } });
  at(3, () => { for (let i = 0; i < 130; i++) { const q = 1 - i / 130, r = Math.sqrt(q) * 104, a = i * 2.4 + R(), v = 118 + (1 - q) * 80 + R() * 55; leaf(Math.sin(a) * r, -Math.cos(a) * r, a + (R() - .5) * 2, 24 + R() * 9, 9 + R() * 3, v); } });
  // colour the see-through part too, so that small copies have no pale edges
  const d = x.getImageData(0, 0, S, S); for (let i = 0; i < d.data.length; i += 4) if (d.data[i + 3] < 8) d.data[i] = d.data[i + 1] = d.data[i + 2] = 130; x.putImageData(d, 0, 0); spray = new T.CanvasTexture(c); spray.anisotropy = 4; spray.premultiplyAlpha = false; return spray;
}
/** one mesh for the solid part, one for the glowing part and one for the leaves */
export function mesh(g: Geo, shadow = true) { const m = new T.Mesh(g.build(), MAT); m.castShadow = shadow; m.receiveShadow = true; if (g.g) { const l = new T.Mesh(g.g.build(), GLOW); m.add(l); } if (g.f) m.add(new T.Mesh(g.f.build(), LEAF)); return m; }
export const shade = (c: string, k: number) => '#' + new T.Color(c).multiplyScalar(k).getHexString();
/** a fire that is soft: tongues that lean and taper, pale at the heart and red at the tips, with sparks above and embers under. k is how big */
export const fire = (g: Geo, x: number, y: number, z: number, k = 1, v = 0, n = 5) => {
  for (let i = 0; i < n; i++) { const a = i * 2.4 + v, r = i ? .1 * k : 0, h = (i ? .3 - i * .032 : .46) * k, w = (i ? .062 : .1) * k, X = x + Math.sin(a) * r, Z = z + Math.cos(a) * r, R: number[][] = []; [.62, 1, .86, .6, .34, .13, 0].forEach((q, j) => { const t = j / 6; R.push([y + t * h, w * q, w * q, X + Math.sin(t * 4.2 + a) * w * .55 * t - Math.sin(a) * r * .5 * t, Z + Math.cos(t * 3.6 + a) * w * .4 * t - Math.cos(a) * r * .5 * t]); }); g.glow.loft(R, ['#fff0b0', '#ffd866', '#ffb03c', '#ff8a28', '#f2641c', '#dc4418'], 7); }
  for (let i = 0; i < 3; i++) g.glow.ico(.011 * k, '#ffc45a', x + Math.sin(i * 2.2 + v) * .1 * k, y + (.42 + i * .09) * k, z + Math.cos(i * 2.9 + v) * .07 * k, 0);
  for (let i = 0; i < 6; i++) g.glow.ico(.03 * k, i % 2 ? '#e8501c' : '#ff8a30', x + Math.sin(i * 1.05 + v) * .15 * k, y + .005, z + Math.cos(i * 1.05 + v) * .13 * k, 0, .2, .6); return g; };
