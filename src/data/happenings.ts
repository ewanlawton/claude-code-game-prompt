/** Small things that happen near you on their own, a few minutes apart: something gets loose, something turns up, somebody comes over.
 *  None of them matter. That is the point. Lines are written like all speech: 'who: words'. */
import {I} from './items';
import type {MobDef} from './things';
export type Reply = [say: string, manner: string, answer: string[], give?: {coins?: number; items?: Record<string, number>; mood?: number}];

// ------------------------------------------------------------ things that get loose. Run after them and tap
export interface Runaway { id: string; name: string; /** what the message box says as it starts */ start: string; look: string; slips: number; cry: [string, string][]; /** when it gets out of your hands */ slip: string[]; caught: string; thanks: Record<string, string>; coins: number; items?: Record<string, number>; when?: 'night' }
export const RUNAWAYS: Runaway[] = [
  {id: 'hen', name: 'Duchess', start: 'One of the hens has got out! Catch her!', look: 'One of Granny Thimble’s hens. She is walking as if she has an appointment.', slips: 2, cry: [['thimble', 'DUCHESS! Come back, you haven’t PAID!'], ['kip', 'Hen! HEN!'], ['nettie', 'That hen’s loose again!'], ['', 'Whose hen is that?']],
    slip: ['She steps sideways. You do not.', 'You have a feather. She has the rest.', 'She waits until you bend down.'], caught: 'You get Duchess under one arm. She looks at you as if this was her idea.', thanks: {thimble: 'There’s my girl. Did they frighten you? Did they RUN at you?', '': 'Well caught! Thimble will want her back. I’ll walk her over.'}, coins: 30, items: {stillpear: 1}},
  {id: 'cheese', name: 'Runaway cheese', start: 'There is a cheese loose! Catch it!', look: 'A whole cheese, rolling along on its edge. It is not going downhill. There is no hill.', slips: 1, cry: [['nettie', 'Stop that CHEESE!'], ['magda', 'My CHEESE! Trip it up!'], ['garrick', 'I’d help, only it’s winning.'], ['', 'Mind the cheese!']],
    slip: ['It goes between your feet. It meant to.', 'You get a hand to it. It gets a yard on you.'], caught: 'You fall on the cheese. The cheese stops. Somebody claps.', thanks: {nettie: 'It’s the third one this week. I don’t know WHO keeps inviting them out.', '': 'You FELL on it! Have a bit. The bit you fell on.'}, coins: 25, items: {bread: 2}},
  {id: 'crowkite', name: 'Hat thief', start: 'A crowkite has stolen a hat! Get it back!', look: 'A crowkite with a constable’s hat in its beak. The hat suits it.', slips: 2, cry: [['muddle', 'My HAT! It’s got my HAT!'], ['reed', '(quiet) That is a Watch hat. That is technically an arrest.'], ['', 'That bird’s got a hat!']],
    slip: ['It hops exactly as far as your arm. Then one more.', 'It puts the hat on to look at you. Then off it goes.'], caught: 'You get the hat. The crowkite keeps its dignity, and a bit of the strap.', thanks: {muddle: 'You GOT it! It’s been higher than I ever have, that hat.', '': 'That’s Muddle’s! It’s got MUDDLE sewn in, and a note about lunch.'}, coins: 0, items: {lost_hat: 1}},
  {id: 'lantern', name: 'Lantern', start: 'There is a light, a little way off. It is moving.', look: 'Somebody is out late with a lantern. You can see the lantern.', slips: 99, when: 'night', cry: [['', 'Don’t follow that.'], ['muddle', 'I’m not on duty. I’m not ANYWHERE.'], ['ilse', '(quiet) Let it go home.']],
    slip: [], caught: 'It goes out. When you get there the lantern is on the ground, and the glass is cold. There is no candle in it.', thanks: {'': '(quiet) It does that. It stops when you stop. So we don’t start.'}, coins: 0},
];
/** the rules treat them as creatures that nobody can hurt */
export const LOOSE: Record<string, MobDef> = Object.fromEntries(RUNAWAYS.map(r => ['loose_' + r.id, {id: 'loose_' + r.id, name: r.name, level: 1, hp: 1, style: 'melee', weak: 'melee', max: 0, acc: 0, def: 0, speed: 9, range: 1, respawn: 9e9, look: r.look, coins: [0, 0], drops: [], loose: r.id} as MobDef]));

