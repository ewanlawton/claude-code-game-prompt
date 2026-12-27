/** What creatures shout while you fight them. `hit`: you have just started on it. `half`: it is going badly. `gone`: the last word.
 *  Only things with a reason to talk use words: rats have jobs, mice have opinions, crows are rude, shadows whisper. The rest make a noise.
 *  Under 44 letters, or it covers the fight. */
export interface Bark { hit: string[]; half: string[]; gone: string[] }
export const BARKS: Record<string, Bark> = {
  cagerat: {hit: ['Occupied!', 'Visiting is on THURSDAYS!'], half: ['I was here first!', 'Not the tail!'], gone: ['...You can have the bunk.']},
  paperbird: {hit: ['*crinkle*', '*it unfolds one wing at you*'], half: ['*rrrip*'], gone: ['*it folds itself up, neatly*']},
  wharfrat: {hit: ['Oi! On my BREAK?', 'Have you got a permit?', 'Mind the HAT!'], half: ['I’ve got kids! Thirty-one of them!', 'I know people! They’re also rats!', 'Reed cried, you know!'], gone: ['Tell Ma... the hat’s hers...', 'Put it... on my timesheet...', 'Clocking... off...']},
  nibbler: {hit: ['Mff! Mff mff!', 'It’s MY barley! I licked it!', 'Eep! A tall one!'], half: ['Take the crust! TAKE THE CRUST!', 'I’m mostly cheek!'], gone: ['Not... even... full...', 'Eep.']},
  chaffling: {hit: ['*rustle*', '*an indignant rustle*'], half: ['*something important falls off*', '*it hands you a bit of itself*'], gone: ['*flop*']},
  crowkite: {hit: ['Mine! MINE!', 'Caaa-n I have that?'], half: ['Not the ribbon!', 'You’re pulling it! You’re PULLING it!'], gone: ['Down... again...', '*a long, slow flutter*']},
  galecrow: {hit: ['Look what the ground coughed up!', 'HA! It’s got LEGS!'], half: ['Mind the feathers! They’re a SET!', 'I had wind! Where’s YOUR wind?'], gone: ['Rude...', 'Tell it... I kept some...']},
  dripling: {hit: ['*blup*', '*it splashes your knees, on purpose*'], half: ['*glug?*', '*it points at the empty river*'], gone: ['*a very small plop*']},
  gloamling: {hit: ['Shh.', 'You’re very bright.'], half: ['You’re LOUD. You’re so loud.', 'Just the one lamp. Please.'], gone: ['Oh. It’s warm.']},
  longshade: {hit: ['Stand still. I was measuring you.', 'You left this behind.'], half: ['It was dark here before you.', 'Shorter. Shorter. No.'], gone: ['Noon...']},
  bramblehog: {hit: ['*snff*', '*it lowers its head at your shins*'], half: ['*SNFF!*', '*it is now cross as well as late*'], gone: ['*snff...*']},
  thornback: {hit: ['*a noise like a gate*', '*it has decided about you*'], half: ['*several gates*'], gone: ['*the last gate shuts*']},
  stoneback: {hit: ['...hm?', '...somebody knocking?'], half: ['...oh. That was you.', '...stop that. I’d just got level.'], gone: ['...better, actually.']},
  mossback: {hit: ['...is it spring?', '...mind the moss.'], half: ['...I remember your sort. Smaller.', '...and I had just dropped off.'], gone: ['...five... more... years...']}
};
