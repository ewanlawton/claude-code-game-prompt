/** What is said on the dark card when something gets the better of you. Two for each creature, taken in turn. Plain, dry, never cruel. */
export const LAST: Record<string, [string, string]> = {
  wharfrat: ['It has already told the other rats.', 'It was after your lunch. You were in the way.'],
  nibbler: ['A mouse. With an umbrella hat. We shall say it was dark.', 'It has gone back to its cheese. It did not look back.'],
  chaffling: ['Beaten by breakfast.', 'It is straw. It is mostly gaps.'],
  dripling: ['You are not so much hurt as soaked.', 'It has made a puddle where you were. It seems proud.'],
  crowkite: ['It did not even want the buttons.', 'It is up there now, telling it differently.'],
  gloamling: ['It only wanted a hug. It is made of dark.', 'It put the light out after you. Tidy.'],
  bramblehog: ['It was not angry. It was just going that way.', 'Step sideways. Everybody says so afterwards.'],
  stoneback: ['It sat down. You were underneath.', 'It has not noticed yet.'],
  galecrow: ['It has your hat. You were not wearing a hat. It has one anyway.', 'It laughed the whole way down.'],
  thornback: ['Four hundredweight of hog and not one apology.', 'It has gone back to its acorns.'],
  mossback: ['It took its time. You had plenty of warning.', 'There is moss on you now. That will not come out.'],
  longshade: ['It folded you up like a napkin.', 'It was there before the lamp was. It will be there after.'],
  tatter: ['“MIND THE BEETS,” it said, to nobody.', 'He raked over the spot. He is thorough.'],
  doorkeeper: ['The door is still shut.', 'It knocked first. You have to give it that.']
};
/** “A bramble hog”, but “Old Tatter” and “The Doorkeeper” */
export const aFoe = (n: string) => /^(Old|The) /.test(n) || !n ? n || 'Something' : 'A ' + n[0].toLowerCase() + n.slice(1);
