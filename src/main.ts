/** Joins everything together: the heartbeat, fingers, saving, sound and the opening. */
import {PERSON} from './data/people';
import './style.css';
import {carve} from './view/carve';
import {BUILD, GAME_NAME, TICK_MS} from './config';
import {Game, HAIRS, type GEvent, type Target} from './sim/game';
import {openMaker} from './maker';
import {exportCode, fixSave, importCode, newSave, type Save} from './sim/state';
import {finishStep, jumpTo} from './sim/debug';
import {Bot} from './sim/bot';
import {MARKS, OBJ, STUN} from './data/things';
import {Scene} from './view/scene';
import {Opening} from './view/opening';
import {Hud, KEYS, esc, type Host, type Settings} from './view/hud';
import {item as itemOf} from './data/items';
import {onDevice} from './save';
import {Accounts} from './account';
import {BADGES} from './data/badges'; import {BOOK} from './data/books'; import {lookDecor, lookPerson} from './data/looks';
import {arrival, farewell, landing as bounce} from './view/shows';
import {fightingLevel, levelForXp} from './sim/xp';
import {pic, warmUp} from './view/pictures';
import {loadSurfaces} from './view/tex';
import {Sound} from './audio/audio'; import {STUFF} from './audio/noises'; import {NAMES} from './audio/tunes';
const KEY = 'thornwake.save', $ = (id: string) => document.getElementById(id)!, store = onDevice, accounts = new Accounts(store);
const settings: Settings = {music: .6, sfx: .8, nature: .5, lefty: false, gfx: 'auto', large: false, trail: true, roofs: 'near', chat: true, ...JSON.parse(store.get('thornwake.settings') || '{}')};
document.title = GAME_NAME; carve();
const stage = $('stage'), canvas = $('view') as HTMLCanvasElement, game = new Game(), view = new Scene(canvas, game), opening = new Opening(), sound = new Sound();
sound.vol = settings; let mode: 'title'|'fall'|'play' = 'title', speed = 1, acc = 0, robot: Generator<void> | null = null, turned = false, slow = 0, /** speed before the picture was last made simpler */ was = 0, capped = false, frames = 0, since = 0, warned = false, black: HTMLElement | null = null; const cards: (() => void)[] = [];

// ------------------------------------------------------------ saving
function save() { if (!game.s.made) return; game.s.build = BUILD; if (!store.set(KEY + accounts.slot, JSON.stringify(game.s)) && !warned) { warned = true; game.say('This phone will not let me save here. Use the save code in Settings.', 'warn'); } }
function read(k = KEY + accounts.slot): Save | null { try { const t = store.get(k); return t ? fixSave(JSON.parse(t)) : null; } catch { return null; } }
function load(s: Save) { game.restore(s); hud.logs = []; hud.areaId = ''; hud.shut(); hud.dialogue(); cards.length = 0; hud.fresh.clear(); }
const host: Host = {settings, apply() { store.set('thornwake.settings', JSON.stringify(settings)); view.guide = settings.trail; view.bare = settings.roofs === 'never'; sound.volumes(settings); if (settings.gfx !== 'auto') view.quality(settings.gfx === 'low'); else if (view.low || view.ratio < 1) view.quality(false); slow = was = 0; capped = false; resize(); }, exportCode: () => exportCode(game.s), importCode(c) { const s = importCode(c); load(s); play(); save(); }, tune(id) { if (id) { sound.pin = sound.pin === id ? '' : id; music(); } return sound.pin; }, newGame() { store.set(KEY + accounts.slot + '.old', JSON.stringify(game.s)); load(newSave()); fall(); }, who: () => accounts.who, leave() { save(); title(); }, speed(n) { speed = view.speed = n; }, robot() { robot = robot ? null : new Bot(game).everything(); game.say(robot ? 'The robot takes over. Tap this again to stop it.' : 'You are back in control.', 'good'); }, jump(q) { if (q === '+') finishStep(game); else { jumpTo(game, q); hud.close(); } }, buzz(s) { sound.fx(s); }, replaceGame() {}};
host.voice = (id, n, mood) => { const l: any = id === 'me' ? game.s.look : PERSON[id]?.look; if (!l) return; let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 97; sound.say((l.k < .75 ? 2.05 : l.sex === 'f' ? 1.42 : .92) * (.88 + h / 97 * .26) * (l.build === 'heavy' ? .9 : l.build === 'slim' ? 1.06 : 1), n, mood); };
const hud = new Hud($('hud'), game, view, host);
hud.toStage = (x, y) => turned ? {x: y, y: innerWidth - x} : {x, y};

// ------------------------------------------------------------ screen size; a phone held upright gets the picture turned round
function resize() {
  const w = innerWidth, h = innerHeight; turned = h > w && matchMedia('(pointer:coarse)').matches; const W = turned ? h : w, H = turned ? w : h; stage.classList.toggle('turned', turned); Object.assign(stage.style, {width: W + 'px', height: H + 'px', transform: turned ? `translateX(${w}px) rotate(90deg)` : ''}); view.size(W, H); hud.size(W, H);
}
addEventListener('resize', resize); addEventListener('orientationchange', () => setTimeout(resize, 250)); document.addEventListener('focusout', () => setTimeout(() => { scrollTo(0, 0); resize(); }, 60));

