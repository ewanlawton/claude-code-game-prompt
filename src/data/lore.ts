/** The journal. You write a note in it whenever you hear or read something worth keeping, so people who disagree end up side by side.
 *  == a subject, = a page and its question, then notes: the id used in the speech files (#still_lettie), who said it, and what you wrote down. */
const TEXT = `
== The Fallen
= fall Why do we fall?
fall_sorrel Sorrel | She remembers falling. She was cross. She thinks somebody pushed in front of her.
fall_ferrow Ferrow | We should make a hole. We make a dent. Something soaks up the rest, and Ferrow wants to know where it puts it.
fall_map Ferrow | There is a map of where each of us will land. Ferrow has told nobody. I am not sure I should have been told.
fall_hay Ferrow | Somebody left a haystack for the next one. “It was not me. It never is.”
fall_steer Maudie | No wind that night, and I still came down on a haystack. Maudie thinks something had a hand under me.
fall_carving Dorrit | At the bottom of the carving, small people are holding the others’ feet. Holding them down, or going too? Even the carver could not tell.
fall_up Wick | He once hooked something with four hundred yards of line, straight UP. He cut it. He faces the other way now.
fall_miss Hobb | Most of us land in the Cradle’s straw. A few go wide, through roofs and cabbages, and a closed cart brings them back to start again. It missed one, once. There was only a flat cabbage and a thank-you note.
fall_other Juno | On nine roads, nine of us asked the same thing: “Did you see the other one?” None of us knew why.
fall_pockets Pim | We land in clothes with no pockets. Somebody made sure we could not carry anything.
fall_tool Gunnel | A nameless tool from the river bed. It turns to point at people like me.
fall_museum Basil | A door knocker fell once. If you knock on it, it knocks back. Not if you do four.
fall_case Basil | A glass case fell with nothing in it. There is a smudge on the inside. The smudge moves.
fall_tart Marl | One of us ate plum tart and said “oh, it’s her birthday”. She never found out whose.
fall_double Birdie | She met herself in the hedge. Herself said “not yet”.
fall_spoons Basil’s theory | Ninety-one spoons, and all the handles point up. You only get a bend like that by stirring.
fall_pear The Far Orchard | One pear tree leans toward the Cradle with its arms out. Nine stakes, pulled up and laid down neatly.
fall_pear2 The Far Orchard | I tried to shake hands with it. It threw a pear at me.
= living Who stayed?
living_fitch Fitch | A year ago Fitch fell over Posy’s basket and decided to save the world tomorrow.
living_una Behind Una’s flour | Landing boots like mine, cleaned every night, with one bit of straw left in. There are no aunties. She has not said so, and nor have I.
living_roof Tamsin | One of us went through the mill roof and mended it with a door. The council’s cart came for her. She said she would send the rope back.
living_reed Reed | Three of us have papers. A few more change the subject. Reed has not asked, because he is tired, not cruel.
living_tansy Tansy | There is a table at the back of the Dry Dock where nobody asks you your number.
living_tibbs Tibb Fallow | There are two Tibbs. Their mother was tired. This one says he came first.
living_tibbs2 Clerk Tibb | The other Tibb says HE came first.
living_osbert What is left of a letter | “There was a great bang in the yard, and...” The rest is batter. I do not think Osbert knows.
= words What do they call us?
words_drop Hollis | Drop. A useless one is a drip. A splash is one that landed on somebody. A good one is called a neighbour. There have been about three.
words_jetsam Brannagh | Jetsam: what a ship throws over so that it stays afloat. “You want to be asking what ship.”
words_overboard Orla | Overboards. You do not ask who. You throw a rope.
= one Who was Number One?
one_tally Odda | The tally on the inn door starts at two. Great-great-gran did not make mistakes. She ironed her bootlaces.
one_hobb Hobb | Cells go two, three, four. He put a curtain over the gap and hopes nobody looks.
one_altar Winna | A name was scratched off the altar stone BEFORE there was a chapel. Somebody has written “whoever”.
one_flowers Fenwick | Nobody buys flowers for grave number one. The leftovers go there. They last three weeks, as if nobody has told them.
one_badge Una, in the Cradle | She fished up badge 2,077 and put it back. Odda’s gran wrote beside that number: “Runs a hat shop now.”
one_drawer Under a drawer | “You looked here last time.” I make my sevens that way too.
one_roster Ilse’s roster | She numbers the cells from two to twelve. Where the first should be, the pencil has gone through the paper.
one_pie The first Fenn’s diary | Four men from the council were there when Number One landed, with a blanket, before anybody could have told them.
one_name Odda | She cut a name into the door. Gran always said that they were not to be named: you name a thing, and then you miss it.
== The prophecy
= page What does it mean?
page_maud Maud | “...and one who falls shall save the world.” Is that all of it? “There is some admin at the end.”
page_lumen Lumen | We are all lanterns. If you treat everybody as holy, you have been rude to nobody.
page_enough Lumen, crossly | The Enoughs say it is DONE. Number 311 saved a cat, and nobody said how big a world.
page_hollis Hollis | “I think he was enough.” He pays for the lilies on 311’s grave, and resents every petal.
page_mabel Mabel | She is an Enough too. She has shears in her hand, and she is scared to tell her sister.
page_fenwick Fenwick | The person who buys the grave flowers has plunger on his boots. That is all Fenwick will say. It is quite a lot.
page_harbour The harbour | “The fall” is an old harbour word for when the tide goes out. So it is about the river. What falls, and comes back?
page_nan Nan | When the fall goes out it takes what it is owed. When it comes in it brings back what it can spare.
page_brannagh Brannagh | She chalks where the tide would be. It was two foot one last week. It is two foot four now. There is no water.
page_wind Almira | The WIND is the one who falls. Any clerk could have told us. Nobody asked them.
page_ottilie Ottilie | Nobody has asked who WROTE it. She saw one page. “Shall” is written twice. That is somebody copying in a hurry.
page_lunch The Prophecy Explained | He asked the Cradle to show him page thirty. They gave him lunch. He does not remember lunch.
= knock What is knocking?
knock_dream Fitch | He dreams of a door with light underneath it, and somebody’s feet. The feet have his boots on.
knock_corridor Sorrel | A long corridor. Lanterns, none of them flickering. We queued in twos. Somebody held her hand.
knock_hymns Sorrel | She hears Winna’s hymns through the wall, and joins in with the thyme.
knock_winna Winna | Thirty-one hymns, and all of them end “and then they shut the door”. Winna always stops before the last note.
knock_32 Winna’s new hymn | “And somebody left the door...” She cannot finish the line. She wants to know who the somebody was.
knock_pew Under a pew | Cut deep, long ago: “IT WAS NOT THE WIND WE SHUT OUT.”
knock_story The Kind Door | A bedtime story. The first door said: “No. You are already inside.”
= hood Who came forty years ago?
hood_sword Bram | Hooded. Ordered my sword in one breath, as if they had said it before.
hood_scared Bram | They kept looking up, through the ceiling. They paid it all. They said sorry. Bram was too frightened to ask what for.
hood_room Odda | They paid for a bed and did not lie down in it. The window was open in the morning. They thanked the door.
hood_box Quill | They left a box at the bank for one night. The bank says it is still that night.
hood_counting Quill | Something inside the box was counting. Backwards.
hood_hum Dorrit | The hill started to hum in the same week.
hood_barnaby Barnaby | He pointed the wrong way, for a joke. It said “you always do that”, and went the right way.
hood_guest The inn’s guest book | Name: “It does not matter.” Bed: “Not used.” They were glad that it was still the same clock.
hood_number The box log | The box says one number each midnight, one less each time. They locked the paper up. It was not a large number.
hood_clock The clockmaker’s book | The hooded one left a clock too. It goes backwards, very well. “To be collected when it gets to the end.”
hood_bench The bench by the vane | Warm all along, except where I sat. I moved up.
== The Still Night
= still How long ago was it?
still_lettie Lettie | A week! (One of her sheets has moss on it.)
still_tobin Tobin | It is Monday. He is paid on Tuesday. He has not been paid. Therefore.
still_posy Posy | Since Monday! Easy!
still_garrick Garrick | It was a Tuesday.
still_almira Almira | Tuesday. She is keeping Tuesday’s desk open.
still_jory Jory | This spring. The scarecrow’s coat was flapping, and then it was not.
still_thimble Granny Thimble | This spring. “I know when my own SPRING was.”
still_cuthbert Cuthbert | It must be this spring. It is a very large box of tea.
still_odda Odda | Ten years. A hundred and thirty marks on the door since.
still_maggs Maggs | Ten years of trying to melt the same lump.
still_ambrose Ambrose | Forty minutes. He may be reading the wrong clock.
still_barnaby Barnaby | Before the pie. There has only ever been the one pie.
still_pile Tobin’s letters | Hundreds of first reminders, all dated Monday. The ink at the bottom has gone brown.
= night What happened?
night_plug Pell | It went GLUG, and Pell’s bath went too.
night_called Aldo | The river did not rush. It went like a dog that has heard its name. Somebody was humming, downhill.
night_garrick Garrick | He tells people he saw it go. He was asleep at the wheel. He dreamed of humming.
night_sails Tamsin | In the morning the mill’s sails were turning backwards by themselves. Eleven times. She says it was a dream. It had wet boots in it.
night_horse Hob Plod | The horse walked uphill, toward the Cradle, and looked back. Horses run away from things. He was going to see.
night_gate Brisk | The East Gate was open at dawn. It takes four men to lift the bar. It was opened from INSIDE.
night_clocks Ambrose | All his clocks stopped at eleven minutes to four. He set them all wrong afterwards, so that nobody would ask.
night_eleven Ambrose | They started again at four exactly. So it is eleven minutes later than it should be, and somebody is using them.
night_paper Almira | The day before, she signed something without reading it. The usual boy brought it. They did not have a boy.
night_lump Maggs | A lump of iron came through her roof. It will not melt. Now it is warm. She has put a blanket on it.
night_knots Twyla | She woke with rope burns, and two knots she does not know. They have no ends.
night_shell Hedley | The fountain coughed up a sea shell, sixty miles from the sea. Put it to your ear and you hear somebody else, listening.
night_hole Kip | Down the river hole there is a chair, in the dark, facing where the water was.
night_hat Complaints, volume 212 | The last complaint about the weather: “I am sorry about what I said. Please may we have it back.”
night_drain A guide to drains | A leak is when water gets out. If a whole river goes, something has pulled the plug.
night_password The Wall Watch’s list | One password has been burned out. “If they know this one, open the gate, and do not look at their faces.”
night_draught Twyla’s drawings | Her two unknown knots are the same knot, from two sides. She put a finger in. There was a draught.
night_drip Maggs’s list | She talked to the lump about her mum. There was a drip. It ran up the wall.
night_prints Up on the Downs | His hoofprints go up at a walk. He turned round once, to look at the town. Then there is one more print, and no more after it.
night_carrot Up on the Downs | I told the hill that Hob has left the half-door off. When I looked down, somebody had finished a carrot.
night_postscript A letter “from the horse” | “Do not let anybody else come up to look. Not until it has finished getting ready.”
night_warm The foundry | The lump is as warm as a dog. The blanket always slips off on the same side.
night_seat Under the hill | I sat in the chair that faces where the water went. The legs were wet. Something had bitten the cushion.
= gerald Who is missing?
gerald_brannagh Brannagh | Gerald Tarry went down the harbour steps that night to fetch the river back. Everybody says he is about somewhere. I am to say so too.
gerald_tansy Tansy | She pours his cup, so it is not empty when Nan comes. She drinks it herself. She does not even like stout.
gerald_morrow Morrow | He wraps a herring for Gerald’s tea, and he wraps it nicely.
gerald_nan Nan | She knows. She has always known. “They’ve gone to such a lot of trouble. How could I tell them?”
gerald_whistle Minnow | She has his whistle. She found it on the bottom step, dry. She goes to Nan’s door with it every Sunday.
gerald_tilda Wick | His sister Tilda kept the weather station. “Not stopped, Wick. BEEN stopped.” Nine days later she went up to the Cradle.
gerald_ladder Twyla | She made Tilda a ladder of sixty rungs. The Watch brought back three. Cut, from above.
gerald_letter Muddle | Muddle carries half a letter: “Dear Tilda, about the bucket.” She carries it about, in case she hears somebody say the name.
gerald_lights Granny Thimble | There is a candle in the empty station. It says goodnight twice, the way Tilda did.
gerald_rain Cuthbert | Rain went to lunch. He said a friend had sent for him. Cuthbert has not touched his pen.
gerald_passengers Orla | Eleven hooded passengers. In the morning the cabins were empty, and bolted on the inside.
gerald_crate Dov | A crate for Warehouse Two, “not before the river returns”. There is no Warehouse Two. There is a wall, and it is cold on that side.
gerald_note Rain’s note | “A friend has sent for me. I am not sure it is somebody I know.” After all this time the ink is still wet.
gerald_book Gerald’s own book | The river had started saying one word at night. It was not his name. He thought she was answering somebody.
gerald_coins Orla’s log | The hooded passengers left a coin on each pillow. The coins have the wrong number of sides.
gerald_candle Wax and Wane, orders | Somebody pays for a long candle each week for the empty Heath station. In feathers.
gerald_label A label in Warehouse Three | The crate for Warehouse Two was sent BY Warehouse Two. “Sender will collect.”
gerald_list Nan’s shopping list | One herring. No, two. On the back: “Remember to complain about his boots.”
gerald_two The harbour | There is a brass plate that says TWO, on a wall, with no door. I knocked. Somebody knocked back. Somebody else kicked.
gerald_fourteen The harbour | I told the wall about its crate. It knocked fourteen times. Give or take.
gerald_pencil The Heath station | A new candle, a brushed feather, and a pencil on a string. Everything else is dust.
gerald_bucket The Heath station | I told the candle that Wick was sorry about the bucket. “SO HE SHOULD BE.”
== The Cradle
= cradle Is it a jail?
cradle_jail Hobb | It is a welcome centre. The bars are for the ivy.
cradle_nights Ilse | Eleven years of nights, in a corridor with twelve doors. Eleven doors. She said eleven.
cradle_early Ilse | She once looked at a wall for as long as it took a quiet boy to reach the gate. She still watches the road for him.
cradle_maud Maud | She has been charming to four thousand of us, in case. She is afraid of being wrong about me.
cradle_mossop Old Mossop | Long before me, they checked his hands, and said “it might be this one”. So he sat down.
cradle_names Una Crust | When you leave, your name goes back on the list. “It was only ever a lend.”
cradle_post Una Crust | She wrote to the new Una, by straw cart. A letter came back. The new Una wants to know if it is nice out.
cradle_post2 Una Crust | The first thing she bought when she got out was a door. She opened and shut it all night.
cradle_names2 Pim | He picks our names off the list he uses for trousers. There have been nine Unas.
cradle_beds Tansel | Thirty cottages, seven people, and every bed turned down. There is always a hair on the pillow.
cradle_gap Birdie | She put her hand through a gap in the wall and waved. Something shook it. It was wearing a ring.
cradle_walls Ash | The trees were asked to be a wall. They are holding their breath.
cradle_weave Wren | She sang the walls up in ten days, and then she saw there was no door. They hold tighter now when she asks them to stop.
cradle_birds Wren | The angry paper birds are her letters. They all say “I’m sorry about the wall”. There is no wind to carry them, so they come back.
cradle_wren Sable | Nobody told Wren what the wall was for. The birds Sable gets are blank.
cradle_fog Tibb Fallow | The Cradle had a standing order for fog, over the yard, on every landing night.
cradle_cook Marl | He came for a week, while the other cook had a cold. The other cook’s bowl comes back clean. He has never seen who brings it.
cradle_rat Brock | He does not want to talk about Gregory.
cradle_room Clerk Tibb | Every bank in the world is one room. A colleague went to look for the walls. He sends a card at midwinter.
cradle_leaflet So You Have Fallen, a leaflet | “Is this a jail? Please see page four.” There is no page four.
cradle_soup The other cook’s book | Some of us say a name in our sleep. It is mostly the same six names. The council was not to be told.
cradle_vote Minutes of the council | They voted on telling us. For, one. Against, eight. Nobody would own up to being the one.
cradle_them Wren, not sent | “Suppose it was never the newcomers they meant to keep safe. Suppose it was everybody else.”
cradle_pillow Tansel’s list | The list in the pillow already has the name of the next one. They are not due until spring.
cradle_eighth Over Una’s oven | The Cradle asked for her name back. She has written “NO” on it, in flour, and hung it up.
cradle_hand The woven wall | I put my hand through the gap in the wall, and somebody shook it. They let go first.
= hollow What was in the hill?
hollow_bricks Dorrit | It was bricked up from outside, by somebody careful. A brick fell out when she was nineteen. Something in there breathed in. She put it back.
= tatter What was Old Tatter?
tatter_straw Jory | He was stuffed with straw from the cells. Every bed. Every night. What they would have cried into.
tatter_jory Jory | He talked about doors, and lanterns, and somebody’s little one he had promised to be back for. Jory told him about turnips.
tatter_pell Pell | He knew Pell’s name without being told it. He said it like somebody who used to say it.
tatter_brother The barley field | I gave the scarecrow the straw heart. He took his hat off to me. All his wages were in it. Nobody had told him what they were for.
== Stillwind
= kites What happens to the dead?
kites_winna Winna | They go up. Each one is sewn to a kite with their name on the ribbon, and let go in a good wind. There has not been a wind.
kites_ivo Ivo | Forty-one of them are in his loft, waiting. He tells them what the weather is doing. It does not take long.
kites_edie Ivo | The ribbon I found belonged to Edie Pike. That is forty-one kites, and forty-one names.
kites_stones Winna | Only the Fallen get stones. “They came down, so down they stay.” She has never thought it was kind.
kites_reed Reed | He was a gravedigger’s boy in a town with no graves. He had a lot of time to read.
kites_blank Ivo’s list | A forty-second ribbon came in the post. It is blank, and the right length for somebody his height.
= ways How do they do things here?
ways_elbow Sorrel | A Fallen elbow is lucky. She charges a coin. She has bought a wheelbarrow.
ways_bread Nettie | Never cut a loaf. It lets the wind out. Break it, and give away the big half.
ways_rude Posy | Do not whistle indoors. Do not point at the vane. Never say “well, blow me”, above all at a wedding.
ways_drop Kip | The game of Drop. If you are it, you lie on your back and say “where am I”. We are said to be very good at it.
ways_rhyme Kip | “One shut the door and one had the key, how many knocks till they let out me?” You stop at three. After three it is not you counting.
ways_hum Tobin | Two stones of the bridge hum at dusk: four tunes, then a gap as long as a tune. He hums back. He has been told that he is flat.
ways_motes Sable | A mote is a mouthful of real wind. There are two hundred bottles left, and no more being made.
ways_vane Muddle | Behind the Great Vane there is a grating. It breathes in. All night. Never out.
ways_twitch Dobbs | The vane twitched, on a Friday, like a dog’s ear. Then it went back quickly, as if it had been caught.
ways_street Ada | It was ninety-one steps from the post office to the well. Now it is ninety-two.
ways_street2 Oswin | The city is one street bigger than all its streets. He has been down the extra one. He only remembers lamps, very steady.
ways_midnight Ambrose | Stand by the Lantern Stone at midnight. If a clock strikes, count. There is no clock there.
ways_peg Oswin’s string | It starts at Peg One. You follow it all the way round, and it brings you back to Peg Two. There is only one peg.
ways_sheep Hob Plod | The sheep count to eleven. Then they all look at the same bit of hedge.
ways_tree Wilmot | One pear tree leans toward the Cradle, however he stakes it. It has pulled the stake out.
ways_lid Ned | His smoke goes up dead straight, and then it stops, as if there were a lid.
ways_pell Kip | Kip got taller. Pell did not. Kip rubbed out the mark.
ways_noon Maudie’s field guide | The Noon Gust used to come and sit in her in-tray. She was not heavy.
ways_blue Willa’s recipe | You hung wool on the line, on a day with a big wind in it, and it came in sky blue. Now it stays white.
== Far away
= lands What are the other lands like?
lands_drown Juno | The Drownlands stand on legs. By every door is a chair, facing the water, that nobody sits in. “Not yet.”
lands_tide Orla | She saw a tide stop at a man’s front door and wait. He put his shoes in a row. He said “all right, then”.
lands_bess Bess | Her cousin’s last letter said the water had started coming when it was called.
lands_blue Osric | His last bolt of Drownlands blue has not run out in ten years. It is always a bit damp.
lands_ember Perrin | In the Emberlands they wear gloves at dinner. He had it from a man with no eyebrows.
lands_fire Basil | In the Emberlands the Fallen come down on fire. They have a man with a bucket. His letter was mostly holes.
lands_glass Lady Perpetua | In the Glasslands everything breaks, and the ground rings. Lately it has begun to ring back.
lands_hush Dame Hilda | Hushmetal is from the Glasslands. Drop it, and you have to go and look whether it has landed.
lands_atlas Ottilie | The atlas ends at the Drownlands. In the margin: “it does not”. It cost the man his job.
lands_below Wick | He let down a mile of line off the cliff. It came back wet.
lands_road Juno | The south road is shut. She came in by it. She closed the gate after her.
lands_chair A letter for Bess | One of us landed in the Drownlands, and sat straight down in the empty chair. “Am I late?”
= fifth Is there a fifth?
lands_orrery Almira | The brass machine has an arm for each land. There are four lands. There are five arms. We are going to leave it there.
lands_fifth Juno | “Did I say five? I can’t count. Ask anybody.” Everybody says four.
fifth_gap An honest history | The old stones stood in a ring, with a gap, as if one had got up and gone home. The gap is the size of a door.
fifth_grate Behind the vane | The air goes into the grating and never comes out. At night there is a line of light at the bottom, like the light under a door.
== Things I should not know
= small Small secrets
small_hollis Odda | Hollis leaves two coins too many, and tells her she cannot add up.
small_star Corvin | He once sold a REAL star, for two coins, by mistake. The basket was big and the woman was small. He still looks in windows.
small_star2 Isolde | She wears something on a cord under her collar. She has no idea what I am talking about.
small_fitch Nettie and Hettie | Both leave out something nice for Fitch to steal. Neither knew that the other did.
small_stint Crispin Stint | He pays sixty coins to hear where the quiet ones drink. It takes no effort at all to tell him. That is the trouble with it.
small_hands Bram | We all land with soft hands, he says, however old we are. As if nobody had ever used them.
small_nose Lettie | I count backwards in my sleep. I stop at four, and hold on to the bed.
small_ferrowmap Doctor Ferrow | He goes and stands where we will land, with a blanket. Then he hears the cart, and hangs it on a gate.
small_told Lettie | I told Lettie Crane something, and she told one person. At a time. In a queue.
small_sisters Odda and Mabel | Odda counts because it might matter. Mabel thinks that it already did. I was the one who said so out loud.
small_letterhome Muddle | The rest of the half letter: “It does not matter about the bucket. It never did.” It was for the man who fishes off the cliff.
small_marnie Bess’s cousin | Marnie is not cross. They have shut the road, and the post goes by eel. Bess is having today.
small_pellpost Pell | Sixty-two chosen ones said that they would write. One did. It was me, and I live round the corner.
small_bread Nettie | Una bakes the bread. Nettie shouts it.
small_axe Gunnel | Thirty years of selling axes. He has never cut down a tree. They are all so sharp, he says. He could not do it to them.
small_sash Perrin | Posy sewed the sash herself. One simply never says a bad word about the sash.
small_posy Posy | One of us once stood by her gate for an hour, saying “hello?”, and nobody came out. So now somebody comes out.
small_perpetua High Town | Lady Perpetua has one dress and an empty box. Lettie puts in a stitch each week. The bank carries the box as if it were heavy.
small_swan Mabel | She saw Hedley’s swan. It had FEATHERS. On the Friday it was square.
small_swan2 Hedley | He cut his swan down so that she would not see it. She has not mentioned it.
small_pie Magda and Hettie | Hettie fills the pies. Magda is a lid woman, and she must never be told what is in them.
small_skate Morrow | He tells the skate about his day. She looks as if she thinks he did his best.
small_nock Tamar Nock | The best shot in the city is afraid of ladders. She pays a boy to be her, on the wall.
small_reed Reed | He writes poems on the charge sheets. “O lamp, O patient lamp.”
small_muddle Muddle | She finds everything, and tells nobody. There is a door handle in her helmet. It turns.
small_hinge Ada | The hinge is for a blue door she does not have yet. She is starting with the hinge.
small_pockets Lettie | She knows everybody by their pockets. Ilse’s had wax earplugs in them, for years.
small_barnaby Barnaby | He gets it wrong on purpose. When you are right, people say “mm”. When you are wrong, they sit down.
small_col Col | Seven barley grains with faces. The seventh had half a face this morning.
small_jar Tibb Fallow | He opened the last jar of fog. It went down the stairs, and into the grating by the vane, as if it knew the way. The notice says it got back in. He wrote the notice.
small_maudie Maudie | She still files a gust every noon. At one o’clock she takes it out of the tray again.
small_ottilie Ottilie | She tears out the endings. All of them are safe, and she has never read the one that matters.
small_tea Basil | He wished for a cup of tea, and one fell. It was exactly how he takes it.
small_hilda Dame Hilda | There are no daughters. The cart rolls by itself.
small_robber Decimal | The robber gave the money back, and now he has an account. He is up to seventeen coins.
small_fence Ned | He is burning Hollis’s fence, one plank a month. He pays in kippers. Hollis blames worms.
small_letter Osbert | He fried his mother’s letter before he had read it. “It’s time I told you about your”...
small_willa Willa | One thimble of the old sky blue. It moved my hair.
small_margaret Granny Thimble | Margaret the hen goes to the empty weather station each night. Somebody there brushes her.
small_wilmot Behind Wilmot’s orchard | Seven pear trees in a ring, and a bench for two. One end of the seat is worn. He says that it is nettles.
small_gloves Corvin’s notes | The star he sold was warm. She had grey gloves, and thanked him as if it were a kitten.
small_hms Smithy wall | Somebody has listened to Bram for most of a lifetime, and written down all nine of his “Hm”s.
small_sleeve2 Under Perrin’s sheet | The court did answer. They sent him the other sleeve, and it is better than his. He says that they are busy.
small_sleeve Perrin, not sent | He wrote down that the cloth is Osric’s, and the finest he ever cut. He will never post it.
small_sketch Hedley’s sketch book | He has drawn Mabel’s hedge more carefully than any of his swans. He put in every lump.
small_eggs Granny Thimble’s egg book | Margaret has never laid an egg. When she was shown one, she laughed.
small_lodger The Lodgers’ notice | Nobody has met the one in the top room. They have. It was a nice evening. They all cried a little.
small_ribbon Mabel’s other hedge | It has a ribbon on it: “I like it. H.” Somebody has tied and untied it until it is soft.
small_feather Mabel’s other hedge | “Feathers, H. I saw them. You great pudding. M.”
small_bandage Deep in the woods | Gunnel cut a tree once, about as deep as a fingernail. She put a bandage on it, and she goes back to change it.
small_toadstools Whisper Woods | Sorrel has planted six of us in a row, with labels. Lumen came up too close to her, so she moved him.
small_ear The barley | One ear of barley has a fence all to itself. “Not this one. C.”
small_acorn The barley | The one with the fence has a face like Col, and a hat. I said goodnight to it. It seemed to expect it.
small_door By the inn step | A door as high as my ankle, with a letterbox. All of the post is for next door.
small_lantern A lantern, late | I followed it for a while. When it stopped there was nobody. The glass was cold. Ilse says let it go home. Nobody has said where that is.
small_shoe The long grass | I have found Fitch’s other shoe. It would rather face the other way.
`;
export interface Note { id: string; page: string; who: string; text: string }
export interface Page { id: string; subject: string; title: string; notes: Note[] }
export const PAGES: Page[] = []; export const LORE_ID: Record<string, Note> = {}; export const SUBJECTS: string[] = [];
for (const raw of TEXT.split('\n')) {
  const l = raw.trim(); let m: RegExpExecArray | null; if (!l) continue;
  if ((m = /^== (.+)$/.exec(l))) SUBJECTS.push(m[1]); else if ((m = /^= (\w+) (.+)$/.exec(l))) PAGES.push({id: m[1], subject: SUBJECTS[SUBJECTS.length - 1], title: m[2], notes: []});
  else if ((m = /^(\w+) (.+?) \| (.+)$/.exec(l))) { const p = PAGES[PAGES.length - 1], n = {id: m[1], page: p.id, who: m[2], text: m[3]}; if (LORE_ID[n.id]) throw Error('Journal: the same note twice, ' + n.id); p.notes.push(n); LORE_ID[n.id] = n; } else throw Error('Journal: not understood, ' + l);
}

/** What a real fallen glimmer shows you, one look at a time, in this order. Pictures only: it never says what they mean. */
export const VISIONS: string[][] = [
  ['note: You hold it up to one eye. It is warm. There is a very small window in it.', 'note: Rain, falling upwards. Somebody on stilts looks round, as if you had tapped on the glass.'],
  ['note: A cage swinging in the dark, with a light in it. A hand comes round the light to keep the wind off.', 'note: There is wind there. You had forgotten what it did to sleeves.'],
  ['note: A table, laid for five. Four chairs are pulled out. Something has been put on the fifth, so that nobody sits there.', 'note: It is a hat. It is not a hat you know.'],
  ['note: A man in a hood, writing, with his back to you. He stops. He covers the page with his arm, like a boy at school.', 'me: ...I was not going to copy it.', 'note: His shoulders move. You think he laughed.'],
  ['note: Straw. A square of light, high up. Somebody small is knocking on a wall, four times, to see if anybody knocks back.', 'note: You find that you have tapped on the glass. Four times.'],
  ['note: Your own face, very close, looking in.', 'note: You blink. It takes a moment longer than you do.'],
  ['note: Nothing. A bit of yellow glass, and your thumb.', 'note: You are putting it away when it gives one small kick, like something asleep.']];
