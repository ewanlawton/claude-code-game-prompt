import {OBJ, type ObjDef} from '../data/things';
import {buildMap, type MapPlan} from '../data/maps';
/** Ground types. 0 is open sky (or thicket) and cannot be walked on. */
export const G = {VOID: 0, GRASS: 1, PATH: 2, COBBLE: 3, FLOOR: 4, WHEAT: 5, STONE: 6, DIRT: 7, MEADOW: 8, WATER: 9, STRAW: 10, PLANK: 11, GRAVEL: 12, CHEQUER: 13, TILE: 14, FLAG: 15, CAVE: 16} as const;
export interface Obj { id: string; def: ObjDef; x: number; z: number; rot: number; out: number; left: number; glint: number; alts?: [number, number][]; gone?: boolean; v: number; /** gates only */ open?: boolean; /** ladders and doorways: where they lead */ to?: [number, number]; /** gates: the tutorial step that opens it */ need?: number }
export interface Building { id: string; name: string; x: number; z: number; w: number; d: number; door: [number, number]; wall: string; roof: string; /** how it is built: see view/houses.ts */ style?: string; /** height of the ground it stands on */ y?: number; trim?: string; banner?: string }
export interface Decor { m: string; x: number; z: number; rot: number; k: number; c?: string; /** lifted this far off the ground */ y?: number }
export type Pt = [number, number];