// ------------------------------------------------------------ fingers
interface Finger { x: number; y: number; sx: number; sy: number; at: number; moved: boolean; dead: boolean; hold: number }
const fingers = new Map<number, Finger>(); let pinch = 0, turnedBy = 0;
canvas.addEventListener('pointerdown', e => {
  if (e.button === 2) { sound.start(); if (mode === 'play') { const p = hud.toStage(e.clientX, e.clientY); hud.closeMenu(); options(p.x, p.y); hud.armed = true; } return; }
  sound.start(); if (mode !== 'play') return; const p = hud.toStage(e.clientX, e.clientY), f: Finger = {...p, sx: p.x, sy: p.y, at: performance.now(), moved: false, dead: false, hold: 0}; fingers.set(e.pointerId, f); pinch = 0; try { canvas.setPointerCapture(e.pointerId); } catch { /* fine */ }
  if (document.getElementById('menu')) { hud.closeMenu(); f.dead = true; return; } f.hold = window.setTimeout(() => { f.hold = window.setTimeout(() => { /* a second look: after a hiccup the finger may already be up */ if (!f.moved && !f.dead && fingers.get(e.pointerId) === f) { f.dead = true; options(p.x, p.y); } }, 20); }, 380);
});
canvas.addEventListener('pointermove', e => {
  const f = fingers.get(e.pointerId); if (!f) return; const p = hud.toStage(e.clientX, e.clientY), dx = p.x - f.x, dy = p.y - f.y;
  // a thumb always slides a little: only a real slide turns the camera, a quick jab is still a tap
  if (!f.moved) { const d = Math.hypot(p.x - f.sx, p.y - f.sy); if (d < (performance.now() - f.at < 160 ? 24 : 14)) return; f.moved = true; clearTimeout(f.hold); f.x = p.x; f.y = p.y; return; } if (f.dead) return; f.x = p.x; f.y = p.y; if (making) { game.me.face += dx * .012; return; }
  if (fingers.size > 1) { const [a, b] = [...fingers.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch) zoom(pinch / d); pinch = d; return; }
  view.letGo(); view.homing = false; view.yaw -= dx * .0085; view.pitch = Math.max(.3, Math.min(1.3, view.pitch + dy * .005)); turnedBy += Math.abs(dx); if (turnedBy > 60) { turnedBy = 0; game.sig('camera'); }
});
const zoom = (k: number) => { view.dist = Math.max(6.5, Math.min(22, view.dist * k)); };
const lift = (e: PointerEvent) => { sound.start(); const f = fingers.get(e.pointerId); fingers.delete(e.pointerId); pinch = 0; if (!f) return; clearTimeout(f.hold); if (f.moved || f.dead || e.type === 'pointercancel' || mode !== 'play') return; tap(f.sx, f.sy); };
canvas.addEventListener('pointerup', lift); canvas.addEventListener('pointercancel', lift); canvas.addEventListener('contextmenu', e => e.preventDefault()); canvas.addEventListener('wheel', e => { e.preventDefault(); if (mode === 'play') zoom(e.deltaY > 0 ? 1.08 : .93); }, {passive: false});
for (const n of ['gesturestart', 'dblclick', 'touchmove']) document.addEventListener(n, e => { if (n !== 'touchmove' || !(e.target as HTMLElement).closest?.('.body,.card,input')) e.preventDefault(); }, {passive: false});
// panels scroll by hand when the picture is turned round, because the phone's own scrolling goes the wrong way
let drag: {el: HTMLElement; y: number; go: boolean} | null = null; const hudEl = $('hud'); hudEl.addEventListener('pointerdown', e => { sound.start(); const el = turned && (e.target as HTMLElement).closest('.body,.card') as HTMLElement; drag = el ? {el, y: hud.toStage(e.clientX, e.clientY).y, go: false} : null; }); hudEl.addEventListener('pointermove', e => { if (!drag) return; const y = hud.toStage(e.clientX, e.clientY).y; if (drag.go || Math.abs(y - drag.y) > 13) { drag.go = true; drag.el.scrollTop -= (y - drag.y) / hud.k; drag.y = y; } });
/** the obvious thing to do */
function tap(x: number, y: number) {
  if (making) return; if (game.dlg) { game.walkAway(); pump(); if (making || game.dlg) return; } const house = view.houseAt(x, y), p = view.picks(x, y)[0] as any; if (hud.tab) hud.close(); if (p?.target.k === 'pal') { game.petPal(); hud.spot(x, y, 'Say hello to ' + p.name, true); sound.fx('tap'); pump(); return; }
  if (p?.target.k === 'pet' && !(house && !view.roofs.some(q => q.b === house && q.off))) { const [a, b] = view.petAt(p.target.id); view.fond = p.target.id; game.act({k: 'tile', x: a, z: b}); hud.spot(x, y, 'Pat ' + p.name, true); sound.fx('tap'); hurry(); return; } view.fond = -1;
  if (p && crowded(x, y)) return;
  if (p && p.target.k !== 'pal' && !(house && p.target.k !== 'npc' && p.target.k !== 'mob')) { const e = p.ent, d = p.target.k === 'obj' ? OBJ[e.def.id] : null, look = !!d && game.wantsLook(e); game.act(p.target as Target, look ? 'look' : 'main'); hud.spot(x, y, p.target.k === 'mob' && e.def.loose ? 'Catch ' + e.def.name : d ? (look ? 'Look over ' : d.kind === 'look' ? 'Look at ' : (d.verb || 'Use') + ' ') + d.name.toLowerCase() : {mob: 'Attack ', npc: game.me.intent?.verb === 'rob' ? 'Pickpocket ' : 'Talk to ', loot: 'Take '}[p.target.k as 'mob'] + (p.target.k === 'mob' ? e.def.name : p.name), true); sound.fx('tap'); hurry(); return; }
  const t = house ? inside(house) : view.tileAt(x, y); if (!t) return; walk(t, x, y);
}
/** two people, or a person and their stall, right under one finger: ask which, instead of guessing */
function crowded(x: number, y: number) {
  if (game.me.fight || game.lesson() < 99) return false; const [a, b] = view.picks(x, y) as any[]; if (!b || a.d < .24 || b.d - a.d > .09 || game.me.last?.id === a.target.id && game.me.last!.until > game.s.ticks) return false; const k = [a, b].map(p => p.target.k + (p.target.k === 'obj' ? (p.ent.def.steal || p.ent.def.shop || p.ent.def.station ? '+' : '') : '')).sort().join(); if (!/^(npc,npc|npc,obj\+)$/.test(k)) return false;
  const label = (p: any) => p.target.k === 'npc' ? 'Talk to ' + p.name : (p.ent.def.verb || 'Use') + ' ' + p.name.toLowerCase(); hud.menu('Which one?', [a, b].map(p => ({label: label(p), go: () => { game.act(p.target as Target, 'main'); sound.fx('tap'); hurry(); }})), x / hud.k, y / hud.k); sound.fx('open'); return true;
}
function walk(t: [number, number], x: number, y: number) { game.act({k: 'tile', x: t[0], z: t[1]}); if (x >= 0) hud.spot(x, y, '', false); sound.fx('tap'); hurry(); }
/** If you are standing still, a tap starts the next beat at once instead of waiting for it. */
let beatAt = 0, hurried = 0;
function hurry() { const now = performance.now(), m = game.me; pump(); if (speed === 1) view.aimed(); if (speed === 1 && !m.fight && (!/walk|run/.test(m.act) || now - beatAt > TICK_MS * .5) && now - hurried > TICK_MS) { hurried = now; acc = Math.max(acc, TICK_MS - Math.max(0, 90 - (now - beatAt))); } }
hud.goto = (x, z) => { if (making) return; if (game.dlg) { game.walkAway(); pump(); if (making || game.dlg) return; } walk([Math.max(0, Math.min(game.world.w - 1, x)), Math.max(0, Math.min(game.world.h - 1, z))], -1, -1); };
const inside = (b: any): [number, number] => { const [x, z] = b.door; const s: [number, number] = z >= b.z + b.d - 1 ? [x, z - 1] : z <= b.z ? [x, z + 1] : x <= b.x ? [x + 1, z] : [x - 1, z]; return game.world.free(...s) ? s : [x, z]; };
// ------------------------------------------------------------ mouse and keyboard, for playing on a computer
const held = new Set<string>(); let hoverAt = 0;
canvas.addEventListener('mousemove', e => {
  const now = performance.now(), h = hud.$.hover; if (mode !== 'play' || making || e.buttons || !matchMedia('(hover:hover)').matches) { h.style.display = 'none'; return; } if (now - hoverAt < 60) return; hoverAt = now; const p = hud.toStage(e.clientX, e.clientY), q = view.picks(p.x, p.y)[0], d = q?.target.k === 'obj' ? OBJ[q.ent.def.id] : null, house = view.houseAt(p.x, p.y);
  const t = game.dlg ? '' : q && !(house && d) ? (d ? (d.kind === 'look' ? 'Look at ' : (d.verb || 'Use') + ' ') + d.name.toLowerCase() : ({mob: 'Attack ', npc: 'Talk to ', loot: 'Take '} as any)[q.target.k] + q.name) : house ? 'Go inside' : ''; h.textContent = t; h.style.display = t ? 'block' : 'none'; h.style.left = p.x / hud.k + 14 + 'px'; h.style.top = p.y / hud.k + 12 + 'px'; canvas.style.cursor = t ? 'pointer' : 'default';
}); canvas.addEventListener('mouseleave', () => hud.$.hover.style.display = 'none');
addEventListener('keydown', e => {
  if (/INPUT|TEXTAREA/.test((e.target as HTMLElement).tagName) || mode !== 'play' || making || e.ctrlKey || e.metaKey) return; const k = e.key.toLowerCase(), d = game.dlg; held.add(k); if (e.repeat) return;
  if (d) { const c = d.i === d.lines.length - 1 && d.choices?.length; if (c && +k >= 1 && +k <= c) { game.choose(+k - 1); pump(); } else if (/^( |enter)$/.test(k) && !c) { game.next(); pump(); e.preventDefault(); } else if (k === 'escape') { if (c) game.closeDlg(); else game.skipDlg(); pump(); } return; }
  const t = Object.keys(KEYS).find(t => KEYS[t] === k); if (t) { hud.open(t); e.preventDefault(); } else if (k === 'escape') { if (document.getElementById('menu')) hud.closeMenu(); else if (hud.tab) hud.close(); else hud.shut(); } else if (k === 'n') hud.act('north', canvas);
});
addEventListener('keyup', e => held.delete(e.key.toLowerCase())); addEventListener('blur', () => held.clear());
/** arrow keys or WASD turn and tilt the view; plus and minus zoom */
function keys(dt: number) { if (!held.size || making) return; const on = (...k: string[]) => k.some(q => held.has(q)) ? 1 : 0, x = on('arrowright', 'd') - on('arrowleft', 'a'), y = on('arrowdown', 's') - on('arrowup', 'w'), z = on('-', '_') - on('+', '='); if (x) { view.homing = false; view.yaw += x * dt * 2.2; turnedBy += dt * 160; if (turnedBy > 60) { turnedBy = 0; game.sig('camera'); } } if (y) view.pitch = Math.max(.3, Math.min(1.3, view.pitch - y * dt * 1.1)); if (z) zoom(1 + z * dt * 1.4); }

