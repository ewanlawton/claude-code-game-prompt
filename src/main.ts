/** Joins everything together: the heartbeat, fingers, saving, sound and the opening. */
import './style.css';
import {BUILD, GAME_NAME, TICK_MS} from './config';
import {Game, HAIRS, SKINS, TOPS, type GEvent, type Target} from './sim/game';
import {exportCode, fixSave, importCode, newSave, type Save} from './sim/state';
import {finishStep, jumpTo} from './sim/debug';
import {Bot} from './sim/bot';
import {OBJ} from './data/things';
import {Scene} from './view/scene';
import {Opening} from './view/opening';
import {Hud, esc, type Host, type Settings} from './view/hud';
import {warmUp} from './view/pictures';
import {Sound} from './audio/audio';
const KEY = 'thornwake.save', $ = (id: string) => document.getElementById(id)!;
const store = {get(k: string) { try { return localStorage.getItem(k); } catch { return null; } }, set(k: string, v: string) { try { localStorage.setItem(k, v); return true; } catch { return false; } }};
const settings: Settings = {music: .6, sfx: .8, nature: .5, lefty: false, gfx: 'auto', large: false, ...JSON.parse(store.get('thornwake.settings') || '{}')};
document.title = GAME_NAME;
const stage = $('stage'), canvas = $('view') as HTMLCanvasElement, game = new Game(), view = new Scene(canvas, game), opening = new Opening(), sound = new Sound();
sound.vol = settings; let mode: 'title'|'fall'|'play' = 'title', speed = 1, acc = 0, robot: Generator<void> | null = null, turned = false, slow = 0, frames = 0, since = 0, warned = false, black: HTMLElement | null = null; const cards: (() => void)[] = [];

