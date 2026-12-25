/** Draws the world: reads the game state every frame and never changes it. */
import * as T from 'three';
import {TICK_MS} from '../config';
import {BODY, Geo, GLOW, MAT, mesh, PEEK, rand, reseed} from './geo';
import {Land, time} from './ground';
import {lootModel} from './pictures';
import {house, MODEL, windmill} from './models';
import {animate, Actor, creature, person} from './actors';
import {ITEMS} from '../data/items';
import type {Game, Target} from '../sim/game';
import type {Building, Obj, Pt} from '../sim/world';
type Pick = {target: Target; name: string; x: number; y: number; d: number; ent?: any};
interface Fx { m: T.Object3D; t: number; life: number; f: (k: number, o: T.Object3D) => void }
export class Scene {
  r: T.WebGLRenderer; s = new T.Scene(); cam = new T.PerspectiveCamera(42, 2, .3, 160); yaw = 0; pitch = .78; dist = 11.5; land!: Land; speed = 1; wantYaw = 0; shift = 0; wantShift = 0; W = 852; H = 393;
  sun = new T.DirectionalLight('#ffefd2', 2.7); sky = new T.HemisphereLight('#dfe6ea', '#6a5f48', 1.6); lamp = new T.PointLight('#ffb24a', 0, 9, 1.4);
  world = new T.Group(); me!: Actor; meKey = ''; npcs = new Map<string, Actor>(); mobs = new Map<number, Actor>(); objs = new Map<string, {g: T.Group; key: string; o: Obj}>(); loot = new Map<number, T.Object3D>(); roofs: {b: Building; m: T.Object3D}[] = [];
  arms: T.Object3D | null = null; fx: Fx[] = []; warn: T.Mesh[] = []; arrow: T.Object3D; ring: T.Mesh; foot: T.Mesh; tick = 0; beat = 0; f = 0; focus = new T.Vector3(); quake = 0; low = false; ratio = 1; geoCache = new Map<string, T.Group>(); acts = new Map<Actor, string>(); hidden = false; private ray = new T.Raycaster();
  constructor(canvas: HTMLCanvasElement, public g: Game) {
    this.r = new T.WebGLRenderer({canvas, antialias: true, powerPreference: 'high-performance'}); this.r.shadowMap.enabled = true; this.r.shadowMap.type = T.PCFShadowMap; this.r.toneMapping = T.NoToneMapping; this.r.shadowMap.autoUpdate = false;
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(1024, 1024); Object.assign(this.sun.shadow.camera, {left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 70}); this.sun.shadow.bias = -.002; this.sun.shadow.normalBias = .05;
    this.s.add(this.sun, this.sun.target, this.sky, this.lamp, this.world); this.s.fog = new T.Fog('#b9c0bd', 26, 74); this.s.background = new T.Color('#b9c0bd');
    const ar = new Geo(); ar.glow.cone(.24, .46, '#5a2c06', 0, .03, 0, Math.PI, 0, 0, 4).cone(.185, .38, '#f0a818', 0, .08, 0, Math.PI, 0, 0, 4).cone(.1, .12, '#ffe9a0', 0, .33, 0, 0, 0, 0, 4); this.arrow = mesh(ar, false); this.s.add(this.arrow);
    this.ring = tileMark('#f2d66a', .3); this.ring.visible = false; this.foot = tileMark('#f2d66a', .14); this.s.add(this.ring, this.foot);
  }
  size(W: number, H: number) { this.W = W; this.H = H; this.applyRatio(); this.r.setSize(W, H, false); this.cam.aspect = W / H; this.cam.fov = W / H > 1.6 ? 40 : 46; if (this.me) this.r.render(this.s, this.cam); }
  applyRatio() { this.r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2) * this.ratio); }
  quality(low: boolean) { this.low = low; this.sun.castShadow = !low; this.ratio = low ? .7 : 1; this.applyRatio(); this.r.setSize(this.W, this.H, false); MAT.needsUpdate = BODY.needsUpdate = true; if (this.me) this.r.render(this.s, this.cam); }
  h(x: number, z: number) { return this.land ? this.land.h(x, z) : 0; }

  // ------------------------------------------------------------ building the map
  load() {
    const w = this.g.world, p = w.plan; this.world.traverse(o => { if ((o as T.Mesh).isMesh) (o as T.Mesh).geometry.dispose(); }); this.world.clear(); this.geoCache.clear(); this.npcs.forEach(a => a.dispose()); this.mobs.forEach(a => a.dispose()); this.npcs.clear(); this.mobs.clear(); this.objs.clear(); this.loot.forEach(l => l.removeFromParent()); this.loot.clear(); this.roofs = []; this.arms = null; this.fx.forEach(f => f.m.removeFromParent()); this.fx = [];
    reseed(77); const C = 16, chunks = new Map<string, Geo>(), at = (x: number, z: number) => { const k = (x / C | 0) + ',' + (z / C | 0); let g = chunks.get(k); if (!g) chunks.set(k, g = new Geo()); return g; };
    const cradle = w.id === 'cradle', gr = (x: number, z: number) => w.inside(x, z) ? w.ground[w.i(x, z)] : 0; this.land = new Land(w); this.world.add(this.land.group); const H = (x: number, z: number) => this.h(x, z);
    for (let x = 0; x < w.w; x++) for (let z = 0; z < w.h; z++) if (gr(x, z) === 5) { const g = at(x, z).as('straw').soft(.3); for (let i = 0; i < 9; i++) { const X = x + rand() - .5, Z = z + rand() - .5, y = H(X, Z), k = .68 + rand() * .34, l = (rand() - .5) * .3, c = ['#c9a24a', '#b38d3c', '#d6b45c'][i % 3]; g.tri([X - .02, y, Z], [X + .02, y, Z], [X + l, y + k, Z + l * .5], '#8f7c36').tri([X + .02, y, Z], [X - .02, y, Z], [X + l, y + k, Z + l * .5], '#8f7c36').cone(.04, .26, c, X + l, y + k, Z + l * .5, l * 1.5, 0, -l * 2, 4); } }
    const models = new Map<string, Geo[]>(); const get = (m: string, c?: string) => { const k = m + (c || ''); let a = models.get(k); if (!a) { a = []; for (let i = 0; i < 4; i++) a.push(MODEL[m](c ? [c] : [], i / 4).grounded(.4, .68)); models.set(k, a); } return a[Math.floor(rand() * 4)]; };
    for (const d of p.decor) at(d.x, d.z).add(get(d.m, d.c), d.x, H(d.x, d.z), d.z, d.rot, d.k, .92 + rand() * .16);
    for (const b of p.buildings) { const m = house(b.w, b.d, [b.door[0] - b.x, b.door[1] - b.z], b.wall, b.roof); at(b.x, b.z).add(m.low, b.x, 0, b.z); const t = mesh(m.top); t.position.set(b.x, 0, b.z); this.world.add(t); this.roofs.push({b, m: t}); }
    if (cradle) {
      const dark = [0, 1, 2, 3, 4].map(i => MODEL.tree([['#3f5a2a', '#48662f', '#364f26'][i % 3], '#4a3626'], i / 5, {shape: i === 2 ? 3 : 0} as any).grounded()); for (let x = -15; x < w.w + 15; x += 2.3) for (let z = -15; z < w.h + 13; z += 2.3) { const X = Math.round(x + rand()), Z = Math.round(z + rand()); let near = false; for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) if (gr(X + a, Z + b)) near = true; if (!near && !p.decor.some(d => Math.abs(d.x - X) < 2 && Math.abs(d.z - Z) < 2)) at(Math.max(0, Math.min(w.w - 1, X)), Math.max(0, Math.min(w.h - 1, Z))).add(dark[rand() * 5 | 0], X, 0, Z, rand() * 6, 1.25 + rand() * .5); } }
    chunks.forEach(g => this.world.add(mesh(g))); for (const o of w.objs) this.addObj(o);
    this.focus.set(this.g.me.x, 0, this.g.me.z); this.meKey = ''; this.sync();
  }
  private modelKey(o: Obj) { const f = this.g.s.flags, d = o.def, out = o.out > this.g.s.ticks; if (d.id === 'windarm') return 'mill' + !!f.millFixed; if (d.id === 'seam') return f.seamOpen ? 'seam_open' : 'seam'; if (d.id === 'feast') return f.feast ? 'feast_full' : 'feast'; if (out) return d.kind === 'tree' ? 'stump:' + d.id : d.kind === 'rock' ? 'rockout' : ''; return d.id + ':' + Math.floor(o.v * 4); }
  private addObj(o: Obj) { const g = new T.Group(); this.objs.set(o.id, {g, key: '?', o}); this.world.add(g); this.dress(o); }
  private dress(o: Obj) {
    const e = this.objs.get(o.id)!; e.g.position.set(o.x, o.def.kind === 'fish' ? this.land.level[this.g.world.i(Math.round(o.x), Math.round(o.z))] - this.h(o.x, o.z) + .02 + 0 * (0) : this.h(o.x + (o.def.w - 1) / 2, o.z + (o.def.d - 1) / 2), o.z); e.g.rotation.y = o.def.w > 1 ? 0 : o.rot; const k = o.gone ? '' : this.modelKey(o); if (k === e.key) return; e.key = k; e.g.clear(); if (!k) return;
    let src = this.geoCache.get(k); if (!src) { src = new T.Group(); const d = o.def, c = d.c || []; if (k.startsWith('mill')) { const m = windmill(k === 'milltrue'); src.add(mesh(m.tower)); const a = mesh(m.arms); a.position.set(2, 5, 3.95); a.name = 'arms'; a.rotation.z = .5; src.add(a); } else src.add(mesh((k === 'seam_open' ? MODEL.seam([], -1) : k === 'feast_full' ? MODEL.feast([], -1) : k === 'rockout' ? MODEL.rockout([], 0) : k.startsWith('stump') ? MODEL.stump(c, 0) : MODEL[d.model](c, Math.floor(o.v * 4) / 4, d)).grounded(.45, .66), o.def.kind !== 'fish')); this.geoCache.set(k, src); }
    const cl = src.clone(); e.g.add(cl); if (o.def.id === 'windarm') this.arms = cl.getObjectByName('arms') || null;
  }
  refresh(id?: string) { if (id) { const e = this.objs.get(id); if (e) this.dress(e.o); } else this.objs.forEach(e => this.dress(e.o)); }
  /** makes sure every person, creature and dropped item has a body */
  sync() {
    const g = this.g, s = g.s, gear = Object.fromEntries(Object.entries(s.gear).map(([k, v]) => [k, v!.id])), key = JSON.stringify([s.look, gear]);
    if (key !== this.meKey) { this.meKey = key; const old = this.me; this.me = person({...s.look, leg: '#54463a'} as any, gear); if (old) { this.me.root.position.copy(old.root.position); this.me.root.rotation.copy(old.root.rotation); old.dispose(); } this.s.add(this.me.root); const all: T.Mesh[] = []; this.me.root.traverse(o => { if ((o as T.Mesh).isMesh) all.push(o as T.Mesh); }); for (const m of all) { const q = new T.Mesh(m.geometry, GHOST); q.renderOrder = 5; m.add(q); } }
    for (const n of g.npcs) if (!this.npcs.has(n.p.id)) { const a = person(n.p.look); this.npcs.set(n.p.id, a); this.s.add(a.root); a.root.rotation.y = n.face; }
    for (const m of g.mobs) if (!this.mobs.has(m.uid)) { const a = creature(m.def.id); this.mobs.set(m.uid, a); this.s.add(a.root); }
    for (const l of g.loot) if (!this.loot.has(l.uid)) { const q = lootModel(l.id); q.position.set(l.x + (l.uid % 5 - 2) * .1, this.h(l.x, l.z), l.z + (l.uid % 3 - 1) * .14); q.rotation.y = l.uid * 1.7; this.loot.set(l.uid, q); this.s.add(q); } this.loot.forEach((m, k) => { if (!g.loot.some(l => l.uid === k)) { m.removeFromParent(); this.loot.delete(k); } });
  }
  onTick() { this.tick = performance.now(); this.beat++; this.sync(); const see = (a: Actor | undefined, e: {x: number; z: number; trail: Pt[]}) => { if (!a) return; if (!a.seen) return; const n = e.trail.length - 1; if (n > 0) for (let i = 1; i <= n; i++) a.way.push(e.trail[i]); if (a.way.length) a.pace = Math.max(n, a.way.length > n ? a.way.length * 1.08 : n) / (TICK_MS / 1000); }; see(this.me, this.g.me); for (const n of this.g.npcs) see(this.npcs.get(n.p.id), n); for (const m of this.g.mobs) see(this.mobs.get(m.uid), m); }
  // ------------------------------------------------------------ effects
  add(m: T.Object3D, life: number, f: Fx['f']) { this.s.add(m); this.fx.push({m, t: 0, life, f}); }
  burst(x: number, y: number, z: number, c: string[], n = 8, v = 2.2) { if (this.low) n = n / 2 | 0; for (let i = 0; i < n; i++) { const m = new T.Mesh(BIT, new T.MeshBasicMaterial({color: c[i % c.length]})); const a = Math.random() * 6.3, s = v * (.5 + Math.random()), u = v * (.8 + Math.random()); this.add(m, .6 + Math.random() * .3, k => { const t = k * .8; m.position.set(x + Math.cos(a) * s * t * .6, y + u * t - 5 * t * t, z + Math.sin(a) * s * t * .6); m.rotation.set(k * 9, k * 7, 0); m.scale.setScalar(1 - k * .8); }); } }
  private lift(x: number, z: number) { let y = -9; for (const a of [-.45, .45]) for (const b of [-.45, .45]) y = Math.max(y, this.h(x + a, z + b)); return Math.max(y, this.h(x, z)) + .03; }
  shot(kind: string, from: Pt, to: Pt, c = '#bfeef2') { const g = new Geo(); if (kind === 'arrow' || kind === 'quill') g.box(.04, .04, .6, kind === 'arrow' ? '#c89a5a' : '#2f3642').cone(.06, .16, '#d8dde0', 0, 0, .36, 1.57, 0, 0, 4); else { const q = kind === 'dark' ? '#9a6fe0' : c; g.glow.ico(.2, q, 0, 0, 0, 0).ico(.13, '#ffffff', 0, 0, .1, 0).ico(.12, q, .1, .08, -.25, 0).ico(.08, q, -.08, -.05, -.42, 0); } const m = mesh(g, false), a = new T.Vector3(from[0], this.h(...from) + 1.25, from[1]), b = new T.Vector3(to[0], this.h(...to) + 1.1, to[1]); m.position.copy(a); m.lookAt(b); this.add(m, .32, k => { m.position.lerpVectors(a, b, k); m.position.y += Math.sin(k * 3.14) * .25; }); }
  aura(x: number, z: number, c: string, n = 14) { for (let i = 0; i < n; i++) { const m = new T.Mesh(BIT, new T.MeshBasicMaterial({color: c})), a = i / n * 6.3; this.add(m, .9 + i % 3 * .15, k => { m.position.set(x + Math.cos(a + k * 3) * (.8 - k * .3), this.h(x, z) + .2 + k * 2.6, z + Math.sin(a + k * 3) * (.8 - k * .3)); m.scale.setScalar(1.3 * (1 - k)); }); } }
  // ------------------------------------------------------------ every frame
  /** Moves a body smoothly along the tiles it has been told to walk, turning as it goes. */
  private place(a: Actor, e: {x: number; z: number; trail: Pt[]; face: number}, dt: number) {
    const p = a.root.position, end = a.way.length ? a.way[a.way.length - 1] : [p.x, p.z]; if (!a.seen || a.way.length > 9 || Math.hypot(end[0] - e.x, end[1] - e.z) > .1) { a.seen = true; a.way = []; p.x = e.x; p.z = e.z; }
    let go = a.pace * dt * this.speed, went = 0; while (go > 0 && a.way.length) { const [x, z] = a.way[0], dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz), len = Math.max(1, Math.abs(dx) > .01 && Math.abs(dz) > .01 ? 1.414 : 1); const s = go * len; if (d > .001) this.turn(a, Math.atan2(dx, dz), dt); if (s >= d) { p.x = x; p.z = z; a.way.shift(); go -= d / len; went += d; } else { p.x += dx / d * s; p.z += dz / d * s; went += s; go = 0; } }
    if (went) { a.dist += went; a.moving = .07; } else { a.moving -= dt; this.turn(a, e.face, dt); } p.y = this.h(p.x, p.z);
  }
  private turn(a: Actor, to: number, dt: number) { let d = (to - a.root.rotation.y) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; a.root.rotation.y += d * Math.min(1, dt * 13); }
  frame(dt: number) {
    const g = this.g, now = performance.now(); this.f = Math.min(1, (now - this.tick) / TICK_MS); time.value = now / 1000; const beat = this.beat + this.f, me = g.me;
    this.place(this.me, me, dt); const mp = this.me.root.position; let act = me.act; if (g.making && act === 'idle') act = 'cook'; if (act === 'ready' && !me.fight) act = 'idle'; if (act === 'walk' || act === 'run') act = 'idle'; if (this.me.moving > 0) act = this.me.pace > 2.4 ? 'run' : 'walk';
    const tool = {chop: 'axe', mine: 'pick', fish: 'rod', smith: 'hammer', cook: 'none', pick: 'none'}[act]; const best = (k: string) => { let id = '', t = -1; for (const b of [...g.s.bag, g.s.gear.weapon]) { const u = b && ITEMS[b.id].tool; if (u && u.kind === k && u.tier > t) { t = u.tier; id = b!.id; } } return id; };
    this.me.hold(tool === 'none' ? '' : tool === 'hammer' ? 'ruddle_mace' : tool ? best(tool) : g.s.gear.weapon?.id || '', tool ? '' : g.s.gear.shield?.id || ''); this.me.hand.rotation.x = act === 'shoot' || (g.weapon().style === 'ranged' && !tool) ? 0.1 : g.weapon().style === 'magic' && !tool ? .35 : 1.45; animate(this.me, act, beat, dt);
    const V2 = 34 * 34, far = (x: number, z: number) => (x - mp.x) ** 2 + (z - mp.z) ** 2 > V2;
    for (const n of g.npcs) { const a = this.npcs.get(n.p.id)!; if (!(a.root.visible = !far(n.x, n.z))) continue; this.place(a, n, dt); animate(a, a.moving > 0 ? 'walk' : g.dlg?.lines[g.dlg.i]?.who === n.p.id ? 'talk' : 'idle', beat, dt); }
    for (const m of g.mobs) { const a = this.mobs.get(m.uid)!; const dying = a.spin > 0; if (!(a.root.visible = !m.hidden && (!m.dead || dying) && !far(m.x, m.z))) { a.root.scale.setScalar(1); continue; } if (dying) { a.spin -= dt * 1.8; a.root.scale.set(1 + (1 - a.spin) * .3, Math.max(.02, a.spin), 1 + (1 - a.spin) * .3); if (a.spin <= 0) a.root.scale.setScalar(1); continue; } this.place(a, m, dt); animate(a, m.act, beat, dt); }
    this.objs.forEach(e => { const v = !e.o.gone && !far(e.o.x, e.o.z); e.g.visible = v; if (!v) return; if (e.o.def.kind === 'fish') { const k = 1 + Math.sin(now / 300 + e.o.v * 9) * .25; e.g.scale.set(k, 1, k); } else if (e.o.glint > g.s.ticks) { const k = 1 + Math.sin(now / 70) * .05; e.g.scale.setScalar(k); if (Math.random() < .35) this.burst(e.o.x, this.h(e.o.x, e.o.z) + 1.2, e.o.z, ['#fff3b0', '#ffd24a'], 1, 2); } else if (e.g.scale.x !== 1) e.g.scale.setScalar(1); });
    if (this.arms && g.s.flags.millFixed) this.arms.rotation.z -= dt * .8;
    // boss warning tiles
    const tl = g.mobs.find(m => m.tele)?.tele; let i = 0; if (tl) for (const [x, z] of tl.tiles) { let m = this.warn[i]; if (!m) { m = new T.Mesh(new T.PlaneGeometry(.94, .94), new T.MeshBasicMaterial({color: '#e8140a', transparent: true, depthWrite: false, toneMapped: false})); m.rotation.x = -Math.PI / 2; this.warn.push(m); this.s.add(m); } m.visible = true; m.position.set(x, this.h(x, z) + .05, z); (m.material as T.MeshBasicMaterial).opacity = .62 + .2 * Math.sin(now / 80); i++; } for (; i < this.warn.length; i++) this.warn[i].visible = false;
    // marker, tap ring, effects
    const mk = g.marker(); this.arrow.visible = !!mk && !this.hidden; if (mk) { this.arrow.position.set(mk[0], this.h(mk[0], mk[1]) + 2.75 + Math.sin(now / 260) * .14, mk[1]); this.arrow.rotation.y = now / 700; }
    { const w = this.me.way, on = w.length > 0 && !this.studio; const last = g.me.path.length ? g.me.path[g.me.path.length - 1] : on ? w[w.length - 1] : null; this.ring.visible = !!last && !this.studio; if (last) this.ring.position.set(last[0], this.lift(last[0], last[1]), last[1]); this.foot.visible = !this.studio && !g.dlg; this.foot.position.set(me.x, this.lift(me.x, me.z), me.z); }
    for (const f of this.fx) { f.t += dt; f.f(Math.min(1, f.t / f.life), f.m); } this.fx = this.fx.filter(f => { if (f.t < f.life) return true; f.m.removeFromParent(); return false; });
    GHOST.visible = !this.studio; GHOST.polygonOffsetUnits = -26000 * (11.5 / this.dist) ** 2; this.view(dt, mp); this.light(); if (!this.low) this.r.shadowMap.needsUpdate = !!(this.frames++ % 2) || this.studio; PEEK.on.value = this.studio ? 0 : 1; PEEK.eye.value.copy(this.cam.position); PEEK.foc.value.copy(this.me.root.position); PEEK.foc.value.y += 1; this.r.render(this.s, this.cam); PEEK.on.value = 0;
  }
  private frames = 0;
  private view(dt: number, mp: T.Vector3) {
    const k = Math.min(1, dt * 9); this.focus.x += (mp.x - this.focus.x) * k; this.focus.z += (mp.z - this.focus.z) * k; this.focus.y += (mp.y - this.focus.y) * k; if (Math.hypot(mp.x - this.focus.x, mp.z - this.focus.z) > 12) this.focus.copy(mp);
    if (this.wantYaw === 0 && Math.abs(this.yaw) > .001 && this.homing) { this.yaw += (0 - this.yaw) * Math.min(1, dt * 8); if (Math.abs(this.yaw) < .01) { this.yaw = 0; this.homing = false; } }
    this.shift += (this.wantShift - this.shift) * Math.min(1, dt * 11); const q = this.quake > 0 ? (this.quake -= dt, Math.sin(this.quake * 70) * this.quake * .5) : 0;
    const cp = Math.cos(this.pitch) * this.dist, sp = Math.sin(this.pitch) * this.dist; this.cam.position.set(this.focus.x + Math.sin(this.yaw) * cp + q, this.focus.y + 1 + sp, this.focus.z + Math.cos(this.yaw) * cp); this.cam.lookAt(this.focus.x + q, this.focus.y + 1, this.focus.z); this.cam.setViewOffset(this.W, this.H, this.shift, 0, this.W, this.H); this.cam.updateMatrixWorld();
    // lift the roof off when you are inside, or when a house hides you
    const g = this.g; for (const {b, m} of this.roofs) { const inn = g.world.buildingAt(g.me.x, g.me.z) === b; m.visible = !(inn || this.hits(b, this.cam.position, mp)); }
  }
  homing = false; studio = false;
  private box = new T.Box3(); private dirv = new T.Vector3();
  private hits(b: Building, from: T.Vector3, to: T.Vector3) { this.box.min.set(b.x, 0, b.z); this.box.max.set(b.x + b.w - 1, 3.4, b.z + b.d - 1); this.dirv.set(to.x - from.x, to.y + 1 - from.y, to.z - from.z); const l = this.dirv.length(); this.ray.set(from, this.dirv.normalize()); const h = this.ray.ray.intersectBox(this.box, new T.Vector3()); return !!h && h.distanceTo(from) < l - .4; }
  private light() {
    const g = this.g, h = g.hour(), cr = g.world.id === 'cradle', night = cr ? .28 : Math.max(0, Math.min(1, h < 7 ? (7 - h) / 2 : h > 18.5 ? (h - 18.5) / 2.5 : 0)), dusk = cr ? .5 : Math.max(0, 1 - Math.abs(h - 18.7) / 1.8, 1 - Math.abs(h - 6.7) / 1.4);
    const mix = (a: string, b: string, k: number) => new T.Color(a).lerp(new T.Color(b), k); this.sun.color.copy(mix('#fff0d6', '#f0a468', dusk * .8).lerp(new T.Color('#8c9bd0'), night)); this.sun.intensity = 2.75 - night * 1.75 - (cr ? .3 : 0); this.sky.intensity = 1.55 - night * .55; this.sky.color.copy(mix('#dde5ea', '#8493c8', night)); this.sky.groundColor.copy(mix('#75684e', '#3a3d55', night)); const bg = (cr ? new T.Color('#1d2620') : mix('#b4bcba', '#c99a78', dusk * .7).lerp(new T.Color('#232a44'), night)); (this.s.background as T.Color).copy(bg); this.s.fog!.color.copy(bg); this.land.tint(bg, 1 - night * .72); this.lamp.intensity = night * 9; this.lamp.position.set(this.focus.x, this.focus.y + 2.6, this.focus.z); if (this.studio) { this.lamp.intensity = 13; this.lamp.position.copy(this.cam.position); this.lamp.position.y += .8; }
    const a = (cr ? .8 : (Math.max(6, Math.min(19, h)) - 12.5) / 6.5); const sx = Math.round(this.focus.x), sz = Math.round(this.focus.z); this.sun.position.set(sx + a * -16 - 4, 19, sz + 11); this.sun.target.position.set(sx, 0, sz);
  }
  // ------------------------------------------------------------ fingers to tiles
  project(x: number, y: number, z: number): {x: number; y: number; on: boolean} { const v = new T.Vector3(x, y, z).project(this.cam); return {x: (v.x + 1) * this.W / 2, y: (1 - v.y) * this.H / 2, on: v.z < 1}; }
  tileAt(sx: number, sy: number): Pt | null { this.ray.setFromCamera(new T.Vector2(sx / this.W * 2 - 1, 1 - sy / this.H * 2), this.cam); const o = this.ray.ray.origin, d = this.ray.ray.direction; for (let t = 1, b = 0; t < 60; t += .3) { const y = o.y + d.y * t - this.h(o.x + d.x * t, o.z + d.z * t); if (y < 0) { let lo = b, hi = t; for (let i = 0; i < 7; i++) { const m = (lo + hi) / 2; if (o.y + d.y * m < this.h(o.x + d.x * m, o.z + d.z * m)) hi = m; else lo = m; } return [Math.round(o.x + d.x * hi), Math.round(o.z + d.z * hi)]; } b = t; } return null; }
  /** Everything near a tap, best guess first. */
  picks(sx: number, sy: number): Pick[] {
    const g = this.g, out: Pick[] = [], w = g.world, mine = w.buildingAt(g.me.x, g.me.z); const scale = this.H / (2 * Math.tan(this.cam.fov * Math.PI / 360));
    const add = (target: Target, name: string, x: number, y: number, z: number, r: number, pull: number, ent: any) => { const b = w.buildingAt(Math.round(x), Math.round(z)); if (b && b !== mine) return; const p = this.project(x, y, z); if (!p.on) return; const px = Math.max(24, r * scale / this.cam.position.distanceTo(new T.Vector3(x, y, z))), d = Math.hypot(p.x - sx, p.y - sy) / px; if (d < 1) out.push({target, name, x: p.x, y: p.y, d: d * pull, ent}); };
    for (const m of g.mobs) if (!m.dead && !m.hidden) { const a = this.mobs.get(m.uid)!; add({k: 'mob', id: m.uid}, `${m.def.name} (level ${m.def.level})`, a.root.position.x, a.root.position.y + a.hgt * .5, a.root.position.z, .75 * Math.max(1, a.hgt * .4), .55, m); }
    for (const n of g.npcs) { const a = this.npcs.get(n.p.id)!; add({k: 'npc', id: n.p.id}, n.p.name, a.root.position.x, a.root.position.y + a.hgt * .5, a.root.position.z, .8, .6, n); }
    for (const l of g.loot) add({k: 'loot', id: l.uid}, `${ITEMS[l.id].name}${l.n > 1 ? ' × ' + l.n : ''}`, l.x, this.h(l.x, l.z) + .2, l.z, .55, .7, l);
    for (const o of w.objs) { if (o.gone || (o.def.skill && o.out > g.s.ticks)) continue; const cx = o.x + (o.def.w - 1) / 2, cz = o.z + (o.def.d - 1) / 2, tall = o.def.kind === 'tree' ? 1.5 : o.def.id === 'windarm' || o.def.id === 'watergate' ? 2.6 : .5; add({k: 'obj', id: o.id}, o.def.name, cx, this.h(cx, cz) + tall, cz, o.def.kind === 'tree' ? 1.15 : .62 + Math.max(o.def.w, o.def.d) * .32, 1, o); }
    return out.sort((a, b) => a.d - b.d);
  }
  houseAt(sx: number, sy: number): Building | null { this.ray.setFromCamera(new T.Vector2(sx / this.W * 2 - 1, 1 - sy / this.H * 2), this.cam); let best: Building | null = null, bd = 1e9; for (const {b, m} of this.roofs) { if (!m.visible) continue; this.box.min.set(b.x - .4, 0, b.z - .4); this.box.max.set(b.x + b.w - .6, 4.2, b.z + b.d - .6); const h = this.ray.ray.intersectBox(this.box, new T.Vector3()); if (h && h.distanceTo(this.cam.position) < bd) { bd = h.distanceTo(this.cam.position); best = b; } } return best; }
}
/** a soft outline of you when a tree or wall is in the way */
const GHOST = new T.MeshBasicMaterial({color: '#e8dcb0', transparent: true, opacity: .26, depthFunc: T.GreaterDepth, depthWrite: false, polygonOffset: true, polygonOffsetUnits: -26000, polygonOffsetFactor: 0});
const BIT = new T.BoxGeometry(.1, .1, .1);
/** a square drawn on the ground */
function tileMark(c: string, fill: number) { const g = new T.Group() as any, m = new T.Mesh(new T.PlaneGeometry(.96, .96), new T.MeshBasicMaterial({color: c, transparent: true, opacity: fill * .55, depthWrite: false, toneMapped: false})); const l = new T.LineSegments(new T.EdgesGeometry(m.geometry), new T.LineBasicMaterial({color: c, transparent: true, opacity: Math.min(1, fill * 3)})); m.rotation.x = -Math.PI / 2; m.add(l); g.add(m); return g as T.Mesh; }
export {GLOW};
