/** The land itself: rolling ground with blended paths, banks, water, cliffs and the sea of cloud below. */
import * as T from 'three';
import {Geo, mesh, shade} from './geo';
import {GROUND, surfaces} from './tex';
import type {World} from '../sim/world';
const hash = (x: number, z: number, s = 0) => { const n = Math.sin(x * 127.1 + z * 311.7 + s * 74.7) * 43758.5453; return n - Math.floor(n); };
export const time = {value: 0};
const NOISE = `float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
float fb(vec2 p){ return vn(p) * .5 + vn(p * 2.1 + 7.) * .3 + vn(p * 4.3 + 3.) * .2; }`;
export class Land {
  /** corner (i, j) of the grid sits between tiles i-1 and i, and j-1 and j */
  level = new Float32Array(0); X: Float32Array; Y: Float32Array; Z: Float32Array; W: number; group = new T.Group();
  constructor(public w: World) {
    const p = w.plan, cr = w.id === 'cradle', W = this.W = w.w + 1, H = w.h + 1, n = W * H, X = this.X = new Float32Array(n), Y = this.Y = new Float32Array(n), Z = this.Z = new Float32Array(n), g = (x: number, z: number) => w.inside(x, z) ? w.ground[w.i(x, z)] : 0;
    const lev = this.level = new Float32Array(w.w * w.h).fill(99); for (let z = 0; z < w.h; z++) for (let x = 0; x < w.w; x++) if (g(x, z) === 9 && lev[w.i(x, z)] === 99) { const all = [[x, z]], seen = new Set([w.i(x, z)]); let lo = 99; for (const [a, b] of all) for (const [c, d] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = w.i(a + c, b + d); lo = Math.min(lo, p.height(a + c * .5, b + d * .5)); if (g(a + c, b + d) === 9 && !seen.has(q)) { seen.add(q); all.push([a + c, b + d]); } } for (const q of seen) lev[q] = lo - .14; }
    const levelAt = (i: number, j: number) => { let y = 99; for (let a = -3; a < 3; a++) for (let b = -3; b < 3; b++) if (g(i + a, j + b) === 9) y = Math.min(y, lev[w.i(i + a, j + b)]); return y; };
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      let x = i - .5, z = j - .5, y = p.height(x, z); const q = [[-1, -1], [0, -1], [-1, 0], [0, 0]].map(([a, b]) => g(i + a, j + b)); const near = (ok: (t: number) => boolean) => { let c = 0, sx = 0, sz = 0; q.forEach((t, k) => { if (ok(t)) { c++; sx += k % 2 ? 1 : -1; sz += k > 1 ? 1 : -1; } }); return [c, sx, sz]; };
      const round = (ok: (t: number) => boolean) => { const [c, sx, sz] = near(ok); if (c === 1) { x += sx * .26; z += sz * .26; } else if (c === 3) { x += sx * .24; z += sz * .24; } else if (c === 2 && !sx !== !sz) { x += sx * (hash(i, j) - .5) * .17; z += sz * (hash(i, j) - .5) * .17; } return c; };
      if (!cr) { const c = round(t => t > 0); if (c && c < 4 && !q.includes(11)) y -= .07 + hash(i, j, 3) * .1; } const wc = near(t => t === 9)[0]; if (wc) { if (wc < 4) round(t => t === 9); const l = levelAt(i, j); y = wc === 4 ? l - .6 : l - .02; } else if (levelAt(i, j) < 99) y = Math.max(y, levelAt(i, j) + .1);
      if (cr && q.every(t => !t)) y += hash(i, j, 2) * .25; const k = j * W + i; X[k] = x; Y[k] = y; Z[k] = z;
    }
    this.floor(cr); if (!cr) { this.cliffs(); this.clouds(); this.isles(); } this.water(cr);
  }
  /** height of the ground anywhere */
  h(x: number, z: number) { const a = Math.max(0, Math.min(this.W - 1.001, x + .5)), b = Math.max(0, Math.min(this.w.h - .001, z + .5)), i = a | 0, j = b | 0, u = a - i, v = b - j, k = j * this.W + i, Y = this.Y; return (Y[k] * (1 - u) + Y[k + 1] * u) * (1 - v) + (Y[k + this.W] * (1 - u) + Y[k + this.W + 1] * u) * v; }
  private floor(cr: boolean) {
    const {X, Y, Z, W, w} = this, n = X.length, pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3), idx: number[] = []; const H = w.h + 1, at = (i: number, j: number) => Y[Math.max(0, Math.min(H - 1, j)) * W + Math.max(0, Math.min(W - 1, i))]; const v = new T.Vector3();
    const wall = (x: number, z: number) => w.inside(x, z) && w.plan.buildings.some(b => x >= b.x - .6 && x <= b.x + b.w - .4 && z >= b.z - .6 && z <= b.z + b.d - .4 && (Math.abs(x - b.x) < .9 || Math.abs(z - b.z) < .9 || Math.abs(x - b.x - b.w + 1) < .9 || Math.abs(z - b.z - b.d + 1) < .9));
    for (let j = 0, k = 0; j < H; j++) for (let i = 0; i < W; i++, k++) { pos.set([X[k], Y[k], Z[k]], k * 3); v.set(at(i - 1, j) - at(i + 1, j), 1.55, at(i, j - 1) - at(i, j + 1)).normalize(); nor.set([v.x, v.y, v.z], k * 3); let s = .9 + (Math.sin(i * .31 + j * .12) * Math.cos(j * .27 - i * .08)) * .1 + (hash(i, j) - .5) * .06; const hol = (at(i - 2, j) + at(i + 2, j) + at(i, j - 2) + at(i, j + 2)) / 4 - Y[k]; s *= 1 - Math.max(-.12, Math.min(.35, hol * .5)); if (wall(i - .5, j - .5)) s *= .8; if (cr && !w.ground[Math.min(w.h - 1, j) * w.w + Math.min(w.w - 1, i)]) s *= .55; col.set([s * 1.02, s, s * .95], k * 3); }
    for (let z = 0; z < w.h; z++) for (let x = 0; x < w.w; x++) { if (!cr && !w.ground[w.i(x, z)]) continue; const a = z * W + x, b = a + W, c = b + 1, d = a + 1; if ((x + z) % 2) idx.push(a, b, c, a, c, d); else idx.push(a, b, d, b, c, d); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3)); g.setAttribute('color', new T.BufferAttribute(col, 3)); g.setIndex(idx); const m = new T.Mesh(g, this.material(cr)); m.receiveShadow = true; this.group.add(m);
    if (cr) { const q = new Geo(), c = shade('#ffffff', .5); for (const [x, z, a, b] of [[-31, 22, 61, 130], [w.w + 29.5, 22, 60, 130], [w.w / 2, -30.5, w.w + 1, 60], [w.w / 2, w.h + 29.5, w.w + 1, 60]]) q.quad([x - a / 2, 0, z - b / 2], [x - a / 2, 0, z + b / 2], [x + a / 2, 0, z + b / 2], [x + a / 2, 0, z - b / 2], c); this.group.add(new T.Mesh(q.build(), m.material as T.Material)); }
  }
  private material(cr: boolean) {
    const w = this.w, d = new Uint8Array(w.w * w.h * 4); for (let i = 0; i < w.ground.length; i++) d[i * 4] = w.ground[i] || (cr ? 7 : 0); for (let z = 0; z < w.h; z++) for (let x = 0; x < w.w; x++) { const i = (z * w.w + x) * 4; let mixed = false; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (w.inside(x + a, z + b) && d[i] !== d[((z + b) * w.w + x + a) * 4]) mixed = true; d[i + 1] = mixed ? 255 : 0; } const map = new T.DataTexture(d, w.w, w.h, T.RGBAFormat); map.minFilter = map.magFilter = T.NearestFilter; map.needsUpdate = true;
    const m = new T.MeshLambertMaterial({vertexColors: true}); m.onBeforeCompile = s => {
      Object.assign(s.uniforms, {surf: {value: surfaces()}, tiles: {value: map}, dim: {value: new T.Vector2(w.w, w.h)}}); s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vG; varying float vDry; varying float vBig; ${NOISE}`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvG = position; vBig = .7 + fb(position.xz * .13) * .5 + vn(position.xz * .55 + 9.) * .16; vDry = smoothstep(.5, .78, fb(position.xz * .09 + 40.));`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
precision highp sampler2DArray; uniform sampler2DArray surf; uniform sampler2D tiles; uniform vec2 dim; varying vec3 vG; varying float vDry; varying float vBig; ${NOISE}
float mixed(vec2 c){ return texture2D(tiles, (clamp(c, vec2(0.), dim - 1.) + .5) / dim).g; }
float kind(vec2 c){ return floor(texture2D(tiles, (clamp(c, vec2(0.), dim - 1.) + .5) / dim).r * 255. + .5); }`).replace('#include <color_fragment>', `#include <color_fragment>
{ vec2 g = vG.xz, dx = dFdx(g) * .42, dy = dFdy(g) * .42; float me = kind(floor(g + .5)); vec3 c; if (me < .5) me = 1.; bool hard = me == 4. || me == 11.;
#define SURF(t) textureGrad(surf, vec3(g * .42, ${GROUND.toFixed(1)} + (t)), dx, dy).rgb
if (hard || mixed(floor(g + .5)) < .5) c = SURF(me); else {
vec2 q = g + (vec2(vn(g * 2.3), vn(g * 2.3 + 31.)) - .5) * .95 + (vec2(vn(g * 9.), vn(g * 9. + 17.)) - .5) * .3, b = floor(q), f = q - b;
vec4 k = vec4(kind(b), kind(b + vec2(1., 0.)), kind(b + vec2(0., 1.)), kind(b + 1.)), W = vec4((1. - f.x) * (1. - f.y), f.x * (1. - f.y), (1. - f.x) * f.y, f.x * f.y);
for (int i = 0; i < 4; i++) if (k[i] < .5 || k[i] == 4. || k[i] == 11.) k[i] = me;
W = W * W * W * W; W /= W.x + W.y + W.z + W.w; if (k.x == k.y && k.y == k.z && k.z == k.w) c = SURF(k.x); else c = SURF(k.x) * W.x + SURF(k.y) * W.y + SURF(k.z) * W.z + SURF(k.w) * W.w; }
c = pow(c, vec3(2.2)); if (me == 1. || me == 8.) c = mix(c, c * vec3(1.2, 1., .74), vDry); diffuseColor.rgb *= vBig * c * (me == 1. || me == 8. ? .98 : 1.12); }`);
    }; return m;
  }
  private land(x: number, z: number) { return this.w.inside(x, z) && this.w.ground[this.w.i(x, z)] > 0; }
  private cliffs() {
    const g = new Geo().as('stone').soft(.72), {X, Y, Z, W, w} = this; const LV = [[0, 0], [-.45, .12], [-1.7, .42], [-3.1, .1], [-5.2, .3], [-8.5, -.9], [-14, -3.4]], C = ['#6b5a3c', '#77684f', '#7f7258', '#6c5f49', '#5d5241', '#4c4437'];
    const memo = new Map<number, number[][]>(); const col = (i: number, j: number) => { const k = j * W + i; let r = memo.get(k); if (r) return r; let ox = 0, oz = 0; for (const [a, b] of [[-1, -1], [0, -1], [-1, 0], [0, 0]]) if (!this.land(i + a, j + b)) { ox += a ? -1 : 1; oz += b ? -1 : 1; } const l = Math.hypot(ox, oz) || 1; ox /= l; oz /= l; r = LV.map(([y, o], q) => { const n = q ? (hash(i, j, q * 5) - .5) * (q > 1 ? .85 : .2) : 0; return [X[k] + ox * (o + n) + (q > 1 ? (hash(i, j, q + 40) - .5) * .4 : 0), Y[k] + y + (q > 1 ? (hash(i, j, q + 20) - .5) * .9 : 0), Z[k] + oz * (o + n) + (q > 1 ? (hash(i, j, q + 60) - .5) * .4 : 0)]; }); memo.set(k, r); return r; };
    const side = (a: number[][], b: number[][], s: number) => { for (let q = 1; q < LV.length; q++) g.quad(a[q - 1], a[q], b[q], b[q - 1], shade(C[q - 1], .86 + hash(s, q) * .3)); };
    for (let x = 0; x < w.w; x++) for (let z = 0; z < w.h; z++) { if (!this.land(x, z)) continue; if (w.ground[w.i(x, z)] === 11) { g.as('wood'); for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!this.land(x + dx, z + dz)) { const Q = X[z * W + x] + .5, P = Z[z * W + x] + .5, y = this.h(x, z); void Q; void P; g.box(dx ? .12 : 1, .14, dx ? 1 : .12, '#5a4028', x + dx * .47, y - .08, z + dz * .47); if (dx) g.tube([[x + dx * .45, y - .3, z, .05], [x + dx * .45, y + .85, z, .04]], '#6b4e30', 5).tube([[x + dx * .45, y + .78, z - .5, .022], [x + dx * .45, y + .7, z, .022], [x + dx * .45, y + .78, z + .5, .022]], '#a08a60', 4); } g.as('stone'); continue; }
      if (!this.land(x, z + 1)) side(col(x, z + 1), col(x + 1, z + 1), x + z); if (!this.land(x, z - 1)) side(col(x + 1, z), col(x, z), x + z + 1); if (!this.land(x + 1, z)) side(col(x + 1, z + 1), col(x + 1, z), x + z + 2); if (!this.land(x - 1, z)) side(col(x, z), col(x, z + 1), x + z + 3); }
    this.group.add(mesh(g));
  }
  private water(cr: boolean) {
    const g = new Geo(), w = this.w; let any = false; for (let x = 0; x < w.w; x++) for (let z = 0; z < w.h; z++) { let n = false; for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) if (w.inside(x + a, z + b) && w.ground[w.i(x + a, z + b)] === 9) n = true; if (!n) continue; any = true; let y = 99; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (w.inside(x + a, z + b)) y = Math.min(y, this.level[w.i(x + a, z + b)]); g.quad([x - .5, y, z - .5], [x - .5, y, z + .5], [x + .5, y, z + .5], [x + .5, y, z - .5], '#ffffff'); } if (!any) return;
    const m = new T.MeshLambertMaterial({color: '#4d7480', transparent: true, opacity: .84}); m.onBeforeCompile = s => { s.uniforms.time = time; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG = position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform float time; varying vec3 vG; ${NOISE}`).replace('#include <color_fragment>', `#include <color_fragment>\n{ vec2 p = vG.xz * 1.7; float a = vn(p + vec2(time * .35, time * .2)), b = vn(p * 1.9 - vec2(time * .3, time * .45)); float r = 1. - abs(a + b - 1.) * 2.4; diffuseColor.rgb *= .74 + a * .4; diffuseColor.rgb += vec3(.5, .62, .62) * smoothstep(.86, 1., r) * .22; }`); }; const q = new T.Mesh(g.build(), m); q.receiveShadow = true; this.group.add(q);
  }
  /** two drifting layers of cloud under the island */
  sea: T.ShaderMaterial[] = [];
  private clouds() {
    for (const [y, a, k] of [[-7.5, 1, .05], [-4.4, .62, .075], [-2.7, .34, .11]]) { const m = new T.ShaderMaterial({transparent: true, depthWrite: a === 1, uniforms: {time, a: {value: a}, k: {value: k}, lo: {value: new T.Color()}, hi: {value: new T.Color()}, fog: {value: new T.Color()}}, vertexShader: 'varying vec3 p; varying float d; void main(){ vec4 w = modelMatrix * vec4(position, 1.); p = w.xyz; vec4 v = viewMatrix * w; d = -v.z; gl_Position = projectionMatrix * v; }', fragmentShader: `uniform float time, a, k; uniform vec3 lo, hi, fog; varying vec3 p; varying float d; ${NOISE}
void main(){ vec2 q = p.xz * k + vec2(time * .012, time * .004); float n = fb(q + fb(q * 1.7 + 5.) * 1.3), e = fb(q + vec2(.12, .1) + fb(q * 1.7 + 5.2) * 1.3); vec3 c = mix(lo, hi, clamp(n * 1.5 - .2 + (n - e) * 2.2, 0., 1.)); float o = a >= 1. ? 1. : smoothstep(.36, .72, n) * a; c = mix(c, fog, smoothstep(40., 110., d)); gl_FragColor = vec4(c, o * (a >= 1. ? 1. : 1. - smoothstep(60., 100., d))); #include <colorspace_fragment>
}`.replace('#include', '\n#include')}); const q = new T.Mesh(new T.PlaneGeometry(420, 420), m); q.rotation.x = -Math.PI / 2; q.position.set(52, y, 46); q.renderOrder = 1 + a; this.sea.push(m); this.group.add(q); }
  }
  tint(fog: T.Color, light: number) { for (const m of this.sea) { m.uniforms.fog.value.copy(fog); m.uniforms.hi.value.set('#e4e2d8').multiplyScalar(light); m.uniforms.lo.value.set('#8f9cab').multiplyScalar(light * .9); } }
  private isles() { const g = new Geo(); [[-16, 1, 12, 8], [32, 3, -24, 9], [98, 2, -16, 9], [124, -1, 42, 11], [-20, -2, 66, 9], [84, -3, 104, 9], [18, -2, 108, 10], [50, -8, 126, 15]].forEach(([x, y, z, r], n) => { g.as('stone').soft(.8).loft([[y - r * 1.7, r * .1, r * .1, x, z], [y - r, r * .4, r * .36, x + 1, z], [y - r * .4, r * .82, r * .78, x, z], [y - .5, r * .98, r, x, z], [y, r * .96, r * .98, x, z]], ['#4f4739', '#6a5d48', '#7b6d54', '#6b5a3c'], 13).as('leaf').loft([[y - .15, r, r * 1.01, x, z], [y + .3, r * .93, r * .94, x, z], [y + .8, r * .5, r * .5, x, z]], '#5d7535', 13); for (let i = 0; i < 9; i++) { const a = i * 2.4 + n, q = r * (.2 + i % 4 * .18); g.as('bark').cyl(.12, .2, 1.8, '#5a4430', x + Math.sin(a) * q, y + 1.2, z + Math.cos(a) * q).as('leaf').ico(1 + i % 3 * .3, ['#4f6f30', '#5d7d38', '#45632b'][i % 3], x + Math.sin(a) * q, y + 2.7, z + Math.cos(a) * q, 1, .3, .85); } }); this.group.add(mesh(g, false)); }
}