// ------------------------------------------------------------ saving
function save() { if (!game.s.made) return; game.s.build = BUILD; if (!store.set(KEY, JSON.stringify(game.s)) && !warned) { warned = true; game.say('This phone will not let me save here. Use the save code in Settings.', 'warn'); } }
function read(k = KEY): Save | null { try { const t = store.get(k); return t ? fixSave(JSON.parse(t)) : null; } catch { return null; } }
function load(s: Save) { game.s = s; game.dlg = null; game.tracked = null; game.loot = []; game.events.length = 0; game.enter(s.map, [s.x, s.z]); hud.logs = []; hud.areaId = ''; hud.shut(); hud.dialogue(); cards.length = 0; hud.fresh.clear(); }
const host: Host = {settings, apply() { store.set('thornwake.settings', JSON.stringify(settings)); sound.volumes(settings); if (settings.gfx !== 'auto') view.quality(settings.gfx === 'low'); else if (view.low || view.ratio < 1) view.quality(false); slow = 0; resize(); }, exportCode: () => exportCode(game.s), importCode(c) { const s = importCode(c); load(s); play(); save(); }, newGame() { store.set(KEY + '.old', JSON.stringify(game.s)); load(newSave()); title(true); }, speed(n) { speed = view.speed = n; }, robot() { robot = robot ? null : new Bot(game).everything(); game.say(robot ? 'The robot takes over. Tap this again to stop it.' : 'You are back in control.', 'good'); }, jump(q) { if (q === '+') finishStep(game); else { jumpTo(game, q); hud.close(); } }, buzz(s) { sound.fx(s); }, replaceGame() {}};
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
  sound.start(); if (mode !== 'play') return; const p = hud.toStage(e.clientX, e.clientY), f: Finger = {...p, sx: p.x, sy: p.y, at: performance.now(), moved: false, dead: false, hold: 0}; fingers.set(e.pointerId, f); pinch = 0; try { canvas.setPointerCapture(e.pointerId); } catch { /* fine */ }
  if (document.getElementById('menu')) { hud.closeMenu(); f.dead = true; return; } f.hold = window.setTimeout(() => { if (!f.moved && !f.dead) { f.dead = true; options(p.x, p.y); } }, 400);
});
canvas.addEventListener('pointermove', e => {
  const f = fingers.get(e.pointerId); if (!f) return; const p = hud.toStage(e.clientX, e.clientY), dx = p.x - f.x, dy = p.y - f.y;
  // a thumb always slides a little: only a real slide turns the camera, a quick jab is still a tap
  if (!f.moved) { const d = Math.hypot(p.x - f.sx, p.y - f.sy); if (d < (performance.now() - f.at < 160 ? 24 : 14)) return; f.moved = true; clearTimeout(f.hold); f.x = p.x; f.y = p.y; return; } if (f.dead) return; f.x = p.x; f.y = p.y; if (making) return;
  if (fingers.size > 1) { const [a, b] = [...fingers.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch) zoom(pinch / d); pinch = d; return; }
  view.homing = false; view.yaw -= dx * .0085; view.pitch = Math.max(.3, Math.min(1.3, view.pitch + dy * .005)); turnedBy += Math.abs(dx); if (turnedBy > 60) { turnedBy = 0; game.sig('camera'); }
});
const zoom = (k: number) => { view.dist = Math.max(6.5, Math.min(22, view.dist * k)); };
const lift = (e: PointerEvent) => { sound.start(); const f = fingers.get(e.pointerId); fingers.delete(e.pointerId); pinch = 0; if (!f) return; clearTimeout(f.hold); if (f.moved || f.dead || e.type === 'pointercancel' || mode !== 'play') return; tap(f.sx, f.sy); };
canvas.addEventListener('pointerup', lift); canvas.addEventListener('pointercancel', lift); canvas.addEventListener('contextmenu', e => e.preventDefault()); canvas.addEventListener('wheel', e => { e.preventDefault(); if (mode === 'play') zoom(e.deltaY > 0 ? 1.08 : .93); }, {passive: false});
for (const n of ['gesturestart', 'dblclick', 'touchmove']) document.addEventListener(n, e => { if (n !== 'touchmove' || !(e.target as HTMLElement).closest?.('.body,.card,input')) e.preventDefault(); }, {passive: false});
// panels scroll by hand when the picture is turned round, because the phone's own scrolling goes the wrong way
let drag: {el: HTMLElement; y: number; go: boolean} | null = null; const hudEl = $('hud'); hudEl.addEventListener('pointerdown', e => { sound.start(); const el = turned && (e.target as HTMLElement).closest('.body,.card') as HTMLElement; drag = el ? {el, y: hud.toStage(e.clientX, e.clientY).y, go: false} : null; }); hudEl.addEventListener('pointermove', e => { if (!drag) return; const y = hud.toStage(e.clientX, e.clientY).y; if (drag.go || Math.abs(y - drag.y) > 13) { drag.go = true; drag.el.scrollTop -= (y - drag.y) / hud.k; drag.y = y; } });
/** the obvious thing to do */
function tap(x: number, y: number) {
  if (making) return; if (game.dlg) { if (game.dlg.i < game.dlg.lines.length - 1 || !game.dlg.choices?.length) { game.next(); sound.fx('tap'); pump(); } return; } const house = view.houseAt(x, y), p = view.picks(x, y)[0]; if (hud.tab) hud.close();
  if (p && !(house && p.target.k !== 'npc' && p.target.k !== 'mob')) { const e = p.ent, d = p.target.k === 'obj' ? OBJ[e.def.id] : null; game.act(p.target); hud.spot(x, y, d ? (d.kind === 'look' ? 'Look at ' : (d.verb || 'Use') + ' ') + d.name.toLowerCase() : {mob: 'Attack ', npc: 'Talk to ', loot: 'Take '}[p.target.k as 'mob'] + (p.target.k === 'mob' ? e.def.name : p.name), true); sound.fx('tap'); hurry(); return; }
  const t = house ? inside(house) : view.tileAt(x, y); if (!t) return; walk(t, x, y);
}
function walk(t: [number, number], x: number, y: number) { game.act({k: 'tile', x: t[0], z: t[1]}); if (x >= 0) hud.spot(x, y, '', false); sound.fx('tap'); hurry(); }
/** If you are standing still, a tap starts the next beat at once instead of waiting for it. */
let beatAt = 0, hurried = 0;
function hurry() { const now = performance.now(), m = game.me; pump(); if (speed === 1 && !m.fight && !/walk|run/.test(m.act) && now - hurried > TICK_MS) { hurried = now; acc = Math.max(acc, TICK_MS - Math.max(0, 90 - (now - beatAt))); } }
hud.goto = (x, z) => { if (game.dlg || making) return; walk([Math.max(0, Math.min(game.world.w - 1, x)), Math.max(0, Math.min(game.world.h - 1, z))], -1, -1); };
const inside = (b: any): [number, number] => { const [x, z] = b.door; const s: [number, number] = z >= b.z + b.d - 1 ? [x, z - 1] : z <= b.z ? [x, z + 1] : x <= b.x ? [x + 1, z] : [x - 1, z]; return game.world.free(...s) ? s : [x, z]; };
/** hold a finger down: everything you could do */
function options(x: number, y: number) {
  if (making || game.dlg) return; const rows: {label: string; go: () => void; next?: () => void}[] = [], add = (label: string, t: Target, verb = 'main') => rows.push({label, go: () => { game.act(t, verb); sound.fx('tap'); hurry(); }, next: game.me.intent ? () => { game.act(t, verb, true); game.say('Next: ' + label + '.'); } : undefined}); let title = '';
  for (const p of view.picks(x, y).slice(0, 3)) { const e = p.ent; title ||= p.name; if (p.target.k === 'mob') { add('Attack ' + e.def.name, p.target); rows.push({label: 'Look at ' + e.def.name, go: () => { game.say(e.def.look, 'look'); game.emit('look', {name: p.name, text: e.def.look}); }}); } else if (p.target.k === 'npc') { add('Talk to ' + p.name, p.target); if (e.p.shop) add('Trade with ' + p.name, p.target, 'trade'); } else if (p.target.k === 'loot') add('Pick up ' + p.name, p.target); else { const d = OBJ[e.def.id]; if (d.kind !== 'look') add(`${d.verb || 'Use'} ${d.name.toLowerCase()}`, p.target); add('Look over ' + d.name.toLowerCase(), p.target, 'look'); } }
  const house = view.houseAt(x, y), t = view.tileAt(x, y); if (house) { const [a, b] = inside(house); add('Go inside', {k: 'tile', x: a, z: b}); } if (t && game.world.inside(t[0], t[1]) && game.world.free(t[0], t[1])) add('Walk here', {k: 'tile', x: t[0], z: t[1]}); if (game.me.intent) rows.push({label: 'Stop', go: () => game.stop()}); if (rows.length) hud.menu(title || 'Here', rows, x / hud.k, y / hud.k);
}

