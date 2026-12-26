/** A test page that photographs people, creatures, scenery and things side by side. Dev server only: the game never loads it. */
import * as T from 'three';
import {animate, Actor, creature, person} from '../../src/view/actors';
import {CLIP, sat} from '../../src/view/motion';
import {MODEL} from '../../src/view/models';
import {itemGeo} from '../../src/view/pictures';
import {house} from '../../src/view/houses';
import {buildMap} from '../../src/data/maps';
import {OBJ} from '../../src/data/things';
import {ITEMS} from '../../src/data/items';
import {MOBS as MOB} from '../../src/data/things';
import {PEOPLE} from '../../src/data/people';
import {loadSurfaces} from '../../src/view/tex';
import {mesh} from '../../src/view/geo';
import url from '../../src/view/surfaces.webp?url';
type Cell = {p?: string | object; gear?: any; mob?: string; model?: string; c?: string[]; v?: number; item?: string; obj?: string; house?: [string, number]; act?: string; at?: number; hurt?: number; hold?: string; off?: string; yaw?: number; zoom?: number; y?: number; label?: string};
const MAPS: any = {cradle: buildMap('cradle'), windreach: buildMap('windreach')};
const cv = document.getElementById('c') as HTMLCanvasElement, r = new T.WebGLRenderer({canvas: cv, antialias: true, preserveDrawingBuffer: true}); r.shadowMap.enabled = true; r.setPixelRatio(1);
const W = window as any; W.ids = {people: PEOPLE.map(p => p.id), mobs: Object.keys(MOB), items: Object.keys(ITEMS), models: Object.keys(MODEL), objs: Object.keys(OBJ), houses: Object.entries(MAPS).flatMap(([m, p]: any) => p.buildings.map((_: any, i: number) => [m, i]))};
W.sheet = (cells: Cell[], cols: number, w: number, h: number, bg = '#7f8f86') => {
  const rows = Math.ceil(cells.length / cols); r.setSize(cols * w, rows * h); r.setScissorTest(true); const labels: string[] = [];
  cells.forEach((c, i) => {
    const s = new T.Scene(); s.background = new T.Color(bg); s.add(new T.HemisphereLight('#dfe6ea', '#6a5f48', 1.9)); const sun = new T.DirectionalLight('#ffefd2', 3); sun.position.set(-3, 6, 5); sun.castShadow = true; Object.assign(sun.shadow.camera, {left: -5, right: 5, top: 5, bottom: -5}); sun.shadow.normalBias = .04; sun.shadow.mapSize.set(1024, 1024); s.add(sun);
    const fl = new T.Mesh(new T.CircleGeometry(20, 24), new T.MeshLambertMaterial({color: '#6f8a58'})); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; if (!c.item) s.add(fl);
    let o: T.Object3D, H = 2.6, mid = 1.15, name = c.label || '', a: Actor | null = null;
    if (c.p || c.mob) { if (c.p) { const P = typeof c.p === 'string' ? PEOPLE.find(p => p.id === c.p)! : null; a = person((P ? P.look : c.p) as any, c.gear || {}, 1024); name ||= P ? P.name : ''; } else { a = creature(c.mob!); name ||= c.mob!; H = Math.max(1.1, a.hgt * 1.35); mid = a.hgt * .48; } if (c.hold || c.off) a.hold(c.hold || '', c.off || ''); const at = c.at ?? 1; if (c.act === 'walk' || c.act === 'run') a.dist = at; for (let t = 0; t < 40; t++) animate(a, 'idle', 0, .03);  if (c.hurt) a.mv.hurt(Math.abs(c.hurt), c.hurt < 0); const n = Math.max(1, Math.round(at / .02)); for (let t = 0; t < n; t++) { if (c.act === 'walk' || c.act === 'run') a.dist = at * (t + 1) / n * (c.act === 'run' ? 1 : .6); animate(a, c.act || 'idle', 0, at / n); } o = a.root; }
    else if (c.model) { let q: any; try { q = MODEL[c.model](c.c || [], c.v ?? .2); } catch { q = MODEL.sign?.([], .2) || itemGeo('sprat'); } o = mesh(q); name ||= c.model; }
    else if (c.obj) { const d = (OBJ as any)[c.obj]; o = mesh(MODEL[d.model] ? MODEL[d.model](d.c || [], c.v ?? .2, d) : itemGeo('sprat')); name ||= d.name; }
    else if (c.house) { const b = (MAPS as any)[c.house[0]].buildings[c.house[1]], m = house(b); o = new T.Group(); o.add(mesh(m.low), mesh(m.top)); o.position.set(-b.w / 2, 0, -b.d / 2); H = Math.max(b.w, b.d) * 1.15 + 3; mid = 2.4; name ||= b.name || b.style; }
    else { o = mesh(itemGeo(c.item!)); name ||= c.item!; }
    if (c.model || c.obj || c.item) { const b = new T.Box3().setFromObject(o), z = b.getSize(new T.Vector3()), m = b.getCenter(new T.Vector3()); H = Math.max(z.y, Math.max(z.x, z.z)) * 1.25; mid = m.y; const a = c.yaw ?? .5; o.position.set(-m.x * Math.cos(a) - m.z * Math.sin(a), 0, m.x * Math.sin(a) - m.z * Math.cos(a)); }
    o.rotation.y += c.yaw ?? .5; s.add(o); H /= c.zoom || 1; if (c.y !== undefined) mid = c.y;
    const cam = new T.PerspectiveCamera(24, w / h, .1, 200), D = H / 2 / Math.tan(.2094) / Math.min(1, w / h * 1.15), tilt = c.zoom && c.zoom > 2 ? .06 : .24; cam.position.set(0, mid + D * Math.sin(tilt), D * Math.cos(tilt)); cam.lookAt(0, mid, 0);
    const x = i % cols * w, y = (rows - 1 - (i / cols | 0)) * h; r.setViewport(x, y, w, h); r.setScissor(x, y, w, h); r.render(s, cam); labels.push(name); a?.dispose();
  });
  document.querySelectorAll('.lb').forEach(e => e.remove()); labels.forEach((t, i) => { const d = document.createElement('div'); d.className = 'lb'; d.textContent = t; d.style.cssText = `position:absolute;left:${i % cols * w + 4}px;top:${(i / cols | 0) * h + 2}px;font:12px sans-serif;color:#fff;text-shadow:0 1px 2px #000`; document.body.append(d); }); return [cols * w, rows * h];
};
for (const k of Object.keys(CLIP)) sat(k);
loadSurfaces(url).then(() => { W.ready = true; });
