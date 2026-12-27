/** People and creatures: how they are built and how they move. */
import * as T from 'three';
import {BODY, Geo, GLOW, MAT, mesh as solid, shade} from './geo';
const mesh = (g: Geo) => { const m = solid(g); m.traverse((o: any) => { if (o.material === MAT) o.material = BODY; }); return m; };
import {bootGeo, cord, G, held} from './wear';
import {bodyMesh, BONES, frame, kitOf, skeleton, type Bone, type GearLook} from './body';
import {move, Mover, reach} from './motion';
import {GRIP, LEFT} from './props';
import {ITEMS} from '../data/items';
import {Trek} from './follow';
import {BEASTS, build as beast, drive} from './beasts';
import {cheese, lamp, smallHat} from './turnups';
import type {Look} from '../data/people';
export {held};
export type {GearLook};
/** how tall people are drawn, against the metres they are built in */
const TALL = 1.24;
/** a bow string in two halves, with an arrow on it while it is drawn */
const NOCK = new T.Vector3(), SPOT = new T.Vector3(), CM = new T.Matrix4(), LETGO = .325;
class Cord { half: T.Mesh[] = []; shaft: T.Object3D; e: number; z: number; was = 0; twang = 0;
  constructor(id: string, on: T.Object3D) { const [e, z, c] = cord(id); this.e = e; this.z = z; for (let i = 0; i < 2; i++) { const m = mesh(new Geo().as('cloth').box(.008, 1, .008, c, 0, .5, 0)) as unknown as T.Mesh; this.half.push(m); on.add(m); } this.shaft = mesh(held('ruddle_arrow')!); this.shaft.rotation.x = Math.PI / 2; this.shaft.visible = false; on.add(this.shaft); this.set(0, z); }
  set(x: number, z: number) { this.half.forEach((m, i) => { const s = i ? -1 : 1, y = this.e * s, d = z - this.z; m.position.set(0, y, this.z); m.scale.y = Math.hypot(x, y, d); m.quaternion.setFromUnitVectors(UPY, SPOT.set(x, -y, d).normalize()); }); this.shaft.position.set(x, 0, z); }
  /** how far back, 0 to 1, at this moment of the shot. The right hand is brought to the string, not the string to the hand */
  pull(a: Actor, act: string, dt: number) { const u = act === 'shoot' ? a.at / .9 : 1, on = u < LETGO, k = on ? Math.max(0, Math.min(1, (u - .04) / .2)) : 0, q = k * k * (3 - 2 * k); if (on) { this.was = .1 + q * .37; this.twang = 1; } else this.twang = Math.max(0, this.twang - dt * 3); this.shaft.visible = on; const z = this.z - (on ? this.was : Math.sin(this.twang * 26) * .05 * this.twang * this.twang); this.set(0, z); const w = u < LETGO + .1 ? Math.min(1, u / .05) * (on ? 1 : 1 - (u - LETGO) / .1) : 0; if (w > 0) { const b = a.bones!; for (const n of ['la', 'lf', 'lh'] as Bone[]) b[n].updateMatrix(); a.left.updateMatrix(); CM.copy(b.la.matrix).multiply(b.lf.matrix).multiply(b.lh.matrix).multiply(a.left.matrix); reach(b, NOCK.set(0, 0, this.z - this.was).applyMatrix4(CM), w, 'r'); } }
}
const UPY = new T.Vector3(0, 1, 0);
export class Actor {
  root = new T.Group(); body = new T.Group(); limbs: Record<string, T.Object3D> = {}; hand = new T.Group(); off = new T.Group(); t = Math.random() * 9; tool = ''; label?: string; flash = 0; hgt = 1.95; kind = 'person'; spin = 0; robe = false;
  /** the walk still to be shown, how fast, how far walked, and how long the current action has run */
  trek = new Trek(); pace = 0; dist = 0; act = ''; at = 0; moving = 0; seen = false; /** a blow that has not landed yet: seconds to go */ late = 0; lit = false; /** how far a blow has pushed it back */ kick = 0; kz = 0; /** standing back to give a fight some room */ gap = 0;
  /** townsfolk: which habit is next, when it starts, and what they are busy with now */ habit = Math.random() * 4 | 0; pause = 1 + Math.random() * 5; busy = '';
  /** people only: joints, how they are moving, the skin itself, and the left hand */
  bones: Record<Bone, T.Bone> | null = null; mv!: Mover; big = 1; skin: T.SkinnedMesh | null = null; left = new T.Group(); free: (() => void) | null = null; /** full detail close to, fewer corners further off */ near: ((on: boolean) => void) | null = null;
  /** creatures made of clay: where each joint rests */ beast = false; rest: Record<string, T.Vector3> = {}; seed = Math.random() * 6; stride = 0; ow = 0; /** 0 alive, up to 1 fallen */ dead = 0;
  string: Cord | null = null;
  constructor() { this.root.add(this.body); }
  part(name: string, g: Geo, x: number, y: number, z: number, on: T.Object3D = this.body) { const p = new T.Group(); p.position.set(x, y, z); if (g.p.length || g.g) p.add(mesh(g)); this.limbs[name] = p; on.add(p); return p; }
  /** lying on the ground */ laid = false;
  hold(id: string, off = '') { const k = id + '|' + off; if (k === this.tool) return; this.tool = k; for (const h of [this.hand, this.off, this.left]) { h.traverse(o => (o as T.Mesh).geometry?.dispose()); h.clear(); } const bow = ITEMS[id]?.shape === 'bow' && !!this.bones, h = held(id, bow); if (h) (bow ? this.left : this.hand).add(mesh(h)); this.string = bow ? new Cord(id, this.left) : null; const o = off && held(off); if (o) this.off.add(mesh(o)); }
  /** put away while you talk to somebody: a blade at the hip, anything longer across the back */ away = false;
  stow(on: boolean) { const b = this.bones; if (!b || on === this.away) return; this.away = on; if (!on) { b.rh.add(this.hand); b.lh.add(this.left); this.hand.position.set(.014, -.092, .005); this.left.position.set(-.014, -.092, .005); this.left.rotation.set(Math.PI / 2, 0, 0); return; }
    const sh = ITEMS[this.tool.split('|')[0]]?.shape || '', s = Math.sign(b.la.position.x) || 1; if (sh === 'sword') { b.hp.add(this.hand); this.hand.position.set(s * .2, .1, .07); } else if (sh) { b.ch.add(this.hand, this.left); this.hand.position.set(-s * .16, /staff|rod/.test(sh) ? .0 : -.12, -.2); this.left.position.set(0, .05, -.2); } }
  dispose() { this.root.traverse(o => { const m = o as T.SkinnedMesh; if (m.isSkinnedMesh) m.skeleton.dispose(); if (m.isMesh && !m.geometry.userData.keep) m.geometry.dispose(); }); this.free?.(); this.root.removeFromParent(); }
}
/** moves that swing the thing in your hand about, so it must not be held upright */
const LOOSE = new Set(['fry', 'eat', 'hoe', 'pitch', 'mine', 'smith', 'cook', 'craft']);
const STAFF = /staff|rod/, LQ = new T.Quaternion(), RQ = new T.Quaternion(), DOWN = new T.Vector3();
export function person(l: Look, gear: GearLook = {}, size = 512) {
  const a = new Actor(), k = kitOf(l, gear), body = bodyMesh(k, size), J = frame(k).N, bones = skeleton(k), m = new T.SkinnedMesh(body.g, body.m), list = BONES.map(n => bones[n]);
  a.bones = bones; a.mv = new Mover(); a.mv.stand = l.stand || (k.id % 5 === 0 ? 'hips' : k.id % 5 === 1 ? 'hold' : 'rest'); a.robe = k.fit === 'robe'; a.body.add(bones.hp); a.body.add(m); bones.hp.updateMatrixWorld(true); m.bind(new T.Skeleton(list, list.map((_, i) => new T.Matrix4().makeTranslation(...J[BONES[i]].map(v => -v) as [number, number, number]))), new T.Matrix4()); m.castShadow = m.receiveShadow = true; m.boundingSphere = new T.Sphere(new T.Vector3(0, 1, 0), 1.7); a.skin = m; a.free = body.free; a.near = on => { const g = on ? body.g : body.lite(); if (m.geometry !== g) m.geometry = g; };
  if (body.glow) { const q = new T.SkinnedMesh(body.glow, GLOW); q.bind(m.skeleton, m.bindMatrix); q.boundingSphere = m.boundingSphere; a.body.add(q); }
  for (const n of ['to', 'ch', 'hd', 'la', 'ra', 'lf', 'rf', 'll', 'rl', 'ls', 'rs'] as const) a.limbs[n] = bones[n]; a.hand.position.set(.014, -.092, .005); a.hand.scale.setScalar(1.12); a.left.scale.setScalar(1.12); a.off.scale.setScalar(1.12); a.off.position.set(.05, -.12, 0); bones.rh.add(a.hand); a.left.position.set(-.014, -.092, .005); a.left.rotation.x = Math.PI / 2; bones.lh.add(a.left); bones.lf.add(a.off); a.off.rotation.y = Math.PI;
  a.big = (l.k || 1) * TALL; a.body.scale.setScalar(a.big); if ((l.k || 1) < .8) bones.hd.scale.setScalar(1.22); a.hgt = 1.86 * a.big; a.mv.now.set(a.mv.to); if (l.hold || l.off) a.hold(l.hold || '', l.off || ''); animate(a, 'idle', 0, .001); return a;
}
export function creature(id: string, coat = -1): Actor {
  /* something that got loose: a hen is a hen, but the crow has a hat, and the cheese and the lantern are nobody's idea of an animal */ const what = id.startsWith('loose_') ? id.slice(6) : ''; if (what === 'hen' || what === 'crowkite') { const a = creature(what, 1); if (what === 'crowkite') { const h = mesh(smallHat()); h.position.set(0, .2, .02); (a.limbs.hd || a.body).add(h); h.scale.setScalar(.95); } return a; }
  if (what) { const a = new Actor(), g = what === 'cheese' ? cheese() : lamp(), w = new T.Group(); a.kind = id; w.add(mesh(g)); w.position.y = what === 'cheese' ? .3 : .95; a.limbs.whl = w; a.body.add(w); a.hgt = what === 'cheese' ? .6 : 1.3; return a; }
  const a = new Actor(); a.kind = id; const B = BEASTS[id]; if (B) { const k = beast(id, coat < 0 ? Math.floor(Math.random() * (B.coats || 1)) : coat); a.beast = true; a.limbs = k.by; for (const j in B.grow || {}) { const [x, y, z, up = 0] = B.grow![j]; k.by[j].scale.set(x, y, z); k.by[j].position.y += up; } for (const j in k.by) a.rest[j] = k.by[j].position.clone(); a.body.add(...k.tops, k.mesh); if (k.glow) a.body.add(k.glow); a.near = k.near; a.body.scale.setScalar(B.size); a.hgt = B.hgt * B.size; animate(a, 'idle', 0, .5); return a; } const b = G().soft(.25);
  if (id === 'paperbird') {
    const P = '#f4efdf', S = '#cfc8b4', R = '#c9594a'; b.soft(0).as('plain').tri([0, .62, .3], [-.13, .74, 0], [0, .5, 0], P).tri([0, .62, .3], [0, .5, 0], [.13, .74, 0], S).tri([0, .72, -.34], [0, .5, 0], [-.13, .74, 0], S).tri([0, .72, -.34], [.13, .74, 0], [0, .5, 0], P).tri([0, .62, .3], [.13, .74, 0], [-.13, .74, 0], P).tri([0, .72, -.34], [-.13, .74, 0], [.13, .74, 0], P).tri([0, .7, -.28], [-.05, 1.02, -.62], [0, .62, -.34], S).tri([0, .7, -.28], [0, .62, -.34], [-.05, 1.02, -.62], R); a.body.add(mesh(b)); const h = G().soft(0).as('plain').tri([-.05, 0, -.03], [.05, 0, -.03], [0, .38, .16], P).tri([.05, 0, -.03], [0, -.02, .09], [0, .38, .16], S).tri([0, -.02, .09], [-.05, 0, -.03], [0, .38, .16], S).tri([-.05, .37, .12], [.05, .37, .12], [0, .3, .36], P).tri([.05, .37, .12], [0, .26, .15], [0, .3, .36], R).tri([0, .26, .15], [-.05, .37, .12], [0, .3, .36], R).box(.1, .02, .02, '#2a2320', 0, .345, .17); a.part('hd', h, 0, .62, .24);
    for (const [n, s] of [['wl', -1], ['wr', 1]] as [string, number][]) { const g = G().soft(0).as('plain'), A = [0, 0, .24], B = [s * .72, .12, -.05], C = [0, 0, -.24], D = [s * .3, .1, .02]; for (const [p, q, u, c] of [[A, D, B, P], [C, B, D, S], [A, C, D, P]] as [number[], number[], number[], string][]) g.tri(p, q, u, c).tri(u, q, p, shade(c, .85)); a.part(n, g, s * .09, .72, 0); } a.hgt = 1.15;
  } return a;
}