// ------------------------------------------------------------ things that happen
function on(e: GEvent) {
  const mob = e.uid !== undefined ? view.mobs.get(e.uid) : undefined, mp = mob?.root.position, me = view.me?.root.position;
  switch (e.t) {
    case 'sound': sound.fx(e.s); break; case 'map': view.load(); hud.makeMap(); hud.bars.forEach(b => b.remove()); hud.bars.clear(); music(); break; case 'flags': view.refresh(); break; case 'node': view.refresh(e.id); break; case 'gear': view.sync(); break;
    case 'gain': if (me && game.me.act !== 'idle') { const c = {chop: ['#c9a26a', '#7fa648'], mine: ['#a49b90', '#d8d2c6'], fish: ['#bfe6ee', '#ffffff'], pick: ['#7fa648', '#b3c95a']}[game.me.act]; if (c) view.burst(me.x + Math.sin(game.me.face) * .8, me.y + .9, me.z + Math.cos(game.me.face) * .8, c, 9); } break;
    case 'spark': view.burst(e.x, view.h(e.x, e.z) + 1, e.z, ['#ffd24a', '#ff8a3a'], 9); break; case 'shot': view.shot(e.kind, e.from, e.to, e.c); break; case 'aura': if (me) view.aura(me.x, me.z, e.c); break;
    case 'hit': if (mob && mp) { mob.flash = .2; if (e.n) view.burst(mp.x, mp.y + mob.hgt * .55, mp.z, ['#fff3d0', '#e0583c'], 5, 1.6); } sound.fx(e.n ? 'hit' : 'miss'); break; case 'ouch': if (e.n) { view.me.flash = .2; if (e.n > 5) view.quake = .3; } sound.fx(e.n ? 'ouch' : 'miss'); break; case 'die': if (mob && mp) { mob.spin = 1; view.burst(mp.x, mp.y + .6, mp.z, ['#e8dcc0', '#c9a26a', '#8a6a4a'], 14); } sound.fx('die'); break;
    case 'windup': sound.fx('windup'); break; case 'slam': view.quake = .45; for (const [x, z] of e.tiles) view.burst(x, view.h(x, z) + .1, z, ['#ffb04a', '#8a6a4a'], 3, 2.6); break; case 'level': sound.fx('level'); if (me) view.aura(me.x, me.z, '#ffd24a', 22); save(); break; case 'rare': sound.fx('rare'); break;
    case 'death': sound.fx('death'); blackout(`<h2 style="color:#ffb08a;font-size:40px">Ow.</h2><p>${esc(e.by)} got the better of you.</p><p>You wake at the Lantern Stone${e.loss ? `, ${e.loss} coins lighter` : ''}. You keep everything else.</p>`, 3000); save(); break; case 'teleport': flash(); sound.fx('whoosh'); break; case 'questdone': sound.fx('quest'); cards.push(() => hud.questCard(e.id)); save(); break; case 'finished': cards.push(() => { sound.fx('quest'); hud.endCard(); }); break; case 'step': sound.fx('get'); save(); break; case 'queststart': sound.fx('quest'); save(); break; case 'area': music(); break;
  } hud.event(e);
}
function music() { if (mode !== 'play') return sound.play('sky'); const boss = game.mobs.some(m => m.def.boss && m.on && !m.dead); sound.play(boss ? 'boss' : hud.areaId || (game.s.map === 'cradle' ? 'cradle' : 'town')); }
function flash(ms = 900) { const f = $('flash'); f.style.transition = 'none'; f.style.opacity = '1'; requestAnimationFrame(() => requestAnimationFrame(() => { f.style.transition = `opacity ${ms}ms`; f.style.opacity = '0'; })); }
function blackout(html: string, ms: number) { black?.remove(); const d = black = document.createElement('div'); d.className = 'over'; d.style.cssText = 'background:#0d0705;text-align:center;font-size:20px;transition:opacity .5s'; d.innerHTML = `<div>${html}</div>`; hudEl.append(d); setTimeout(() => d.style.opacity = '0', ms); setTimeout(() => d.remove(), ms + 500); }

