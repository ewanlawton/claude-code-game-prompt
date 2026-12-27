/** Small jobs for the Watch: a creature, a number and a reason. As many as you like, and never the same one twice running. Ilse gives them in the Old Town, Brisk at the East Gate. */
import type {Game, Choice} from './game';
import type {Person} from '../data/people';
import {MOBS} from '../data/things';
import {choices} from './talker';
export interface Bounty { mob: string; n: number; of: number; by: string; coins: number }
const MANY: Record<string, string> = {wharfrat: 'wharf rats', nibbler: 'nibblers', chaffling: 'chafflings', dripling: 'driplings', crowkite: 'crowkites', gloamling: 'gloamlings', bramblehog: 'bramble hogs', stoneback: 'stonebacks', galecrow: 'gale crows', thornback: 'thornback hogs', mossback: 'mossbacks', longshade: 'long shadows'};
/** why, in the words of whoever asks */
const WHY: Record<string, Record<string, string[]>> = {
  ilse: {
    nibbler: ['Nibblers. Knee high, all teeth. They’ve eaten the bottom off the guardhouse door. The door is oak.'], wharfrat: ['Wharf rats, on the harbour steps. They’ve got little hats. Don’t let the hats get to you. They got to Reed.'],
    chaffling: ['Chafflings, in Jory’s field. It’s straw that thinks it’s people. Be quick. They look sad if you’re slow.'], dripling: ['Driplings, down the old river hole. Nobody’s hurt. I just don’t like a thing that stands in the dark and drips.'],
    crowkite: ['Crowkites, off the cliff. One had Muddle’s hat. Then it came back for the strap.'], gloamling: ['Gloamlings, at the edge of the wood. Shadows with nobody in them. Take a bow. Don’t let one stand where yours is.'],
    bramblehog: ['Bramble hogs. One put Reed up a tree for a whole afternoon. He wrote about the tree.'], stoneback: ['Stonebacks, by the quarry. The miners sit on them by mistake. Then they stop sitting.'],
    galecrow: ['Gale crows. They’ve got the last wind there is, and they use it to steal washing. I’d like some of that stopped.'], thornback: ['Thornbacks. Like the other hogs, but somebody told them about you.'],
    mossback: ['Mossbacks. Old, slow and heavy. So’s a door, and I’ve seen what a door can do.'], longshade: ['Long shadows, out by the Heath. (quiet) I had one follow me home once. I didn’t lead it home. I walked until morning. Go carefully.'],
  },
  brisk: {
    nibbler: ['Nibblers, civilian! They have been at the barley sacks. I need not tell you what that does to the PASSWORD.'], wharfrat: ['Wharf rats! One gave the correct password. I have never been so shaken.'], chaffling: ['Chafflings! Straw, out of uniform, loitering! I will not have loitering in straw!'],
    dripling: ['Driplings! Wet, unlit and without papers! Three offences, and they have not even got feet!'], crowkite: ['Crowkites! They fly over the wall! OVER it! What is the wall FOR, if they do that?'], gloamling: ['Gloamlings! They have no faces! How am I to check a face against a pass, if there is no face?'],
    bramblehog: ['Bramble hogs! I said “Halt.” It did not halt. I have been thinking about that ever since.'], stoneback: ['Stonebacks! I inspected one. I stood on it to inspect it. I shall say no more.'], galecrow: ['Gale crows! They had my mother’s pass! She has had to stay in for a week!'],
    thornback: ['Thornbacks! Dobbs waved at one. In a friendly way. He has stopped doing that.'], mossback: ['Mossbacks! It has been leaning on my gate since Thursday! I think it is asleep! I dare not ask!'], longshade: ['Long shadows. (scared) One stood behind me on parade. It did every drill. It was better than Dobbs.'],
  }};
