import {OBJ, type ObjDef} from '../data/things';
import {buildMap, type MapPlan} from '../data/maps';
/** Ground types. 0 is open sky (or thicket) and cannot be walked on. */
export const G = {VOID: 0, GRASS: 1, PATH: 2, COBBLE: 3, FLOOR: 4, WHEAT: 5, STONE: 6, DIRT: 7, MEADOW: 8, WATER: 9, STRAW: 10, PLANK: 11} as const;
export interface Obj { id: string; def: ObjDef; x: number; z: number; rot: number; out: number; left: number; glint: number; alts?: [number, number][]; gone?: boolean; v: number }
export interface Building { id: string; name: string; x: number; z: number; w: number; d: number; door: [number, number]; wall: string; roof: string }
export interface Decor { m: string; x: number; z: number; rot: number; k: number; c?: string }
export type Pt = [number, number];

export class World {
  w: number; h: number; ground: Uint8Array; block: Uint8Array; objs: Obj[] = []; byId = new Map<string, Obj>();
  plan: MapPlan;
  constructor(public id: 'cradle'|'windreach') {
    const p = this.plan = buildMap(id); this.w = p.w; this.h = p.h; this.ground = p.ground; this.block = new Uint8Array(p.w * p.h);
    for (let i = 0; i < this.block.length; i++) if (p.ground[i] === G.VOID || p.ground[i] === G.WATER) this.block[i] = 1;
    for (const b of p.buildings) for (let x = b.x; x < b.x + b.w; x++) for (let z = b.z; z < b.z + b.d; z++)
      if ((x === b.x || z === b.z || x === b.x + b.w - 1 || z === b.z + b.d - 1) && !(x === b.door[0] && z === b.door[1])) this.block[this.i(x, z)] = 1;
    for (const [x, z] of p.solid) this.block[this.i(x, z)] = 1;
    p.objs.forEach((o, n) => {
      const def = OBJ[o.def]; if (!def) throw Error('No such object ' + o.def);
      const ob: Obj = {id: o.id || o.def + '_' + n, def, x: o.x, z: o.z, rot: o.rot || 0, out: 0, left: def.lasts || 1, glint: 0, alts: o.alts, v: (n * 7919) % 97 / 97};
      this.objs.push(ob); this.byId.set(ob.id, ob); if (def.solid) this.setSolid(ob, 1);
    });
    // anything a player could never reach is taken off the map
    const seen = this.flood(p.start[0], p.start[1]);
    for (const e of p.extraStarts) this.flood(e[0], e[1], seen);
    this.objs = this.objs.filter(o => { const ok = !o.def.skill || this.around(o, 2).some(([x, z]) => seen[this.i(x, z)]); if (!ok) { this.byId.delete(o.id); if (o.def.solid) this.setSolid(o, 0); } return ok; });
  }
  i(x: number, z: number) { return z * this.w + x; }
  inside(x: number, z: number) { return x >= 0 && z >= 0 && x < this.w && z < this.h; }
  free(x: number, z: number) { return this.inside(x, z) && !this.block[this.i(x, z)]; }
  setSolid(o: Obj, v: number) { for (let x = 0; x < o.def.w; x++) for (let z = 0; z < o.def.d; z++) this.block[this.i(o.x + x, o.z + z)] = v; }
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
