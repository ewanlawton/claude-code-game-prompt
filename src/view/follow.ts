/** How a figure on the screen follows the rules, which only know whole tiles and whole beats.
 *  Each figure keeps a line of points: where it has been, where the rules say it is, and where it is known to be going.
 *  It slides along that line at one steady speed, rounding the corners, and turns the instant you tap somewhere new. */
import type {Pt} from '../sim/world';
export type Clear = (ax: number, az: number, bx: number, bz: number) => boolean;
export class Trek {
  line: Pt[] = []; /** how far along the line the figure is */ s = 0; /** how far along the rules are */ si = 0; private w = 0; rest: Pt[] = []; tile: Pt = [0, 0]; /** tiles a beat, and how many beats one step takes */ n = 1; span = 1; private since = 0; x = 0; z = 0; went = 0; speed = 0; face = 0; still = 9;
  reset(x: number, z: number) { this.line = [[x, z]]; this.s = this.si = this.w = this.since = this.speed = 0; this.rest = []; this.tile = [x, z]; this.x = x; this.z = z; }
  private at(u: number): Pt { const L = this.line.length - 1; if (u <= 0) return this.line[0]; if (u >= L) return this.line[L]; const i = Math.floor(u), f = u - i, a = this.line[i], b = this.line[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }
  /** a beat has passed: `trail` is where it began and every tile stepped on, `ahead` what is still to come */
  beat(trail: Pt[], ahead: Pt[], span = 1, gait = 0) {
    const n = trail.length - 1; this.since += 1; if (n <= 0) { if (!ahead.length && this.rest.length) this.aim(ahead); return; }
    if (Math.abs(trail[0][0] - this.tile[0]) + Math.abs(trail[0][1] - this.tile[1]) > .1) this.reset(trail[0][0], trail[0][1]);
    const next = [...trail.slice(1), ...ahead], same = this.rest.length === next.length && next.every((p, i) => p[0] === this.rest[i][0] && p[1] === this.rest[i][1]);
    if (!same) { if (this.s > this.si + .01) { this.line = [[this.x, this.z], ...next]; this.s = this.si = this.w = 0; } else this.line = [...this.line.slice(0, Math.round(this.si) + 1), ...next]; }
    this.si += n; this.rest = ahead.slice(); this.tile = trail[n]; this.n = gait || n; this.span = span; this.since = 0;
    if (this.line.length > 60) { const cut = Math.max(0, Math.floor(this.s) - 3); if (cut) { this.line.splice(0, cut); this.s -= cut; this.si -= cut; } }
  }
  /** you have just pointed somewhere new: leave from where you stand on the screen, cutting off anything that is no longer on the way */
  aim(ahead: Pt[], clear?: Clear) {
    if (this.still > .1) { this.n = ahead.length > 2 ? 2 : 1; this.span = 1; }
    const c: Pt = [this.x, this.z], i0 = Math.floor(this.s) + 1, si = Math.round(this.si), wait = this.line.slice(i0, si + 1), pts = [...wait, ...ahead]; this.rest = ahead.slice(); if (!pts.length) { if (this.s > this.si) { const b = this.line[si]; this.line = [c, b]; this.s = 0; this.si = 1; this.w = 0; } return; }
    let j = 0; if (clear) for (let k = 1; k < Math.min(pts.length, wait.length + 4); k++) if (clear(c[0], c[1], pts[k][0], pts[k][1])) j = k; const to = pts[j], m = Math.max(.35, Math.max(Math.abs(to[0] - c[0]), Math.abs(to[1] - c[1]))), steps = Math.max(1, Math.round(m)), cut: Pt[] = []; for (let k = 1; k <= steps; k++) cut.push([c[0] + (to[0] - c[0]) * k / steps, c[1] + (to[1] - c[1]) * k / steps]);
    const w = wait.length; this.line = [c, ...cut, ...pts.slice(j + 1)]; this.si = w <= j ? steps * w / (j + 1) : steps + w - j - 1; this.s = 0; this.w = 0;
  }
  /** slide along for one frame. `f` is how much of the beat has gone by */
  step(dt: number, f: number, fast = 1) {
    this.went = 0; const L = this.line.length - 1, per = .6, v = this.n / (this.span * per), left = this.si - this.s, lead = this.rest.length ? 1.7 : 0; if (this.s >= Math.min(L, this.si + lead) - 1e-4) { this.speed = 0; this.still += dt; if (this.still > .5) this.n = 1; return; }
    const err = left - this.n * (1 - Math.min(1, (this.since + f) / this.span)), k = this.rest.length ? Math.max(.82, Math.min(1.3, 1 + err * .45)) : Math.max(.95, Math.min(1.4, 1 + err * .5)); const ds = v * k * dt * fast, ox = this.x, oz = this.z; this.s = Math.min(L, this.si + lead, this.s + ds);
    const want = Math.min(.7, this.s, L - this.s); this.w = Math.max(0, Math.min(want, this.w + ds * .9)); let x = 0, z = 0; for (let i = -2; i <= 2; i++) { const p = this.at(this.s + this.w * i / 2); x += p[0]; z += p[1]; } this.x = x / 5; this.z = z / 5;
    const dx = this.x - ox, dz = this.z - oz; this.went = Math.hypot(dx, dz); if (this.went > 1e-5) this.face = Math.atan2(dx, dz); this.speed = v; this.still = 0;
  }
}
