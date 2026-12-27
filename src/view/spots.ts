/** Fishing spots: rings on the water, the shapes of the fish that live there, and one that jumps now and then. */
import * as T from 'three';
import {Geo, mesh, shade} from './geo';
import {ITEMS} from '../data/items';
import type {Obj} from '../sim/world';
const ring = (() => { const g = new T.RingGeometry(.8, 1, 36, 2), p = g.attributes.position, c = new Float32Array(p.count * 4); for (let i = 0; i < p.count; i++) { const r = (Math.hypot(p.getX(i), p.getY(i)) - .8) / .2; c.set([1, 1, 1, Math.sin(Math.max(0, Math.min(1, r)) * 3.14)], i * 4); } g.setAttribute('color', new T.BufferAttribute(c, 4)); return g.rotateX(-Math.PI / 2); })();
const disc = (() => { const g = new T.CircleGeometry(1, 30), p = g.attributes.position, c = new Float32Array(p.count * 4); for (let i = 0; i < p.count; i++) c.set([1, 1, 1, Math.hypot(p.getX(i), p.getY(i)) < .1 ? 1 : 0], i * 4); g.setAttribute('color', new T.BufferAttribute(c, 4)); return g.rotateX(-Math.PI / 2); })();
/** every fish has its own outline from above, its own way of swimming, and its own number of friends.
 *  w: half widths from nose to tail; n: how many; k: size; bend: how much the body ripples; pace: how fast; deck: how they keep together */
