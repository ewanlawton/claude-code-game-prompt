/** Things to spend coins on that are worth nothing: a drink for somebody, a round for the room, a bench with your name on it. */
export const INN: Record<string, {who: string[]; say: string; round: string; done: string}> = {
  odda: {who: ['garrick', 'barnaby', 'grudge', 'lettie', 'aldo', 'isolde', 'nettie', 'hettie', 'morrow', 'osric', 'ferrow'], say: 'Eight coins. Who’s it for? And don’t say everybody.', round: 'For EVERYBODY? Ninety. (sly) I’ll use the clean ones.', done: 'That’s going on the tally. There’s a new column.'},
  orla: {who: ['magda', 'fenwick', 'perpetua', 'oswin', 'ambrose'], say: 'Eight coins! Name the sailor!', round: 'All HANDS? Forty-five, and I’ll ring the bell! Mind, it’s a loud bell!', done: 'Drink up! We sail in the morning! ...We don’t. But drink up!'},
  tansy: {who: ['dov', 'nan', 'twyla', 'ned', 'brannagh'], say: 'Eight. Point at them.', round: 'The room? Forty-five. (quiet) That’s good of you. I’ll not make a fuss.', done: 'On the house’s friend, that. Say thank you, you lot.'},
};
export const DRINK = 8;
/** what they say when it arrives. Said over their head */
export const CHEERS: Record<string, string[]> = {
  garrick: ['For ME? I haven’t done anything. I haven’t done anything all DAY.', 'This is the best job I’ve had.'], barnaby: ['I invented this drink. In a boat.', 'Your very good health! And the goose’s.'], grudge: ['What’s wrong with it?', '...Fine. It’s fine. Don’t look at me like that.'], lettie: ['Is the cup clean? I’ll just do the cup.', 'Oh, it’s warm. I like it when it’s warm.'],
  aldo: ['To the boat.', 'To the tide. Whenever it’s ready.'], isolde: ['I SAW this coming, darling. No, really. I saw you point.', 'I shall read the bottom. It says: “more”.'], nettie: ['I’m not CRYING, it’s onions! I’ve got onions on me!', 'Was it HOT? I like them HOT!'], hettie: ['Nettie! NETTIE! Somebody bought me a drink!', 'I’ll put a marrow by for you.'],
  morrow: ['I’ll tell the skate about this.', 'She’d have liked you.'], osric: ['A person of taste. I said so to the haddock.', 'I shall toast you in four colours.'], ferrow: ['Remarkable. It stays IN the cup.', 'I must ask: did you feel UPWARD when you paid?'],
  magda: ['You’ll have a pie for that. You’ll have a LID, anyway.', 'Oh, get on with you.'], fenwick: ['For me? I would have brought a flower.', 'It is the exact brown of a late dahlia.'], perpetua: ['One doesn’t usually. (quiet) One would like to.', 'How very kind. I shall write to somebody about it.'], oswin: ['A pint and one thumb. I’m having the thumb as well.', 'Very level. Very nice and level.'], ambrose: ['How thoughtful. I shall drink it at the proper minute.', 'Not yet. ...Not yet. ...Now.'],
  dov: ['Ta.', '...Ta VERY much.'], nan: ['I’ve known men propose with less.', 'Sit down, you’ll wear the floor out.'], twyla: ['I’ll tie you something for that.', 'There’s a knot called this. You’d have to see it.'], ned: ['Tastes of smoke. No, wait. That’s me.', 'You’re all right, you are.'], brannagh: ['Is this a BRIBE? ...It’s accepted.', 'I’ll log it. “One. Received. Warm.”'],
};
/** the bench */
export const BENCH = {id: 'namebench', who: 'grudge', cost: 750, ask: 'Would you make me a bench? (750 coins)', at: [97, 74] as [number, number],
  say: ['grudge: A bench. With your NAME on. (long breath) There’s three already nobody sits on.', 'grudge: Seven hundred and fifty. That’s the wood, the nails, and me not saying what I think.'], short: 'grudge: Then you can’t have a bench. You can have a lean. Leaning’s free.',
  made: ['grudge: It’s by the Lantern Stone. I’ve spelt it how it SOUNDS.', 'grudge: It’s level. It’s the only level thing in this town. (quiet) ...I sat on it. To check. For an hour.'],
  look: 'note: “{name} SAT HERE.” You have not, yet. The wood is warm: somebody has. In very small letters, underneath: “It is a good one. H.G.”'};
/** what other people say once it is there */
export const BENCHED: Record<string, string> = {posy: 'There is a BENCH with your name on! I sat on it officially!', garrick: 'I’ve moved in on your bench. I’m keeping it warm. It’s nearly a job.', pell: 'I jumped OFF your bench! Eleven times! It did not break!', lettie: 'I’ve washed your bench, dear.', tobin: 'I inspected your bench. It’s not a bridge. But I inspected it.'};
/** buttons that fell out of the sky, for the museum */
export const BUTTONS_FOR = {who: 'basil', n: 5, coins: 40, ask: 'I have five of the buttons that fell.', say: [
  ['basil: FIVE! And all from the same coat! Look: the same thread!', 'basil: So there is a coat up there, coming undone. (quiet) I hope that somebody is all right.'],
  ['basil: That is ten of them. It is a long coat.', 'basil: I have put them in a row. They look better in a row. I feel better, too.'],
  ['basil: Fifteen. I have begun to sew them onto something. I do not know what it is yet.'],
  ['basil: Twenty! It has turned out to be a sleeve. It is rather a small sleeve. (quiet) I had pictured somebody bigger.'],
  ['basil: More buttons! I have started the other sleeve. One cannot have just the one arm warm.']]};