/** hold a finger down: everything you could do */
function options(x: number, y: number) {
  if (making || game.dlg) return; const rows: {label: string; go: () => void; next?: () => void}[] = [], add = (label: string, t: Target, verb = 'main') => rows.push({label, go: () => { game.act(t, verb); sound.fx('tap'); hurry(); }, next: game.me.intent ? () => { game.act(t, verb, true); game.say('Next: ' + label + '.'); } : undefined}); let title = '';
  for (const p of view.picks(x, y).slice(0, 3)) { const e = p.ent; title ||= p.name; if (p.target.k === 'pal') { rows.push({label: 'Say hello to ' + p.name, go: () => game.petPal()}, {label: 'Send ' + p.name + ' home', go: () => game.callPal('')}); continue; } if (p.target.k === 'pet') { const i = p.target.id; rows.push({label: 'Pat ' + p.name, go: () => { const [a, b] = view.petAt(i); view.fond = i; game.act({k: 'tile', x: a, z: b}); }}); continue; } if (p.target.k === 'mob') { add(e.def.loose ? `Catch ${e.def.name}` : `Attack ${e.def.name} (level ${e.def.level})`, p.target); rows.push({label: 'Look at ' + e.def.name, go: () => { const text = game.glance(e.def); game.say(text, 'look'); game.emit('look', {name: p.name, text}); }}); } else if (p.target.k === 'npc') { add('Talk to ' + p.name, p.target); if (e.p.shop) add('Trade with ' + p.name, p.target, 'trade'); if (e.p.mark) { const m = MARKS[e.p.mark]; add(`Pickpocket ${p.name}${game.lvl('thieving') < m.level ? ` (needs level ${m.level})` : ''}`, p.target, 'rob'); } const text = lookPerson(e.p.id, e.p.role); rows.push({label: 'Look at ' + p.name, go: () => { game.say(p.name + ': ' + text, 'look'); game.emit('look', {name: p.name, text}); }}); } else if (p.target.k === 'loot') add('Pick up ' + p.name, p.target); else if (e.def.id === 'book') { const b = BOOK[e.id.slice(5)]; add(`Read “${b.title}”`, p.target); } else { const d = OBJ[e.def.id]; if (d.kind !== 'look') add(`${d.verb || 'Use'} ${d.name.toLowerCase()}${d.skill && game.lvl(d.skill) < (d.level || 0) ? ` (needs level ${d.level})` : ''}`, p.target); if (d.steal) add(`Steal from ${d.name.toLowerCase()}${game.lvl('thieving') < d.steal.level ? ` (needs level ${d.steal.level})` : ''}`, p.target, 'steal'); add('Look over ' + d.name.toLowerCase(), p.target, 'look'); } }
  const house = view.houseAt(x, y), t = view.tileAt(x, y); const thing = !house && t && lookDecor(game.world, t[0], t[1], game.world.buildingAt(t[0], t[1])); if (thing) { title ||= thing.name; rows.push({label: 'Look at ' + thing.name.toLowerCase(), go: () => { game.say(thing.text, 'look'); game.emit('look', thing); }}); } if (house) { const [a, b] = inside(house); add('Go inside', {k: 'tile', x: a, z: b}); } if (t && game.world.inside(t[0], t[1]) && game.world.free(t[0], t[1])) add('Walk here', {k: 'tile', x: t[0], z: t[1]}); if (game.me.intent) rows.push({label: 'Stop', go: () => game.stop()}); if (rows.length) hud.menu(title || 'Here', rows, x / hud.k, y / hud.k);
}

