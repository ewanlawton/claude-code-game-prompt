/** The Still Supper: who comes, where they sit, and what they shout across the table. Seats are counted from the left end of the feast table. */
export interface Guest { id: string; at: [number, number]; /** which way they face: s, n, e or w */ f: 's' | 'n' | 'e' | 'w'; /** in the queue before the food is even out */ early?: boolean }
export const GUESTS: Guest[] = [
  {id: 'nan', at: [0, -1], f: 's'}, {id: 'brannagh', at: [1, -1], f: 's'}, {id: 'grudge', at: [2, -1], f: 's', early: true}, {id: 'barnaby', at: [3, -1], f: 's'}, {id: 'odda', at: [-1, 0], f: 'e', early: true}, {id: 'wick', at: [4, 0], f: 'w'},
  {id: 'pell', at: [0, 1], f: 'n', early: true}, {id: 'fitch', at: [3, 1], f: 'n', early: true}, {id: 'posy', at: [-1, 1], f: 'e', early: true}, {id: 'nettie', at: [-2, 0], f: 'e'}, {id: 'dorrit', at: [4, 1], f: 'w'}, {id: 'bram', at: [5, 1], f: 'w'},
  {id: 'mabel', at: [-1, -1], f: 'e'}, {id: 'aldo', at: [4, -1], f: 'w'}, {id: 'garrick', at: [5, -1], f: 'w'}, {id: 'lumen', at: [0, 2], f: 'n'}, {id: 'winna', at: [-1, 2], f: 'n'}, {id: 'kip', at: [3, 2], f: 'n'}, {id: 'jory', at: [4, 2], f: 'n'}, {id: 'reed', at: [5, 2], f: 'n'},
];
export const FACE = {s: 0, n: Math.PI, e: Math.PI / 2, w: -Math.PI / 2};
/** one at a time, over their heads */
export const TABLE_TALK: [string, string][] = [
  ['pell', 'I have had NINE.'], ['nan', 'Sit up, Gerald’s chair is taken.'], ['grudge', 'It’s not bad. Don’t tell anyone I said.'], ['odda', 'Elbows! Boots! Whose is this elbow?'], ['nettie', 'You’ve got room! That’s not full, that’s RESTING!'], ['fitch', 'I haven’t dropped anything! ...That was already down there.'],
  ['dorrit', 'WHAT’S HE SAY?'], ['bram', 'Hm.'], ['dorrit', 'HE SAYS IT’S LOVELY!'], ['barnaby', 'Best breakfast I’ve ever had.'], ['aldo', 'Pass the salt upstream, would you?'], ['garrick', '...Is there pudding?'], ['lumen', 'O HERRING. O holy herring.'], ['winna', 'Lumen, love, you’ve got it in your sleeve.'],
  ['brannagh', 'To them that’s out! And them that’s LATE!'], ['kip', 'Swap you a head for a tail!'], ['jory', 'Quiet on the farm. Quiet on the farm. Nice, this.'], ['posy', 'Mind the bench! There is no bench!'], ['reed', 'I’m on duty. Go on, then. A small one.'], ['mabel', 'Who folded these napkins into swans?'], ['wick', 'Shh. Not near Supper.'], ['grudge', 'Ha.'],
];