const DONE: Record<string, string[]> = {
  ilse: ['Done? All of them? Good. Here. That’s wages, not a thank you. ...Thank you.', 'I heard. Reed’s written it down with your name spelled right. That’s a first for him.', 'You’re not limping. Either you’re good or you’re proud. Here’s your pay.'],
  brisk: ['ALL of them? Counted? Twice? Oh, well DONE! At ease! No, I mean it! Sit down!', 'Splendid! I shall put it in the book! In the GOOD ink!', 'I told Mother about you. She says you are to have this, and a hat.']};
export const WATCH = ['ilse', 'brisk'];
export const manyOf = (id: string) => MANY[id] || MOBS[id].name.toLowerCase() + 's';
/** somebody at about your level that you have not just been sent after */
function next(g: Game, by: string): Bounty {
  const l = g.fighting(), here = Object.keys(MANY).filter(m => g.mobs.some(b => b.def.id === m)), fit = here.filter(m => MOBS[m].level <= l + 5 && MOBS[m].level >= l * .35 && m !== g.s.lastJob), pool = fit.length ? fit : here.filter(m => MOBS[m].level < 5), mob = pool[Math.floor(g.rnd() * pool.length)], of = 6 + Math.floor(g.rnd() * 7);
  return {mob, n: 0, of, by, coins: Math.round(of * (5 + MOBS[mob].level * 1.7))};
}
export function watchWork(g: Game, p: Person): Choice[] {
  if (!WATCH.includes(p.id) || g.s.map !== 'windreach') return []; const s = g.s, b = s.bounty, back = () => choices(g, p), take = (b: Bounty, first: string[] = []) => { s.bounty = b; s.lastJob = b.mob; g.tracked = 'job'; const [, mood = '', t] = /^(\(\w+\) )?(.*)$/.exec(WHY[p.id][b.mob][0])!; g.openLines([...first.map(l => `${p.id}: ${l}`), `${p.id}: ${mood}${t}`, `note: The job: beat ${b.of} ${manyOf(b.mob)}. The pay: ${b.coins} coins. Come back here or to ${p.id === 'ilse' ? 'Sergeant Brisk at the East Gate' : 'Warden Ilse in the Old Town'}.`], undefined, back()); };
  if (!b) return [{label: 'Is there work for the Watch?', as: 'star', go: () => take(next(g, p.id))}];
  if (b.n >= b.of) return [{label: `That is the ${manyOf(b.mob)} dealt with.`, as: 'star', go: () => { const n = s.tally.bounty = (s.tally.bounty || 0) + 1; s.bounty = null; if (g.tracked === 'job') g.tracked = ''; s.coins += b.coins; g.emit('sound', {s: 'coin'}); g.emit('parcel', {now: true, title: n % 5 ? `Paid by the Watch` : `${n} jobs for the Watch!`, items: n % 5 ? {} : {hum_quartz: 2}, coins: b.coins}); if (n % 5 === 0) g.give('hum_quartz', 2); g.openLines([`${p.id}: ${DONE[p.id][n % DONE[p.id].length]}`], undefined, back()); }}];
  return [{label: `About those ${manyOf(b.mob)}...`, as: 'star', go: () => g.openLines([`note: ${b.n} of ${b.of} so far. ${b.coins} coins when it is done.`], undefined, [{label: 'I am on my way.', as: 'bye', go: () => {}}, {label: 'Could I have a different job?', as: 'new', go: () => take(next(g, p.id), [p.id === 'ilse' ? 'You can. I’ll think slightly less of you until lunch.' : 'A TRANSFER? I shall need that in writing! ...No, all right. Off you go.'])}, ...back().slice(-1)])}];
}
/** Wilmot pays by the dozen, and each dozen gets a little more out of him */
const PEARS = ['Twelve. Twelve! And not a bruise on them! ...Who TAUGHT you? Nobody taught you. Hm. That’s wages.', 'They don’t drop, you see. Not since the wind went. I had to buy a LADDER. At my age.', 'You put them all facing the same way. (quiet) You didn’t have to do that. That’s very straight of you.', 'She used to do the picking. I did the shouting. It was a good system.', 'You can take one for yourself. ONE. All right, three. Don’t LOOK at me like that!'];
export function orchardWork(g: Game, p: Person): Choice[] {
  if (p.id !== 'wilmot') return []; const s = g.s, k = s.tally.pears || 0, back = () => choices(g, p); if (g.count('stillpear') < 12) return [{label: s.flags.pearjob ? 'How many pears was it?' : 'Do you want any pears picked?', as: s.flags.pearjob ? 'ask' : 'star', go: () => { const told = s.flags.pearjob; s.flags.pearjob = true; g.openLines(told ? g.count('stillpear') ? [`wilmot: TWELVE! You’ve got ${WORD[g.count('stillpear')]}! I counted while you were running over!`] : ['wilmot: TWELVE! It’s the only number I’ve ever ASKED you to remember!', 'wilmot: (quiet) The low branches of the third row. They’re the sweet ones. I don’t tell everybody.'] : k ? ['wilmot: Same as before! A dozen! Off the TREES, not off the LADDER!'] : ['wilmot: Do I want... LOOK at them! Ripe for ten YEARS! They won’t come down on their own!', 'wilmot: A dozen, picked, and I’ll give you sixty coins. And if I see you climb the WONKY one, I’ll want it back!', 'note: Pick twelve stillpears in the Far Orchard, then come back to Wilmot.'], undefined, back()); }}];
  return [{label: 'Here are your twelve pears.', as: 'star', go: () => { if (!g.take('stillpear', 12)) return; delete s.flags.pearjob; s.tally.pears = k + 1; s.coins += 60; g.emit('sound', {s: 'coin'}); const items: Record<string, number> = k === 0 ? {peartart: 2} : k % 5 === 4 ? {stillpear: 3} : {}; for (const i in items) g.give(i, items[i]); g.emit('parcel', {title: 'Paid by the dozen', items, coins: 60}); g.openLines([...PEARS[k % 5].match(/.{1,110}(?:[.!?]+|$)(?=\s|$)/g)!.map(l => 'wilmot: ' + l.trim()), ...(k ? [] : ['wilmot: And there’s two tarts. Two pears and some flour, on any hearth. Slice it STRAIGHT.'])], undefined, back()); }}];
}
const WORD = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'very nearly enough'];
/** Gunnel would sooner lend an axe than watch the windmill stand still. One each, while you need it for the quest */
export function axeLoan(g: Game, p: Person): Choice[] {
  const s = g.s, q = s.quests.mill; if (p.id !== 'gunnel' || !q || q.s !== 2 || s.flags.axeLent || g.count('ruddle_axe') || s.gear.weapon?.id === 'ruddle_axe' || (s.bank || []).some(b => b.id === 'ruddle_axe')) return [];
  return [{label: 'The windmill needs a better axe than mine.', as: 'star', go: () => { if (!s.bag.includes(null)) return g.openLines(['gunnel: You’ve no hands. Put something down, then ask me again.'], undefined, choices(g, p)); s.flags.axeLent = true; g.give('ruddle_axe', 1); g.emit('parcel', {title: 'Lent by Gunnel', items: {ruddle_axe: 1}}); g.openLines(['gunnel: ...Take Humphrey.', 'gunnel: He’s on loan. He likes a dry night and a straight grain, and he doesn’t like being called “it”.', 'me: When do you want him back?', 'gunnel: When the mill’s going round, I’ll look up, and I’ll know what he did. (quiet) That’ll do. Keep him.'], undefined, choices(g, p)); }}];
}
/** another one down */
export function count(g: Game, mob: string) { const b = g.s.bounty; if (!b || b.mob !== mob || b.n >= b.of) return; b.n++; if (b.n === b.of) { g.say(`That is all ${b.of} ${manyOf(mob)}. Go back to the Watch for your pay.`, 'good'); g.emit('sound', {s: 'badge'}); } }