export class World {
  w: number; h: number; ground: Uint8Array; block: Uint8Array; objs: Obj[] = []; byId = new Map<string, Obj>();
  plan: MapPlan; /** which part of the map each tile belongs to. Parts are joined only by ladders. */ zone: Uint8Array;
  constructor(public id: 'cradle'|'windreach') {
    const p = this.plan = buildMap(id); this.w = p.w; this.h = p.h; this.ground = p.ground; this.block = new Uint8Array(p.w * p.h);
    for (let i = 0; i < this.block.length; i++) if (p.ground[i] === G.VOID || p.ground[i] === G.WATER) this.block[i] = 1;
    for (const b of p.buildings) for (let x = b.x; x < b.x + b.w; x++) for (let z = b.z; z < b.z + b.d; z++)
      if ((x === b.x || z === b.z || x === b.x + b.w - 1 || z === b.z + b.d - 1) && !(x === b.door[0] && z === b.door[1])) this.block[this.i(x, z)] = 1;
    for (const [x, z] of p.solid) this.block[this.i(x, z)] = 1;
    p.objs.forEach((o, n) => {
      const def = OBJ[o.def]; if (!def) throw Error('No such object ' + o.def);
      const ob: Obj = {id: o.id || o.def + '_' + n, def, x: o.x, z: o.z, rot: o.rot || 0, out: 0, left: def.lasts || 1, glint: 0, alts: o.alts, to: o.to, need: o.need, v: (n * 7919) % 97 / 97};
      if (ob.alts) { const near = (x: number, z: number) => this.objs.some(q => q.alts && Math.max(Math.abs(q.x - x), Math.abs(q.z - z)) < 2), room = (q: number[]) => Math.min(...this.objs.map(p => p.alts ? Math.max(Math.abs(p.x - q[0]), Math.abs(p.z - q[1])) : 99)), a = near(ob.x, ob.z) && (ob.alts.find(q => !near(q[0], q[1])) || ob.alts.reduce((m, q) => room(q) > room(m) ? q : m)); if (a) [ob.x, ob.z] = a; } /* no two shoals in one spot: if the bank is full, the one with most room */
      this.objs.push(ob); this.byId.set(ob.id, ob); if (def.solid && !def.gate) this.setSolid(ob, 1);
    });
    // anything a player could never reach is taken off the map
    const seen = this.flood(p.start[0], p.start[1]);
    for (const e of p.extraStarts) this.flood(e[0], e[1], seen);
    this.zone = new Uint8Array(p.w * p.h); let z = 0; for (const e of [p.start, ...p.extraStarts]) { const i = this.i(e[0], e[1]); if (this.zone[i] || this.block[i]) continue; z++; this.flood(e[0], e[1]).forEach((v, j) => { if (v) this.zone[j] = z; }); }
    this.objs = this.objs.filter(o => { const ok = !o.def.item || this.around(o, 2).some(([x, z]) => seen[this.i(x, z)]); if (!ok) { this.byId.delete(o.id); if (o.def.solid) this.setSolid(o, 0); } return ok; });
  }
  zoneNear(x: number, z: number) { for (let r = 0; r < 5; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) if (Math.max(Math.abs(a), Math.abs(b)) === r && this.inside(x + a, z + b)) { const q = this.zone[this.i(x + a, z + b)]; if (q) return q; } return 0; }
  /** the ladder to use next to get from one spot to another, or null if you can simply walk */
  ladder(from: Pt, to: Pt): Obj | null {
    const a = this.zoneNear(...from), b = this.zoneNear(Math.round(to[0]), Math.round(to[1])); if (!a || !b || a === b) return null; const q: [number, Obj | null][] = [[a, null]], seen = new Set([a]);
    for (let n = 0; n < q.length; n++) for (const o of this.objs) if (o.to && this.zoneNear(o.x, o.z) === q[n][0]) { const z = this.zoneNear(...o.to), first = q[n][1] || o; if (z === b) return first; if (!seen.has(z)) { seen.add(z); q.push([z, first]); } } return null;
  }
  /** is this spot in the underground part of the map? */
  under(x: number, z: number) { const u = this.plan.under; return !!u && x >= u.x && z >= u.z && x <= u.x + u.w && z <= u.z + u.d; }
  i(x: number, z: number) { return z * this.w + x; }
  inside(x: number, z: number) { return x >= 0 && z >= 0 && x < this.w && z < this.h; }
  free(x: number, z: number) { return this.inside(x, z) && !this.block[this.i(x, z)]; }
  setSolid(o: Obj, v: number) { for (let x = 0; x < o.def.w; x++) for (let z = 0; z < o.def.d; z++) this.block[this.i(o.x + x, o.z + z)] = v; }
  /** opens or shuts a gate */
  swing(o: Obj, open: boolean) { o.open = open; this.setSolid(o, open ? 0 : 1); }
  remove(o: Obj) { if (o.gone) return; o.gone = true; if (o.def.solid) this.setSolid(o, 0); }
  buildingAt(x: number, z: number) { return this.plan.buildings.find(b => x >= b.x && z >= b.z && x < b.x + b.w && z < b.z + b.d); }
  /** gap in tiles between a point and an object's footprint (0 means on it) */
  gap(o: Obj, x: number, z: number) { const dx = Math.max(o.x - x, 0, x - (o.x + o.def.w - 1)), dz = Math.max(o.z - z, 0, z - (o.z + o.def.d - 1)); return Math.max(dx, dz); }
  around(o: Obj, r: number): Pt[] { const a: Pt[] = []; for (let x = o.x - r; x < o.x + o.def.w + r; x++) for (let z = o.z - r; z < o.z + o.def.d + r; z++) if (this.inside(x, z)) a.push([x, z]); return a; }
  canStep(x: number, z: number, dx: number, dz: number) {
    if (!this.free(x + dx, z + dz)) return false;
    return !(dx && dz) || (this.free(x + dx, z) && this.free(x, z + dz)); // no squeezing round corners
  }
  flood(x: number, z: number, seen = new Uint8Array(this.w * this.h)) {
    const q: Pt[] = [[x, z]]; seen[this.i(x, z)] = 1;
    for (let n = 0; n < q.length; n++) for (const [dx, dz] of DIRS) { const [a, b] = q[n]; if (this.canStep(a, b, dx, dz) && !seen[this.i(a + dx, b + dz)]) { seen[this.i(a + dx, b + dz)] = 1; q.push([a + dx, b + dz]); } }
    return seen;
  }
  /** Shortest walk to any tile that satisfies `done`. If there is none and `near` is given, gets as close to it as possible. */
  /** can you go in a straight line from here to there, without clipping a corner? Works between tiles too */
  clear(ax: number, az: number, bx: number, bz: number) { const n = Math.ceil(Math.max(Math.abs(bx - ax), Math.abs(bz - az)) * 5) || 1; let px = Math.round(ax), pz = Math.round(az); for (let i = 1; i <= n; i++) { const x = Math.round(ax + (bx - ax) * i / n), z = Math.round(az + (bz - az) * i / n); if (x === px && z === pz) continue; if (!this.canStep(px, pz, x - px, z - pz)) return false; px = x; pz = z; } return true; }
  /** the same number of steps, laid in straight lines wherever nothing is in the way */
  straight(x: number, z: number, p: Pt[]): Pt[] {
    const all: Pt[] = [[x, z], ...p], out: Pt[] = []; let i = 0; while (i < all.length - 1) { let j = i + 1, best: Pt[] = [all[j]]; for (let k = Math.min(all.length - 1, i + 26); k > i + 1; k--) { const [a, b] = all[i], [c, d] = all[k], n = Math.max(Math.abs(c - a), Math.abs(d - b)); if (n !== k - i) continue; const run: Pt[] = []; let ok = true, px = a, pz = b; for (let q = 1; q <= n; q++) { const u = a + Math.round((c - a) * q / n), v = b + Math.round((d - b) * q / n); if (!this.canStep(px, pz, u - px, v - pz)) { ok = false; break; } run.push([u, v]); px = u; pz = v; } if (ok) { j = k; best = run; break; } } out.push(...best); i = j; } return out;
  }
  path(x: number, z: number, done: (x: number, z: number) => boolean, near?: Pt): Pt[] | null {
    if (done(x, z)) return [];
    const from = new Int32Array(this.w * this.h).fill(-2), q = [this.i(x, z)]; from[q[0]] = -1;
    let best = -1, bd = 1e9; const back = (i: number) => { const r: Pt[] = []; while (from[i] >= 0) { r.push([i % this.w, i / this.w | 0]); i = from[i]; } return r.reverse(); };
    for (let n = 0; n < q.length; n++) {
      const i = q[n], a = i % this.w, b = i / this.w | 0;
      if (done(a, b)) return back(i);
      if (near) { const d = (a - near[0]) ** 2 + (b - near[1]) ** 2; if (d < bd) { bd = d; best = i; } }
      for (const [dx, dz] of DIRS) if (this.canStep(a, b, dx, dz)) { const j = this.i(a + dx, b + dz); if (from[j] === -2) { from[j] = i; q.push(j); } }
    }
    return near && best >= 0 ? back(best) : null;
  }
}
export const DIRS: Pt[] = [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
export const cheb = (ax: number, az: number, bx: number, bz: number) => Math.max(Math.abs(ax - bx), Math.abs(az - bz));
