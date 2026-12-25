/** The very start: falling through the night sky. */
import * as T from 'three';
import {animate, person, type Actor} from './actors';
import {Geo, mesh} from './geo';
export class Opening {
  s = new T.Scene(); cam = new T.PerspectiveCamera(46, 2, .1, 200); me: Actor; puffs: T.Mesh[] = []; stars: T.Points; t = 0; falling = false; glow: T.Mesh; world: T.Object3D; trail: T.Mesh[] = [];
  constructor() {
    this.s.background = new T.Color('#141a3a'); this.s.fog = new T.Fog('#27305e', 40, 125); this.s.add(new T.HemisphereLight('#c2ccff', '#6a5a8a', 2.6)); const l = new T.DirectionalLight('#ffd9a0', 2.4); l.position.set(-4, -5, 6); this.s.add(l);
    const p: number[] = []; for (let i = 0; i < 900; i++) { const a = Math.random() * 6.3, b = Math.random() * 2 - 1, r = 80; p.push(Math.cos(a) * Math.sqrt(1 - b * b) * r, b * r, Math.sin(a) * Math.sqrt(1 - b * b) * r); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); this.stars = new T.Points(g, new T.PointsMaterial({color: '#fff3d0', size: 2.6, sizeAttenuation: false, fog: false})); this.s.add(this.stars);
    this.me = person({skin: '#d99c6c', hair: '#5a2f1b', style: 'short', top: '#b9a988', leg: '#8f7f60'}); this.me.root.scale.setScalar(1.15); this.s.add(this.me.root);
    const mat = new T.MeshLambertMaterial({color: '#6d7bb8', flatShading: true, transparent: true, opacity: .92}); for (let i = 0; i < 34; i++) { const m = new T.Mesh(new T.IcosahedronGeometry(1, 1), mat); this.place(m, true); this.puffs.push(m); this.s.add(m); }
    const f = new Geo(); for (let i = 0; i < 9; i++) { const a = i * .7, r = .12 + i % 3 * .17, h = 2 + i * 37 % 5 * .5; f.glow.cone(.2, h, ['#ff8a2a', '#ffb84a', '#ffe08a'][i % 3], Math.cos(a) * r, h / 2 + .1, Math.sin(a) * r, 0, 0, 0, 5); } this.glow = mesh(f, false); this.glow.traverse(o => { const m = (o as T.Mesh).material as T.MeshBasicMaterial; if (m) { (o as T.Mesh).material = new T.MeshBasicMaterial({vertexColors: true, transparent: true, opacity: .62, toneMapped: false, fog: false, depthWrite: false}); } }); this.s.add(this.glow);
    const w = new Geo(); w.cyl(26, 15, 12, '#4a3a4a', 0, 0, 0, 0, 0, 0, 14).cyl(27, 26, 2, '#46643f', 0, 6.5, 0, 0, 0, 0, 14); for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283; w.cone(1.4, 5 + i % 3, i % 2 ? '#35522f' : '#416138', Math.cos(a) * 12, 9, Math.sin(a) * 12, 0, 0, 0, 5); } for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 2 + i % 5 * 1.8; w.glow.box(.5, .5, .5, '#ffc860', Math.cos(a) * r, 7.8, Math.sin(a) * r); } this.world = mesh(w, false); this.world.position.set(0, -190, 0); this.s.add(this.world);
  }
  private place(m: T.Mesh, any = false) { const a = Math.random() * 6.3, r = 5 + Math.random() * 22; m.position.set(Math.cos(a) * r, any ? Math.random() * 90 - 55 : -55, Math.sin(a) * r - 4); const k = 1.5 + Math.random() * 3; m.scale.set(k * 1.7, k * .7, k); }
  frame(dt: number, r: T.WebGLRenderer, W: number, H: number) {
    this.t += dt; const t = this.t, sp = this.falling ? 26 + t * 5 : 3; this.cam.aspect = W / H; this.cam.updateProjectionMatrix(); for (const p of this.puffs) { p.position.y += sp * dt; if (p.position.y > 42) this.place(p); } this.stars.rotation.y += dt * .006;
    const k = this.falling ? Math.min(1, t / 7.4) : 0, sh = k > .75 ? (k - .75) * .35 : 0; animate(this.me, 'fall', t, dt); this.me.root.position.set(Math.sin(t * .8) * .5, (this.falling ? .9 : 1.6) + Math.sin(t * 1.3) * .3, 0); this.me.root.rotation.set(2.75 + Math.sin(t * .9) * .25, Math.sin(t * .5) * .8, Math.sin(t * .7) * .35); this.glow.visible = this.falling; this.glow.position.copy(this.me.root.position); this.glow.position.y -= .4; const q = 1 + Math.sin(t * 31) * .06 + k * .6; this.glow.scale.set(q, q * 1.25, q);
    this.world.position.set(0, -170 + k * k * 145, -8 - (1 - k) * 60); if (this.falling) { this.cam.position.set(Math.sin(t * .3) * 4 + Math.random() * sh, 4 + k * 7 + Math.random() * sh, 11 - k * 7.5); this.cam.lookAt(0, 1 - k * 5, -k * 1.5); } else { this.cam.position.set(Math.sin(t * .15) * 2, 1, 12); this.cam.lookAt(0, -1.6, 0); } r.render(this.s, this.cam);
  }
}
