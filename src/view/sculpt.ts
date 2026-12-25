/** Clay: soft lumps that melt into one another, hung on joints, baked once into one smooth skin.
 *  Creatures are made of this. Hard things (eyes, teeth, horns) are ordinary shapes pinned to a joint. */
import * as T from 'three';
import {BODY, Geo, GLOW} from './geo';
import {LAY} from './tex';
type V = [number, number, number]; type Surface = keyof typeof LAY;
interface Lump { j: number; a: V; b: V; r0: number; r1: number; s: V; m: T.Matrix3 | null; c0: T.Color; c1: T.Color; k: number; lay: number; ink: boolean; j2: number }
export interface Baked { g: T.BufferGeometry; lite: T.BufferGeometry; glow: T.BufferGeometry | null; names: string[]; at: V[]; up: number[] }
const mix = (a: number, b: number, k: number) => a + (b - a) * k, clamp = (x: number) => x < 0 ? 0 : x > 1 ? 1 : x;
export class Clay {
  names: string[] = []; at: V[] = []; up: number[] = []; lumps: Lump[] = []; cuts: Lump[] = []; pins: {j: number; g: Geo}[] = []; lay: number = LAY.fur; blend = .06;
  /** paint over the finished skin: gets the resting place, the direction it faces and its colour */
  paint: ((x: number, y: number, z: number, nx: number, ny: number, nz: number, c: T.Color) => void) | null = null;
  /** how hard corners look: 0 smooth, or a cosine for chipped stone */
  facet = 0; rough = 0;
  joint(name: string, x: number, y: number, z: number, up = '') { this.names.push(name); this.at.push([x, y, z]); this.up.push(up ? this.names.indexOf(up) : -1); return this; }
  private j(n: string) { const i = this.names.indexOf(n); if (i < 0) throw Error('no joint ' + n); return i; }
  as(s: Surface) { this.lay = LAY[s]; return this; }
  soft(k: number) { this.blend = k; return this; }
  private lump(j: string, a: V, b: V, r0: number, r1: number, s: V, rot: V | null, c0: string, c1: string, j2 = j): Lump { return {j: this.j(j), j2: this.j(j2), a, b, r0, r1, s, m: rot ? new T.Matrix3().setFromMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot)).transpose()) : null, c0: new T.Color(c0), c1: new T.Color(c1), k: this.blend, lay: this.lay, ink: false}; }
  /** a squashed ball: centre, half sizes */
  ball(j: string, x: number, y: number, z: number, sx: number, sy: number, sz: number, c: string, rot: V | null = null) { const p: V = [x, y, z]; this.lumps.push(this.lump(j, p, p, 1, 1, [sx, sy, sz], rot, c, c)); return this; }
  /** the same, scooped out */
  cut(x: number, y: number, z: number, sx: number, sy: number, sz: number, rot: V | null = null) { const p: V = [x, y, z]; this.cuts.push(this.lump(this.names[0], p, p, 1, 1, [sx, sy, sz], rot, '#000', '#000')); return this; }
  /** a rounded limb between two places, fat at one end or both; bends from joint j to j2 along its length */
  limb(j: string, a: V, b: V, r0: number, r1: number, c0: string, c1 = c0, j2 = j) { this.lumps.push(this.lump(j, a, b, r0, r1, [1, 1, 1], null, c0, c1, j2)); return this; }
  /** a chain of limbs: [joint, x, y, z, radius] */
  chain(p: [string, number, number, number, number][], c0: string, c1 = c0) { const a = new T.Color(c0), b = new T.Color(c1), at = (t: number) => '#' + a.clone().lerp(b, t).getHexString(); for (let i = 1; i < p.length; i++) { const [j, x, y, z, r] = p[i - 1], [k, X, Y, Z, R] = p[i]; this.limb(j, [x, y, z], [X, Y, Z], r, R, at((i - 1) / (p.length - 1)), at(i / (p.length - 1)), k); } return this; }
  pin(j: string, g: Geo) { this.pins.push({j: this.j(j), g}); return this; }
  private dist(l: Lump, x: number, y: number, z: number): number {
    if (l.a === l.b) { let p = x - l.a[0], q = y - l.a[1], r = z - l.a[2]; if (l.m) { const e = l.m.elements, P = e[0] * p + e[3] * q + e[6] * r, Q = e[1] * p + e[4] * q + e[7] * r; r = e[2] * p + e[5] * q + e[8] * r; p = P; q = Q; } const a = p / l.s[0], b = q / l.s[1], c = r / l.s[2], k0 = Math.sqrt(a * a + b * b + c * c), A = a / l.s[0], B = b / l.s[1], C = c / l.s[2], k1 = Math.sqrt(A * A + B * B + C * C); return k1 < 1e-6 ? -Math.min(...l.s) : k0 * (k0 - 1) / k1; }
    const bx = l.b[0] - l.a[0], by = l.b[1] - l.a[1], bz = l.b[2] - l.a[2], px = x - l.a[0], py = y - l.a[1], pz = z - l.a[2], h = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz)), X = px - bx * h, Y = py - by * h, Z = pz - bz * h; return Math.sqrt(X * X + Y * Y + Z * Z) - mix(l.r0, l.r1, h);
  }
  private field(x: number, y: number, z: number) {
    let d = 9; for (const l of this.lumps) { const e = this.dist(l, x, y, z); if (e > d + l.k && d < 9) continue; const h = Math.max(l.k - Math.abs(d - e), 0) / l.k; d = Math.min(d, e) - h * h * l.k * .25; }
    for (const l of this.cuts) { const e = -this.dist(l, x, y, z), h = Math.max(l.k - Math.abs(d - e), 0) / l.k; d = Math.max(d, e) + h * h * l.k * .25; }
    if (this.rough) d += (Math.sin(x * 23 + z * 7) * Math.sin(y * 19 + x * 5) * Math.sin(z * 21 + y * 9)) * this.rough; return d;
  }
  /** cells of `step` metres; smaller is smoother */
  private skin(step: number) {
    const lo = [9, 9, 9], hi = [-9, -9, -9]; for (const l of this.lumps) { const big = l.a === l.b ? Math.max(...l.s) : 0; for (const [p, r] of [[l.a, big || l.r0], [l.b, big || l.r1]] as [V, number][]) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], p[i] - r); hi[i] = Math.max(hi[i], p[i] + r); } } for (let i = 0; i < 3; i++) { lo[i] -= step * 1.6; hi[i] += step * 1.6; }
    const nx = Math.ceil((hi[0] - lo[0]) / step) + 1, ny = Math.ceil((hi[1] - lo[1]) / step) + 1, nz = Math.ceil((hi[2] - lo[2]) / step) + 1, F = new Float32Array(nx * ny * nz), id = (i: number, j: number, k: number) => i + nx * (j + ny * k); for (let k = 0, q = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) F[q++] = this.field(lo[0] + i * step, lo[1] + j * step, lo[2] + k * step);
    const cell = new Int32Array(nx * ny * nz).fill(-1), P: number[] = [], ix: number[] = [];
    for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { let m = 0, n = 0, X = 0, Y = 0, Z = 0; const v = [0, 0, 0, 0, 0, 0, 0, 0]; for (let c = 0; c < 8; c++) { v[c] = F[id(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2))]; if (v[c] < 0) m |= 1 << c; } if (!m || m === 255) continue; for (const [a, b] of EDGE) if ((v[a] < 0) !== (v[b] < 0)) { const t = v[a] / (v[a] - v[b]); X += mix(a & 1, b & 1, t); Y += mix(a >> 1 & 1, b >> 1 & 1, t); Z += mix(a >> 2, b >> 2, t); n++; } cell[id(i, j, k)] = P.length / 3; P.push(lo[0] + (i + X / n) * step, lo[1] + (j + Y / n) * step, lo[2] + (k + Z / n) * step); }
    const quad = (a: number, b: number, c: number, d: number, f: boolean) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; f ? ix.push(a, b, c, a, c, d) : ix.push(a, c, b, a, d, c); };
    for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const s = F[id(i, j, k)] < 0; if (s !== F[id(i + 1, j, k)] < 0) quad(cell[id(i, j - 1, k - 1)], cell[id(i, j, k - 1)], cell[id(i, j, k)], cell[id(i, j - 1, k)], s); if (s !== F[id(i, j + 1, k)] < 0) quad(cell[id(i - 1, j, k - 1)], cell[id(i - 1, j, k)], cell[id(i, j, k)], cell[id(i, j, k - 1)], s); if (s !== F[id(i, j, k + 1)] < 0) quad(cell[id(i - 1, j - 1, k)], cell[id(i, j - 1, k)], cell[id(i, j, k)], cell[id(i - 1, j, k)], s); }
    // settle every point exactly on the skin, then colour it by what is nearest and shade the creases
    const N: number[] = [], C: number[] = [], L: number[] = [], SI: number[] = [], SW: number[] = [], e = step * .35, col = new T.Color(), tmp = new T.Color();
    for (let i = 0; i < P.length; i += 3) { let x = P[i], y = P[i + 1], z = P[i + 2], gx = 0, gy = 0, gz = 0, l = 1; for (let q = 0; q < 2; q++) { const d = this.field(x, y, z); gx = this.field(x + e, y, z) - this.field(x - e, y, z); gy = this.field(x, y + e, z) - this.field(x, y - e, z); gz = this.field(x, y, z + e) - this.field(x, y, z - e); l = Math.hypot(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l; if (!q) { const m = Math.max(-step * .5, Math.min(step * .5, d)); x -= gx * m; y -= gy * m; z -= gz * m; } } P[i] = x; P[i + 1] = y; P[i + 2] = z; N.push(gx, gy, gz);
      const ds = this.lumps.map(l => this.dist(l, x, y, z)), min = Math.min(...ds); let w = 0, near = 0; col.setRGB(0, 0, 0); const bw = new Map<number, number>(); ds.forEach((d, q) => { const l = this.lumps[q]; if (d === min) near = q; const t = Math.exp(-(d - min) / .018); if (t > .01) { let h = 0; if (l.a !== l.b) { const bx = l.b[0] - l.a[0], by = l.b[1] - l.a[1], bz = l.b[2] - l.a[2]; h = clamp(((x - l.a[0]) * bx + (y - l.a[1]) * by + (z - l.a[2]) * bz) / (bx * bx + by * by + bz * bz)); } tmp.copy(l.c0).lerp(l.c1, h); col.r += tmp.r * t; col.g += tmp.g * t; col.b += tmp.b * t; w += t; } const u = Math.exp(-(d - min) / .035); if (u > .03) { let h = 0; if (l.j !== l.j2) { const bx = l.b[0] - l.a[0], by = l.b[1] - l.a[1], bz = l.b[2] - l.a[2]; h = clamp(((x - l.a[0]) * bx + (y - l.a[1]) * by + (z - l.a[2]) * bz) / (bx * bx + by * by + bz * bz)); h = h * h * (3 - 2 * h); } bw.set(l.j, (bw.get(l.j) || 0) + u * (1 - h)); if (h) bw.set(l.j2, (bw.get(l.j2) || 0) + u * h); } }); col.multiplyScalar(1 / w); this.paint?.(x, y, z, gx, gy, gz, col);
      let ao = 0; for (const h of [.03, .08, .16]) ao += Math.max(0, h - this.field(x + gx * h, y + gy * h, z + gz * h)) / h; ao = 1 - Math.min(1, ao / 3 * 1.25) * .62; const s = ao * (.93 + gy * .1); C.push(col.r * s, col.g * s, col.b * s * (1 + (1 - ao) * .12)); L.push(this.lumps[near].lay);
      const top = [...bw].sort((a, b) => b[1] - a[1]).slice(0, 4), sum = top.reduce((a, b) => a + b[1], 0); for (let q = 0; q < 4; q++) { SI.push(top[q]?.[0] || 0); SW.push(top[q] ? top[q][1] / sum : 0); } }
    return {P, N, C, L, SI, SW, ix};
  }
  bake(step = .03): Baked {
    const make = (st: number) => { const m = this.skin(st), dup = new Map<number, number>(), ix: number[] = [], copy = (i: number, lay: number, n?: number[]) => { const q = m.P.length / 3; for (let e = 0; e < 3; e++) { m.P.push(m.P[i * 3 + e]); m.N.push(n ? n[e] : m.N[i * 3 + e]); m.C.push(m.C[i * 3 + e]); } for (let e = 0; e < 4; e++) { m.SI.push(m.SI[i * 4 + e]); m.SW.push(m.SW[i * 4 + e]); } m.L.push(lay); return q; };
      for (let i = 0; i < m.ix.length; i += 3) { const t = [m.ix[i], m.ix[i + 1], m.ix[i + 2]], lay = m.L[t[0]] === m.L[t[1]] ? m.L[t[0]] : m.L[t[2]]; if (this.facet) { const p = (q: number) => new T.Vector3(m.P[t[q] * 3], m.P[t[q] * 3 + 1], m.P[t[q] * 3 + 2]), a = p(0), n = p(1).sub(a).cross(p(2).sub(a)).normalize(); for (const v of t) { const o = new T.Vector3(m.N[v * 3], m.N[v * 3 + 1], m.N[v * 3 + 2]).lerp(n, this.facet).normalize(); ix.push(copy(v, lay, [o.x, o.y, o.z])); } } else for (const v of t) { if (m.L[v] === lay) { ix.push(v); continue; } const k = v * 32 + lay; let d = dup.get(k); if (d === undefined) dup.set(k, d = copy(v, lay)); ix.push(d); } }
      for (const {j, g} of this.pins) { g.fix(); const b = m.P.length / 3; for (let i = 0; i < g.p.length; i++) { m.P.push(g.p[i]); m.N.push(g.n[i]); m.C.push(g.c[i]); } for (let i = 0; i < g.l.length; i++) { m.L.push(g.l[i]); m.SI.push(j, 0, 0, 0); m.SW.push(1, 0, 0, 0); ix.push(b + i); } }
      return geo(m.P, m.N, m.C, m.L, m.SI, m.SW, ix); };
    let glow: T.BufferGeometry | null = null; { const P: number[] = [], N: number[] = [], C: number[] = [], L: number[] = [], SI: number[] = [], SW: number[] = [], ix: number[] = []; for (const {j, g} of this.pins) if (g.g) { g.g.fix(); for (let i = 0; i < g.g.l.length; i++) { ix.push(L.length); L.push(0); SI.push(j, 0, 0, 0); SW.push(1, 0, 0, 0); } P.push(...g.g.p); N.push(...g.g.n); C.push(...g.g.c); } if (P.length) glow = geo(P, N, C, L, SI, SW, ix); }
    return {g: make(step), lite: make(step * 1.9), glow, names: this.names, at: this.at, up: this.up};
  }
}
const EDGE = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
const geo = (P: number[], N: number[], C: number[], L: number[], SI: number[], SW: number[], ix: number[]) => { const b = new T.BufferGeometry(), f = (n: string, a: number[], k: number) => b.setAttribute(n, new T.Float32BufferAttribute(a, k)); f('position', P, 3); f('normal', N, 3); f('color', C, 3); f('lay', L, 1); b.setAttribute('skinIndex', new T.Uint16BufferAttribute(SI, 4)); f('skinWeight', SW, 4); b.setIndex(ix); b.computeBoundingSphere(); b.userData.keep = true; return b; };
/** one living copy of a baked creature: its own joints, sharing the skin */
export function pose(k: Baked) {
  const bones = k.names.map(() => new T.Bone()), by: Record<string, T.Bone> = {}, tops: T.Bone[] = []; k.names.forEach((n, i) => { const b = bones[i], u = k.up[i], o = u < 0 ? [0, 0, 0] : k.at[u]; b.position.set(k.at[i][0] - o[0], k.at[i][1] - o[1], k.at[i][2] - o[2]); by[n] = b; u < 0 ? tops.push(b) : bones[u].add(b); });
  const sk = new T.Skeleton(bones, k.at.map(p => new T.Matrix4().makeTranslation(-p[0], -p[1], -p[2]))), one = (g: T.BufferGeometry, m: T.Material) => { const s = new T.SkinnedMesh(g, m); s.bind(sk, new T.Matrix4()); s.boundingSphere = new T.Sphere(new T.Vector3(0, g.boundingSphere!.center.y, 0), g.boundingSphere!.radius * 1.9); return s; }, m = one(k.g, BODY); m.castShadow = m.receiveShadow = true;
  return {by, tops, mesh: m, glow: k.glow ? one(k.glow, GLOW) : null, near: (on: boolean) => { const g = on ? k.g : k.lite; if (m.geometry !== g) m.geometry = g; }};
}
