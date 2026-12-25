import * as T from 'three';
import {LAY, surfaces} from './tex';
/** Builds low-poly shapes and merges them into one mesh, with a colour and a surface on every face. */
const cache = new Map<string, Float32Array>();
const raw = (key: string, make: () => T.BufferGeometry) => { let a = cache.get(key); if (!a) { let g = make(); if (g.index) g = g.toNonIndexed(); a = (g.attributes.position.array as Float32Array).slice(); cache.set(key, a); } return a; };
const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), P = new T.Vector3(), S = new T.Vector3(), V = new T.Vector3(), C = new T.Color();
let seed = 1; export const reseed = (n: number) => { seed = n; }; export const rand = () => { seed = (seed * 16807 + 11) % 2147483647; return (seed & 0xffffff) / 0xffffff; };
export type Surface = keyof typeof LAY;
export class Geo {
  /** thickens thin rods when a model is photographed for a small icon */
  static fat = 1;
  p: number[] = []; c: number[] = []; l: number[] = []; n: number[] = []; g: Geo | null = null; lay = 0; crease = .5;
  /** shapes added to `glow` shine by themselves */
  get glow() { return this.g ||= new Geo(); }
  /** the surface used from here on */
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
    if (o.g) this.glow.add(o.g, x, y, z, ry, k); return this;
  }
  /** turns the whole shape */
  turn(rx: number, ry = 0, rz = 0) { this.fix(); M.makeRotationFromEuler(E.set(rx, ry, rz)); for (const a of [this.p, this.n]) for (let i = 0; i < a.length; i += 3) { V.set(a[i], a[i + 1], a[i + 2]).applyMatrix4(M); a[i] = V.x; a[i + 1] = V.y; a[i + 2] = V.z; } this.g?.turn(rx, ry, rz); return this; }
  move(x: number, y: number, z: number, k = 1) { for (let i = 0; i < this.p.length; i += 3) { this.p[i] = this.p[i] * k + x; this.p[i + 1] = this.p[i + 1] * k + y; this.p[i + 2] = this.p[i + 2] * k + z; } this.g?.move(x, y, z, k); return this; }
  build() { this.fix(); const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); b.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); b.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); b.setAttribute('lay', new T.Float32BufferAttribute(this.l, 1)); b.computeBoundingSphere(); return b; }
}
/** how many times each surface repeats per metre */
const SCALE = [.7, .8, .8, .62, .5, .7, .4, .55, .8, 1.3, 1.1, 1.6, 2, .5, .6, .62, .75];
/** anything between the camera and this spot thins out, so trees and roofs never hide the player */
export const PEEK = {eye: {value: new T.Vector3()}, foc: {value: new T.Vector3()}, on: {value: 0}};
export const MAT = new T.MeshLambertMaterial({vertexColors: true}), GLOW = new T.MeshBasicMaterial({toneMapped: false, vertexColors: true, fog: true});
/** the same surface for people and creatures, which never thin out */
export const BODY = new T.MeshLambertMaterial({vertexColors: true});
const surface = (peek: boolean) => (s: any) => {
  s.uniforms.surf = {value: surfaces()}; s.uniforms.pEye = PEEK.eye; s.uniforms.pFoc = PEEK.foc; s.uniforms.pOn = PEEK.on;
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float lay; varying float vLay; varying vec3 vOP; varying vec3 vWP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLay = lay; vOP = position; vWP = (modelMatrix * vec4(position, 1.)).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
precision highp sampler2DArray; uniform sampler2DArray surf; varying float vLay; varying vec3 vOP; varying vec3 vWP; uniform vec3 pEye, pFoc; uniform float pOn; const float SC[17] = float[17](${SCALE.map(n => n.toFixed(2)).join(',')});`).replace('#include <color_fragment>', `#include <color_fragment>
${peek ? 'if (pOn > .5)' : 'if (false)'} { vec3 d = pFoc - pEye, w = vWP - pEye; float t = dot(w, d) / dot(d, d); if (t < .86) { float r = length(w - d * clamp(t, 0., 1.)) / (1.1 + 1.1 * max(t, 0.)), keep = max(smoothstep(.55, 1.1, r), .1); keep = min(keep, max(.08, smoothstep(.45, .66, length(w) / length(d)))); ivec2 q = ivec2(gl_FragCoord.xy) % 4; float th = (float((q.x * 7 + q.y * 5 + (q.x * q.y) * 3) % 16) + .5) / 16.; if (th > keep) discard; } }
{ int L = int(vLay + .5); vec3 dx = dFdx(vOP), dy = dFdy(vOP), n = cross(dx, dy); vec3 a = abs(n); vec2 uv, gx, gy;
if (L == 7 || L == 8 || L == 15) { n = normalize(n); vec3 t = abs(n.y) > .98 ? vec3(1., 0., 0.) : normalize(vec3(n.z, 0., -n.x)), b = cross(n, t); if (b.y < 0.) b = -b; uv = vec2(dot(vOP, t), dot(vOP, b)); gx = vec2(dot(dx, t), dot(dx, b)); gy = vec2(dot(dy, t), dot(dy, b)); }
else if (a.y > a.x && a.y > a.z) { uv = vOP.xz; gx = dx.xz; gy = dy.xz; } else if (a.x > a.z) { uv = vOP.zy; gx = dx.zy; gy = dy.zy; } else { uv = vOP.xy; gx = dx.xy; gy = dy.xy; }
float k = SC[L]; diffuseColor.rgb *= textureGrad(surf, vec3(uv * k, float(L)), gx * k, gy * k).r * 2.; }`);
};
MAT.onBeforeCompile = surface(true); BODY.onBeforeCompile = surface(false); BODY.customProgramCacheKey = () => 'body';
/** cave walls: cut low between you and the camera, so the near side of a cave never hides anything */
export const CAVE = new T.MeshLambertMaterial({vertexColors: true, side: T.DoubleSide}); CAVE.customProgramCacheKey = () => 'cave';
CAVE.onBeforeCompile = s => { surface(false)(s); s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>').replace(/void main\(\) \{/, `void main() {
{ vec2 cd = normalize(pEye.xz - pFoc.xz + .0001); float ct = dot(vWP.xz - pFoc.xz, cd); if (vWP.y > pFoc.y - 1. + mix(3.6, .3, smoothstep(-.5, 3., ct))) discard; }`); };
/** one mesh for the solid part and one for the glowing part */
export function mesh(g: Geo, shadow = true) { const m = new T.Mesh(g.build(), MAT); m.castShadow = shadow; m.receiveShadow = true; if (g.g) { const l = new T.Mesh(g.g.build(), GLOW); m.add(l); } return m; }
export const shade = (c: string, k: number) => '#' + new T.Color(c).multiplyScalar(k).getHexString();
