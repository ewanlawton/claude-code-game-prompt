/** Fishing spots: rings on the water, the shapes of the fish that live there, and one that jumps now and then. */
import * as T from 'three';
import {Geo, mesh, shade} from './geo';
import {ITEMS} from '../data/items';
import type {Obj} from '../sim/world';
const ring = (() => { const g = new T.RingGeometry(.8, 1, 36, 2), p = g.attributes.position, c = new Float32Array(p.count * 4); for (let i = 0; i < p.count; i++) { const r = (Math.hypot(p.getX(i), p.getY(i)) - .8) / .2; c.set([1, 1, 1, Math.sin(Math.max(0, Math.min(1, r)) * 3.14)], i * 4); } g.setAttribute('color', new T.BufferAttribute(c, 4)); return g.rotateX(-Math.PI / 2); })();
const disc = (() => { const g = new T.CircleGeometry(1, 30), p = g.attributes.position, c = new Float32Array(p.count * 4); for (let i = 0; i < p.count; i++) c.set([1, 1, 1, Math.hypot(p.getX(i), p.getY(i)) < .1 ? 1 : 0], i * 4); g.setAttribute('color', new T.BufferAttribute(c, 4)); return g.rotateX(-Math.PI / 2); })();
/** a fish seen from above, nose towards +z */
const swim = (() => { const g = new T.BufferGeometry(), q = [[0, .5], [.09, .28], [.11, .05], [.05, -.26], [.17, -.5], [0, -.4], [-.17, -.5], [-.05, -.26], [-.11, .05], [-.09, .28]], p: number[] = []; for (let i = 1; i < q.length - 1; i++) p.push(q[0][0], 0, q[0][1], q[i + 1][0], 0, q[i + 1][1], q[i][0], 0, q[i][1]); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); return g; })();
const flat = (o: T.MeshBasicMaterialParameters) => new T.MeshBasicMaterial({transparent: true, depthWrite: false, side: T.DoubleSide, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8, ...o});
export interface Shoal { g: T.Group; rings: T.Mesh[]; fish: T.Mesh[]; jump: T.Object3D; cloud: boolean; r: number; seed: number }
/** `cloud`: this one is cast off the edge of the island, into cloud instead of water */
export function shoal(o: Obj, cloud: boolean): Shoal {
  const g = new T.Group(), it = ITEMS[o.def.item!], [a, b] = it.c, big = Math.min(1, (o.def.level || 1) / 24), rings: T.Mesh[] = [], fish: T.Mesh[] = [];
  if (cloud) { const m = new T.Mesh(disc, flat({color: '#ffffff', vertexColors: true, opacity: .8})); m.scale.setScalar(1.15); m.renderOrder = 2; g.add(m); }
  for (let i = 0; i < 3; i++) { const m = new T.Mesh(ring, flat({color: cloud ? '#3f86c4' : '#e9fbff', vertexColors: true, opacity: .5})); m.renderOrder = 3; m.position.y = .012; rings.push(m); g.add(m); }
  for (let i = 0; i < 3; i++) { const m = new T.Mesh(swim, flat({color: shade(a, cloud ? .75 : .55), opacity: cloud ? .75 : .62})); m.renderOrder = 2; m.position.y = .006; m.scale.setScalar(.42 + big * .4); fish.push(m); g.add(m); }
  const j = new Geo().as('metal').soft(.2).loft([[-.3, 0, 0], [-.22, .055, .04], [-.05, .115, .065], [.12, .085, .05], [.24, .03, .02]], [b, shade(a, 1.15), shade(a, 1.15), a], 10).tri([0, .22, 0], [.12, .4, 0], [-.12, .4, 0], b).tri([-.12, .4, 0], [.12, .4, 0], [0, .22, 0], b), jump = mesh(j, false); jump.scale.setScalar(.85 + big * .7); jump.visible = false; g.add(jump); return {g, rings, fish, jump, cloud, r: .42 + big * .16, seed: o.v * 9};
}
/** returns true on the instant a fish falls back in, so the scene can make a splash */
export function stir(s: Shoal, t: number): boolean {
  s.rings.forEach((m, i) => { const k = (t * .42 + i / 3 + s.seed) % 1; m.scale.setScalar(.12 + k * .62); (m.material as T.MeshBasicMaterial).opacity = Math.sin(k * 3.14) * .62; });
  s.fish.forEach((m, i) => { const a = t * (.9 + i * .13) * (i % 2 ? -1 : 1) + i * 2.1 + s.seed, r = s.r * (.55 + i * .22), e = Math.sin(t * 7 + i * 2) * .16; m.position.x = Math.sin(a) * r; m.position.z = Math.cos(a) * r * .8; m.rotation.y = a + (i % 2 ? -1.57 : 1.57) + e; });
  const c = (t * .19 + s.seed * .37) % 1, u = c / .16, was = s.jump.visible; s.jump.visible = u < 1; if (u < 1) { const q = s.seed * 3 + Math.floor(t * .19 + s.seed * .37) * 2.4, d = (u - .5) * .8; s.jump.position.set(Math.sin(q) * d, Math.sin(u * 3.14) * .62 - .1, Math.cos(q) * d); s.jump.rotation.set(-1.9 + u * 2.6 + 1.2, q + Math.PI, 0, 'YXZ'); } return was && u >= 1;
}
