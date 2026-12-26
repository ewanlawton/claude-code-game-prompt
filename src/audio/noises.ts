/** What creatures say, and what things sound like while you stand next to them. All made up on the spot: nothing is a recording. */
import type {Sound} from './audio';
/** how: 0 minding its own business, 1 hurt, 2 finished. r: a little higher or lower each time */
type Voice = (s: Sound, t: number, to: AudioNode, how: number, r: number) => void;
const squeak = (f: number): Voice => (s, t, to, how, r) => { if (how === 2) { s.tone(f * 1.2 * r, t, .42, .09, 'triangle', f * .4, to); s.tone(f * 2.4 * r, t, .2, .03, 'sine', f, to); return; } const n = how ? 1 : 2 + (r * 7 | 0) % 2; for (let i = 0; i < n; i++) { s.tone(f * r * (1 + i * .1), t + i * .09, how ? .13 : .06, how ? .1 : .05, 'triangle', f * r * (how ? 1.55 : 1.25), to); } };
const caw = (f: number, rough: number): Voice => (s, t, to, how, r) => { const n = how === 0 ? 2 : 1, l = how === 2 ? .5 : .19; for (let i = 0; i < n; i++) { s.tone(f * r, t + i * .3, l, .05, 'sawtooth', f * (how === 2 ? .4 : .78), to); s.hush(t + i * .3, l * .9, 1500, .09 * rough, to); } };
const grunt = (f: number): Voice => (s, t, to, how, r) => { const n = how ? 1 : 2; for (let i = 0; i < n; i++) { s.tone(f * r, t + i * .2, how === 2 ? .7 : .15, .11, 'sawtooth', f * (how === 2 ? .45 : .8), to); s.hush(t + i * .2, .1, 420, .16, to); } if (how === 1) s.tone(f * 3.6 * r, t, .16, .04, 'sawtooth', f * 5, to); };
const grind = (f: number): Voice => (s, t, to, how, r) => { const n = how === 2 ? 9 : how ? 3 : 5; for (let i = 0; i < n; i++) s.hush(t + i * .055 + i * i * .003, .06, f * r * (1 - i * .05), .3, to, 'lowpass', f * .5); s.thump(t, how ? .5 : .2, to, 80); if (how === 2) for (let i = 0; i < 6; i++) s.thump(t + .35 + i * .08 + Math.random() * .04, .22, to, 150 - i * 9); };
/** straw, cloth and old rope: it creaks before it rustles */
const creak = (f: number): Voice => (s, t, to, how, r) => { const n = how === 2 ? 11 : 5; for (let i = 0; i < n; i++) s.tone(f * r * (1 + i * .06), t + i * .035, .04, .035, 'sawtooth', f * r, to); s.hush(t + .05, how === 2 ? .6 : .2, 3000, how ? .16 : .08, to, 'highpass', 1800); if (how === 1) s.thump(t, .2, to, 140); };
/** there is a voice in it, a long way down, and it nearly has a word */
const hollow = (f: number): Voice => (s, t, to, how, r) => { const l = how === 2 ? 1.5 : how ? .35 : 1.1; for (const [m, v] of [[1, .07], [1.498, .045], [2.02, .02]]) s.tone(f * m * r, t, l, v, 'sine', f * m * (how === 2 ? .5 : how ? 1.3 : .88), to); s.hush(t, l * .8, f * 4, .1, to, 'bandpass', f * (how === 2 ? 1.5 : 6)); };
export const VOICE: Record<string, Voice> = {
  cagerat: squeak(1900), nibbler: squeak(2300), wharfrat: squeak(1350),
  /* a page turned by nobody, and a page torn */ paperbird: (s, t, to, how, r) => { const n = how === 2 ? 1 : 3; for (let i = 0; i < n; i++) s.hush(t + i * .07, how === 2 ? .34 : .045, 3800 * r, .2, to, 'bandpass', how === 2 ? 1300 : 5200); if (how) s.tone(2600 * r, t, .07, .03, 'triangle', 3300, to); },
  /* one drop falls up */ dripling: (s, t, to, how, r) => { const n = how === 2 ? 7 : how ? 2 : 1; for (let i = 0; i < n; i++) { const f = (how === 2 ? 900 - i * 90 : 620) * r; s.tone(f, t + i * .06, .1, .12, 'sine', f * 2.1, to); } if (how) s.hush(t, .22, 1100, .13, to, 'bandpass', 500); },
  chaffling: creak(260), tatter: creak(120), crowkite: caw(520, 1), galecrow: caw(390, 1.5), gloamling: hollow(210), longshade: hollow(128), bramblehog: grunt(118), thornback: grunt(92), stoneback: grind(620), mossback: grind(430),
  /* hinges, and then the whole door */ doorkeeper: (s, t, to, how, r) => { for (let i = 0; i < 14; i++) s.tone((86 + i * 5) * r, t + i * .05, .06, .06, 'sawtooth', (82 + i * 5) * r, to); if (how) s.thump(t, .9, to, 74); if (how === 2) { s.thump(t + .75, 1.1, to, 60); s.hush(t + .75, .7, 300, .5, to, 'lowpass', 80); } },
  hen: (s, t, to, how, r) => { const n = how ? 1 : 3 + (r * 9 | 0) % 3; for (let i = 0; i < n; i++) { const q = i === n - 1; s.tone((q ? 640 : 430) * r, t + i * .17, q ? .22 : .06, .05, 'sawtooth', (q ? 520 : 390) * r, to); s.hush(t + i * .17, .04, 1700, .04, to); } },
  sheep: (s, t, to, _how, r) => { for (let i = 0; i < 9; i++) s.tone((330 + (i % 2) * 34 - i * 4) * r, t + i * .062, .075, .04, 'sawtooth', (322 - i * 4) * r, to); },
  cat: (s, t, to, _how, r) => { s.tone(620 * r, t, .16, .045, 'triangle', 980 * r, to); s.tone(980 * r, t + .15, .34, .045, 'triangle', 560 * r, to); s.tone(1240 * r, t + .06, .3, .012, 'sawtooth', 900 * r, to); },
};
/** one beat's worth of something steady */
export const STEADY: Record<string, (s: Sound, t: number, to: AudioNode) => void> = {
  fire: (s, t, to) => { s.hush(t, .75, 260, .1, to, 'lowpass', 220); const n = 2 + Math.random() * 5 | 0; for (let i = 0; i < n; i++) s.hush(t + Math.random() * .58, .012 + Math.random() * .02, 1800 + Math.random() * 3200, .1 + Math.random() * .18, to); if (Math.random() < .12) s.thump(t + Math.random() * .4, .16, to, 190); },
  clock: (s, t, to) => { s.hush(t, .02, 2600, .2, to); s.tone(1900, t, .03, .03, 'triangle', 1700, to); s.hush(t + .3, .02, 1900, .14, to); s.tone(1500, t + .3, .03, .024, 'triangle', 1400, to); },
  bees: (s, t, to) => { for (const f of [196, 231, 247]) s.tone(f + Math.random() * 14, t, .72, .014, 'sawtooth', f + Math.random() * 18, to); },
  /* the brass ear on the Downs. It is for listening with, so it ought not to be making any noise */ ear: (s, t, to) => { s.hush(t, .75, 180, .16, to, 'bandpass', 150 + Math.random() * 90); },
  pot: (s, t, to) => { for (let i = 0; i < 3; i++) { const f = 240 + Math.random() * 260; s.tone(f, t + Math.random() * .55, .06, .05, 'sine', f * 1.7, to); } },
};
