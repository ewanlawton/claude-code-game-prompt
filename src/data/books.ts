/** Everything you can pick up and read: books, letters, lists, notices, scratches.
 *  = id | kind | title | who wrote it | where it is: building:furniture, with :2 for the second one of its kind there
 *  then the pages, with --- between them. #note writes a page in the journal (see lore.ts). Facts must agree with LORE.md. */
export type BookKind = 'book' | 'letter' | 'list' | 'notice' | 'scratch';
export const KINDS: Record<BookKind, string> = {book: 'A book', letter: 'A letter', list: 'A list', notice: 'A notice', scratch: 'Something scratched here'};
/** the second look at something to read: before you have read it, and after */
export const BOOK_AGAIN: Record<BookKind, [string, string]> = {
  book: ['The bookmark is a dried fish, very flat. It is a long way from the end.', 'You have read it. You left it a little straighter than you found it.'],
  letter: ['It has been folded so often that it opens by itself.', 'You have read it. You fold it the way it was, and it knows.'],
  list: ['Half of it is crossed out. The other half is underlined.', 'You have read it. You feel that you ought to buy something.'],
  notice: ['There are four holes in the corners and only three pins.', 'You have read it. It would like you to have read it sooner.'],
  scratch: ['You put a finger in the marks. They fit a nail. A finger is too big.', 'You have read it. You look round to see if anybody saw.']};