interface Kind { w: number[]; n: number; k: number; bend: number; pace: number; deck: 'ring' | 'shoal' | 'glide' | 'lurk'; back: string; side: string; glow?: string; long?: number }
const KIND: Record<string, Kind> = {
  sprat: {w: [0, .1, .13, .11, .06, .03, .12], n: 5, k: .34, bend: .5, pace: 1.5, deck: 'shoal', back: '#3f5a48', side: '#dfe6c4'},
  minnow: {w: [0, .07, .09, .07, .04, .02, .1], n: 7, k: .3, bend: .7, pace: 2.2, deck: 'shoal', back: '#2f8fb0', side: '#e4fbff'},
  herring: {w: [0, .1, .14, .13, .08, .03, .16], n: 6, k: .46, bend: .4, pace: 1.2, deck: 'shoal', back: '#1f5f86', side: '#c4ecf6'},
  skate: {w: [0, .2, .46, .62, .34, .05, .025, .015], n: 2, k: .8, bend: .25, pace: .5, deck: 'glide', back: '#6b4a86', side: '#a98ac4'},
  eel: {w: [0, .05, .065, .065, .06, .055, .045, .03, .012], n: 2, k: 1, bend: 1.7, pace: .8, deck: 'ring', back: '#8a5210', side: '#ffc43a', glow: '#ffe79a', long: 1.25},
  pike: {w: [0, .035, .09, .11, .11, .1, .05, .035, .15], n: 1, k: 1.15, bend: .35, pace: .45, deck: 'lurk', back: '#2f4a5e', side: '#7f9cae', long: 1.15},
  moonfin: {w: [0, .13, .2, .2, .13, .05, .24], n: 2, k: .7, bend: .8, pace: .4, deck: 'glide', back: '#5a66c0', side: '#e6eaff', glow: '#ffffff'},
};
/** a body in slices, four corners across, so that it can bend: dark along the back, pale at the sides */
const body = (q: Kind) => { const N = q.w.length, p = new Float32Array(N * 4 * 3), c = new Float32Array(N * 4 * 3), ix: number[] = [], A = new T.Color(q.back), B = new T.Color(q.side); for (let i = 0; i < N; i++) { for (let j = 0; j < 4; j++) { const e = j === 0 || j === 3 ? B : A; c.set([e.r, e.g, e.b], (i * 4 + j) * 3); if (i < N - 1 && j < 3) { const a = i * 4 + j; ix.push(a, a + 1, a + 4, a + 1, a + 5, a + 4); } } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('color', new T.BufferAttribute(c, 3)); g.setIndex(ix); g.boundingSphere = new T.Sphere(new T.Vector3(), 1.4); return g; };
const bend = (g: T.BufferGeometry, q: Kind, t: number) => { const N = q.w.length, p = g.attributes.position as T.BufferAttribute, L = q.long || 1; for (let i = 0; i < N; i++) { const u = i / (N - 1), z = (.5 - u) * L, x = Math.sin(t * 5 * (.6 + q.pace * .4) - u * 5.2) * .09 * q.bend * (.15 + u), flap = q.w[i] > .3 ? 1 + Math.sin(t * 3 - u * 2) * .16 : 1; for (let j = 0; j < 4; j++) p.setXYZ(i * 4 + j, x + [-1, -.42, .42, 1][j] * q.w[i] * flap, 0, z); } p.needsUpdate = true; };
const flat = (o: T.MeshBasicMaterialParameters) => new T.MeshBasicMaterial({transparent: true, depthWrite: false, side: T.DoubleSide, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8, ...o});
export interface Shoal { g: T.Group; kind: Kind; dark?: number; pool: T.Mesh | null; rings: T.Mesh[]; fish: T.Mesh[]; jump: T.Object3D; cloud: boolean; r: number; seed: number }
/** `cloud`: this one is cast off the edge of the island, into cloud instead of water */
export function shoal(o: Obj, cloud: boolean): Shoal {
  const g = new T.Group(), it = ITEMS[o.def.item!], [a, b] = it.c, big = Math.min(1, (o.def.level || 1) / 24), rings: T.Mesh[] = [], fish: T.Mesh[] = [];
  const kind = KIND[it.id.replace('raw_', '')] || KIND.sprat; let pool: T.Mesh | null = null;
  /* a dip in the cloud, blue at the middle, so that the fish are down in something */ if (cloud) for (const [c, r, op] of [['#ffffff', 1.3, .3], ['#7fb6de', 1.02, .8]] as [string, number, number][]) { const m = new T.Mesh(disc, flat({color: c, vertexColors: true, opacity: op})); m.scale.set(r, 1, r * .86); m.renderOrder = 2; g.add(m); }
  if (kind.glow) { pool = new T.Mesh(disc, flat({color: kind.glow, vertexColors: true, opacity: .5, blending: T.AdditiveBlending})); pool.position.y = .004; pool.renderOrder = 2; pool.scale.setScalar(.7); g.add(pool); }
  for (let i = 0; i < 3; i++) { const m = new T.Mesh(ring, flat({color: cloud ? '#3f86c4' : '#e9fbff', vertexColors: true, opacity: .5})); m.renderOrder = 3; m.position.y = .012; rings.push(m); g.add(m); }
  for (let i = 0; i < kind.n; i++) { const m = new T.Mesh(body(kind), flat({color: '#ffffff', vertexColors: true, opacity: cloud ? .95 : .78})); m.renderOrder = 3; m.position.y = .008 + i * .001; m.scale.setScalar(kind.k * 1.3 * (.88 + (i * 5 % 4) * .07)); fish.push(m); g.add(m); }
  const j = new Geo().as('metal').soft(.2).loft([[-.3, 0, 0], [-.22, .055, .04], [-.05, .115, .065], [.12, .085, .05], [.24, .03, .02]], [b, shade(a, 1.15), shade(a, 1.15), a], 10).tri([0, .22, 0], [.12, .4, 0], [-.12, .4, 0], b).tri([-.12, .4, 0], [.12, .4, 0], [0, .22, 0], b), jump = mesh(j, false); jump.scale.setScalar(.85 + big * .7); jump.visible = false; g.add(jump); return {g, kind, pool, rings, fish, jump, cloud, r: .42 + big * .16, seed: o.v * 9};
}
/** returns true on the instant a fish falls back in, so the scene can make a splash */
export function stir(s: Shoal, t: number, night = 0): boolean {
  if (s.dark !== night) { s.dark = night; const k = 1 - night * .62; s.g.children.forEach(m => { if (m === s.jump || m === s.pool) return; const c = ((m as T.Mesh).material as T.MeshBasicMaterial); c.color.copy(c.userData.c ||= c.color.clone()).multiplyScalar(s.kind.glow && s.fish.includes(m as T.Mesh) ? 1 + night * .25 : k); }); }
  s.rings.forEach((m, i) => { const k = (t * .42 + i / 3 + s.seed) % 1; m.scale.setScalar(.12 + k * .62); (m.material as T.MeshBasicMaterial).opacity = Math.sin(k * 3.14) * .62; });
  const q = s.kind, T0 = t * q.pace + s.seed; if (s.pool) (s.pool.material as T.MeshBasicMaterial).opacity = .3 + Math.max(0, Math.sin(t * 1.3 + s.seed)) * .4;
  s.fish.forEach((m, i) => { let x = 0, z = 0, r = 0; if (q.deck === 'shoal') { /* all turning together, each a little late */ const a = T0 * .8 - i * .24, R = s.r * (.95 + Math.sin(i * 2.4) * .34); x = Math.sin(a) * R; z = Math.cos(a) * R * .8; r = a + 1.57; } else if (q.deck === 'glide') { const a = T0 * .9 + i * 3.14, R = s.r * 1.05; x = Math.sin(a) * R; z = Math.cos(a) * R * .75; r = a + 1.57; } else if (q.deck === 'lurk') { /* nearly still, then somewhere else */ const h = Math.floor(T0 * .5), u = Math.min(1, (T0 * .5 - h) * 7), at = (n: number) => [Math.sin(n * 2.6) * s.r * .7, Math.cos(n * 3.9) * s.r * .5], A = at(h - 1), B = at(h), k = u * u * (3 - 2 * u); x = A[0] + (B[0] - A[0]) * k; z = A[1] + (B[1] - A[1]) * k; r = Math.atan2(B[0] - A[0], B[1] - A[1]); } else { const a = (T0 + i * 3.1) * (i % 2 ? -1 : 1), R = s.r * (.8 + Math.sin(T0 * .6 + i) * .25); x = Math.sin(a) * R; z = Math.cos(a) * R * .8; r = a + (i % 2 ? -1.57 : 1.57); } m.position.x = x; m.position.z = z; m.rotation.y = r; bend(m.geometry, q, t + i * .37); });
  const c = (t * .19 + s.seed * .37) % 1, u = c / .16, was = s.jump.visible; s.jump.visible = u < 1; if (u < 1) { const q = s.seed * 3 + Math.floor(t * .19 + s.seed * .37) * 2.4, d = (u - .5) * .8; s.jump.position.set(Math.sin(q) * d, Math.sin(u * 3.14) * .62 - .1, Math.cos(q) * d); s.jump.rotation.set(-1.9 + u * 2.6 + 1.2, q + Math.PI, 0, 'YXZ'); } return was && u >= 1;
}
