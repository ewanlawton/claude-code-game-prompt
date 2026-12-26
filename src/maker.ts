/** The arrivals book: who you are and what you look like. Every choice is a small picture of your own character wearing it. */
import {BEARDS, BODY, BOOTS, BOTTOMS, BROWS, CUTS, EYES, EYESHAPES, FACES, HAIRDOS, HAIRS, LEGS, MARKS, MOUTHS, NOSES, PLAIN, SHAPES, SHOES, SKINS, SLEEVES, TOPS, TRIMS, randomLook, type Opt, type Style} from './data/wardrobe';
import {esc, type Hud} from './view/hud';
import {lookPic, pic, type Shot} from './view/pictures';
import type {Scene} from './view/scene';
import type {Game} from './sim/game';
import type {Sound} from './audio/audio';
type Key = keyof Style;
interface Row { k: Key; n: string; list: Opt[]; shot?: Shot }
interface Page { n: string; icon: string; aim: [height: number, dist: number]; rows: Row[]; tint: [Key, string, string[]][] }
const c = (l: Opt[]) => l.map(q => q[0]);
export const PAGES: Record<string, Page> = {
  body: {n: 'Body', icon: 'mk-body', aim: [1.02, 4.75], rows: [{k: 'sex', n: 'Boy or girl', list: BODY, shot: 'big'}, {k: 'build', n: 'Build', list: SHAPES, shot: 'all'}], tint: [['skin', 'Skin', SKINS]]},
  face: {n: 'Face', icon: 'mk-face', aim: [1.93, 1.34], rows: [{k: 'face', n: 'Face', list: FACES, shot: 'face'}, {k: 'snout', n: 'Nose', list: NOSES, shot: 'nose'}, {k: 'lids', n: 'Eyes', list: EYESHAPES, shot: 'eyes'}, {k: 'brows', n: 'Brows', list: BROWS, shot: 'eyes'}, {k: 'mouth', n: 'Mouth', list: MOUTHS, shot: 'lips'}, {k: 'mark', n: 'Marks', list: MARKS, shot: 'face'}], tint: [['eye', 'Eyes', c(EYES)]]},
  hair: {n: 'Hair', icon: 'mk-hair', aim: [1.9, 1.8], rows: [{k: 'style', n: 'Hair', list: HAIRDOS, shot: 'head'}, {k: 'fuzz', n: 'Beard', list: BEARDS, shot: 'head'}], tint: [['hair', 'Colour', c(HAIRS)]]},
  top: {n: 'Top', icon: 'mk-top', aim: [1.52, 3.5], rows: [{k: 'fit', n: 'Top', list: CUTS, shot: 'top'}, {k: 'arms', n: 'Sleeves', list: SLEEVES, shot: 'top'}], tint: [['top', 'Cloth', c(TOPS)], ['trim', 'Edging', c(TRIMS)]]},
  low: {n: 'Legs', icon: 'mk-low', aim: [.46, 2.66], rows: [{k: 'low', n: 'Legs', list: BOTTOMS, shot: 'low'}, {k: 'shoes', n: 'Boots', list: SHOES, shot: 'feet'}], tint: [['leg', 'Legs', c(LEGS)], ['boot', 'Boots', c(BOOTS)]]},
};
const NAMES = ['Wick', 'Tansy', 'Bracken', 'Orrin', 'Perl', 'Moss', 'Juniper', 'Fennick', 'Linnet', 'Rook', 'Sorrow', 'Thimble', 'Bramwell', 'Isolt', 'Cobb', 'Marrow', 'Teasel', 'Wren'];
/** `again`: an old hand changing how they look. They keep their name, and may walk away. */
export function openMaker(o: {hud: Hud; view: Scene; game: Game; sound: Sound; root: HTMLElement; again?: boolean; note?: string; done(kept: boolean): void}) {
  const {hud, view, game, sound, root} = o, S = game.s, before = {...S.look}, L = S.look = {...PLAIN, ...S.look, k: 1} as Style, pick = <T,>(a: T[]) => a[Math.random() * a.length | 0]; let page = 'body', name = '', sub: Record<string, number> = {}, jobs: (() => void)[] = [], run = 0, dead = false;
  view.studio = view.hidden = true; view.yaw = 0; view.pitch = .06; game.me.face = .3; root.classList.add('quiet'); const d = document.createElement('div'); d.id = 'make'; d.className = 'over'; root.append(d);
  d.innerHTML = `<div class="who">${o.again ? `<b>${esc(S.name)}</b>` : `<label for="who">Sign here</label><input type="text" id="who" maxlength="12" placeholder="Your name" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done">`}</div><div class="foot"><button class="btn round" data-a="mkturn:-1" aria-label="Turn left">${pic('mk-left')}</button><button class="btn" data-a="mkrand">${pic('mk-dice')} Surprise me</button><button class="btn round" data-a="mkturn:1" aria-label="Turn right">${pic('mk-right')}</button></div><div class="tag"></div><div class="ribs"></div><div class="book parch"><div class="head"></div><div class="body picks"></div><div class="inks"></div><div class="end">${o.again ? '<button class="btn plain" data-a="mkno">Never mind</button>' : ''}<button class="btn big" data-a="mkdone">${o.again ? 'That is me' : 'Sign the book'}</button></div></div>`;
  const $ = (q: string) => d.querySelector(q) as HTMLElement, box = $('.picks'), who = d.querySelector('#who') as HTMLInputElement | null; if (who) { who.oninput = () => name = who.value; who.onkeydown = e => { if (e.key === 'Enter') who.blur(); e.stopPropagation(); }; }
  /** pictures are drawn a few at a time, so the figure never stops moving */
  const work = () => { if (dead) return; const t = performance.now(); while (jobs.length && performance.now() - t < 9) jobs.shift()!(); if (jobs.length) requestAnimationFrame(work); };
  /** the usual hair goes with the choice, unless they have already picked their own */ const swap = (k: string, v: string): Partial<Style> => k !== 'sex' ? {[k]: v} : {sex: v as 'm'|'f', ...(v === 'f' ? {fuzz: 'none', ...(L.style === 'short' ? {style: 'long'} : {})} : L.style === 'long' ? {style: 'short'} : {})};
  const val = (k: Key) => String(L[k] ?? ''), draw = (fresh = true) => {
    const P = PAGES[page], i = sub[page] || 0, r = P.rows[i]; { /* tall hair needs a step back, so the name above never covers it */ const [Y, D] = P.rows[i].shot === 'feet' ? [.27, 2.1] : P.aim, up = /topknot|spikes|cloud|crest|buns|bun/.test(L.style || '') && Y > 1.5 ? .07 : 0; view.aim = [Y + up, D + up * 2]; }
    $('.ribs').innerHTML = Object.entries(PAGES).map(([k, q]) => `<button data-a="mkpage:${k}" class="${k === page ? 'on' : ''}" aria-label="${q.n}">${pic(q.icon)}<span>${q.n}</span></button>`).join('');
    $('.head').innerHTML = `${P.rows.map((q, n) => `<button data-a="mkrow:${n}" class="${n === i ? 'on' : ''}">${q.n}</button>`).join('')}`; $('.tag').textContent = r.list.find(q => q[0] === val(r.k))?.[1] || '';
    $('.inks').innerHTML = P.tint.map(([k, n, l]) => `<div><small>${n}</small>${l.map(q => `<button data-a="mk" data-k="${k}" data-c="${q}" class="${val(k) === q ? 'on' : ''}" style="background:${q}" aria-label="${n}"></button>`).join('')}</div>`).join('');
    const at = box.scrollTop, me = ++run; jobs = []; box.className = 'body picks ' + (r.shot || 'words') + (r.list.length < 3 ? ' duo' : ''); box.innerHTML = r.list.map(([id, n]) => `<button data-a="mk" data-k="${r.k}" data-c="${id}" class="${val(r.k) === id ? 'on' : ''}" aria-label="${n}">${r.shot ? `<i></i>${r.list.length < 3 ? `<b>${n}</b>` : ''}` : `<b>${n}</b>`}</button>`).join(''); box.scrollTop = fresh ? 0 : at;
    if (fresh) { const on = box.querySelector('.on') as HTMLElement; if (on && on.offsetTop > box.clientHeight - 30) box.scrollTop = on.offsetTop - 60; }
    if (r.shot) { const cells = [...box.querySelectorAll('i')], sel = r.list.findIndex(q => q[0] === val(r.k)), order = r.list.map((_, n) => n).sort((a, b) => (a === sel ? -1 : 0) - (b === sel ? -1 : 0)); for (const n of order) jobs.push(() => { if (me === run) cells[n].style.backgroundImage = `url(${lookPic({...L, ...(/^(face|snout)$/.test(r.k) && L.style !== 'bald' ? {style: 'slick'} : {}), ...swap(r.k, r.list[n][0])}, r.shot!)})`; }); requestAnimationFrame(work); } view.sync();
  }, X = hud.extra;
  X.mkpage = el => { page = el.dataset.a!.split(':')[1]; if (page === 'face' || page === 'hair') game.me.face = .3; /* face to face, for faces */ sound.fx('open'); draw(); }; X.mkrow = el => { sub[page] = +el.dataset.a!.split(':')[1]; sound.fx('tap'); draw(); };
  X.mk = el => { const k = el.dataset.k as Key, v = el.dataset.c!; Object.assign(L, swap(k, v)); if (k === 'fit' && /robe|dress/.test(v)) L.low = 'long'; else if (k === 'fit' && L.low === 'long' && !/robe|dress/.test(before.fit || '')) L.low = 'trousers'; sound.fx('tap'); view.shimmer(); draw(false); };
  X.mkturn = el => { game.me.face += +el.dataset.a!.split(':')[1] * .9; }; X.mkrand = () => { Object.assign(L, randomLook()); if (who && !name) who.placeholder = pick(NAMES); sound.fx('pick'); view.shimmer(2); draw(false); };
  const close = (kept: boolean) => { dead = true; jobs = []; run++; view.studio = view.hidden = false; view.dist = 11; view.pitch = .66; view.aim = null; d.remove(); root.classList.remove('quiet'); if (!kept) S.look = before; hud.shift(); view.sync(); o.done(kept); };
  X.mkno = () => { sound.fx('tap'); close(false); }; X.mkdone = () => { if (!o.again) S.name = name.trim().slice(0, 12) || (who!.placeholder !== 'Your name' ? who!.placeholder : pick(NAMES)); close(true); }; draw();
}
