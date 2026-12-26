/** One badge from every tutor in the Cradle. `c`: ground, rim and picture colours. */
export interface Badge { id: string; name: string; did: string; c: [string, string]; art: string }
export const BADGES: Badge[] = [
  {id: 'hobb', name: 'Boot badge', did: 'Found your legs', c: ['#3f6f9a', '#e0b65a'], art: 'boot'},
  {id: 'pim', name: 'Button badge', did: 'Got dressed', c: ['#7a5a9a', '#e0b65a'], art: 'tunic'},
  {id: 'ash', name: 'Leaf badge', did: 'Chopped and fished', c: ['#4a8a4a', '#e0b65a'], art: 'leaf'},
  {id: 'marl', name: 'Skillet badge', did: 'Cooked a sprat', c: ['#c0622f', '#e0b65a'], art: 'pan'},
  {id: 'maud', name: 'Quill badge', did: 'Signed the records', c: ['#8a3f4c', '#e0b65a'], art: 'quill'},
  {id: 'gritta', name: 'Hammer badge', did: 'Forged a sword', c: ['#5b6470', '#e08a4a'], art: 'hammer'},
  {id: 'brock', name: 'Whisker badge', did: 'Beat the rats', c: ['#a43b32', '#e0b65a'], art: 'swords'},
  {id: 'tibb', name: 'Key badge', did: 'Used the bank', c: ['#2f6f78', '#e0b65a'], art: 'key'},
  {id: 'wren', name: 'Paper badge', did: 'Cast a spell', c: ['#6a4fb0', '#cfe0ff'], art: 'bird'},
];
export const BADGE_IDS = BADGES.map(b => b.id);
