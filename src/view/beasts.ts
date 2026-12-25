/** Creatures: each is modelled in clay (sculpt.ts), has its own joints, and moves in its own way. */
import {Geo, shade} from './geo';
import {Clay, pose, type Baked} from './sculpt';
import type * as T from 'three';
const G = () => new Geo(), S = Math.sin, C = Math.cos, PI = Math.PI, clamp = (x: number) => x < 0 ? 0 : x > 1 ? 1 : x, ss = (a: number, b: number, x: number) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/** what a creature is doing right now, worked out once for all of them */
export interface Mood { t: number; /** seconds into the action */ at: number; act: string; go: number; /** how far through a stride */ f: number; /** leaning back before a blow, 0 to 1 */ wind: number; /** the blow itself, 0 to 1 */ hit: number; /** hurt, 1 fading to 0 */ ow: number; /** dying, 0 to 1 */ die: number; seed: number }
type Put = (joint: string, x?: number, y?: number, z?: number, dx?: number, dy?: number, dz?: number) => void;
export interface Beast { clay: () => Clay; step: number; size: number; hgt: number; move: (p: Put, m: Mood) => void; /** how much it grows and shrinks when it breathes */ breath?: number }
/** a bright eye with a heavy lid. `look` turns it outwards. */
const eye = (g: Geo, x: number, y: number, z: number, r: number, white: string, iris: string, lid: string, out = .3, droop = .35, slant = 0) => { for (const s of [-1, 1]) { const e = G().soft(.1).as('skin').ico(r, white, 0, 0, 0, 2).ball(r * 1.025, iris, 0, 0, 0, 1, .66, PI / 2).ball(r * 1.045, '#120c0a', 0, 0, 0, 1, .4, PI / 2); e.ico(r * .17, '#ffffff', r * .3, r * .3, r * .95, 0); const l = G().soft(.1).as('skin').ball(r * 1.12, lid, 0, 0, 0, 1, PI * .5, 0); l.turn(droop, 0, s * slant); e.add(l); e.turn(0, s * out); g.add(e, s * x, y, z); } return g; };
/** two long front teeth, a little worn */
const teeth = (g: Geo, y: number, z: number, w: number, h: number, c = '#fff2cf') => { for (const s of [-1, 1]) g.soft(.4).as('plain').loft([[-h, w * .42, .012, s * w * .52, z + .012], [-h * .5, w * .48, .018, s * w * .52, z + .008], [0, w * .46, .02, s * w * .5, z]], [shade(c, .92), c], 6); return g; };
const claws = (g: Geo, x: number, y: number, z: number, n: number, w: number, r: number, l: number, c: string) => { g.soft(.3).as('plain'); for (let i = 0; i < n; i++) { const q = (i - (n - 1) / 2) * w; g.tube([[x + q, y + r * .6, z, r], [x + q * 1.25, y + r * .2, z + l * .6, r * .7], [x + q * 1.4, y - r * .5, z + l, .003]], c, 5); } return g; };
export const BEASTS: Record<string, Beast> = {};