// ------------------------------------------------------------ things that happen
function on(e: GEvent) {
  const mob = e.uid !== undefined ? view.mobs.get(e.uid) : undefined, mp = mob?.root.position, me = view.me?.root.position;
  switch (e.t) {
    case 'sound': if (!/^(chop|mine|smith)$/.test(e.s) || view.me?.act !== e.s && game.me.act !== e.s) sound.fx(e.s); break; case 'map': view.load(); hud.makeMap(); hud.bars.forEach(b => b.remove()); hud.bars.clear(); music(); break; case 'flags': view.refresh(); break; case 'node': view.refresh(e.id); break; case 'gear': view.sync(); break;
    case 'gain': if (me && game.me.act !== 'idle') { const c = {chop: ['#c9a26a', '#7fa648'], mine: ['#a49b90', '#d8d2c6'], fish: ['#bfe6ee', '#ffffff'], pick: ['#7fa648', '#b3c95a']}[game.me.act]; if (game.me.act === 'fish') view.gesture('reel', 1.15); if (c) view.burst(me.x + Math.sin(game.me.face) * .8, me.y + .9, me.z + Math.cos(game.me.face) * .8, c, 9); } break;
    case 'spark': view.burst(e.x, view.h(e.x, e.z) + 1, e.z, ['#ffd24a', '#ff8a3a'], 9); view.flare(e.x, view.h(e.x, e.z) + 1, e.z, '#ffd68a', 1); break; case 'shot': { const t = view.shot(e.kind, e.from, e.to, e.c, e.uid >= 0 ? .28 : .12); if (e.uid >= 0) { landing = t; if (/gust|needle|hail|thunder/.test(e.kind)) later(t, () => sound.fx('z_' + e.kind)); } else if (!e.own) mine = t; break; } case 'aura': if (me) view.aura(me.x, me.z, e.c); break;
    case 'hit': { // the blow is shown when the weapon arrives, not when the rules decide it
      const wait = e.style === 'melee' ? .27 : landing || .3; landing = 0; blow = wait; if (mob) later(wait, () => { const p = mob.root.position; if (e.n) { view.knock(mob, e.top ? 1.6 : 1); view.burst(p.x, p.y + mob.hgt * .55, p.z, e.top ? ['#fff3d0', '#ffd24a', '#ff8a3a'] : ['#fff3d0', '#e0583c'], e.top ? 12 : 6, e.top ? 2.6 : 1.7); view.flare(p.x, p.y + mob.hgt * .55, p.z, e.top ? '#ffd24a' : '#ffe6c0', e.top ? 1.5 : .85); if (e.top) view.quake = Math.max(view.quake, .12); } if (e.n) sound.strike(e.style === 'magic' ? 'staff' : e.style === 'ranged' ? 'bow' : game.arm(), STUFF[kindOf(mob)] || 'fur', e.top); else sound.fx('miss'); if (e.n) sound.beast(kindOf(mob), 'hurt', .8); hud.event(e); }); return; }
    case 'ouch': { const wait = mine || .2; mine = 0; later(wait, () => { if (!e.n) view.parry(view.me); if (e.n) { view.knock(view.me, .7); if (e.n > 5) view.quake = .3; } sound.fx(e.n ? 'ouch' : 'block'); hud.event(e); }); return; }
    case 'die': if (mob && mp) { mob.spin = 1; mob.late = blow; later(blow + .05, () => { sound.fx('die'); sound.beast(kindOf(mob), 'die', 1.1); }); later(blow + .55, () => { view.burst(mp.x, mp.y + .3, mp.z, ['#e8dcc0', '#c9a26a', '#ffffff'], 12, 1.8); view.flare(mp.x, mp.y + .3, mp.z, '#fff0c8', 1.2); }); } break;
    case 'starfall': view.meteor(e.x, e.z); sound.fx('starfall'); break; case 'quirk': case 'dodge': later(e.t === 'quirk' ? blow || .27 : .05, () => { hud.event(e); if (e.t === 'dodge') sound.fx('get'); }); return; case 'phase': view.quake = .4; if (mp) { view.flare(mp.x, mp.y + 2, mp.z, '#b48cff', 4); view.aura(mp.x, mp.z, '#b48cff'); } break; case 'lore': sound.fx('note'); break; case 'pal': sound.fx('rare'); if (me) view.fireworks(me.x, me.z, 3); save(); break; case 'feat': sound.fx('badge', 4); break; case 'petted': sound.fx('pet'); break; case 'patted': { const q = view.pets[e.id]; if (q) { sound.fx(q.a.kind); view.hearts(q.a.root.position); } break; } case 'happen': view.poof(e.x, e.z); sound.fx('pick'); break; case 'slipped': { const b = game.mobs.find(b => b.uid === e.uid); if (b) view.poof(b.x, b.z); hud.event({t: 'dodge', text: 'Missed!'} as any); return; } case 'bubble': if (e.late) { const {late, ...rest} = e; later(late, () => hud.event(rest as any)); return; } break; case 'flow': if (e.n && me) view.flare(me.x + Math.sin(game.me.face) * .7, me.y + 1.1, me.z + Math.cos(game.me.face) * .7, '#ffe07a', 1.1 + e.n * .15); break;
    case 'windup': sound.fx('windup'); break; case 'mirror': remake(); return; case 'astray': sound.fx('miss'); break; case 'badge': sound.fx('badge', game.s.badges.length); break;
    case 'robbed': if (me) view.burst(me.x + Math.sin(game.me.face) * .5, me.y + 1.1, me.z + Math.cos(game.me.face) * .5, ['#ffd86a', '#fff0b0'], 7, 1.6); break;
    case 'stun': if (!e.seen) { later(.12, () => { view.knock(view.me, .9); view.dizzy(STUN * TICK_MS / 1000); view.quake = Math.max(view.quake, .16); sound.fx('ouch'); }); } else sound.fx('windup'); break;
    case 'cuff': { const a = view.npcs.get(e.id); if (a) { view.slash(a, '#ffffff'); later(.25, () => { view.knock(view.me, .8); view.quake = Math.max(view.quake, .12); }); } break; } case 'slam': view.quake = .45; for (const [x, z] of e.tiles) view.burst(x, view.h(x, z) + .1, z, ['#ffb04a', '#8a6a4a'], 3, 2.6); break; case 'level': sound.fx('level', Object.keys(game.s.xp).indexOf(e.skill)); if (me) { view.gesture('cheer', 1.6); view.cheer(me.x, me.z); view.fireworks(me.x, me.z, e.level % 5 ? 3 : 6); } save(); break; case 'rare': sound.fx('rare'); break;
    case 'death': view.linger('die', 1.55, () => { sound.fx('death'); blackout(`<div class="fallen"><i></i>${pic('sp-home')}<h2>You have fallen</h2><p>${esc(e.by)} got the better of you.</p><p class="q1">The Lantern Stone calls you back${e.loss || e.goods ? `. ${[e.loss ? e.loss + (e.loss === 1 ? ' coin' : ' coins') : '', e.goods ? 'what you had gathered' : ''].filter(Boolean).join(' and ')} ${e.loss && e.goods || e.loss > 1 ? 'are' : 'is'} lying where you fell` : ''}.</p><small>${e.loss || e.goods ? 'Go back within 15 minutes and it is all yours again.' + (e.before ? ' The last bundle is gone, though.' : '') : 'Nothing lost but the argument.'}</small></div>`, 3400); }); save(); break; case 'teleport': if (e.soft) break; if (e.ladder) view.linger('climb', .55, () => flash(650)); else { sound.fx('whoosh'); view.swirl(); view.linger('vanish', 1.05, () => { flash(900, '#dfeaff'); view.swirl(); }); } break;
    case 'eat': view.gesture('eat', .8, /broth|duskwine|ale$|tea$|milk|water|brew|soup/.test(e.id) ? 'mug' : /pear/.test(e.id) ? 'pearbit' : /pie|cake|tart/.test(e.id) ? 'slab' : itemOf(e.id).shape === 'cooked' ? 'forked' : 'bite'); break; case 'arrived': cards.push(() => setTimeout(() => { if (!game.dlg && mode === 'play' && !robot && !game.me.intent && !game.me.path.length) game.act({k: 'npc', id: 'posy'}); }, 1600)); save(); break; case 'questdone': if (e.id === 'cradle') { if (!robot) goodbye(); break; } sound.fx('quest'); cards.push(() => hud.questCard(e.id)); save(); break; case 'finished': cards.push(() => { sound.fx('quest'); hud.endCard(); }); break; case 'step': sound.fx('get'); save(); break; case 'queststart': sound.fx('quest'); save(); break; case 'area': music(); break;
  } hud.event(e);
}
/** seconds until your shot lands, until theirs lands, and until the blow just struck is seen */
let landing = 0, mine = 0, blow = 0; const later = (s: number, f: () => void) => { setTimeout(() => { if (mode === 'play' && !making) f(); }, s * 1000 / speed); };
view.onStroke = w => sound.fx(w);
let struck = -1;
const kindOf = (a: any) => String(a?.kind || '').replace(/^loose_/, '');
/** the noises round you: fires, clocks, hens, and whatever has just noticed you. Once a beat */
const roused = new Set<number>(); let steady: {of: any; at: [string, number, number][]} = {of: null, at: []};
const FIRES = /^(hearth|range|furnace|cauldron)$/;
function around() {
  const me = game.me, w = game.world, p = w.plan, room = w.buildingAt(me.x, me.z), deep = w.under(me.x, me.z); if (!sound.awake) return;
  if (steady.of !== p) { roused.clear(); steady = {of: p, at: []}; for (const o of w.objs) if (FIRES.test(o.def.id)) steady.at.push([o.def.id === 'cauldron' ? 'pot' : 'fire', o.x, o.z]); for (const d of p.decor) { const k = /^(fireplace|stove)$/.test(d.m) ? 'fire' : /^clock/.test(d.m) ? 'clock' : d.m === 'beehive' ? 'bees' : d.m === 'windhorn' ? 'ear' : ''; if (k) steady.at.push([k, d.x, d.z]); } }
  /* left and right are as you see them, not as the map has them */ const side = (x: number, z: number) => { const a = view.yaw, dx = x - me.x, dz = z - me.z; return (dx * Math.cos(a) - dz * Math.sin(a)) / 7; };
  const best: Record<string, [number, number, number]> = {}; for (const [k, x, z] of steady.at) { const d = Math.hypot(x - me.x, z - me.z); if (d > 6.5 || k === 'ear' && !sound.night || k === 'bees' && sound.night || w.buildingAt(x, z) !== room) continue; if (!best[k] || d < best[k][0]) best[k] = [d, x, z]; }
  for (const k in best) { const [d, x, z] = best[k]; sound.near(k, (1 - d / 7) ** 1.5, side(x, z)); }
  if (!room && !deep && !sound.night) view.pets.forEach(q => { const o = q.a.root.position, d = Math.hypot(o.x - me.x, o.z - me.z); if (q.a.root.visible && d < 9 && Math.random() < .035) sound.beast(q.a.kind, 'idle', .9 * (1 - d / 10), side(o.x, o.z)); });
  for (const m of game.mobs) { if (m.dead || m.hidden) { roused.delete(m.uid); continue; } const d = Math.hypot(m.x - me.x, m.z - me.z); if (d > 9 || w.under(m.x, m.z) !== deep) continue; const k = kindOf(view.mobs.get(m.uid)); if (m.on && !roused.has(m.uid)) { roused.add(m.uid); sound.beast(k, 'idle', 1.3, side(m.x, m.z)); } else { if (!m.on) roused.delete(m.uid); if (Math.random() < .03) sound.beast(k, 'idle', .8 * (1 - d / 10), side(m.x, m.z)); } }
}
/** a foot comes down. What it sounds like depends on what is under it */
const UNDER: Record<number, string> = {2: 'dirt', 3: 'stone', 4: 'wood', 5: 'straw', 6: 'stone', 7: 'dirt', 10: 'straw', 11: 'wood', 12: 'gravel', 13: 'stone', 14: 'stone', 15: 'stone', 16: 'dirt'};
let foot = 0; function feet() { const a = view.me; if (!a) return; if (a.act !== 'run' && a.act !== 'walk') { foot = -1; return; } const run = a.act === 'run', n = Math.floor(a.dist / ((run ? 2.05 : 1.36) * (a.big || 1)) * 2 + .1); if (n === foot) return; const first = foot < 0; foot = n; if (!first) sound.foot(UNDER[game.world.ground[Math.round(a.root.position.z) * game.world.w + Math.round(a.root.position.x)]] || 'grass', run); }
sound.heard = id => { if (mode !== 'play' || game.s.tunes[id] || !NAMES.some(n => n[0] === id)) return; game.s.tunes[id] = game.s.ticks || 1; hud.fresh.add('quests'); game.say(`New tune: “${NAMES.find(n => n[0] === id)![1]}”. It is in your Book of Finds.`, 'good'); };
function music() { const o = Math.floor(game.hour()); if (o !== struck) { if (struck >= 0 && mode === 'play' && game.s.map !== 'cradle') sound.hour(o); struck = o; } sound.night = game.s.map !== 'cradle' && (game.hour() > 20.5 || game.hour() < 5); if (mode !== 'play') return sound.play('sky'); const boss = game.mobs.some(m => m.def.boss && m.on && !m.dead); sound.play(boss ? 'boss' : hud.areaId || (game.s.map === 'cradle' ? 'cradle' : 'town')); }
function flash(ms = 900, c = '#070c16') { const f = $('flash'); f.style.background = c; f.style.transition = 'none'; f.style.opacity = '1'; requestAnimationFrame(() => requestAnimationFrame(() => { f.style.transition = `opacity ${ms}ms`; f.style.opacity = '0'; })); }
function blackout(html: string, ms: number) { black?.remove(); const d = black = document.createElement('div'); d.className = 'over'; d.style.cssText = 'background:radial-gradient(#2a1420,#07060c 75%);text-align:center;font-size:20px;transition:opacity .5s'; d.innerHTML = `<div>${html}</div>`; hudEl.append(d); setTimeout(() => d.style.opacity = '0', ms); setTimeout(() => d.remove(), ms + 500); }

