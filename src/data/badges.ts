/** One badge from every tutor in the Cradle. `c`: ground, rim and picture colours. */
export interface Badge { id: string; name: string; did: string; c: [string, string]; art: string }
export const BADGES: Badge[] = [
  {id: 'hobb', name: 'Boot badge', did: 'Found your legs', c: ['#3f6f9a', '#e0b65a'], art: 'boot'},
  {id: 'pim', name: 'Button badge', did: 'Got dressed', c: ['#7a5a9a', '#e0b65a'], art: 'button'},
  {id: 'ash', name: 'Leaf badge', did: 'Chopped and fished', c: ['#4a8a4a', '#e0b65a'], art: 'leaf'},
  {id: 'marl', name: 'Skillet badge', did: 'Cooked a sprat', c: ['#c0622f', '#e0b65a'], art: 'pan'},
  {id: 'maud', name: 'Quill badge', did: 'Signed the records', c: ['#8a3f4c', '#e0b65a'], art: 'quill'},
  {id: 'gritta', name: 'Hammer badge', did: 'Forged a sword', c: ['#5b6470', '#e08a4a'], art: 'hammer'},
  {id: 'brock', name: 'Whisker badge', did: 'Beat the rats', c: ['#a43b32', '#e0b65a'], art: 'swords'},
  {id: 'tibb', name: 'Key badge', did: 'Used the bank', c: ['#2f6f78', '#e0b65a'], art: 'key'},
  {id: 'wren', name: 'Paper badge', did: 'Cast a spell', c: ['#6a4fb0', '#cfe0ff'], art: 'bird'},
];
export const BADGE_IDS = BADGES.map(b => b.id);
/** what a tutor says if you stop to chat when you have something else to do. The box in the corner says what it is */
export const NUDGE: Record<string, string> = {
  hobb: 'You’ve got a job on, though. It’s in the box in the corner. I’d love a box in the corner.',
  pim: 'Haven’t you a form to be getting on with? You have. I filled in the top of it for you.',
  ash: 'You are meant to be somewhere. The birds have noticed.',
  marl: 'Go and do your next bit, my friend. I’ll keep something warm. I keep everything warm.',
  maud: 'But don’t let me hold you up! There’s a list! We’re all so fond of the list!',
  gritta: 'Now stop chatting! You’ve WORK to do! So have I! Isn’t it GRAND?',
  brock: 'That’s your rest over. Box in the corner. Next line. Go.',
  tibb: 'You are out of order! Not rude. Out of ORDER. There is an order. You are not in it.',
  wren: 'You’ve got somewhere to be. I mustn’t keep you. That’s... I really mustn’t.',
};