// ---------------------------------------------------------------- the nibbler: half mouse, half appetite. Mostly mouth.
BEASTS.nibbler = {step: .032, size: 1.3, hgt: 1.02, breath: .02, clay: () => {
  const c = new Clay(), A = '#a8743f', D = '#7c4f28', B = '#f0d2a0', P = '#e08d86';
  c.joint('hp', 0, .3, -.06).joint('hd', 0, .5, .1, 'hp').joint('jw', 0, .4, .16, 'hd').joint('el', -.17, .8, .02, 'hd').joint('er', .17, .8, .02, 'hd').joint('ll', -.17, .22, -.08, 'hp').joint('rl', .17, .22, -.08, 'hp').joint('la', -.2, .36, .2, 'hp').joint('ra', .2, .36, .2, 'hp').joint('t1', 0, .2, -.32, 'hp').joint('t2', 0, .22, -.6, 't1').joint('t3', 0, .42, -.76, 't2');
  c.soft(.12).ball('hp', 0, .32, -.08, .29, .29, .3, A).ball('hp', 0, .27, .08, .25, .23, .22, B); // a tight round belly
  c.soft(.1).ball('hd', 0, .62, .1, .27, .23, .25, A).ball('hd', -.17, .5, .2, .14, .12, .15, '#c08a50').ball('hd', .17, .5, .2, .14, .12, .15, '#c08a50').ball('hd', 0, .57, .33, .13, .1, .13, '#d9a567').soft(.05).ball('jw', 0, .4, .22, .2, .075, .19, B);
  c.cut(0, .455, .4, .17, .045, .2);
  c.soft(.035).as('skin').ball('el', -.27, .9, -.02, .17, .19, .035, P, [0, .35, .35]).ball('er', .27, .9, -.02, .17, .19, .035, P, [0, -.35, -.35]).as('fur').ball('el', -.28, .91, -.045, .185, .2, .035, A, [0, .35, .35]).ball('er', .28, .91, -.045, .185, .2, .035, A, [0, -.35, -.35]);
  for (const [n, s] of [['ll', -1], ['rl', 1]] as [string, number][]) { c.soft(.06).ball(n, s * .2, .2, -.08, .12, .17, .17, D).as('skin').soft(.03).ball(n, s * .21, .045, .06, .075, .045, .15, P).as('fur'); }
  for (const [n, s] of [['la', -1], ['ra', 1]] as [string, number][]) c.soft(.04).limb(n, [s * .21, .37, .18], [s * .15, .29, .36], .055, .042, D).as('skin').ball(n, s * .13, .29, .4, .045, .04, .05, P).as('fur');
  c.as('skin').soft(.03).chain([['t1', 0, .2, -.32, .05], ['t1', 0, .14, -.48, .04], ['t2', 0, .22, -.64, .033], ['t3', 0, .42, -.76, .026], ['t3', .02, .58, -.7, .012]], P, '#b5645f');
  c.paint = (x, y, z, _x, ny, _z, k) => { if (y > .45 && z < .12 && Math.abs(x) < .05 + S(z * 30) * .012 && ny > .1 && y < .86) k.lerp({r: .13, g: .06, b: .025} as any, .55); if (Math.abs(x) < .16 && y > .4 && y < .47 && z > .22) k.setRGB(.22, .025, .03); };
  { const t = teeth(G(), 0, 0, .098, .15); t.move(0, .5, .415); const q = G(); eye(q, .125, .7, .28, .088, '#fff6df', '#c7741f', '#8a5a2e', .28, -.3, .2); q.soft(.1).as('skin').ico(.048, '#d85f66', 0, .635, .455, 1, 0, .8, 1.2).as('plain'); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) q.tube([[s * .1, .57 - i * .02, .42, .006], [s * .26, .6 - i * .05, .44, .005], [s * .38, .57 - i * .08, .4, .002]], '#fff0d0', 3); q.add(t); c.pin('hd', q); }
  c.pin('jw', G().soft(.2).as('skin').ico(.09, '#d85f66', 0, .435, .3, 1, 0, .25, 1, 1.3)); for (const s of [-1, 1]) c.pin(s < 0 ? 'll' : 'rl', claws(G(), s * .21, .025, .19, 3, .045, .014, .05, '#fff0d0')); return c;
}, move: (p, m) => { const {t, go, f, wind, hit, ow} = m, chew = S(t * 11) * .5 + .5, sniff = ss(.55, .9, S(t * .9 + m.seed));
  p('hp', -.12 * wind + .5 * hit - .3 * ow + (go ? .12 + S(f * 2) * .06 : 0), 0, go ? S(f) * .07 : 0, 0, go ? Math.abs(S(f)) * .09 : 0, -.08 * wind + .3 * hit - .1 * ow);
  p('hd', -.25 * wind + .1 * hit - .4 * ow - sniff * .22 + (go ? -.1 : S(t * 1.5) * .03), go || hit ? 0 : S(t * .53 + m.seed) * .5 * (1 - sniff), go ? 0 : S(t * .8) * .06);
  p('jw', .75 * wind + .1 * hit + .3 * ow + (go ? .12 : (1 - sniff) * chew * .16)); p('el', 0, -.3 * ow, .14 * S(t * 2.3) * sniff - .5 * wind - .5 * ow); p('er', 0, .3 * ow, .14 * S(t * 2.9) * sniff + .5 * wind + .5 * ow);
  p('ll', go ? S(f) * .9 : -.5 * hit); p('rl', go ? -S(f) * .9 : -.5 * hit); p('la', -.9 * wind + .6 * hit + (go ? -S(f) * .5 : chew * .18), 0, -.1); p('ra', -.9 * wind + .6 * hit + (go ? S(f) * .5 : (1 - chew) * .18), 0, .1);
  p('t1', .1 * S(t * 2) - .5 * wind, S(t * (go ? 8 : 1.9)) * .35); p('t2', .15 * S(t * 2 - .8), S(t * (go ? 8 : 1.9) - .9) * .4); p('t3', .2 * S(t * 2 - 1.6), S(t * (go ? 8 : 1.9) - 1.8) * .45);
}};

const baked = new Map<string, Baked>();
export const bakeBeast = (id: string) => { let b = baked.get(id); if (!b) baked.set(id, b = BEASTS[id].clay().bake(BEASTS[id].step)); return b; };
export const build = (id: string) => { const k = bakeBeast(id), q = pose(k); q.mesh.boundingSphere!.radius = 2.4; return q; };
/** eases every joint towards where this moment wants it */
export function drive(kind: string, by: Record<string, T.Object3D>, rest: Record<string, T.Vector3>, m: Mood, dt: number) {
  const q = 1 - Math.exp(-dt * (m.go || m.hit || m.wind || m.ow ? 22 : 11)), L = (a: number, b: number) => a + (b - a) * q, at: any = {};
  BEASTS[kind].move((j, x = 0, y = 0, z = 0, dx = 0, dy = 0, dz = 0) => { at[j] = [x, y, z, dx, dy, dz]; }, m);
  for (const j in at) { const b = by[j], r = rest[j], [x, y, z, dx, dy, dz] = at[j]; if (!b) continue; b.rotation.set(L(b.rotation.x, x), L(b.rotation.y, y), L(b.rotation.z, z)); b.position.set(L(b.position.x, r.x + dx), L(b.position.y, r.y + dy), L(b.position.z, r.z + dz)); }
}