// ------------------------------------------------------------ the opening
const NOTE = 'Accounts live on this phone only for now. Nothing is sent anywhere. Pick a password you use nowhere else.';
const words = (e: HTMLElement | null, t: string) => { if (e) { e.textContent = t; e.classList.toggle('bad', !!t); } };
/** the front door: log in, make an account, or play without one */
function title(room: 'door'|'login'|'join'|'lobby' = 'door') {
  if (mode !== 'title') { mode = 'title'; opening.falling = false; opening.t = 0; } view.show = null; hudEl.classList.add('quiet'); document.querySelectorAll('.over,#cap,#talk').forEach(e => e.remove()); music(); if (room === 'door') accounts.logout();
  const s = read(), cur = !!s && s.build === BUILD, d = document.createElement('div'), X = hud.extra; d.id = 'title'; d.className = 'over at-' + room; let sure = false;
  const field = (id: string, n: string, type: string, auto: string, v = '') => `<label>${n}<input id="${id}" type="${type}" ${type === 'email' ? 'inputmode="email"' : ''} autocomplete="${auto}" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="120" value="${esc(v)}"></label>`;
  const about = (q: Save) => `<b>${esc(q.name)}</b><span>Fighting Level ${fightingLevel(Object.fromEntries(Object.entries(q.xp).map(([k, v]) => [k, levelForXp(v)])) as any)} · ${q.map === 'cradle' ? 'The Cradle' : 'Stillwind'} · ${Math.max(1, Math.round(q.ticks * TICK_MS / 60000))} min played</span>`;
  const side = room === 'door' ? `<button class="btn big" data-a="room:login">Log in</button><button class="btn big blue" data-a="room:join">Create an account</button><div class="or"><span>or</span></div><button class="btn plain" data-a="guest">${cur ? `Carry on as ${esc(s!.name)}` : 'Play without an account'}</button>${s && !cur ? '<button class="btn plain" data-a="go">Continue old save</button>' : ''}`
    : room === 'login' ? `<h2>Log in</h2>${field('em', 'Email', 'email', 'username', accounts.last)}${field('pw', 'Password', 'password', 'current-password')}<p id="oops"></p><div class="pair"><button type="button" class="btn plain" data-a="room:door">Back</button><button type="button" class="btn big" data-a="enter">Log in</button></div><button type="button" class="link" data-a="forgot">Forgotten your password?</button>`
    : room === 'join' ? `<h2>Create an account</h2>${field('em', 'Email', 'email', 'username')}<div class="pair">${field('pw', 'Password', 'password', 'new-password')}${field('pw2', 'Password again', 'password', 'new-password')}</div><p id="oops"></p><div class="pair"><button type="button" class="btn plain" data-a="room:door">Back</button><button type="button" class="btn big" data-a="enter">Create</button></div><p class="fine">${NOTE}</p>`
    : `<small>${accounts.who ? esc(accounts.who) : 'Playing without an account'}</small>${cur ? `<div class="hero">${about(s!)}</div><button class="btn big" data-a="go">Play</button><button class="btn plain" data-a="begin">New game</button>` : `<div class="hero"><b>Nobody yet</b><span>You are about to fall out of the sky.</span></div><button class="btn big" data-a="begin">Begin</button>${s ? '<button class="btn plain" data-a="go">Continue old save</button>' : ''}`}<button class="link" data-a="room:door">${accounts.who ? 'Log out' : 'Back'}</button>`;
  d.innerHTML = `<div class="logo"><h1 aria-label="${GAME_NAME}">${GAME_NAME}</h1></div><form class="door stone" novalidate>${side}</form>`; hudEl.append(d); const oops = () => document.getElementById('oops'), val = (id: string) => (document.getElementById(id) as HTMLInputElement | null)?.value || ''; let busy = false;
  X.room = el => { sound.fx('tap'); title(el.dataset.a!.split(':')[1] as 'door'); }; X.guest = () => { accounts.logout(); if (cur) title('lobby'); else X.begin(document.body); }; X.forgot = () => words(oops(), 'There is no way to send you a new one: the account is only on this phone. You can make another, or play without one.');
  X.enter = async () => { if (busy) return; if (!accounts.able) return words(oops(), 'Accounts need a secure page, and this one is not. You can still play without one.'); busy = true; words(oops(), ''); d.classList.add('busy'); let no: string; try { no = room === 'login' ? await accounts.login(val('em'), val('pw')) : await accounts.create(val('em'), val('pw'), val('pw2')); } catch { no = 'That did not work. You can still play without an account.'; } busy = false; d.classList.remove('busy'); if (!d.isConnected) return; if (no) { sound.fx('miss'); return words(oops(), no); } (document.activeElement as HTMLElement)?.blur?.(); sound.fx('get'); title('lobby'); };
  X.go = () => { load(s!); play(); }; X.begin = el => { if (cur && !sure) { sure = true; el.textContent = 'Start again from nothing?'; return; } if (s) store.set(KEY + accounts.slot + '.old', JSON.stringify(s)); load(newSave()); fall(); };
  d.querySelector('form')!.onsubmit = e => { e.preventDefault(); if (room === 'login' || room === 'join') X.enter(document.body); }; d.querySelectorAll('input').forEach((i, n, l) => i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); if (l[n + 1]) l[n + 1].focus(); else X.enter(document.body); } });
}
function fall() {
  sound.start(); mode = 'fall'; opening.falling = true; opening.t = 0; document.querySelectorAll('.over').forEach(e => e.remove()); music(); flash(700); sound.fx('whoosh'); const c = document.createElement('div'); c.id = 'cap'; hudEl.append(c); hudEl.classList.add('quiet');
  const say = (t: number, x: string, f = '') => setTimeout(() => { if (mode !== 'fall') return; c.textContent = x; c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; if (f) sound.fx(f); }, t); say(350, 'There is a sky.'); say(2500, 'There is a you.', 'whoosh'); say(4300, 'The two of you are parting ways.'); say(6100, 'There is also a ground.', 'whoosh');
  setTimeout(() => { if (mode !== 'fall') return; c.remove(); wake(); }, 8000);
}
function wake() {
  play(true); hudEl.classList.add('quiet'); const cover = cine(); flash(700, '#ffe2b0'); game.me.face = 0;
  view.show = bounce(view, s => sound.fx(s), () => { cover.remove(); hudEl.classList.remove('quiet'); game.openLines(['hobb: And... four thousand, one hundred and twelve. Off the hay and on to your feet. Very neat. Anything broken?', 'me: Where am I? Who... am I?', 'hobb: You are in the Cradle, and nobody knows. That is question one AND question two. You are doing better than most.', 'hobb: Let us fill in the arrivals book. Take your time over the hair. It is the only bit people remember.'], create); });
}
/** black bars above and below, and nothing to press */
function cine(html = '') { const d = document.createElement('div'); d.className = 'over cine'; d.innerHTML = html; hudEl.append(d); return d; }
/** the last lesson: nine badges on the pedestal, a few words, and off you go without another one */
function goodbye() {
  game.staged = true; hud.close(); hud.hush(); hudEl.classList.add('quiet'); const o = game.world.objs.find(o => o.def.id === 'portal')!, C = {x: o.x + 1, z: o.z + 1}, d = cine(`<div class="nine">${BADGES.map(b => `<div>${pic('badge-' + b.id)}<b>${b.did}</b></div>`).join('')}</div><div class="line"></div>`), line = d.querySelector('.line') as HTMLElement, nine = d.querySelectorAll('.nine>div'); flash(700);
  const LINES: [string, string][] = [['Pim', 'I shall be having the loan back, thank you. You get the leaving kit. It is in a bag. The bag is ours, too.'], ['Hobb', 'The council has watched you closely, and argued, and had lunch.'], ['Maud', 'Nine lessons. Nine badges. We declare you... worthy!'], ['', 'Worthy of what?'], ['Maud', 'That part is on the last page. Which is... being cleaned.'], ['Hobb', 'Mind the drop. Well. You know about drops.']]; let i = -1, timer = 0; const show = view.show = farewell(view, C, {
    badge(n) { nine[n].classList.add('on'); sound.fx('badge', n); if (n === BADGES.length - 1) timer = window.setTimeout(next, 1500); }, sound: s => sound.fx(s),
    light() { line.innerHTML = ''; d.classList.add('bare'); sound.fx('gate'); setTimeout(() => { const f = $('flash').style; f.transition = 'none'; f.background = '#fffdf2'; f.opacity = '0'; void $('flash').offsetWidth; f.transition = 'opacity 1.1s ease-in'; f.opacity = '1'; }, 2150); },
    gone() { d.remove(); game.me.x = C.x; game.me.z = C.z; game.depart(); hudEl.classList.add('quiet'); pump(); view.sync(); hud.areaId = game.world.plan.area(game.me.x, game.me.z).id; const c2 = cine(`<div class="place"><small>The mainland</small><h2>Stillwind</h2></div>`); flash(1500, '#fffdf2'); view.show = arrival(view, () => { c2.remove(); hudEl.classList.remove('quiet'); hud.areaId = ''; hud.tick(); hud.toasts = []; save(); }); },
  }); const next = () => { clearTimeout(timer); if (++i >= LINES.length) { show.go(); return; } const [w, t] = LINES[i]; line.innerHTML = `<p><b>${w || esc(game.s.name)}</b>${t}</p>`; sound.fx('tap'); timer = window.setTimeout(next, 1500 + t.length * 48); }; d.addEventListener('pointerup', () => { if (i >= 0 && i < LINES.length) next(); });
}
let making = false;
function create() {
  making = true; openMaker({hud, view, game, sound, root: hudEl, done() { making = false; game.s.made = true; sound.fx('quest'); const h = game.s.look.hair, hn = HAIRS.find(x => x[0] === h)?.[1] || 'odd', b = game.s.look.style === 'bald'; game.openLines([`hobb: “${game.s.name}.” Good, strong, spellable. Hair: ${b ? 'none' : hn}. Mood: confused.`, 'hobb: You came out of the sky, so you are Starfallen. Everybody was, once. We try not to mention it at parties.', 'hobb: Beyond our wall is the mainland. Nobody leaves without all NINE BADGES, one from each tutor. Collect the lot, and off you go.', 'hobb: But first: legs. Let us see if yours go.'], () => { game.startQuest('cradle'); save(); }); }});
}
/** a mirror, or a save from before the book had so many pages */
function remake() { if (making) return; making = true; game.staged = true; hud.close(); hud.hush(); openMaker({hud, view, game, sound, root: hudEl, again: true, done(kept) { making = game.staged = false; if (kept) { sound.fx('gear'); game.say('Very you.', 'good'); } delete game.s.flags.remake; save(); }}); }
function play(first = false) { mode = 'play'; hud.areaId = first ? 'cradle' : ''; opening.falling = false; document.querySelectorAll('#title,#cap,.over').forEach(e => e.remove()); hudEl.classList.remove('quiet'); making = view.studio = view.hidden = false; view.yaw = 0; view.dist = 11; view.pitch = .66; view.wantShift = 0; view.onTick(); hud.tick(); music(); if (game.s.made && game.s.flags.remake) setTimeout(() => { if (mode === 'play' && !game.dlg && !view.show) remake(); }, 500); }

