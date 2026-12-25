import * as T from 'three';
/** Builds chunky low-poly shapes and merges them into one mesh, with a colour on every face. */
const cache = new Map<string, Float32Array>();
const raw = (key: string, make: () => T.BufferGeometry) => { let a = cache.get(key); if (!a) { let g = make(); if (g.index) g = g.toNonIndexed(); a = (g.attributes.position.array as Float32Array).slice(); cache.set(key, a); } return a; };
const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), P = new T.Vector3(), S = new T.Vector3(), V = new T.Vector3(), C = new T.Color();
let seed = 1; export const reseed = (n: number) => { seed = n; }; export const rand = () => { seed = (seed * 16807 + 11) % 2147483647; return (seed & 0xffffff) / 0xffffff; };
export class Geo {
  p: number[] = []; c: number[] = []; g: Geo | null = null;
  /** shapes added to `glow` shine by themselves */
  get glow() { return this.g ||= new Geo(); }
  private put(a: Float32Array, col: string, x: number, y: number, z: number, rx: number, ry: number, rz: number, sx: number, sy: number, sz: number, jit = 0) {
    M.compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), S.set(sx, sy, sz)); C.set(col); const seen = jit ? new Map<string, number[]>() : null;
    for (let i = 0; i < a.length; i += 3) { let q = a[i], w = a[i + 1], e = a[i + 2]; if (seen) { const k = q.toFixed(2) + w.toFixed(2) + e.toFixed(2); let d = seen.get(k); if (!d) seen.set(k, d = [(rand() - .5) * jit, (rand() - .5) * jit, (rand() - .5) * jit]); q += d[0]; w += d[1]; e += d[2]; } V.set(q, w, e).applyMatrix4(M); this.p.push(V.x, V.y, V.z); this.c.push(C.r, C.g, C.b); } return this;
  }
  box(w: number, h: number, d: number, col: string, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, jit = 0) { return this.put(raw('box', () => new T.BoxGeometry(1, 1, 1)), col, x, y, z, rx, ry, rz, w, h, d, jit); }
  cyl(a: number, b: number, h: number, col: string, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, n = 7, jit = 0) { const k = Math.round(a / Math.max(b, .001) * 20) / 20; return a > b ? this.put(raw(`cy${Math.round(b / a * 20)}i${n}`, () => new T.CylinderGeometry(1, Math.round(b / a * 20) / 20, 1, n)), col, x, y, z, rx, ry, rz, a, h, a, jit) : this.put(raw(`cy${k}_${n}`, () => new T.CylinderGeometry(k, 1, 1, n)), col, x, y, z, rx, ry, rz, b, h, b, jit); }
  cone(r: number, h: number, col: string, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, n = 6) { return this.put(raw('co' + n, () => new T.ConeGeometry(1, 1, n)), col, x, y, z, rx, ry, rz, r, h, r); }
  ico(r: number, col: string, x = 0, y = 0, z = 0, d = 0, jit = 0, sy = 1, sx = 1, sz = 1) { return this.put(raw('ic' + d, () => new T.IcosahedronGeometry(1, d)), col, x, y, z, 0, rand() * 6, 0, r * sx, r * sy, r * sz, jit); }
  ball(r: number, col: string, x = 0, y = 0, z = 0, sy = 1, cut = Math.PI, rx = 0) { return this.put(raw('ba' + cut.toFixed(2), () => new T.SphereGeometry(1, 9, 6, 0, Math.PI * 2, 0, cut)), col, x, y, z, rx, 0, 0, r, r * sy, r); }
  tor(r: number, t: number, col: string, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, n = 10) { return this.put(raw(`to${(t / r).toFixed(2)}${n}`, () => new T.TorusGeometry(1, +(t / r).toFixed(2), 5, n)), col, x, y, z, rx, ry, rz, r, r, r); }
  tri(a: number[], b: number[], c: number[], col: string) { C.set(col); this.p.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) this.c.push(C.r, C.g, C.b); return this; }
  quad(a: number[], b: number[], c: number[], d: number[], col: string) { return this.tri(a, b, c, col).tri(a, c, d, col); }
  /** copies another shape in, moved, turned, scaled and slightly tinted */
  add(o: Geo, x = 0, y = 0, z = 0, ry = 0, k = 1, tint = 1): this {
    const c = Math.cos(ry) * k, s = Math.sin(ry) * k; for (let i = 0; i < o.p.length; i += 3) { const a = o.p[i], b = o.p[i + 2]; this.p.push(a * c + b * s + x, o.p[i + 1] * k + y, -a * s + b * c + z); } for (let i = 0; i < o.c.length; i++) this.c.push(o.c[i] * tint);
    if (o.g) this.glow.add(o.g, x, y, z, ry, k); return this;
  }
  build() { const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); b.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); b.computeVertexNormals(); b.computeBoundingSphere(); return b; }
}
export const MAT = new T.MeshLambertMaterial({vertexColors: true}), GLOW = new T.MeshBasicMaterial({toneMapped: false, vertexColors: true, fog: true});
/** one mesh for the solid part and one for the glowing part */
export function mesh(g: Geo, shadow = true) { const m = new T.Mesh(g.build(), MAT); m.castShadow = shadow; m.receiveShadow = true; if (g.g) { const l = new T.Mesh(g.g.build(), GLOW); m.add(l); } return m; }
export const shade = (c: string, k: number) => '#' + new T.Color(c).multiplyScalar(k).getHexString();
