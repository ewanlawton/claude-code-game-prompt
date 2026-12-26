/** Southbank and the docks. How to write these lines is explained at the top of ../talk.ts. */
export const SOUTH = `
@brannagh likes=blunt hates=cheeky
hi You’re aboard, then. Stow yourself.
hi Mind that rope. That rope’s older than the council and it’s got more sense.
hi[died] Went under, did you? I’ve known better sailors stay there. Good lad. Good lass. Whichever.
hi[kills:wharfrat:15] You’ve thinned the south yard. Foreman’s put a notice up. In crayon. It’s about you.
hi[lvl:fishing:25] You’ve a harbour in your hands now. I’d give you a berth. I’ve thirty empty.
hi[night] Lamps lit, ropes checked, tide out. All’s well. All’s well enough.
bye Soft landings. That’s for you lot. We say “dry feet”, and we don’t mean it kindly any more.
bye Go on. And look up now and then. That’s where it’ll come from.
again I’ve chalked that up once. Read the wall.
again Same again, is it? That’s a harbour for you.
? What’s the chalk mark for? #page_brannagh
- Tide. Every morning, six bells. I go down, I look, I put a line where she’d be.
>c But there’s no water.
- There’s no water NOW. If I stop, and she comes back at noon, who’s going to tell her where she got to?
>k That’s faithful of you.
- It’s only the job. My mother chalked it, and hers. You’ll not have it said that a Brannagh lost the sea.
>b You’re marking nothing.
- (laugh) Two foot four of NOTHING, this morning! It was two foot one last week! It’s coming IN, whatever it is! You explain that! I daren’t!
? What do you think the prophecy means? #page_harbour
- “One who falls shall save the world.” In old harbour, “the fall” is when the tide goes out. It’s not about folk. It’s about HER. She went out. She’ll come in.
>b And the ones who fall from the sky?
- Jetsam. No offence. It’s what a ship throws over to stay afloat. You want to be asking what ship. #words_jetsam
>h Nobody told Lumen.
- (laugh) I told Lumen. He asked if he could hold my elbow.
? Who’s Gerald? #gerald_brannagh
- Gerald Tarry. Netman. Nan’s husband. He went down the steps that night when he heard her going out. Said “she’s only turned her back, I’ll fetch her”.
- Everybody on this dock’ll tell you he’s about somewhere. You’ll tell her the same. That’s not a request.
>k I will.
- (sad) Good. ...I shout at him still. “Not you, Gerald.” She likes to hear it across the water. Across the. You know.
>b But he’s dead.
- (cross) You’ll keep your voice DOWN on my dock.
? What about these rats?
- Lost the south yard to them in a month. They’ve shifts. They’ve a foreman with a pencil. I found a rota. It was a better rota than mine.
? Tobin says a bridge is safer than a boat. [met:tobin]
- Tobin’s never been looked at by the sea. A bridge can’t tell when it’s wanted.
? How do boats float on cloud?
- You don’t tell them. I had a lad, bright lad, stood on a deck and said “hold on, how’s this working?” Went through it like a brick. He’s fine. He’s a baker’s boy now. Tells everybody bread’s a fluke.

@twyla likes=cheeky hates=blunt
hi Hold your finger there. No, there. Ta. ...Oh, you can go now. Give me a tug.
hi Look at the state of your laces! Who hurt you?
hi[died] You came undone! It happens! You tie back up and there’s a lump, and the lump’s the strong bit!
hi[lvl:binding:15] Ooh, look at that. That’s a proper hitch. You’ve got fingers now, not just things on the end.
hi[has:twine] That’s my twine! I know my twine! Hello, twine!
bye Don’t get in a tangle!
bye Double knot it!
again That one’s tied off, that is.
again Round and round! That’s how you get a noose!
? What’s in the back room?
- (scared) Two knots.
>h Are they violent?
- (laugh) One of them is! Took me and Dov and a donkey, and the donkey’s still in a mood.
>c Who tied them?
- (laugh) I did. In my sleep. I woke up on the Still Night with rope burns, and there they were. I don’t KNOW those knots. They’re gorgeous. They haven’t got an end. #night_knots
>b Cut them.
- * She puts herself between you and the back room, which is right across the shop.
? Did you make a ladder for the Heath station? [heard:twyla.whats_in_the_back_room] #gerald_ladder
- (quiet) For Tilda Marrow. Sixty rungs. She said it was for “getting up to somewhere people don’t want you”. She was laughing. She had a pencil behind each ear.
- I check my knots, you know. I check every one. I checked those twice. It’ll have held. It was good rope. It’ll have held.
>k I’m sure it held.
- Then where IS she?
>c Did anybody see it afterwards?
- One of the Watch brought me the bottom three rungs. She’d found them up by the wall. Cut, not snapped. Cut clean. From above.
? Who mends a net best on this dock?
- Nan. Best hands we’ve got. I’ve seen her mend a net with her eyes shut, talking. She leaves one hole in every one. She says it’s so there’s a way home.
? Got any advice?
- Bowline for boats, reef for parcels, granny for people you don’t like. And never tie anything while you’re cross. It remembers.
? What d’you think of us lot?
- You’re all frayed at one end! Like you’ve been cut off something! ...That came out a bit sadder than I meant it.

@ned likes=cheeky hates=curious
hi *cough* Smoked! It’s all smoked! I’m smoked! *cough*
hi Come round this side, it’s only burning your eyes on THAT side. No. It’s this side.
hi[died] Dead? You want to hang up for a bit. Eight hours, low heat. Puts years on you.
hi[has:raw_herring] That herring’s RAW! Naked as the day! Cover it up, there’s kids about!
hi[lvl:cooking:20] They say you’ve not burnt a thing in weeks. *cough* Show-off.
bye Mind the *cough*!
bye Come back when you’re peckish! Or when you’re a hat!
again Said that already. It’s hung. It’s cured.
again Same as before. Only browner.
? What’s your secret?
- Wood! It’s all in the wood! There’s a bit of fence I use that’s got a FLAVOUR you wouldn’t believe. A lifetime of bad temper, soaked right in.
>c Whose fence? #small_fence
- (scared) *cough* Found it. In a... it was lying down. In an upright way.
>h Hollis is missing a fence.
- (sly) Hollis thinks it’s fence worm! I TOLD him it was fence worm! He’s put down traps! For WORMS!
>b You’re stealing it.
- One plank a month! I leave him a kipper on the post! He thinks it’s from the worms!
? Why does your hat smell of fish?
- It fell in. Came out lovely. A clerk ate it. Said it wanted salt.
- (sad) That was my dad’s hat. I didn’t like to say. He’d finished it by then.
? Two people on one street, both cooking fish?
- He fries. I smoke. We don’t discuss it. It’s like two priests. *cough* His chips are very good. If you tell him I said so I’ll cure you.
? Doesn’t the smoke bother people?
- There’s no wind, see. It goes straight up. Dead straight. You could hang a coat on it. And then it gets to a certain height and stops, like there’s a lid. *cough* I don’t look at it much. #ways_lid
? How did you start?
- By accident! Shed caught fire. My herring was in it. Everybody’s shouting, buckets, my wife’s got the cat, and I’m stood there going... *sniff*... hang on.
>c What did your wife say?
- She said “Ned, the SHED.” And I said “Taste this.” And she did. And we both sat down on the path and watched it burn.
>h Best shed you ever had.
- (laugh) I’ve built four since! None of them had the flavour!

@maggs likes=cheeky hates=kind
hi HOT! Not you. That. And that. And you, if you lean there.
hi Still got your eyebrows? Showing off, are you?
hi[died] Dead! What of? Was it something I made? Was it GOOD?
hi[lvl:smithing:20] I can hear Bram’s hammer in your wrist. And you’ve got my temper in your elbow. That’s a smith, that is.
hi[tier:greyvane] That greyvane went through MY fire. I know it. It’s got a swirl on the left like a pig’s ear.
bye Don’t touch the... too late.
bye Go on, you’re letting the hot out!
again Asked it! Poured it! It’s SET!
again Do I look like I’ve got time to say it twice? I’ve got a thing on FIRE!
? What’s the lump in the corner? #night_lump
- That’s HIM. Came down on the Still Night, straight through my roof, straight through my anvil. I had him in the big furnace a fortnight. He wasn’t even warm.
>c And now?
- (scared) NOW he’s out of the furnace, and he’s WARM! He’s ALWAYS warm! I put a blanket on him! I don’t KNOW why I put a blanket on him!
>h Maybe he’s an egg.
- (scared) Don’t. DON’T. I’ve got to sleep upstairs from that!
>b It’s just iron.
- That’s right. That’s what I say. I say it to him every night.
? How long have you had it? #still_maggs
- Ten years. TEN years I’ve been trying to melt that thing, and I’m nearly out of swearing.
? Do you and Bram ever talk shop? [met:bram]
- He makes a sword like he’s writing a letter. I make an anchor like I’m having a row. He came and stood in my door once, for an hour. Said “Hm.” I’ve had it framed. In here.
? What happened to your eyebrows?
- Which ones?
>h The most recent.
- (laugh) Tuesday! I looked in to see if it was lit!
>k Doesn’t it hurt?
- Everything hurts! That’s how you know it’s Tuesday!
? Do you believe in the prophecy?
- Save the world? With what? A TUNIC? You want to save the world, you’ll want about six tons of it, and a crane.
? What’s the best thing you ever made?
- A HOOK. Don’t laugh. Biggest hook on the river. It held the ferry in a flood with forty-one people on it, singing.
>c Where is it now?
- Round the back! With my WASHING on it! It’s holding up three shirts and a sheet!
>k It’s still holding.
- (happy) That’s what I said! I said that to it! You should see it with a wet blanket!

@willa likes=curious hates=blunt
hi You’re a bit ochre today. Did you sleep?
hi Don’t lean on the blue. Oh. Well, that’s your trousers now.
hi[died] You’ve gone the colour of paper that’s been left in a window. It’ll come back. Start with something warm.
hi[lvl:binding:10] Ooh, your fingertips are coming up violet. That’s charms. It’s like ink, only it’s from the inside.
hi[wear:forager_hood] That green! That’s Sorrel’s green! She won’t tell me what’s in it. She said “patience and slugs”.
hi[night] There’s no colour at night. There’s only rumours.
bye Stay out of the grey.
bye Mind your sleeve in the... yes. Pink suits you.
again That one’s been through the vat already. It won’t take twice.
again Same shade as last time you asked.
? Why can’t you make sky blue?
- I can make A sky blue. I can do twenty. I can’t do THE one. It had wind in it. You could smell it moving.
>c What’s the difference?
- Look up. That’s a flat blue. Somebody’s ironed it. The old one had a sort of a shiver.
>k I’d have liked to see it.
- * She looks at you, then at the door, then takes down a very small tin.
? What’s in the tin? [heard:willa.why_cant_you_make_sky_blue] #small_willa
- (quiet) One thimbleful. The old sky. I dyed it the morning before. It’s the last. I open it at Still Supper, count to three, and shut it.
>c May I look?
- * She lifts the lid. For three seconds your hair moves.
- (sad) That’s enough. That’s one of them gone. I wanted you to have it.
>b Use it on something.
- On WHAT? What’s good enough? That’s the whole trouble with it.
? What colour is everybody?
- Hollis is brown, but the good brown, like a table. Lumen’s yellow all the way through. Almira’s that dark blue that’s been washed too often.
>c And Ambrose Tick?
- (scared) I don’t know. He’s a different one when I look back.
? Is it true about the Watch’s undershirts?
- (scared) It was ONE red sock! ...Three dozen pairs. They’re a lovely pink. Dobbs has asked for the socks to match.
? What about the Fallen?
- You come down with no colour on you at all. Like cloth before anything’s happened to it. Then you go and get grass on your knees, and I think, there. It’s started.

@tansy likes=blunt hates=curious
hi You. Chair. Sit.
hi Usual? You haven’t got a usual. You have now.
hi[died] Heard. ...On the house. Don’t make a thing of it.
hi[hurt] You’re bleeding on my floor. Hold still. ...There. I never did that.
hi[night] Quiet one tonight. Best sort.
hi[poor] Put your purse away. I’m counting stock. I can’t see you.
bye Mm.
bye Door sticks. Lift it.
again Said.
again No. Still no.
? Whose cup is that on the end?
- Gerald’s.
>c But he isn’t here.
- No.
>k You pour it every night.
- (cross) Cups get poured. Cups get washed. Nan comes in at eleven to walk him home, and there’s been a drink out of it. That’s bar work. #gerald_tansy
>b You drink it yourself.
- (cross) I don’t even like stout.
- ...Who’s been talking? Was it Ned? He can smoke his own dinner tonight.
? What’s the trouble with Orla? [met:orla]
- Talks. Never stops. Fills a room up with it.
- Stops about four in the morning, mind. Sits out on that deck, counting to eleven. ...Somebody sent her a pie. She thinks it was Magda. Leave it at that.
? Do you think the river’s coming back?
- I think people need somewhere to sit while they think so.
? What’s your rule here?
- No singing. No politics. No telling a man it’s time he got over it.
? Who are the quiet ones at the back? #living_tansy
- Customers.
>c Are they Fallen?
- They’re people who like the back. They haven’t got numbers. You could sit there. If you got tired of it.
>b Fallen, then.
- (cross) I said customers.
? Do you like anybody, Tansy?
- No.
- You owe me for the biscuit, by the way. I counted.

@dov likes=curious hates=blunt
hi You lift with the legs. You put down with the legs too, and that’s where folk get it wrong. Morning.
hi This one’s been to there and back. So have I. We’re none the worse.
hi[died] You put yourself down for a bit. Knees, was it? It’s knees with most people.
hi[lvl:might:20] You could have a job here. It’s all boxes. But it’s different boxes, if you know how to look.
hi[has:beam_log] You’re carrying a lot of tree. Is it heavy, or have you just not said hello to it?
bye Go light.
bye Bend your knees. In general.
again I moved that one already. I can move it back.
again That’s a question with a handle on both sides. Somebody else has got the other end.
? What’s in the box?
- I don’t know. Fourteen stone, give or take. It’s never the same end that’s heavy.
>c Why don’t you look?
- Say it was bricks. I’d have been carrying bricks since the river left. I’d feel a right fool.
>b Just open it.
- (sad) You’re the third to say so. That’s how you can tell who’s never been a box.
>h Maybe it’s carrying you.
- * He puts the box down. He sits on it. He is quiet for quite some time.
- (happy) That’s the best thing anybody’s said to me since the winch broke.
? Who is it addressed to? [heard:dov.whats_in_the_box] #gerald_crate
- “Warehouse Two, Southbank. Keep upright. Not before the river returns.” There’s a One. There’s a Three. I’ve lived here all my life. There’s never been a Two.
>c Is there a gap between One and Three?
- There’s a wall. It’s a good wall. It’s bitter cold on that side, even in the sun. I put the box down there, most nights, and it stops pulling.
? I told the wall about the box. [know:gerald_fourteen]
- What did it say?
+ It knocked. Fourteen times. Give or take.
- * He looks at the crate. He takes his cap off to it.
- (happy) Fourteen stone. That’s what it WEIGHS. ...They know it’s here. That’s nice, isn’t it? Being expected.
? What do you hear about the rats?
- They’ve got a system. I respect it. They steal a crate, they sign for it. I’ve got the chits. The foreman does a lovely signature. It’s an R.
? Who’s the small one with the receipts? [met:stint]
- She holds me up on Tuesdays. I give her a fish, and she gives me a receipt. I lift her up so she can see over the edge. She’s looking for a sea. I say it’s behind that one.
? What’s it like, falling?
- * He asks it before you do, and then he waits, as if he has all day. He has.
>k Cold. And then somebody gives you soup.
- (happy) That’s lifting, that is. That’s somebody else’s turn with you.
>b I don’t remember.
- No. You wouldn’t. The box doesn’t either.

@nan likes=kind hates=blunt
hi There you are. Take that end. Finger through there. Now, you were telling me something.
hi Sit, sit. You’ve got good thumbs. Gerald’s got terrible thumbs.
hi[died] You went off, did you? And you came back. (quiet) Well. It’s nice to know somebody does.
hi[has:raw_herring] Ooh, is that a herring? He’d like that. Put a bit by for him, would you?
hi[wear:cape] That’s coming down at the hem. Come here. Hold still. ...You’ll do.
hi[night] It’s late, love. I’m only waiting for himself. Then I’m off up.
bye Mind the steps. If you see him, tell him it’s on the table.
bye You go careful. I’ve got enough to be listening out for.
again You asked me that, love. We were just here.
again Round we go. That’s how you make a net.
? How do you mend a net?
- You find the hole, and you go round the outside of it till it’s smaller. You never fill it. You only make it so nothing falls through.
>k That is wise, Nan.
- (laugh) It’s not wise, love. It’s sixty years. It’s a sore wrist.
>c Twyla says you leave one hole.
- Does she, the tattletale? It’s so there’s a way home. A net with no way out’s a wicked thing.
? How do you know it’s Gerald on the steps? [heard:nan.how_do_you_mend_a_net]
- Loud boots. Whistles. He’s got a whistle, he does two notes on it when he’s at the bottom of the steps, so I can put the potatoes on.
- He says “I’m only going to look at the water.” I say “it’ll still be there tomorrow”. (laugh) That’s the only time I ever won.
>k He sounds lovely.
- He’s a dreadful man. He cuts his toenails in the kitchen. I’d give my arm.
>c When did you last hear the whistle?
- * She does a whole row before she answers.
- He’ll have lost it. He loses everything. Pass me that twine.
? Is it hard, waiting? [mood:2] #gerald_nan
- Tansy pours his cup. Brannagh shouts his name. Morrow wraps his fish. They think I don’t know, love.
- They’ve gone to such a lot of trouble. How could I tell them? It’d break their hearts.
>k I won’t say a word.
- (happy) There’s a good soul. Now, hold this end.
>c Then why do you put up the notices?
- Because he might be able to read them. I don’t know what he can do now. Nobody’s ever said what the river does with them.
? Who do you sit with of a Sunday?
- Brannagh. She chalks her line and shouts at the sky. She lost her mother off that wall. We don’t talk about it. We sit there of a Sunday and don’t talk about it for hours.
? What do they say about the tide?
- “Falls,” they say. “One who falls.” It was my gran’s word for low water. The fall. When the fall goes out it takes what it’s owed, and when it comes in it brings back what it can spare. #page_nan

@sizzle likes=curious hates=blunt
hi (quiet) Shh. Come in. Shut it behind you. It’s listening.
hi (quiet) Don’t look at the pan. It’s nearly ready, and it knows.
hi[died] (quiet) You died? ...Was it hot? You can tell me.
hi[lvl:cooking:15] (quiet) You’ve got the wrist. I saw you toss that. I had to go and stand in the cupboard.
hi[has:gale_log] (quiet) Is that gale ash? Is it dry? ...May I hold it a minute?
hi[night] (quiet) Midnight chips are the best ones. I think it’s because they’re frightened.
bye (quiet) Out slowly. No draughts.
bye (quiet) It’s hot. Nobody ever listens, because I say it like this.
again (quiet) You’ve had that one. It’s gone soft.
again (quiet) That’s been in the pan twice already.
? Why are you whispering?
- (quiet) Hot oil. Any loud noise and it jumps. You learn that once. I used to be ever so loud.
>c What happened?
- (quiet) I sneezed.
- * You both look up at the ceiling. It is a very interesting colour.
>h BOO.
- * Nothing happens. You both wait for quite a long time.
- (quiet) ...It’s thinking about it.
? What’s the strangest thing you ever fried?
- (quiet) A clock. It went off. Then snow, and that was lovely, for a second. Hollis had two socks. ...Never do water.
>c Did you fry a letter? #small_letter
- (quiet) Oh. Yes. From my mum. It was in my apron, and it went in with the haddock.
- (quiet) It came up all see-through. You could read both sides at once.
>h What about a wish?
- * He stops dead. You can hear him thinking. It sounds like chips.
? What did your mum’s letter say? [heard:sizzle.whats_the_strangest_thing_you_ever_fried]
- (quiet) “Dear Ozzy, the shop’s sold, your sister’s well, it’s time I told you about your”...
- (quiet) And that’s where it went brown.
>k You could write and ask her.
- (sad) I did. It came back. “Not known here.” I think it’ll have been about my feet. She was always on about my feet.
>c What do you think it was?
- (quiet) I’ve got a different one every night. It’s never been the feet.
? Do you get a turn at the range?
- (quiet) At four in the morning. I come down in my socks, and I do one chip. Properly. Then I sit with it.
? Does one herring really take Ned eight hours? [met:ned]
- (quiet) He takes eight hours. For a herring. I had one of his at Still Supper, and I had to go outside. ...Don’t tell him.
? What would you ask for, if you could fall somewhere?
- (quiet) A kitchen. You all come down in hay. Who’s aiming? Somebody ought to have a word.

@minnow likes=cheeky hates=kind
hi Yarrr! Password! ...Go on. Guess. ...Yeah, all right, it’s “fish”.
hi This is a hold-up! Hands up! Higher! Now touch your nose! HA!
hi[died] You went to DAVY’S LOCKER! What’s he keep in it?
hi[wear:nobody_blade] That’s a CUTLASS. That’s basically a cutlass. Swap you for a crab. He’s a good crab.
hi[wear:tatter_hat] That’s a good hat. If you die again I’m having that hat.
hi[pal] Your parrot’s funny-looking. It’s a parrot if I SAY it’s a parrot.
hi[night] I’m on watch. Pirates don’t have bedtime. ...What time IS it?
bye Walk the plank! Bye!
bye If the Watch asks, I went the OTHER way!
again You already interrogated me about that!
again Pirates only tell once. Then it’s a secret again.
? Have you got a crew?
- There’s me, and there’s the crab. Kip’s first mate, but he keeps having to go in. Pell can’t be a pirate, Pell’s too nice to the prisoners.
>h Room for one more?
- (happy) What can you DO? Can you do a hornpipe? Can you do a scar? You can be ballast.
>k You’re very brave.
- (cross) I’m not BRAVE, I’m FEARSOME.
? What’s that round your neck?
- Treasure.
>c Is it a whistle?
- (scared) Finders keepers! It was right down at the bottom of the harbour steps, where the water stopped! It was just sat there on the stone! All dry! #gerald_whistle
>h Give us a tune, then.
- (scared) I did it once. Two notes. And Nan came out of her house. She came RUNNING. She had potato on her hands.
- She looked at me and she said “that’s a nice whistle, love”. And went back in. I don’t blow it now.
>b You should give it to Nan.
- I KNOW. I go up to her door with it every Sunday. I can’t do the bit where I say it.
? What’ll you do when you find the sea?
- Be on it.
- Mum says it was right there when I was little. She says I paddled in it. I don’t remember it at all. How d’you lose something THAT big?
? Who’s the scariest pirate?
- Brannagh. She’s not even a pirate. She once told a boat to sit down, and it did.
? D’you know anything about the rats?
- The foreman’s called Mister R. He’s got a waistcoat. He lets me through if I say what I’ve seen. I told him there was a ship in a street and he wrote it down.
`;
