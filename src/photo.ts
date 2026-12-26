/** Having your picture done. The world holds still, you choose how to stand, and out comes a postcard to keep or send. */
import * as T from 'three';
import {GAME_NAME} from './config';
import {WISH} from './data/wishes';

import type {Game} from './sim/game';
import type {Hud} from './view/hud';
import type {Scene} from './view/scene';
type Pose = [clip: string, name: string, armed?: boolean, /** how long one go takes, and the best moment in it */ best?: [every: number, at: number]];
const POSES: Pose[] = [['idle', 'Just standing', true], ['wave', 'Waving'], ['proud', 'Proud'], ['cheer', 'Cheering', false, [1.7, .6]], ['listenFold', 'Arms folded'], ['listenChin', 'Thinking'], ['ready', 'Ready for it', true], ['sit', 'Sitting down'], ['bow', 'Bowing'], ['float', 'Falling out of the sky'], ['die', 'Being dramatic']];
const LIGHT: [name: string, time: number][] = [['As it is', -1], ['Early', 640], ['Noon', 1200], ['Last light', 1890], ['Midnight', 2380]];
const load = (src: string) => new Promise<HTMLImageElement | null>(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
export function openPhoto(o: {game: Game; view: Scene; hud: Hud; root: HTMLElement; fx(s: string): void; done(): void}) {
  const {game: g, view: v, hud, root, fx} = o, time = g.s.time, was = [v.yaw, v.pitch, v.dist], p = v.me.root.position; let pose = 0, light = 0, crowd = 0, shut = false;
  hud.close(); g.stop(); v.yaw = v.me.root.rotation.y + .32; v.pitch = .16; v.dist = 4.3; v.snapping = true;
  const at = new T.Vector3(p.x, p.y + .05, p.z), low = new Set(['sit', 'die']);
  v.show = {t: 0, me: 'idle', armed: true, at, frame(dt) { this.t += dt; v.wantShift = 0; const y = p.y + (low.has(POSES[pose][0]) ? -.32 : .05); at.y += (y - at.y) * Math.min(1, dt * 6); }, who: (id, a) => { const n = g.npcs.find(q => q.p.id === id)!; if (!crowd || Math.hypot(n.x - g.me.x, n.z - g.me.z) > 14) return null; a.root.visible = crowd === 1; return (n.x + n.z) % 3 ? 'wave' : 'cheer'; }};
  const d = document.createElement('div'); d.id = 'snap'; root.classList.add('quiet'); root.append(d);
  const bar = () => { d.className = ''; d.innerHTML = `<button class="btn" data-s="pose"><small>Pose</small>${POSES[pose][1]}</button><button class="btn" data-s="light"><small>Light</small>${LIGHT[light][0]}</button><button class="btn" data-s="crowd"><small>Everybody else</small>${['Minding their own business', 'Waving', 'Politely asked to move'][crowd]}</button><button class="btn big" data-s="take">Paint me</button><button class="btn plain" data-s="end">Done</button><p>Drag to look round. Pinch to come closer.</p>`; };
  const end = () => { if (shut) return; shut = true; d.remove(); g.s.time = time; v.show = null; v.snapping = false; [v.yaw, v.pitch, v.dist] = was; root.classList.remove('quiet'); hud.tick(); o.done(); };
  const take = async () => {
    const best = POSES[pose][3]; d.classList.add('hush'); if (best) for (let i = 0; i < 240; i++) { const q = v.me.at % best[0] - best[1]; if (v.me.act === POSES[pose][0] && q >= 0 && q < .16) break; await new Promise(ok => requestAnimationFrame(ok)); } if (shut) return;
    const W = 1600, H = Math.round(Math.min(W * .62, W * v.H / v.W)), F = 46, B = 132, c = document.createElement('canvas'); c.width = W + F * 2; c.height = H + F + B; const x = c.getContext('2d')!;
    /* the paper, then the picture, then what is written underneath */ x.fillStyle = '#f3e4c4'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#e7d2a6'; for (let i = 0; i < 260; i++) x.fillRect(Math.random() * c.width, Math.random() * c.height, 2 + Math.random() * 5, 1 + Math.random() * 2);
    v.snapshot(s => { const k = Math.max(W / s.width, H / s.height), sw = W / k, sh = H / k; x.drawImage(s, (s.width - sw) / 2, (s.height - sh) / 2, sw, sh, F, F, W, H); }); x.strokeStyle = '#8a5a24'; x.lineWidth = 5; x.strokeRect(F, F, W, H); x.strokeStyle = '#d9a441'; x.lineWidth = 2; x.strokeRect(F - 7, F - 7, W + 14, H + 14);
    flash(); fx('page'); await document.fonts?.load?.('700 50px Grenze'); const place = g.world.plan.area(g.me.x, g.me.z), Y = H + F, L = g.levels(), tot = Object.values(L).reduce((a, b) => a + b, 0); x.textBaseline = 'alphabetic'; x.fillStyle = '#7a2f14'; x.font = '700 58px Grenze, serif'; x.fillText(g.s.name, F + 4, Y + 62); const w = x.measureText(g.s.name).width; x.fillStyle = '#5a4630'; x.font = "700 31px 'Alegreya Sans', sans-serif"; x.fillText(`${place.name}  ·  Fighting Level ${g.fighting()}  ·  Total level ${tot}`, F + w + 28, Y + 60); x.font = "italic 500 35px 'Alegreya Sans', sans-serif"; x.fillStyle = '#6b5334'; x.fillText(WISH[place.id] || WISH.any, F + 4, Y + 106);
    const logo = await load(new URL('./view/logo.webp', import.meta.url).href); if (logo) { const h = 112, lw = h * logo.width / logo.height; x.drawImage(logo, c.width - F - lw, Y + 11, lw, h); } else { x.textAlign = 'right'; x.font = '700 60px Grenze, serif'; x.fillStyle = '#7a2f14'; x.fillText(GAME_NAME, c.width - F, Y + 84); }
    const url = c.toDataURL('image/jpeg', .92), blob = await new Promise<Blob | null>(ok => c.toBlob(ok, 'image/jpeg', .92)), file = blob && typeof File === 'function' ? new File([blob], `${g.s.name || 'postcard'}.jpg`.replace(/[^\w.-]+/g, '_'), {type: 'image/jpeg'}) : null, can = !!file && !!navigator.canShare?.({files: [file]}); if (shut) return;
    g.s.tally.picture = (g.s.tally.picture || 0) + 1; d.className = 'done'; d.innerHTML = `<img alt="A postcard of ${g.s.name.replace(/[<>&"]/g, '')}" src="${url}"><div>${can ? '<button class="btn big" data-s="share">Send it</button>' : ''}<a class="btn${can ? '' : ' big'}" download="${file?.name || 'postcard.jpg'}" href="${url}">Save it</a><button class="btn plain" data-s="again">Another one</button><button class="btn plain" data-s="end">Done</button><p>Or hold a finger on the picture to keep it.</p></div>`; send = () => navigator.share({files: [file!]}).catch(() => { /* they changed their mind */ });
  };
  let send = () => Promise.resolve(); const flash = () => { const f = document.createElement('div'); f.className = 'flash'; d.append(f); setTimeout(() => f.remove(), 500); };
  d.onclick = e => { const a = (e.target as HTMLElement).closest('[data-s]') as HTMLElement | null; if (!a) return; e.stopPropagation(); const k = a.dataset.s; if (k !== 'take') fx('tap'); if (k === 'pose') { pose = (pose + 1) % POSES.length; v.show!.me = POSES[pose][0]; v.show!.armed = !!POSES[pose][2]; bar(); } else if (k === 'light') { light = (light + 1) % LIGHT.length; g.s.time = LIGHT[light][1] < 0 ? time : LIGHT[light][1]; bar(); } else if (k === 'crowd') { crowd = (crowd + 1) % 3; bar(); } else if (k === 'take') take(); else if (k === 'share') send(); else if (k === 'again') bar(); else if (k === 'end') end(); };
  bar();
}