const TEXT = `
= leaflet | notice | So You Have Fallen | The council | landing:bookcase
Welcome! You have fallen. This is normal. It is the only way in.
Q. Where am I?  A. Safe.
Q. Who am I?  A. A name will be issued.
Q. Is this a jail?  A. Please see page four.
---
Page three. Things you may miss: your past, a hat. Things you will not need: your past.
There is no page four. There is the neat edge of where a page four was.
#cradle_leaflet
= straw_book | book | Straw: A Life in Bedding | Hobb | landing:bookpile:2
Chapter one. Straw.
Chapter two. More straw. You would be amazed how many give up before chapter two.
---
Chapter nine. On crying. They do it on the left, mostly. Turn the straw every morning. Never ask. Say “bit damp in here” and look at the roof.
---
Chapter ten. The old straw goes to a farmer who comes up with a cart. He pays well. He says it is good straw. He looks sad, for a man with good straw.
= drawer | scratch | Under the drawer paper | Nobody has signed it | landing:dresser
Somebody has written on the bare wood, very small, with a nail:
“You looked here. Good. You looked here last time.”
---
You put the drawer paper back. It is only somebody’s joke.
It is only that you make your sevens that way. There are no sevens in it. You just know.
#one_drawer
= soupbook | book | The Other Cook’s Book | The other cook | kitchen:shelf
SOUP, FOR THE FIRST NIGHT. Onions. Barley. A bone. No salt. They bring their own.
---
SOUP, FOR WHEN ONE SAYS A NAME. If they say a name in their sleep, write it here and do not tell the council.
There is a page of names. It is mostly the same six names.
---
On the last page, in a different ink: “I have a cold. Back in a week. Feed the tall one, he pretends he is not hungry.”
#cradle_soup
= names | list | Names, Used and Unused | Quartermaster Pim | records:bookcase
UNA (nine times. A good strong name. Washes well.)
BRAM (no. There is a smith.)
OSK (it was meant to be Oskar. I sneezed.)
---
FITCH (from a jar label.)
TANSEL (also trousers.)
GREGORY (Brock asked me to take this one off the list. He would not say why. He was holding a very small hat.)
= minutes | book | Minutes of the Council | A secretary who has stopped caring | records:desk
Item one. Biscuits. Carried.
Item two. That we tell them. For, one. Against, eight.
Item three. To find out who voted “for”. Nobody would say.
---
Item four. Whether the trees can hear us. Left until we are indoors.
Item five. The gap in the wall. Has been measured by hand. The hand was returned.
#cradle_vote
= nowalls | letter | A Midwinter Card | T., from inside the bank | vault:bookpile
Dear Tibb. Still walking! Day two hundred and something. It really is all the one room. I passed Stillwind on Tuesday and heard Abacus counting.
---
No walls yet. Plenty of shelves. Somebody has left a chair about every mile, and there is always a cushion on it, and the cushion is always warm.
Do not send anyone. I am having a lovely time. Send socks.
= wrenletter | letter | To Sable, not sent | Wren | tower:bookpile
Dear Sable. You were right about the wall.
Dear Sable. How are the candles?
Dear Sable. I was asked to make something to keep them safe, and I have been thinking about the word “them”.
---
Dear Sable. Suppose it was never the newcomers they meant. Suppose it was everybody else.
I have folded this into a bird six times. I keep unfolding it.
#cradle_them
= excuses | list | Why I Am Not Ready Yet | Dob | cot1:bookpile
1. Legs.
2. Rain. (Never rains. Still.)
3. Would be rude to leave before pudding.
4. Tuesday.
---
19. I looked through the gate, and there was a lady with a sash, and she waved. And I thought, what if I go out there and I am no use to her?
20. Knees.
= pillows | list | Things Found in Pillows | Tansel | cot2:bookcase
A hair. A longer hair. A tooth (mine).
A list of everybody who slept here. It is in order. My name is on it, and under mine there is a new one already.
---
It is not a name I know. I looked it up in the arrivals book. They are not due until spring.
#cradle_pillow
= houserules | notice | Rules of the House | Odda Fenn | inn:sidetable
NO boots on beds. NO beds on boots. (Number 3,871 knows why.)
Pies: one at a time.
If you wake up and there is somebody at the end of the bed, it is only Fitch. He gets the doors wrong.
---
If it is not Fitch, say good morning, and come downstairs, and do not hurry.
= guestbook | book | The Guest Book | Everybody | inn:shelf
“Good bed.” “Good pie.” “Is it always this quiet?” “Who is Una?” “Good pie again.”
“I dreamed I was still falling and woke up on the floor. Four stars.”
---
Forty years back, one line has a pencil ring round it, in Odda’s hand.
Name: “It does not matter.” Bed: “Not used.” Remarks: “You have still got the same clock. Oh, I am glad.”
#hood_guest
= paintstar | book | How to Paint a Star | Corvin Hask, private | general:bookcase
1. Rock. 2. Yellow. 3. More yellow. 4. Blow on it. 5. BELIEVE.
If they ask why it is wet, say it is weeping for the sky.
---
Last page, no jokes on it: “Sold, one star, two coins. I had the wrong basket. It was WARM. She had grey gloves, and she said thank you as if I had given her a kitten.”
“Find her. Do not tell Isolde.”
#small_gloves
= boxlog | book | The Humming Box: a Record | Abacus Quill | bank:desk
Thursday. Three hundred and seven boxes. Friday, three hundred and six.
Thursday. We opened it. A crack. We are not proud of it.
---
It says one number, each midnight, in a pleasant voice. Then it is quiet. The next night the number is one less.
We have written the numbers down, and locked up the paper, and lost the key on purpose. It was not a large number.
#hood_number
= hms | list | On the Wall, in Chalk | Not Bram’s hand | smithy:rack
Hm (short): yes. Hm (long): no. Hm (up at the end): the customer is an idiot.
Hm (twice): the customer is a rich idiot. Hm (at the fire): it is going well, and do not say so.
---
Hm (with his back turned): his hands are bad today.
Nine of them, worked out over most of a lifetime by somebody with a stone chisel for a pencil. The ninth only says: “I know this one.”
#small_hms
= toolnames | list | Register of Tools | Gunnel Tooke | tools:bookpile
SUSAN, hammer. Sings.
BERNARD, saw. Resting.
THE TWINS, pliers. Do not lend out one without the other. We tried it. It was awful.
---
NO NAME. From the river bed. Warm. Points at people. I have asked it. I sat up with it all night and asked it nicely.
I think it has a name, and it is waiting for somebody who knows it.
= perrinletter | letter | To the Court of the Drownlands (the fourteenth) | Perrin Stitch | clothes:papers
Your Dampnesses. I enclose, once more, a sleeve.
I quite see that you are busy, being under water. But one does feel that a single word, even “no”, even “beige”...
---
P.S. The cloth is not mine. It is Osric Weft’s, and it is the finest I ever cut. I should like that written down somewhere, even here, where I shall not send it.
#small_sleeve
= roster | notice | Guardhouse Roster | Warden Ilse | guard:rack
MONDAY NIGHT: Ilse. TUESDAY NIGHT: Ilse. WEDNESDAY NIGHT: Ilse.
Somebody has written: “Captain, GO TO BED. Brisk.”
Under it, very neatly: “No.”
---
On the back is a drawing of a corridor, with little doors. She has numbered them. Two, three, four, up to twelve. At the start of the row there is a hole, where the pencil went through the paper.
#one_roster
= plants | book | People, as Plants | Mother Sorrel | hut:bookcase
FITCH: bindweed. Gets everywhere. Pretty, if you leave it be.
LUMEN: sunflower. Heavy head. Faces whatever is brightest.
HOLLIS: thistle. Bees love him. Do not tell him.
---
ILSE: a night flower. I have never seen it open, and I have never said so.
LETTIE: mint. PELL: dandelion clock. How long have you been a clock, my duck?
YOU: not up yet.
= flatbread | list | Nettie’s Own Flatbread | Nettie Crumb | cottage:dresser
1. Get up at four.
2. Go round to the Second Oven, by the BACK.
3. Say, “Una, love, two dozen of the flat.”
4. Shout about it all day.
---
There is a fifth line, in a floury thumb and somebody else’s spelling: “5. Look suprised when she thanks you.”
= granfenn | book | A Doorframe Diary | Great-great-gran Fenn | cottage2:bookpile
The first one came down in the top field, in the night. I heard the hay. I went out with a lamp, and there were already four gentlemen there from the council, with a blanket.
---
They said, do not start your marks yet. Start with the next one. I said, why, what is wrong with this one? They gave me a pie.
I ate it. I am not proud. But I started at two, and I cut the two DEEP, so that somebody would ask.
#one_pie
= fourteen | letter | First Reminder | Tobin Rusk | rusk:bookpile
To the Bridge Office. Sirs. It is Monday. I have not been paid. I expect it will be tomorrow. Yours, T. Rusk.
---
There are a great many of these. They are all the first reminder. They are all dated Monday.
The ink at the bottom of the pile has gone brown.
#still_pile
= hymn32 | letter | Hymn Thirty-Two, a start | Winna Sedge | chapel:altar
“And there were lanterns, all in a row, and none of them did flicker, O,
And two by two we were let go,
And somebody left the door...”
---
Then “ajar”. Then “ajar” is crossed out. Then “open”. Crossed out.
Then, very small, as if somebody might be reading over her shoulder: “Who was the somebody?”
#knock_32
= pew | scratch | Under the Pew | Three hundred years of bored people | chapel:pew
“B + D.” “bored.” “BORED.” “LUMEN SINGS FLAT.” “Hollis was here, and this pew wants a new leg.”
---
Right at the back, where the wood is black with age, one is cut very deep. It is not a joke or a heart.
“IT WAS NOT THE WIND WE SHUT OUT.”
#knock_pew
= colnames | list | The Best Ones | Col Harrow | harrow:dresser
GERTRUDE (chin). THE BARON (eyebrows). LITTLE UNA. BESS (it has got her chin and all, it is uncanny).
---
I eat the others. I am not daft. You have got to eat. But I say sorry, and I do not look at the faces.
= complaints | book | Complaints About the Weather, Volume 212 | The public | weather:bookcase
“Too windy.” “Too windy.” “My hat.” “Too windy for soup.” “MY HAT, AGAIN.” “Could it be less windy on Saturday, there is a wedding.”
---
The last entry in the last volume is one line long, in a hand that shook.
“I am sorry about what I said. Please may we have it back.”
#night_hat
= winds | book | A Field Guide to Winds | Maudie Gust | weatherw:bookpile
THE SLAMMER. Doors, mostly. Means well.
AUNT DRAUGHT. Always there. Never invited.
THE HATTER. One big puff and away over the roofs, laughing.
---
NOON GUST. Mine. I trained her from a sniffle. Straight down the drying green, once round the well, and home.
She used to come and sit in my in-tray after. I would not have told anyone that. She was not heavy.
#ways_noon
= rainnote | letter | Gone to Lunch | R. | weathere:papers
C. Gone to lunch. A friend has sent for me. Do not touch my cup, I will want it.
---
P.S. The friend is not somebody you know. I am not sure it is somebody I know. But they asked so nicely, Cuthbert, and nobody ever asks for rain.
The ink has not dried. It has had years.
#gerald_note
= fogjar | notice | On the Jar | The Office of Fog | towerw:readtable
FOG. ONE JAR. LAST OF ITS KIND. DO NOT OPEN.
Under that: “Opened. Sorry. T.F.”
Under that: “It only looked round the room, and then it got back in.”
= history | book | An Honest History of Stillwind | Several people, arguing | library:bookcase:2
The town was founded by the Fenns. (It was the Marrows.) It was founded by the Marrows, who stole it from the Fenns. (BORROWED.)
---
The old stones on the bridge were here first. Nobody knows who stood them up. They were found in a ring, with a gap in the ring, as if one had got up and gone home.
---
In the margin: “Do not write about the gap.” In the other margin: “Why?” In the first margin: “Because I have been to look, and it is the size of a door.”
#fifth_gap
= drains | book | A Practical Guide to Drains | J. Grudge, plumber | library:bookcase:5
A drain is a promise. You say to the water: go down here, and I will see you right.
---
If ever a WHOLE river goes at once, do not look down the hole. That is not a leak. A leak is when water gets out. That is when something has pulled the plug.
Under this, in newer ink and with great respect: “Well I never. H.G.”
#night_drain
= explained | book | The Prophecy Explained, Seventeenth Printing | A Scholar | library:bookcase:8
First printing: it will be number 40. Second: it will be number 200. Fifth: we never said number 200.
Eleventh: it will be a woman, a man, or a horse.
---
Seventeenth: I have been to the Cradle, and I asked to see page thirty. They were very kind. They gave me lunch. I do not remember lunch.
It is probably fine. Please return this book on time.
#page_lunch
= rivernote | book | What She Says | Gerald Tarry, netman | library:bookcase:11
Spring. She says “hush” over the stones and “well, well” under the bridge.
Summer. She does not say much. Nan came down and sat. We ate plums.
---
Last page. She has started saying a word. Every night, when it goes quiet. I thought it was my name. It is not my name. I think she is answering somebody.
I shall go down and ask her. Back for supper.
#gerald_book
= kinddoor | book | The Kind Door: for small children | Nobody will say | library:bookcase:13
There was a door that loved to be knocked on. “Who is there?” said the door. “Only me,” said you. And it opened, because it was kind.
---
There were twelve kind doors. The first one was the oldest. “Who is there?” it said. “Only me,” said you. And it said: “No. You are already inside.”
---
Goodnight.
#knock_story
= rightboot | letter | From the Right Boot | The right boot | museum:papers
Dear Museum. Thank you for your kind letter. I am glad the left is well. We were never close. We were always, if you like, one step apart.
---
I will not come. I am walking now, and I like it. I have got as far as the Drownlands. There is a man here who puts his shoes in a row, and I have told him to stop that.
Yours, R. Boot.
= spoons | book | Spoons: a Theory | Basil Knapp | museum:bookpile
Ninety-one. I have laid them in the order they fell. I have measured the bends.
If you put your eye to the end of the row, all the handles point the same way. They point UP.
---
You only get a bend like that by stirring. Something very big, and very thick, and round and round, for a very long time.
I have stopped having soup.
#fall_spoons
= guild | notice | Rules of the Trades Hall | The guilds | trades:bookcase
1. No blacksmithing on the piano.
2. There is no longer a piano.
3. The Weavers and the Dyers are to use separate kettles until further notice. The notice is hung in the kettle.
= captainlog | book | Log of the Becalmed | Captain Orla | becalmed:sidetable
SUNDAY. Eleven passengers, all hoods. Paid in old money. One asked if we would be late. I said, for what? They said, “Exactly.”
Thirty fathom. Lovely blow. Anchor down.
---
MONDAY. No fathom. No blow. No passengers. Eleven beds, not slept in, all bolted from the inside.
On each pillow, a coin for the maid. I have not spent them. They have got the wrong number of sides.
#gerald_coins
= daughters | letter | Dear Miss Dent (any) | Various young men | armoury:crate
“Dear Miss Dent, I saw you wheel the cart by moonlight, and what an ARM.”
“Dear second Miss Dent, your sister has not replied.”
---
“Dear Dame Hilda. I called for your daughters, and there was only a cart, going down a slope. It stopped at my feet. We looked at each other for some time. I should like to call again.”
= robbery | letter | Receipt for One Robbery | Decimal Quill | bank2:bookcase
TAKEN: nothing. LEFT BEHIND: one scarf, one apology, one cough sweet.
Time spent sitting down: an hour. Tea: two cups. Cried: both of us, a bit.
---
He brings a coin every Tuesday “towards it”. There is no “it”. We have opened him an account. He is our best customer.
= repairs | book | The Repairs Book | Tick and Father | clock:shelf
Watch, stopped. Mended. Clock, slow. Told it so. Clock, cuckoo. Cuckoo has moved out. Let the room.
---
Forty years back, in the father’s hand: “Clock, no maker’s name. Goes backwards. Goes very WELL backwards. Customer in a hood. To be collected when it gets to the end.”
“Not repaired. I do not think it is broken.”
#hood_clock
= swan | scratch | A Page From a Sketch Book | Hedley | gardener:table
A swan. A swan’s wing. Ninety feathers, each with a number. A swan looking over her shoulder at somebody.
---
On the back is a drawing of a hedge that is not a swan at all, by anybody’s measure. It has been drawn with much more care than the others. He has put in every lump.
#small_sketch
= passwords | list | Passwords, Current | Sergeant Brisk | barracks:rack
MON: “Barley.” TUE: “Not barley.” WED: “Is that barley?”
THU: (discontinued. Everybody guessed “barley”.)
---
One is ringed in red, with no day beside it. “If they know this one, open the gate, and do not look at their faces.”
The word has been burned out with a hot nail.
#night_password
= candles | book | Orders, Wax and Wane | The candlemaker | candle:shelf
CHAPEL: sixty, short. SABLE: six, and she wants to talk to them first. WEATHER HOUSE: two, to read “Still” by.
---
HEATH STATION: one a week, long. Paid for in feathers, left on the step before light. Nice clean feathers. Somebody has brushed them.
I have not mentioned it. It is empty, the Heath station. Everybody says so. But that is a lot of candle, for empty.
#gerald_candle
= cratelabel | notice | The Label on the Crate | Printed | wares2:crate
TO: WAREHOUSE TWO, SOUTHBANK. THIS WAY UP. KEEP DRY. (It is dry. It is very dry. It is the driest thing in the building.)
---
FROM: WAREHOUSE TWO, SOUTHBANK.
If not collected, do not return to sender. Sender will collect.
#gerald_label
= slate | list | The Slate | Big Tansy | drydock:shelf
DOV: 2. NED: 6, and a hat. MAGGS: 3, and a stool. ORLA: 38. (She says she is good for it. She is, and all.)
---
GERALD:
There is no number beside it. There is not going to be.
= knots | list | Knots | Twyla Knot | ropes:rack
KNOTS I KNOW: one hundred and twelve.
KNOTS I DO NOT: two.
---
I drew them. I drew one, and I turned the page round, and it was a drawing of the other one.
I put my finger in to see where it went. It took me a good while to get it back. It was COLD in there. There was a draught.
#night_draught
= melting | list | Ways to Melt Him | Cinder Maggs | foundry:rack
1. Coal. 2. More coal. 3. Osbert’s fat. (NEVER AGAIN.) 4. Shouting.
17. Bram’s bellows. 18. Bram.
40. Leaving him be. 41. Asking nicely.
---
42. I told him about my mum. Just talking, while I banked the fire. I am not saying anything. But there was a drip. It ran UP the wall.
#night_drip
= dyes | list | Colours, for Moods | Willa Madder | dyer:shelf
MONDAY GREY. PUDDLE. SORRY BROWN. A RED YOU WILL REGRET. OTHER PEOPLE’S YELLOW.
---
SKY BLUE, THE OLD ONE. I had it off the actual sky. You hang white wool on the top line, on a day with a big wind in it, and you go in and have your tea and you do not look.
You cannot do it now. The wool stays white. I have tried it every spring.
#ways_blue
= nanlist | list | A Shopping List | Nan Tarry | net_a:bookpile
Thread. Lamp oil. Two herring.
“Two” has been crossed out, and “one” written in. Then “one” has been crossed out, and “two” put back.
---
On the other side: “If they ask, he likes the tail end. Remember to complain about his boots.”
#gerald_list
= friedletter | letter | What Is Left of a Letter | Osbert’s mother | cook2:basket
“...and wear the thick ones, because of your feet, love. Now sit down, because there is something I ought to have told you when you were small. You were not born in the ordinary way, Osbert. One night there was a great bang in the yard, and”
---
The rest is batter.
#living_osbert
= ribbons | list | Names on the Rafters | Ivo Loft | west_c:papers
EDIE PIKE. TOM SEDGE. OLD MOTHER BRANNAGH. THE HARROW BOY (red one). MY MUM. MY DAD.
There are forty-one, each with what they liked to look at.
---
At the bottom: “42. (Blank ribbon. It came in the post. No note. It is the right length for somebody my height.)”
#kites_blank
= eggs | list | Eggs | Granny Thimble | west_a:sidetable
BERYL: 1. MAUREEN: 1. DOREEN: 1. THE DUCHESS: 2, show-off.
MARGARET: 0. MARGARET: 0. MARGARET: 0.
---
Turned back as far as the book goes. Not one. Not ever.
“She knows what an egg IS,” it says, in the margin. “I showed her. She laughed. I have not told the others I heard that.”
#small_eggs
= horseletter | letter | From the Horse | Hob Plod says it is the horse | stables:rack
“Dear Hob. I am well. I am in accounts. The hours are good, and nobody sits on me. I miss the oats. I do not miss the hill.”
---
“P.S. I got to the top. I looked at it for as long as I could. Do not let anybody else come up to look. Not until it has finished getting ready.”
It is in Plod’s writing. He says he does not remember that part.
#night_postscript
= seeker | notice | Hyde and Seeker, Tanners | Seeker | tannery:papers
CLOSED FOR A MOMENT. My partner Mr Hyde cannot be found.
I have counted to a hundred. I have looked in all the usual places. He is very good at this. It has been six years.
= eighth | letter | Notice of Return | The Cradle, Names Department | bakery:papers
“Dear Una (8). You have now left us. Please hand your name in at the gate, so that Una (9) may have it.”
---
Across it, in flour, with a finger: “NO.”
It has been put on the wall over the oven, where another person might have hung a picture.
#cradle_eighth
= speech | letter | What I Shall Say to Them | Wilmot Harrowgate | farmhouse:dresser
FIRST TRY: “GET OFF MY LAND.”
SECOND TRY: “Get off my land, I have a DOG.” (Get a dog.)
---
SEVENTH TRY: “Evening. Mind the trees. There is soup.”
= lodgers | notice | House Rules, The Lodgers | Three of the lodgers | net_d:bookcase
WHO HAD THE CHEESE. OWN UP.
Whoever is in the top room: you pay on time, you are ever so quiet, and you do the stairs. We should like to meet you.
---
Under it, in lovely handwriting: “You did. It was a nice evening. You all cried a little. I will bring more cheese.”
#small_lodger
= cousin | letter | From Bess’s Cousin | Marnie, in the Drownlands | bank_c:bookcase
“...wrong address again, this is for the farm, please pass it up. Tell our Bess I am not cross. Tell her it is only that they have shut the road, and the post goes by eel.”
---
“Tell her the water comes up to the step at night now, and there is one of yours sitting in the empty chair. Came down last week. Sat straight in it. Said, ‘Am I late?’”
#lands_chair
`;
export interface Book { id: string; kind: BookKind; title: string; by: string; house: string; on: string; n: number; pages: string[][]; lore: string[] }
export const BOOKS: Book[] = [];
for (const raw of TEXT.split('\n')) {
  const l = raw.trim(), b = BOOKS[BOOKS.length - 1]; if (!l) continue;
  if (l[0] === '=') { const [id, kind, title, by, at] = l.slice(1).split('|').map(x => x.trim()), [house, on, n] = at.split(':'); BOOKS.push({id, kind: kind as BookKind, title, by, house, on, n: +(n || 1), pages: [[]], lore: []}); }
  else if (l === '---') b.pages.push([]); else if (l[0] === '#') b.lore.push(...l.split('#').map(x => x.trim()).filter(Boolean)); else b.pages[b.pages.length - 1].push(l);
}
export const BOOK: Record<string, Book> = Object.fromEntries(BOOKS.map(b => [b.id, b]));