// ------------------------------------------------------------ things that turn up. Give them back, or don't
const L = (id: string, name: string, c: string, desc: string) => I(id, name, 'twine', c, 1, desc);
L('lost_hat', 'Constable’s hat', '#4c5a8c #d9b04a', '“MUDDLE” is sewn inside, and “lunch is in the OTHER hat”. Constable Muddle walks the market.');
L('lost_teeth', 'Somebody’s teeth', '#f3ead8 #d88a8a', 'A full set, warm from the sun. They look pleased with themselves. Who has gone quiet lately? Try Old Barnaby.');
L('lost_mitten', 'Very small mitten', '#c9594a #f3ead8', 'The label says KIP (LEFT). Kip plays in the square.');
L('lost_list', 'Shopping list', '#f6ead0 #5a3820', '“Eggs. Flour. Apologise.” The handwriting is in a hurry. Ada Penn is always in a hurry.');
L('lost_letter', 'Letter folded like a bird', '#f4efe2 #b48ad0', 'It smells of violets and has been refolded many times. “P.V.” Lady Perpetua takes the air in the High Town.');
L('lost_ladle', 'Good ladle', '#c8ccd4 #8a5a34', 'There is a notch on the handle for every person it has been pointed at. Nettie sells food in the market.');
L('lost_specs', 'Pair of spectacles', '#d9b04a #cfe4f2', 'The arms are marked in inches. Oswin Tape measures things in the High Town.');
L('lost_bell', 'Little ferry bell', '#d9a441 #f6e0a0', 'You ring it when you are leaving. It has gone green. Aldo has a ferry, down by the old bridge.');
L('lost_advert', 'Card from a shop window', '#f2e2b8 #3a5a8c', '“WANTED: position. Any. Sitting preferred.” Fourteen pin holes. Garrick Moss is between jobs.');
I('button', 'Brass button', 'coin', '#d9a441 #f6e0a0', 3, 'It fell out of the sky with a lot of others. It has a thread in it. It was SEWN to something.', {stack: true});
export interface Lost { who: string; ask: string; say: string[]; coins: number; items?: Record<string, number>; near: string }
export const LOST: Record<string, Lost> = {
  lost_hat: {who: 'muddle', ask: 'Is this your hat?', near: 'A hat comes down out of the sky, turning over.', coins: 35, say: ['muddle: My HAT! Where WAS it?', 'muddle: ...Has it been washed? It’s never been this colour.', 'muddle: Here. That’s my hat money. I keep it in case of hats.']},
  lost_teeth: {who: 'barnaby', ask: 'Are these yours?', near: 'Something on the ground is smiling at you.', coins: 45, say: ['barnaby: (quiet) Where did you... no. Don’t say it loud.', 'barnaby: I’ve had soup since the end of last week. I told everybody it was a CHOICE.', 'barnaby: (click) There. Now then! I once bit a man in half. Before your time.']},
  lost_mitten: {who: 'kip', ask: 'Is this your mitten?', near: 'You nearly tread on a very small mitten.', coins: 0, items: {button: 1, bread: 1}, say: ['kip: That’s my LEFT one! Pell said a pirate had it!', 'kip: ...Are you a pirate?', 'kip: You can have my lucky button. And half my lunch. It’s the half with the bite in.']},
  lost_list: {who: 'ada', ask: 'Did you drop this list?', near: 'A bit of paper slides along the ground. There is no wind.', coins: 40, say: ['ada: Oh, my list! Eggs, yes. Flour, yes. I’ve done all those.', 'ada: (quiet) I’d rather hoped I had lost the last one.', 'ada: Well. It’s found now. I shall have to go and be sorry at somebody.']},
  lost_letter: {who: 'perpetua', ask: 'I think you lost a letter.', near: 'A paper bird glides over your head and lands on its nose.', coins: 80, say: ['perpetua: One has never seen it before. (quiet) Did you read it? ...It is not finished.', 'perpetua: One does not POST them. One folds them, and the wind takes them over the wall.', 'perpetua: There is no wind, of course. One goes on folding.']},
  lost_ladle: {who: 'nettie', ask: 'Is this your ladle?', near: 'There is a very good ladle in the road.', coins: 40, items: {bread: 2}, say: ['nettie: My good LADLE! I’ve accused FOUR people of having that!', 'nettie: I’ll have to go round and un-accuse them. That’s an afternoon gone.', 'nettie: Three of them. Garrick can stay accused. It’ll be something, one day.']},
  lost_specs: {who: 'oswin', ask: 'Are these your spectacles?', near: 'Something glints on the ground. It is looking at you.', coins: 55, say: ['oswin: Who’s that? You’re a brown shape. A TALL brown shape.', 'oswin: (happy) Ah! Oh, that’s much better. You’re not brown at all.', 'oswin: I have measured this whole street without them. I had better go and tell people about their doors.']},
  lost_bell: {who: 'aldo', ask: 'Is this off your ferry?', near: 'You hear one small “ting”. There is a bell by your foot.', coins: 50, say: ['aldo: That’s HER bell. You ring it as you’re leaving.', 'aldo: Give it here. No, don’t RING it. Don’t...', 'aldo: (quiet) Ten years, and I still put my foot out for the boat.']},
  lost_advert: {who: 'garrick', ask: 'Is this your card?', near: 'A card flutters down and lands the right way up.', coins: 12, items: {stillpear: 1}, say: ['garrick: That card’s been in fourteen windows. It’s got more experience than I have.', 'garrick: I’d pay you, only I’ve no job. If I’d a job I’d not need the card.', 'garrick: Here’s twelve coins and a pear. Don’t tell anybody I’ve got twelve coins.']},
};