// ------------------------------------------------------------ the opening
function title(fresh = false) {
  mode = 'title'; opening.falling = false; opening.t = 0; hudEl.classList.add('quiet'); document.querySelectorAll('.over,#cap,#talk').forEach(e => e.remove()); music(); const s = fresh ? null : read(), cur = s && s.build === BUILD, d = document.createElement('div'); d.id = 'title'; d.className = 'over';
  d.innerHTML = `<div><h1>${GAME_NAME}</h1><p>${cur ? `Welcome back, ${esc(s!.name)}.` : 'You are about to fall out of the sky.'}</p>${cur ? '<button class="btn big" data-a="go">Continue</button><button class="btn" data-a="begin">New game</button>' : '<button class="btn big" data-a="begin">Begin</button>' + (s ? '<button class="btn" data-a="go">Continue old save</button>' : '')}</div>`; hudEl.append(d); let sure = false;
  hud.extra.go = () => { load(s!); play(); }; hud.extra.begin = el => { if (cur && !sure) { sure = true; el.textContent = 'Start again from nothing?'; return; } if (s) store.set(KEY + '.old', JSON.stringify(s)); load(newSave()); fall(); };
}
function fall() {
  sound.start(); mode = 'fall'; opening.falling = true; opening.t = 0; $('title')?.remove(); music(); sound.fx('whoosh'); const c = document.createElement('div'); c.id = 'cap'; hudEl.append(c); const sk = document.createElement('div'); sk.className = 'over'; sk.style.cssText = 'place-items:start end;background:none'; sk.innerHTML = '<button class="btn" data-a="skipfall">Skip ››</button>'; hudEl.append(sk); let over = false;
  const say = (t: number, x: string) => setTimeout(() => { if (!over) c.textContent = x; }, t); say(500, 'There is a sky.'); say(2300, 'There is a you.'); say(4100, 'The two of you are parting ways.'); say(6000, 'There is also a ground.');
  const end = () => { if (over) return; over = true; c.remove(); sk.remove(); sound.fx('boom'); wake(); }; hud.extra.skipfall = end; setTimeout(end, 7600);
}
function wake() { play(true); flash(1400); view.quake = .6; const p = view.me.root.position; view.burst(p.x, .4, p.z, ['#e8bf58', '#f0d488', '#d8a742'], 46, 4.5); game.me.face = 0; setTimeout(() => game.openLines(['note: You have landed in a great deal of straw. This seems to be on purpose.', 'hobb: And... four thousand, one hundred and twelve. Good straw today. Anything broken?', 'me: Where am I? Who... am I?', 'hobb: Lovely, that is question one AND question two. Let us fill in the arrivals book.'], create), 1500); }
let making = false;
function create() {
  making = view.studio = true; view.dist = 3.5; view.pitch = .1; view.yaw = 0; game.me.face = .15; view.wantShift = 190 * hud.k; view.hidden = true; hudEl.classList.add('quiet'); const L = game.s.look, names = ['Wick', 'Tansy', 'Bracken', 'Orrin', 'Perl', 'Moss', 'Juniper', 'Fennick', 'Linnet', 'Rook', 'Sable', 'Thimble']; let name = ''; const d = document.createElement('div'); d.id = 'make'; d.className = 'over'; hudEl.append(d); const pick = (a: string[]) => a[Math.random() * a.length | 0];
  const draw = () => { const sw = (k: 'skin'|'hair'|'top', l: string[]) => `<div class="sw">${l.map(c => `<button data-a="mk" data-k="${k}" data-c="${c}" class="${L[k] === c ? 'on' : ''}" style="background:${c}" aria-label="${k}"></button>`).join('')}</div>`; d.innerHTML = `<div class="card paper"><h2>The arrivals book</h2><div style="display:flex;gap:7px"><input type="text" id="who" maxlength="12" placeholder="Your name" value="${esc(name)}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><button class="btn" data-a="mkrand" style="white-space:nowrap">Surprise me</button></div><div class="lbl">Skin</div>${sw('skin', SKINS)}<div class="lbl">Hair</div><div class="sw" style="margin-bottom:6px">${[['short', 'Short'], ['long', 'Long'], ['bun', 'Bun'], ['wild', 'Wild'], ['bald', 'None']].map(([k, n]) => `<button class="t ${L.style === k ? 'on' : ''}" data-a="mk" data-k="style" data-c="${k}">${n}</button>`).join('')}</div>${sw('hair', HAIRS.map(h => h[0]))}<div class="lbl">Clothes</div>${sw('top', TOPS.map(h => h[0]))}<div style="text-align:center;margin-top:9px"><button class="btn big" data-a="mkdone">Sign the book</button></div></div>`; const i = $('who') as HTMLInputElement; i.oninput = () => name = i.value; i.onkeydown = e => { if (e.key === 'Enter') i.blur(); }; view.sync(); };
  const top = () => d.querySelector('.card')!.scrollTop, keep = (f: () => void) => { const t = top(); f(); draw(); d.querySelector('.card')!.scrollTop = t; }; hud.extra.mk = el => keep(() => { (L as any)[el.dataset.k!] = el.dataset.c; sound.fx('tap'); }); hud.extra.mkrand = () => keep(() => { name = pick(names); L.skin = pick(SKINS); L.hair = pick(HAIRS.map(h => h[0])); L.top = pick(TOPS.map(h => h[0])); L.style = pick(['short', 'long', 'bun', 'wild', 'bald']); sound.fx('pick'); });
  hud.extra.mkdone = () => { game.s.name = name.trim().slice(0, 12) || pick(names); making = view.studio = view.hidden = false; d.remove(); view.dist = 11.5; view.pitch = .78; hud.shift(); hudEl.classList.remove('quiet'); game.s.made = true; sound.fx('quest'); const h = game.s.look.hair, hn = HAIRS.find(x => x[0] === h)![1], b = game.s.look.style === 'bald'; game.openLines([`hobb: “${game.s.name}.” Good, strong, spellable. Hair: ${b ? 'none' : hn}. Mood: confused.`, 'hobb: You came out of the sky, so you are Starfallen. Everybody was, once. Now, out you hop. We have a form for hopping.'], () => { game.startQuest('cradle'); save(); }); }; draw();
}
function play(first = false) { mode = 'play'; hud.areaId = first ? 'cradle' : ''; opening.falling = false; document.querySelectorAll('#title,#cap,.over').forEach(e => e.remove()); hudEl.classList.remove('quiet'); making = view.studio = view.hidden = false; view.yaw = 0; view.dist = 11.5; view.pitch = .78; view.wantShift = 0; view.onTick(); hud.tick(); music(); }