// ------------------------------------------------------------ the loop
function step() {
  if (robot) { try { if (robot.next().done) robot = null; } catch (e: any) { game.say('Robot: ' + e.message, 'warn'); robot = null; } } if (!making && !view.show) game.tick(); const fight = game.me.fight; if (['shop', 'bank', 'make'].includes(hud.tab) && /walk|run/.test(game.me.act)) hud.close(); beatAt = performance.now(); pump(); view.onTick(); hud.tick(); if (game.s.ticks % 5 === 0 || fight) music(); if (!making && !view.show) around(); if (game.s.ticks % 17 === 0 && !view.show) save();
}
function pump() { for (let i = 0; i < 3 && game.events.length; i++) for (const e of game.events.splice(0)) on(e); if (cards.length && !game.dlg && !hudEl.querySelector('.over')) cards.shift()!(); }
let last = performance.now();
/** when you last touched anything. After twenty quiet seconds the picture is drawn half as often: you will not see it, and the battery will */
let touched = 0; for (const e of ['pointerdown', 'pointermove', 'keydown', 'wheel']) addEventListener(e, () => { touched = performance.now(); }, {capture: true, passive: true});
function frame(now: number) {
  requestAnimationFrame(frame); const rest = mode === 'play' && now - touched > 20000 && game.me.fight === null && !view.show; if (rest) { frames = since = 0; if (now - last < 30) return; } const dt = Math.min(.1, (now - last) / 1000); last = now; if (mode !== 'play') { opening.frame(dt, view.post, view.W, view.H); pump0(); return; }
  acc += dt * 1000 * speed; let n = 0; while (acc >= TICK_MS && n++ < 12) { acc -= TICK_MS; step(); } if (acc > TICK_MS) acc = 0; if (game.events.length) pump(); keys(dt); view.frame(dt); feet(); hud.frame(dt);
  frames++; since += dt; if (since >= 4) { const fps = frames / since; (window as any).__fps = fps; if (settings.gfx === 'auto' && !document.hidden) { if (was && fps < was * 1.12) { /* no quicker, so the phone itself is holding the speed down (low power mode): keep the good picture */ view.quality(false); view.size(view.W, view.H); capped = true; } was = 0; if (fps < 46 && !capped) slow++; else slow = 0; if (slow >= 2) { slow = 0; was = fps; if (view.ratio === 1) { view.ratio = .75; view.size(view.W, view.H); } else if (!view.low) view.quality(true); else was = 0; } } frames = since = 0; }
}
function pump0() { for (const e of game.events.splice(0)) if (e.t === 'map') on(e); }
document.addEventListener('visibilitychange', () => { sound.sleep(document.hidden); if (document.hidden) save(); last = performance.now(); acc = 0; }); addEventListener('pagehide', save);
loadSurfaces(new URL('./view/surfaces.webp', import.meta.url).href).then(() => { resize(); host.apply(); title(); warmUp(); requestAnimationFrame(frame); }); for (const f of ['700 20px Grenze', '500 20px "Alegreya Sans"', '800 20px "Alegreya Sans"']) (document as any).fonts?.load(f); Object.assign(window, {__opening: opening, __item: itemOf, __game: game, __view: view, __hud: hud, __host: host, __sound: sound, __play: play, __load: load, __mode: () => mode, __jump: (q: string) => jumpTo(game, q)});