// ------------------------------------------------------------ people who come over
export interface Caller { who: string; id: string; call: string; say: string[]; replies: Reply[] }
export const CALLERS: Caller[] = [
  {who: 'reed', id: 'census', call: 'Excuse me. It’s a form.', say: ['reed: (quiet) I have to ask this of everybody. Question one. Are you here?'], replies: [
    ['Yes.', 'b', ['reed: Good. That’s most of them.', 'reed: There’s fifteen coins for taking part. There’s a form for that as well. I’ve signed it for you.'], {coins: 15}],
    ['I’d rather not say.', 'c', ['reed: “Declined to be here.” That’s... I’ll need the other pen.', 'reed: Take the fifteen coins. Then at least SOMETHING was here.'], {coins: 15}],
    ['Where’s here?', 'h', ['reed: ...There isn’t a box for that.', 'reed: (quiet) I’ll draw one. No, it’s all right. I like drawing them.'], {coins: 15, mood: 1}]]},
  {who: 'kip', id: 'elbow', call: 'Oi! Star person!', say: ['kip: Pell says people who fell out of the sky can lick their own elbow. Is it TRUE?'], replies: [
    ['Try to lick your elbow.', 'k', ['note: You try. You try the other one. It takes longer than it should.', 'kip: (laugh) You CAN’T! PELL! THEY CAN’T!', 'kip: That was the best thing I’ve seen all week. Here.'], {items: {button: 2}, mood: 1}],
    ['Only when nobody is looking.', 'c', ['kip: (scared) ...I’ll look away. Go on.', 'kip: Did you do it? You DID! PELL!'], {items: {button: 1}, mood: 1}],
    ['No. Nobody can.', 'b', ['kip: That’s what somebody would SAY, if they could.'], {}]]},
  {who: 'lettie', id: 'sock', call: 'Stand still, dear! You dropped this!', say: ['lettie: One sock. I’ve washed it, and I’ve washed it again to be sure.'], replies: [
    ['That isn’t mine.', 'b', ['lettie: It is NOW. It’s clean. I’m not putting a clean sock back on the ground.', 'lettie: There’s ten coins in the toe. That was in there when I found it. It’s clean too.'], {coins: 10}],
    ['Thank you. I missed it.', 'k', ['lettie: (quiet) There. You see? Somebody always does.', 'lettie: There’s ten coins in the toe. I ironed the ones that would.'], {coins: 10, mood: 1}],
    ['What happened to the other one?', 'h', ['lettie: What other one? Socks don’t come in TWOS, dear. They come one at a time, out of the sky, like everybody.'], {coins: 10}]]},
  {who: 'barnaby', id: 'mistake', call: 'It’s YOU! After all these years!', say: ['barnaby: You haven’t changed! You still owe me for the goose!'], replies: [
    ['We have never met.', 'b', ['barnaby: That’s what you said LAST time. And then there was the goose.'], {}],
    ['How much was the goose?', 'k', ['barnaby: (laugh) How MUCH! It wasn’t a matter of money! You had to be there! You WERE there!', 'barnaby: Here, have a pear. Now we’re even. Now YOU can’t say I never gave you a pear.'], {items: {stillpear: 1}, mood: 1}],
    ['The goose started it.', 'c', ['barnaby: (laugh) It DID start it! I’ve been telling them for FIFTY YEARS!', 'barnaby: Nobody ever takes my side about that goose. Here. Twenty coins. For the truth.'], {coins: 20, mood: 2}]]},
  {who: 'perpetua', id: 'bet', call: 'You there. One requires an opinion.', say: ['perpetua: One has a very small bet on. It is not done to say so. What day would YOU say it is?'], replies: [
    ['Monday.', 'b', ['perpetua: Monday. That is what the bridge man says. He has been saying it for ten years.', 'perpetua: (quiet) One put one’s money on Thursday. One misses Thursdays.'], {}],
    ['Thursday.', 'k', ['perpetua: (happy) Thursday! There. One KNEW that somebody would come along.', 'perpetua: That is twenty coins from the flower man. You shall have them. One only wished to be right.'], {coins: 20, mood: 1}],
    ['What did the others say?', 'h', ['perpetua: Six said Monday. One said “late”. One asked who one was, and one found that one had to think about it.'], {}]]},
  {who: 'garrick', id: 'tip', call: 'Psst. Want to buy a fact?', say: ['garrick: I notice things. It’s all I’ve got time for. Fifteen coins, and I’ll tell you about something nobody’s looked at.'], replies: [
    ['Go on, then. (15 coins)', 'k', ['TIP'], {coins: -15}],
    ['Is it a real fact?', 'h', ['garrick: It was real when I saw it. I can’t speak for what facts do afterwards.', 'garrick: Tell you what. First one’s free. Then you’ll come back, and I’ll have a TRADE.', 'TIP'], {}],
    ['Not today.', 'b', ['garrick: No. That’s what everybody buys.'], {}]]},
  {who: 'ferrow', id: 'measure', call: 'Hold still! Don’t land!', say: ['ferrow: Arms OUT. Now think about falling. Not DOING it! In the head! Which side of the head?'], replies: [
    ['Put your arms out.', 'k', ['note: The Doctor walks all the way round you with a bit of string.', 'ferrow: Yes. YES. You lean. You ALL lean. A finger’s width, and always the same way.', 'ferrow: Which way? Oh, up. Here, for your trouble.'], {coins: 25, mood: 1}],
    ['Have you tried falling yourself?', 'c', ['ferrow: Off the harbour wall! Twice! Into a net, both times! I had SPECIFICALLY asked for no net!', 'ferrow: Useless. Nought point nought. I only went DOWN.'], {mood: 1}],
    ['I would mind, yes.', 'b', ['ferrow: “Subject declines.” Splendid! You all decline in the same KEY! I have it here! It goes hm, hm, HM!'], {}]]},
  {who: 'minnow', id: 'robbery', call: 'STAND and DELIVER!', say: ['minnow: This is a ROBBERY. I’m a pirate. That’s my ship, the one that’s a crate.'], replies: [
    ['Hand over a coin.', 'k', ['minnow: ...A whole ONE?', 'minnow: Nobody’s ever DONE it before. I don’t know what happens now. D’you want a receipt?', 'note: The receipt is a button. It says PAYED on it, in chalk.'], {coins: -1, items: {button: 3}, mood: 2}],
    ['I am also a pirate.', 'c', ['minnow: (ask) What’s YOUR ship, then?', 'note: You point at the sky.', 'minnow: (quiet) ...You can be captain on Tuesdays.'], {items: {button: 1}, mood: 1}],
    ['Deliver what?', 'h', ['minnow: ...I dunno. Whatever you’ve got. Whatever people DELIVER.', 'minnow: Letters?'], {}]]},
  {who: 'mabel', id: 'bush', call: 'You! Come and be a second opinion!', say: ['mabel: That bush behind you. Don’t look. Has it MOVED?'], replies: [
    ['Look at the bush.', 'h', ['mabel: I SAID don’t look! Now it knows.', 'mabel: It was by the wall in the spring. I never put it there. Take this. In case it comes your way.'], {items: {twine: 2}}],
    ['No.', 'b', ['mabel: That’s what it WANTS you to say.'], {}],
    ['I think it waved.', 'c', ['mabel: (sad) At YOU? It’s never waved at me. I’ve watered that bush for six years.'], {mood: 1}]]},
];
/** what the people nearby say when it rains buttons */
export const BUTTONS: [string, string][] = [['osric', 'Nobody MOVE! What size are they?'], ['lettie', 'I’ll have to wash the SKY next.'], ['pell', 'It’s raining COATS! Just the shut-y bits!'], ['reed', '(quiet) I’m not writing that down.'], ['', 'Ow. Ow. Ow.'], ['', 'It was spoons, last time.']];