// ------------------------------------------------------------ movement
const L = (a: number, b: number, k: number) => a + (b - a) * k;
/** Moves the limbs for whatever the actor is doing. Walking follows the ground covered, so feet do not slide. */
export function animate(a: Actor, act: string, _beat: number, dt: number) {
  a.body.position.z += a.kz; a.kz = 0; a.t += dt; if (act !== a.act) { a.act = act; a.at = 0; } else a.at += dt; const t = a.t, m = a.limbs, S = Math.sin, go = act === 'walk' || act === 'run'; const k = Math.min(1, dt * (go ? 18 : 12));
  if (a.bones) { const id = a.tool.split('|')[0], sh = ITEMS[id]?.shape || GRIP[id] || id, of = a.tool.split('|')[1]; move(a as any, act, dt, {staff: STAFF.test(sh), bow: sh === 'bow', tool: !!sh && sh !== 'bow', blade: sh === 'sword', haft: /^(mace|axe|pick)$/.test(sh), cup: sh === 'cup', shield: !!of}); if (a.string && !a.away) a.string.pull(a, act, dt); a.body.position.y = 0; if (act === 'die') { const q = Math.max(0, Math.min(1, (a.at - .62) / .42)), f = q * q; a.body.rotation.x = f * 1.5; a.body.position.y = f * .13 + S(Math.max(0, Math.min(1, (a.at - 1.04) / .2)) * Math.PI) * .03; a.body.position.z = -f * .75; a.laid = true; } else if (a.laid) { a.laid = false; a.body.rotation.x = 0; a.body.position.z = 0; } if (GRIP[id] && !LOOSE.has(act)) { a.hand.parent!.getWorldQuaternion(LQ).invert(); a.hand.quaternion.copy(LQ).multiply(a.root.getWorldQuaternion(RQ)); if (go) a.hand.rotateX(GRIP[id] === 'staff' ? .18 : .05); } if (a.away) { const sh2 = ITEMS[id]?.shape, s = Math.sign(a.bones.la.position.x) || 1; if (sh2 === 'sword') a.hand.rotation.set(Math.PI + .55, 0, s * .1); else { a.hand.rotation.set(0, 0, -s * .5); a.left.rotation.set(0, Math.PI / 2, s * .5, 'ZYX'); } } if (LEFT.has(of)) { a.off.position.set(0, -.2, .02); a.off.parent!.getWorldQuaternion(LQ).invert(); a.off.quaternion.copy(LQ).multiply(a.root.getWorldQuaternion(RQ)); if (of === 'basket' || of === 'washing') a.off.position.set(.0, -.2, .02).addScaledVector(DOWN.set(0, -.2, 0).applyQuaternion(a.off.quaternion), 1); } }
  else if (a.beast) { const hitting = act === 'attack', w = act === 'windup' ? Math.min(1, a.at * 3) : hitting ? Math.max(0, 1 - Math.abs(a.at - .08) / .12) : 0, h = act === 'slam' ? Math.max(0, 1 - a.at * 1.2) : hitting ? Math.max(0, a.at < .22 ? (a.at - .12) / .1 : 1 - (a.at - .22) / .3) : 0; if (go) a.stride += (1 - a.stride) * k; else a.stride *= 1 - k; drive(a.kind, m, a.rest, {t, at: a.at, act, go: go ? 1 : 0, f: a.dist * 5.6, wind: w, hit: Math.min(1, h), ow: Math.max(0, a.flash > 0 ? 1 : a.ow), die: a.dead, seed: a.seed}, dt); a.ow = a.flash > 0 ? 1 : Math.max(0, a.ow - dt * 4); a.body.position.set(0, 0, 0); a.body.rotation.x = a.body.rotation.y = 0; const br = 1 + S(t * 2.1) * (BEASTS[a.kind].breath || .012), z = BEASTS[a.kind].size; a.body.scale.set(z / Math.sqrt(br), z * br, z / Math.sqrt(br)); }
  else {
    if (m.whl) { if (a.kind === 'loose_cheese') { m.whl.rotation.x = a.dist * 3.33; m.whl.rotation.z = S(a.dist * 2.4) * .16; } else { m.whl.position.y = .95 + S(t * 2.1) * .05; m.whl.rotation.z = S(t * 1.6) * .14; m.whl.rotation.x = S(t * 1.1) * .1; } return; }
    let by = 0, lean = 0;
    const bite = act === 'attack' ? S(Math.min(1, a.at / .45) * Math.PI) : 0; if (m.hd) { m.hd.rotation.x = L(m.hd.rotation.x, bite * -.35 + (go ? S(a.dist * 11) * .05 : S(t * 1.4) * .05), k); m.hd.rotation.y = L(m.hd.rotation.y, go || bite ? 0 : S(t * .6) * .35, k * .5); }
    if (m.wl) { const q = S(t * (go || bite ? 14 : 7)) * .6; m.wl.rotation.z = q; m.wr.rotation.z = -q; by = -S(t * (go || bite ? 14 : 7)) * .05 + S(t * 1.7) * .08; }
    by += .12 + S(t * 2.3) * .06; lean = bite * .22;
    a.body.position.y = L(a.body.position.y, by, .35); a.body.position.z = L(a.body.position.z, bite * .22, .5); a.body.rotation.x = L(a.body.rotation.x, lean, k);
  }
  if (a.flash > 0) { a.flash -= dt; a.body.position.x = S(a.flash * 60) * .04; } else a.body.position.x = 0; if (a.kick > 0) { a.kick = Math.max(0, a.kick - dt * .9); a.kz = a.kick; a.body.position.z -= a.kz; }
}
export {MAT, GLOW, bootGeo};