// ------------------------------------------------------------ the loop
function step() {
  if (robot) { try { if (robot.next().done) robot = null; } catch (e: any) { game.say('Robot: ' + e.message, 'warn'); robot = null; } } if (!making) game.tick(); const fight = game.me.fight; if (['shop', 'bank', 'make'].includes(hud.tab) && /walk|run/.test(game.me.act)) hud.close(); beatAt = performance.now(); pump(); view.onTick(); hud.tick(); if (game.s.ticks % 5 === 0 || fight) music(); if (game.s.ticks % 17 === 0) save();
}
function pump() { for (let i = 0; i < 3 && game.events.length; i++) for (const e of game.events.splice(0)) on(e); if (cards.length && !game.dlg && !hudEl.querySelector('.over')) cards.shift()!(); }
let last = performance.now();
function frame(now: number) {
  requestAnimationFrame(frame); const dt = Math.min(.1, (now - last) / 1000); last = now; if (mode !== 'play') { opening.frame(dt, view.r, view.W, view.H); pump0(); return; }
  acc += dt * 1000 * speed; let n = 0; while (acc >= TICK_MS && n++ < 12) { acc -= TICK_MS; step(); } if (acc > TICK_MS) acc = 0; if (game.events.length) pump(); view.frame(dt); hud.frame(dt);
  frames++; since += dt; if (since >= 4) { const fps = frames / since; (window as any).__fps = fps; if (settings.gfx === 'auto' && !document.hidden) { if (fps < 42) slow++; else slow = 0; if (slow >= 2) { slow = 0; if (view.ratio === 1) { view.ratio = .75; view.size(view.W, view.H); } else if (!view.low) view.quality(true); } } frames = since = 0; }
}
function pump0() { for (const e of game.events.splice(0)) if (e.t === 'map') on(e); }
document.addEventListener('visibilitychange', () => { sound.sleep(document.hidden); if (document.hidden) save(); last = performance.now(); acc = 0; }); addEventListener('pagehide', save);
resize(); host.apply(); title(); warmUp(); requestAnimationFrame(frame); for (const f of ['700 20px Grenze', '20px "Jersey 15"']) (document as any).fonts?.load(f); Object.assign(window, {__game: game, __view: view, __hud: hud, __host: host, __sound: sound, __play: play, __load: load, __mode: () => mode, __jump: (q: string) => jumpTo(game, q)});
