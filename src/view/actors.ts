/** People and creatures: how they are built and how they move. */
import * as T from 'three';
import {Geo, GLOW, MAT, mesh, shade} from './geo';
import {ITEMS} from '../data/items';
import type {Look} from '../data/people';
const G = () => new Geo();
export type GearLook = Partial<Record<string, string>>;
/** what an item looks like in the hand */
export function held(id: string): Geo | null {
  const it = ITEMS[id]; if (!it) return null; const [a, b] = it.c, g = G();
  switch (it.shape) {
    case 'sword': return g.box(.07, .26, .07, '#6d4426', 0, 0).box(.3, .06, .1, '#c99a45', 0, .15).box(.13, .82, .045, a, 0, .58).box(.05, .8, .06, b || a, 0, .58).cone(.09, .2, a, 0, 1.08, 0, 0, 0, 0, 4);
    case 'mace': return g.cyl(.04, .05, .8, '#6d4426', 0, .3).ico(.2, a, 0, .78, 0, 0).ico(.13, b, .1, .85, .08, 0).cone(.06, .16, b, .2, .78, 0, 0, 0, -1.57, 4).cone(.06, .16, b, -.2, .78, 0, 0, 0, 1.57, 4);
    case 'axe': return g.cyl(.04, .045, .95, '#8a5a32', 0, .28).box(.07, .3, .34, a, 0, .62, .16).box(.04, .38, .08, b, 0, .62, .34);
    case 'pick': return g.cyl(.04, .045, .95, '#8a5a32', 0, .28).box(.08, .1, .3, a, 0, .74, .16, .3).box(.08, .1, .3, a, 0, .74, -.16, -.3).cone(.06, .2, b, 0, .67, .38, 1.9, 0, 0, 4).cone(.06, .2, b, 0, .67, -.38, -1.9, 0, 0, 4);
    case 'rod': return g.cyl(.02, .04, 1.9, '#b27a44', 0, .75).box(.3, .3, .03, a === '#b27a44' ? '#e2694a' : b, 0, 1.75, .1, 0, 0, .78);
    case 'bow': return g.cyl(.03, .04, .45, a, 0, .22, .07, .3).cyl(.03, .04, .45, a, 0, -.22, .07, -.3).cyl(.02, .03, .35, a, 0, .55, -.06, -.75 + 1.4).cyl(.03, .02, .35, a, 0, -.55, -.06, .75 - 1.4).box(.012, 1.3, .012, b, 0, 0, -.16);
    case 'staff': { g.cyl(.035, .05, 1.6, a, 0, .35).tor(.13, .035, a, 0, 1.22, 0); g.glow.ico(.1, b, 0, 1.22, 0); return g; }
    case 'shield': return g.cyl(.36, .36, .08, a, 0, 0, 0, 0, 0, 1.57, 8).cyl(.24, .24, .1, b, 0, 0, 0, 0, 0, 1.57, 8).ico(.1, '#c99a45', -.06, 0, 0, 0);
  } return null;
}
export class Actor {
  root = new T.Group(); body = new T.Group(); limbs: Record<string, T.Group> = {}; hand = new T.Group(); off = new T.Group(); pose: Record<string, number> = {}; t = Math.random() * 9; tool = ''; label?: string; y = 0; flash = 0; hgt = 2.1; kind = 'person'; spin = 0;
  constructor() { this.root.add(this.body); }
  part(name: string, g: Geo, x: number, y: number, z: number) { const p = new T.Group(); p.position.set(x, y, z); p.add(mesh(g)); this.limbs[name] = p; this.body.add(p); return p; }
  hold(id: string, off = '') { const k = id + '|' + off; if (k === this.tool) return; this.tool = k; this.hand.clear(); this.off.clear(); const h = held(id); if (h) this.hand.add(mesh(h)); const o = off && held(off); if (o) this.off.add(mesh(o)); }
  dispose() { this.root.traverse(o => { if ((o as T.Mesh).isMesh) (o as T.Mesh).geometry.dispose(); }); this.root.removeFromParent(); }
}
export function person(l: Look | {skin: string; hair: string; style: string; top: string; leg?: string; hat?: string; apron?: string; beard?: boolean; k?: number; cape?: string}, gear: GearLook = {}) {
  const a = new Actor(), b = G(), look = l as Look, col = (s: string, i = 0) => ITEMS[gear[s]!]?.c[i]; const sh = (s: string) => ITEMS[gear[s]!]?.shape;
  const top = col('body') || look.top, trim = col('body', 1) || shade(look.top, .75), leg = col('legs') || look.leg || '#5b4a3c', boot = col('feet') || '#4b301d';
  // torso, head
  b.cyl(.27, .4, .8, top, 0, .98, 0, 0, 0, 0, 8).cyl(.39, .41, .1, '#4b301d', 0, .76, 0, 0, 0, 0, 8).box(.12, .1, .06, '#c99a45', 0, .76, .4);
  if (sh('body') === 'plate') b.box(.5, .36, .12, trim, 0, 1.15, .24, -.12).ico(.17, trim, -.36, 1.34, 0, 0, 0, .8).ico(.17, trim, .36, 1.34, 0, 0, 0, .8); else if (sh('body') === 'robe') b.cyl(.36, .52, .5, top, 0, .5, 0, 0, 0, 0, 8).cyl(.52, .54, .07, trim, 0, .27, 0, 0, 0, 0, 8).box(.12, .8, .04, trim, 0, .95, .33, -.15); else b.box(.07, .5, .04, trim, 0, 1.08, .33, -.17);
  if (look.apron) b.box(.46, .72, .06, look.apron, 0, .72, .38, -.08);
  b.cyl(.12, .13, .12, look.skin, 0, 1.42).ball(.31, look.skin, 0, 1.72, 0, 1.02).box(.07, .07, .08, shade(look.skin, .92), 0, 1.69, .31);
  for (const s of [-1, 1]) b.box(.055, .09, .03, '#2b1b12', s * .11, 1.76, .285).box(.1, .025, .03, shade(look.hair, .8), s * .11, 1.85, .28);
  const hat = sh('head') || look.hat, hc = look.hair;
  if (look.beard) b.ico(.2, hc, 0, 1.56, .16, 0, .03, .9).box(.24, .05, .05, hc, 0, 1.645, .3);
  if (look.style !== 'bald' && look.style !== 'hood') { b.ball(.345, hc, 0, 1.76, -.045, 1.03, 1.65, -.3); if (look.style === 'long') b.box(.56, .5, .16, hc, 0, 1.5, -.24, .06).box(.1, .4, .18, hc, -.3, 1.56, -.02).box(.1, .4, .18, hc, .3, 1.56, -.02); if (look.style === 'bun') b.ico(.17, hc, 0, 2.06, -.16, 0); if (look.style === 'wild') for (let i = 0; i < 9; i++) b.cone(.1, .28, hc, Math.sin(i * .75 + .4) * .24, 1.97 + (i % 3) * .05, -.06 - Math.cos(i * .75) * .16, -Math.cos(i * .75) * .7, 0, -Math.sin(i * .75 + .4) * .9, 4); }
  const c1 = col('head') || ({straw: '#dcb45c', helm: '#7f8b99', cap: '#6a4a8a', wiz: '#5a4a86'} as any)[look.hat || ''], c2 = col('head', 1) || '#c79a45';
  if (hat === 'straw') b.cyl(.56, .58, .05, c1, 0, 1.94, 0, .06, 0, 0, 10).cyl(.24, .32, .22, shade(c1, .93), 0, 2.05, 0, .06, 0, 0, 9).cyl(.33, .33, .06, '#a4532f', 0, 1.98, 0, .06, 0, 0, 9);
  if (hat === 'helm') { b.ball(.38, c1, 0, 1.76, -.01, 1.05, 1.62).tor(.37, .045, c2, 0, 1.75, 0, 1.57).box(.07, .22, .05, c2, 0, 1.68, .36).box(.06, .1, .5, c2, 0, 2.14, -.02); if (gear.head === 'miner_lamp') b.glow.ico(.09, '#ffe08a', 0, 1.98, .34); }
  if (hat === 'cap') b.ball(.37, c1, 0, 1.79, -.03, .95, 1.55, -.12).box(.4, .05, .22, c2, 0, 1.86, .36, .12);
  if (hat === 'wizhat' || hat === 'wiz') b.cyl(.54, .56, .05, c1, 0, 1.95, 0, .06, 0, 0, 10).cone(.33, .62, c1, 0, 2.26, -.03, -.1, 0, 0, 8).cyl(.335, .35, .08, c2, 0, 2.01, 0, 0, 0, 0, 8).cone(.14, .3, shade(c1, 1.15), 0, 2.56, -.13, -.7, 0, 0, 5);
  const cape = col('cape') || look.cape; if (cape) b.box(.62, 1, .06, cape, 0, .9, -.4, .14).tor(.27, .08, col('cape', 1) || shade(cape, 1.2), 0, 1.38, 0, 1.57, 0, 0, 9);
  if (gear.charm) { b.glow.ico(.06, col('charm')!, 0, 1.2, .36); }
  if (gear.quiver) b.cyl(.1, .08, .5, '#7a5233', .14, 1.15, -.36, .2, 0, -.35).cone(.05, .14, col('quiver')!, .22, 1.44, -.36).cone(.05, .14, col('quiver')!, .27, 1.4, -.4);
  a.body.add(mesh(b));
  const arm = () => G().cyl(.1, .115, .34, top, 0, -.14).cyl(.08, .09, .28, look.apron || sh('body') === 'jerkin' ? look.skin : shade(top, .9), 0, -.42).ico(.105, look.skin, 0, -.6, 0, 0), legg = () => G().box(.21, .44, .25, leg, 0, -.2).box(.23, .2, .27, boot, 0, -.46).box(.23, .12, .38, boot, 0, -.52, .06);
  a.part('la', arm(), -.37, 1.3, 0); a.part('ra', arm(), .37, 1.3, 0); a.part('ll', legg(), -.15, .6, 0); a.part('rl', legg(), .15, .6, 0);
  a.hand.position.set(0, -.6, .06); a.hand.rotation.x = 1.45; a.limbs.ra.add(a.hand); a.off.position.set(-.1, -.45, .06); a.limbs.la.add(a.off);
  a.body.scale.setScalar((look.k || 1) * .92); a.hgt = 2.3 * (look.k || 1); return a;
}
const eyes = (g: Geo, x: number, y: number, z: number, r = .07) => { for (const s of [-1, 1]) g.ico(r, '#23160f', s * x, y, z, 0).ico(r * .4, '#ffffff', s * x + r * .3, y + r * .4, z + r * .75, 0); return g; };
export function creature(id: string): Actor {
  const a = new Actor(); a.kind = id; const b = G();
  if (id === 'nibbler' || id === 'cagerat') { const c = id === 'nibbler' ? '#b98a56' : '#8d8a90'; b.ico(.3, c, 0, .3, -.05, 1, .04, .85, 1, 1.35).ico(.2, shade(c, 1.08), 0, .36, .38, 1, .02, .9).ico(.05, '#e98f8c', 0, .34, .58); for (const s of [-1, 1]) b.cyl(.13, .13, .05, '#e6b5a0', s * .16, .56, .3, 1.4, 0, 0, 8).box(.05, .05, .02, '#fff8e8', s * .03, .25, .55); eyes(b, .1, .42, .52, .04); a.body.add(mesh(b)); a.part('tail', G().cyl(.02, .04, .6, '#e6a596', 0, .06, -.3, 1.3), 0, .28, -.4); for (const [n, x, z] of [['ll', -.16, .2], ['rl', .16, .2], ['l2', -.16, -.25], ['r2', .16, -.25]] as [string, number, number][]) a.part(n, G().box(.09, .16, .12, shade(c, .8), 0, -.06), x, .16, z); a.hgt = 1; }
  else if (id === 'chaffling') { b.cyl(.32, .55, .95, '#dcae4c', 0, .7, 0, 0, 0, 0, 9, .07).cyl(.41, .41, .1, '#8d3f2a', 0, .8, 0, 0, 0, 0, 9).cyl(.42, .29, .46, '#e8c25f', 0, 1.38, 0, 0, 0, 0, 8, .05); for (let i = 0; i < 11; i++) { const r = i * .571; b.cone(.065, .5, i % 2 ? '#f0cf72' : '#d8a742', Math.cos(r) * .28, 1.76, Math.sin(r) * .28, Math.sin(r) * .6, 0, -Math.cos(r) * .6, 4).cone(.065, .36, '#c99a3e', Math.cos(r) * .47, .2, Math.sin(r) * .47, 3.14 - Math.sin(r) * .4, 0, Math.cos(r) * .4, 4); } eyes(b, .16, 1.42, .38, .085); b.box(.2, .045, .05, '#23160f', 0, 1.24, .35); a.body.add(mesh(b)); for (const [n, s] of [['la', -1], ['ra', 1]] as [string, number][]) { const g = G().box(.07, .75, .07, '#6d4426', 0, -.34); for (let i = -1; i < 2; i++) g.box(.045, .24, .045, '#6d4426', i * .08, -.78, .02, 0, 0, i * .5); a.part(n, g, s * .4, 1.05, .05); } a.hgt = 2.1; }
  else if (id === 'crowkite') { b.ico(.28, '#2f3642', 0, 1.35, 0, 1, .03, .9, .9, 1.4).ico(.2, '#3a4250', 0, 1.55, .36, 1, .02).cone(.08, .26, '#e8a93a', 0, 1.52, .64, 1.57, 0, 0, 4); eyes(b, .1, 1.62, .5, .05); for (let i = 0; i < 4; i++) b.box(.16, .02, .14, ['#d8553a', '#f4e6c6'][i % 2], Math.sin(i) * .08, 1.2 - i * .14, -.6 - i * .18, .5, 0, .6); a.body.add(mesh(b)); for (const [n, s] of [['wl', -1], ['wr', 1]] as [string, number][]) a.part(n, G().box(.8, .03, .5, '#d8553a', s * .42, 0, 0, 0, s * .3).box(.5, .035, .3, '#3a4250', s * .85, .01, -.08, 0, s * .5).box(.8, .05, .05, '#7a5233', s * .42, .02, .22, 0, s * .3), s * .18, 1.4, 0); a.hgt = 2.2; }
  else if (id === 'gloamling') { b.cone(.48, 1.3, '#3a2f5a', 0, .85, 0, 3.14, 0, 0, 9).ico(.44, '#4a3d72', 0, 1.35, 0, 1, .06, .95); for (let i = 0; i < 6; i++) b.cone(.1, .4, '#5a4a86', Math.cos(i) * .3, 1.75, Math.sin(i) * .3, Math.sin(i) * .4, 0, -Math.cos(i) * .4, 4); b.glow.ico(.09, '#e8c8ff', -.17, 1.42, .38).ico(.09, '#e8c8ff', .17, 1.42, .38).ico(.04, '#b48ae0', 0, .25, 0); a.body.add(mesh(b)); a.part('la', G().cone(.1, .6, '#4a3d72', 0, -.28, 0, 3.14, 0, 0, 5), -.45, 1.3, .1); a.part('ra', G().cone(.1, .6, '#4a3d72', 0, -.28, 0, 3.14, 0, 0, 5), .45, 1.3, .1); a.hgt = 2.2; }
  else if (id === 'bramblehog') { b.ico(.6, '#5a4634', 0, .66, -.1, 1, .06, .85, .9, 1.25).ico(.34, '#6d5440', 0, .6, .68, 1, .04).cyl(.15, .17, .16, '#c98d7a', 0, .55, 1, 1.57); for (let i = 0; i < 16; i++) { const r = i * .7; b.cone(.09, .42, i % 3 ? '#4f7038' : '#7fa63f', Math.sin(r) * .38, 1.05 + (i % 3) * .07, -.55 + i * .07, -.5, 0, -Math.sin(r) * .8, 4); } for (const s of [-1, 1]) b.cone(.05, .24, '#f4ead0', s * .18, .56, .98, -.4, 0, s * -.3, 5); eyes(b, .16, .76, .94, .05); a.body.add(mesh(b)); for (const [n, x, z] of [['ll', -.28, .3], ['rl', .28, .3], ['l2', -.28, -.45], ['r2', .28, -.45]] as [string, number, number][]) a.part(n, G().box(.17, .36, .2, '#4a3828', 0, -.14), x, .34, z); a.hgt = 1.8; }
  else if (id === 'stoneback') { b.ico(.8, '#8f8a84', 0, .66, -.1, 1, .16, .8, 1, 1.1).ico(.3, '#a39a8b', .3, 1.18, -.1, 0, .08).ico(.24, '#7f9a55', -.3, 1.15, -.25, 0, .06, .5).ico(.3, '#6f675d', 0, .46, .75, 1, .05, .8); eyes(b, .13, .55, .98, .05); b.glow.ico(.08, '#b48ae0', -.1, 1.3, .1).ico(.06, '#b48ae0', .2, 1.1, .45); a.body.add(mesh(b)); for (const [n, x, z] of [['ll', -.5, .35], ['rl', .5, .35], ['l2', -.5, -.5], ['r2', .5, -.5]] as [string, number, number][]) a.part(n, G().box(.28, .34, .3, '#6f675d', 0, -.12, 0, 0, 0, 0, .05), x, .3, z); a.hgt = 1.9; }
  else if (id === 'tatter') { b.box(.16, 1.2, .16, '#5a3b22', 0, .6).cyl(.3, .5, 1.2, '#7a5a3a', 0, 1.75, 0, 0, 0, 0, 8, .06).box(.3, .3, .06, '#a4532f', .14, 1.6, .42, 0, 0, .2).box(.26, .22, .06, '#4f7fa8', -.18, 1.95, .38, 0, 0, -.15).cyl(.34, .34, .1, '#dcae4c', 0, 1.2, 0, 0, 0, 0, 8).ico(.38, '#e0c48a', 0, 2.7, 0, 1, .05); for (let i = 0; i < 9; i++) b.cone(.06, .4, '#dcae4c', Math.cos(i * .7) * .34, 2.36, Math.sin(i * .7) * .34, 3.14 - Math.sin(i * .7) * .7, 0, Math.cos(i * .7) * .7, 4).cone(.06, .4, '#dcae4c', Math.cos(i * .7) * .3, 1.02, Math.sin(i * .7) * .3, 3.14, 0, 0, 4); b.cyl(.72, .76, .06, '#8d5f2f', 0, 2.95, 0, .08, 0, 0, 10).cone(.42, .85, '#8d5f2f', 0, 3.35, -.04, -.12, 0, 0, 8).cyl(.43, .45, .1, '#dcae4c', 0, 3.02, 0, .08, 0, 0, 8); for (let i = 0; i < 5; i++) b.box(.03, .1, .02, '#23160f', -.16 + i * .08, 2.53, .36); b.glow.ico(.075, '#ffb13b', -.14, 2.75, .34).ico(.075, '#ffb13b', .14, 2.75, .34); a.body.add(mesh(b)); const arm = () => { const g = G().cyl(.13, .2, .95, '#7a5a3a', 0, -.45); for (let i = 0; i < 5; i++) g.cone(.045, .34, '#dcae4c', (i - 2) * .06, -1.02, 0, 3.14, 0, (i - 2) * -.25, 4); return g; }; a.part('la', arm(), -.42, 2.2, 0); a.part('ra', arm(), .42, 2.2, 0); const rk = G().cyl(.045, .05, 2.6, '#5a3b22', 0, .5).box(.85, .08, .08, '#5b5f66', 0, 1.8); for (let i = 0; i < 6; i++) rk.cone(.035, .3, '#8a8f98', -.38 + i * .15, 1.74, .15, 1.57, 0, 0, 4); a.hand.add(mesh(rk)); a.hand.position.set(0, -.95, 0); a.hand.rotation.x = 1.2; a.limbs.ra.add(a.hand); a.hgt = 4; }
  else { b.box(1.5, 2.4, .3, '#6d4f36', 0, 1.6, 0, 0, 0, 0, .05); for (let i = 0; i < 4; i++) b.box(.05, 2.4, .32, '#5a3b22', -.56 + i * .37, 1.6); b.box(1.56, .18, .36, '#5b5f66', 0, .85).box(1.56, .18, .36, '#5b5f66', 0, 2.4).box(.5, .7, .4, '#c79a45', 0, 1.65); b.glow.cyl(.12, .12, .42, '#d7b8ff', 0, 1.78, 0, 1.57, 0, 0, 8).box(.1, .3, .42, '#d7b8ff', 0, 1.56, 0); a.body.add(mesh(b)); for (const [n, s] of [['la', -1], ['ra', 1]] as [string, number][]) a.part(n, G().tor(.14, .05, '#5b5f66', 0, -.1, 0).tor(.14, .05, '#7b808a', 0, -.32, 0, 0, 1.57).tor(.14, .05, '#5b5f66', 0, -.54, 0).box(.4, .5, .4, '#5b5f66', 0, -.95), s * .95, 2.2, 0); a.part('ll', G().box(.3, .5, .3, '#5b5f66', 0, -.2), -.42, .45, 0); a.part('rl', G().box(.3, .5, .3, '#5b5f66', 0, -.2), .42, .45, 0); a.hgt = 3.2; }
  return a;
}
const L = (a: number, b: number, k: number) => a + (b - a) * k;
/** Moves the limbs for whatever the actor is doing. `beat` counts game ticks smoothly. */
export function animate(a: Actor, act: string, beat: number, dt: number) {
  a.t += dt; const t = a.t, m = a.limbs, k = Math.min(1, dt * 14), S = Math.sin; const to = (n: string, x: number, z = 0) => { const l = m[n]; if (l) { l.rotation.x = L(l.rotation.x, x, k); l.rotation.z = L(l.rotation.z, z, k); } };
  let by = 0, lean = 0, twist = 0; const w = act === 'walk', r = act === 'run', phase = beat * Math.PI * (r ? 2 : 1), sw = w ? .6 : r ? .95 : 0;
  if (a.kind !== 'person' && a.kind !== 'tatter') {
    const mv = w || r, f = beat * Math.PI * 2; for (const [n, o] of [['ll', 0], ['rl', Math.PI], ['l2', Math.PI], ['r2', 0]] as [string, number][]) if (m[n]) m[n].rotation.x = mv ? S(f + o) * .7 : L(m[n].rotation.x, 0, k);
    if (m.wl) { const q = S(t * 11) * .55; m.wl.rotation.z = q; m.wr.rotation.z = -q; by = S(t * 3) * .12; } if (m.tail) m.tail.rotation.y = S(t * 5) * .5; if (a.kind === 'gloamling') { by = .15 + S(t * 2) * .12; to('la', act === 'attack' ? -2 : S(t * 2) * .3 - .3, -.4); to('ra', act === 'attack' ? -2 : -S(t * 2) * .3 - .3, .4); }
    if (a.kind === 'chaffling' || a.kind === 'doorkeeper') { const u = act === 'windup' ? -2.6 : act === 'attack' || act === 'slam' ? -1.2 : S(t * 3) * .15; to('la', u, -.25); to('ra', u, .25); if (mv) by = Math.abs(S(f / 2)) * .1; }
    if (act === 'attack') lean = .35; if (act === 'windup') lean = -.2; if (act === 'stun') { twist = S(t * 9) * .15; lean = .25; } if (a.kind === 'nibbler' || a.kind === 'cagerat') by = mv ? Math.abs(S(f)) * .08 : 0;
  } else if (a.kind === 'tatter') { by = w ? Math.abs(S(beat * Math.PI * 2)) * .25 : S(t * 1.5) * .03; twist = S(t * 1.3) * .06; if (act === 'windup') { to('ra', -2.9, .2); to('la', -2.7, -.2); lean = -.18; } else if (act === 'slam') { to('ra', -.8, 0); to('la', -.9, 0); lean = .5; } else if (act === 'stun') { to('ra', -.9, 0); to('la', -.9, 0); lean = .55; twist = S(t * 14) * .05; } else if (act === 'attack') { to('ra', -1.7, 0); to('la', -.4, -.6); lean = .2; } else { to('ra', -.3 + S(t * 2) * .08, .5); to('la', -.1, -.9); } }
  else {
    m.ll.rotation.x = L(m.ll.rotation.x, S(phase) * sw, w || r ? 1 : k); m.rl.rotation.x = L(m.rl.rotation.x, -S(phase) * sw, w || r ? 1 : k); by = w || r ? Math.abs(S(phase)) * .06 : 0;
    const c4 = (beat % 2) / 2, hit = c4 < .55 ? c4 / .55 : 1 - (c4 - .55) / .2 * 1.3, h = Math.max(-.3, hit); // wind up slowly, strike fast
    switch (act) {
      case 'walk': case 'run': to('la', -S(phase) * sw * .9); to('ra', S(phase) * sw * .7 - .1); lean = r ? .16 : .05; break;
      case 'chop': to('ra', -.5 - h * 1.5, -.5 * h); to('la', -.5 - h * 1.3, .5 * h); twist = h * .6 - .2; lean = .12 - h * .1; break;
      case 'mine': case 'smith': to('ra', -.4 - h * 2.3); to('la', act === 'mine' ? -.4 - h * 2.1 : -.7, .25); lean = .25 - h * .25; break;
      case 'fish': to('ra', -1.05 + S(t * 1.7) * .06, .1); to('la', -.9, .35); break;
      case 'pick': to('ra', -1.1 + S(t * 8) * .2); to('la', -.9); lean = .55; by = -.12; break;
      case 'cook': to('ra', -1.1 + S(t * 6) * .25, S(t * 6) * .2); to('la', -.3); lean = .1; break;
      case 'swing': to('ra', S(Math.min(1, (beat % 1) * 2.2) * 3.4 - 2.3) * 1.6 - 1.1, -.3); to('la', -.6, -.2); twist = -.35 + (beat % 1) * .7; lean = .2; break;
      case 'shoot': to('la', -1.5); to('ra', -1.45, (beat % 1) < .3 ? .5 : 0); twist = -.3; break;
      case 'cast': to('ra', -2.3 + S(t * 12) * .12); to('la', -1.3, -.4); lean = .1; break;
      case 'ready': to('ra', -.7); to('la', -.7, -.1); lean = .06; twist = -.15; by = S(t * 5) * .015; break;
      case 'fall': to('ra', -2.6 + S(t * 9) * .4, .8); to('la', -2.6 - S(t * 8) * .4, -.8); m.ll.rotation.x = S(t * 7) * .5; m.rl.rotation.x = -S(t * 7) * .5; break;
      default: to('la', S(t * 1.6) * .05, -.08); to('ra', -S(t * 1.6) * .05, .08); by = S(t * 1.6) * .012;
    }
  }
  a.body.position.y = L(a.body.position.y, by, .5); a.body.rotation.x = L(a.body.rotation.x, lean, k); a.body.rotation.y = L(a.body.rotation.y, twist, k);
  if (a.flash > 0) { a.flash -= dt; a.body.position.x = S(a.flash * 60) * .05; } else a.body.position.x = 0;
}
export {MAT, GLOW};
