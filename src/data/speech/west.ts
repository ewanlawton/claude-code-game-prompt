/** The West End, the bakery, the kites and the farms. How to write these lines is explained at the top of ../talk.ts. */
export const WEST = `
@plod likes=cheeky hates=blunt
hi Morning. No horses. Same as yesterday. Good, steady business.
hi Mind the... no, there isn’t any. It’s only habit, stepping over it.
hi[died] Died, did you? We’d a horse did that. He was putting it on, to get out of a carrot.
hi[has:feather] That’s a feather. You want to watch that. That’s how birds start.
hi[night] They sleep standing up, horses. So do I now. I’m keeping their place.
bye Whoa. I mean, bye.
bye Mind the door, it bolts. Ha. He didn’t, though. He walked.
again You’ve been round that field.
again I’ve told you that one from the horse’s mouth.
? Where did the horses go?
- Just the one. He gave notice.
>h Did he work out his neigh-tice?
- * He leans on the fork. He looks at the floor for a while.
- That’s very good. I wish he’d been here for that.
>c Really, though. Where?
- Uphill. The Still Night. I’d left the half-door off. He went out past me, no hurry, and he got to the top of the lane, and he looked back. #night_horse
- Every horse I ever knew runs AWAY from a thing. He was going to see what it was.
>b Horses don’t give notice.
- That’s what I told him.
? Do you miss him?
- He was called Admiral. He’d a cold nose. He used to stand on my foot when he’d something to say. I’ve still got the foot.
>k I hope he writes.
- He can’t write. He’s a horse.
? I found his hoofprints. [know:night_prints]
- Up on the Downs? Aye. I know the spot. I take a carrot up, first of the month.
- (quiet) It’s always gone. It’ll be rabbits.
>k It might not be rabbits.
- (happy) No. It might not, might it.
>h Rabbits with very big feet.
- And a cold nose. They’d want to mind whose foot they stood on.
? What about the sheep?
- Juno’s got them counting. I heard them at it. They get to eleven, and then they all look at the same bit of hedge. #ways_sheep
? Who’s your neighbour?
- Una. Up at three, banging. I like it. It’s like having somebody in the next stall.
- She came in once and asked me what a mother’s kitchen smells like. I said, how should I know, I was brought up in here. She laughed till she had to sit down.

@una likes=kind hates=curious
hi Hello, chick. Mind, that’s hot, that’s hotter, and that’s just me.
hi You’re up early. Or I’m up late. It’s all one in here.
hi[died] Oh, sweetheart. Knocked back, were you? That’s all right. Dough does better for a knock.
hi[lvl:cooking:20] You smell of good crust. I could put you in the window.
hi[has:bread] Is that one of mine? ...It’s got my thumb in it. I always leave a thumb.
hi[night] I like it now. Everybody’s asleep, and all the bread’s awake.
bye Go warm.
bye Take that end one. It’s only going to sit there feeling left out.
again I said, chick. It’s proved already, leave it be.
again You’re kneading that one flat.
? What happened to the first oven?
- She went up. (I say she.) Two in the morning, whoof, door through the roof. I was only out the back, looking at the stars.
- I went back in, and I thought: I ought to be crying. And I thought: oh, I’ve done this before. I’ve lost all of it before. It’s only bricks.
>k That’s a strange thing to be good at.
- Isn’t it just?
>c What had you lost before?
- (scared) Did I say before? I’m up at three, chick, I say all sorts. Mind that tray.
? Who taught you to bake?
- My auntie. Auntie... Pru.
>h Nettie says you’ve got nine.
- (scared) NINE? I must have... it’s a big family. They’re all bakers. It’s all aunts and yeast.
>k It’s all right if there wasn’t one.
- (cross) There’s ALWAYS been an auntie Pru! She had a moustache!
- (quiet) ...Pass us that tray, love. No, not that one. Leave what’s behind the flour.
>c What’s behind the flour?
- (scared) More flour.
? I’ve seen what’s behind the flour. [know:living_una]
- * She looks at your boots. You look at her shoes. A loaf sighs, and neither of you laughs.
- (quiet) They pinched, chick. That’s all I’ll say about it. They pinched.
>k Mine pinch too.
- (happy) Then you want newspaper in them. Not today’s. I haven’t read it.
>b You’re one of us.
- (scared) I’m a baker. ...Shut that door, love. There’s a draught.
>c Who else knows?
- Pru.
? Does Nettie know? [heard:una.who_taught_you_to_bake]
- No! She asks after my aunties every single day. She remembers all their names. I have to write them on the flour bin.
>k I think she might know.
- * She goes very still. Somewhere behind her, a loaf sighs.
- (happy) ...Do you know, she sent a card for Auntie Pru’s birthday? I never told her when it was.
? There’s a new girl in the Cradle called Una. #cradle_names
- (sad) Is there? ...What’s she like? Can she cook?
>h She cooked a boot.
- (laugh) Oh, bless her! With salt?
>b She’s got your name.
- It was only ever a lend. You tell her it’s a good one. It’s warm. I’ve looked after it.
? You could write to the other Una. [heard:una.theres_a_new_girl_in_the_cradle_called_una,know:living_una,!flag:unaPost]
- (scared) Write WHAT? “Dear Una, I’ve got your name, love, Una”? She’d think that she’d done it herself.
>k She might like to know somebody got out.
! flag:unaPost
- ...(quiet) Jory’s cart goes up for the straw. It goes up empty. Hold that tray.
- * She tears a corner off a flour bag. She writes for a long time, and it comes to four words and a recipe.
- There. It’s going in the straw. He’ll say nothing. He’ll say it twice, but he’ll say nothing.
>h Sign it “the management”.
! flag:unaPost
- (laugh) I’ll sign it “eight”. She’ll work it out. She’s got my brains. Well. She’s got my NAME.
>b Best leave it, then.
- (sad) Yes. Best leave it. ...You brought it up, mind.
? Did she write back? [later:unaPost] #cradle_post
- * She has it in her apron. There is straw stuck to it, and a thumbprint, and a smell of pond.
= note: “Dear Una. I put the salt in like you said. It is meant to be bread. Hobb hit it with a rake and the rake broke.”
= note: “They ask me every day if I am worthy. I said I can do a plait. Is it nice out? Do they let you have a door? Una (9).”
>k Tell her it’s nice out.
- (happy) I’ve put that. And I’ve put “YES, A DOOR”, with a drawing. I did it with the handle on our side.
>c Do they let you have a door?
- (quiet) First thing I bought. Before a bed. I shut it, and I opened it again. I must have done that all night. #cradle_post2
>h Ask for the rake’s side of it.
- (laugh) He sent a bit of it! I’m using it to test loaves!
? What are you listening for?
- The crust. It talks when it comes out. Little cracks. Tamsin’s flour chatters. Shop flour only mutters.

@ivo likes=curious hates=cheeky
hi Come in, mind your head, they’re low today. They’re always low. It’s a sort of a joke we have.
hi You’ve brought a draught in with you. No you haven’t. I always check.
hi[done:mill] The mill! I saw it from the roof! I ran round the loft telling all of them! ...All the kites, I mean.
hi[has:kite_ribbon,!flag:edie] That’s a kite ribbon. Is there a name on it? ...Would you mind if I read it? Thank you.
hi[has:feather] Galecrow, that. They’ve got the only wind there is, and they use it to steal sandwiches.
hi[died] You went, and you came back down. I don’t know if that’s good luck or bad manners.
hi[night] I sit up with them, some nights. Just so there’s a light on.
bye Up and away. ...It’s what we say.
bye Hold on to your hat. Please. I’d love you to have to.
again We’ve flown that one.
again It only goes round so many times, and then you’ve got to reel it in.
? What are all the kites for?
- Birthdays! Sundays! Impressing girls! That one’s a herring, it’s for a wedding. I don’t ask.
>c And those, at the back?
- Those aren’t for sale. Don’t touch the ribbons, if you wouldn’t mind.
? Whose names are on the ribbons? [heard:ivo.what_are_all_the_kites_for] #kites_ivo
- (sad) Forty-one people. When somebody dies here, we sew them in, and put the name on, and wait for a good wind, and let go. That’s it. That’s the whole of what we do.
- And then there wasn’t a wind. So I said, bring them to me. It’s dry. I said, it’ll only be a week or so.
>k They’re lucky to have you.
- It’s only dusting.
>c Do you know all of them?
- Winna’s Tom’s by the window, he liked a view. That’s the little Harrow boy, he’s on a red one. Top corner’s Brannagh’s mother. She’s waiting to go out over the water.
>b You can’t keep them for ever.
- (cross) What do you suggest? ...No. You’re right. I lie there and I think, what if it never comes back? What do I SAY to them all?
? I found a ribbon, in the hills. [has:kite_ribbon,!flag:edie] #kites_edie
! take:kite_ribbon give:poppy_cape flag:edie
- Can I see? The crows pull them off. ...Oh. Oh, that’s Edie Pike. That’s Morrow’s gran. I thought we’d lost which one was her.
- (happy) That’s forty-one kites, and forty-one names. That’s the first time they’ve all been in. Thank you. I’m going to go up and tell her.
- Wait. Here. It’s good red silk, it was a sail once. It’s been folded up in there wanting to go somewhere. You go somewhere.
? Another ribbon. The name has worn off. [has:kite_ribbon,flag:edie]
! take:kite_ribbon coins:60
- Then I’ll keep it by. Somebody’s going to need one, one day. No, let me pay you for it. It’s worth something. That’s the whole point of it.
? Who taught you to make kites?
- My mum did the frames, my dad did the tails, and I did the falling off roofs. They’re both upstairs. They’re on the same string. They’d have a fit if they weren’t.
? Is Granny Thimble a friend? [met:thimble]
- She brings me eggs and tells me I’m wasting my life. She’s got her own one picked out. It’s yellow. She’s had me redo the tail twice.
? Why do you look at me like I’ve come from somewhere?
- You come from where they’re all trying to get to. I look at you lot and I think, was it nice? Did you see anybody?
>k I wish I could tell you.
- That’s all right. I ask everyone. It’s only so they know somebody asked.

@thimble likes=blunt hates=kind
hi What d’you want? If it’s eggs, no. If it’s Margaret, WHERE?
hi You again. You’ve got chicken on your shoe.
hi[died] You died? At YOUR age? I’ve been putting it off for years, you’ve got to be FIRM with it.
hi[has:feather] That’s a feather. Whose feather’s that? I know my feathers. Don’t you lie to me with a feather in your bag.
hi[night] They’re all in but one. There’s ALWAYS one. You know who. SHE knows who.
hi[has:honeycake] Is that honeycake? Is it for me? It is, though. That’s manners, that is. Leave it on the wall.
bye Shut the gate. SHUT IT. That’s how it starts.
bye Go on, then. Clear off. ...Come back Thursday, there’ll be cake.
again Are you deaf, or am I? One of us has done this.
again I’m old. I haven’t got the time to say it twice. You’re using it up.
? What’s Margaret done now?
- What HASN’T she? She opened a latch. With her FOOT. She sat on the vicar. She ate a page of the parish accounts and then she LAID one.
>b She’s a chicken.
- (sly) That’s what she’d like you to think.
>c Where does she go? #small_margaret
- Up the Heath. The old weather station. Every night. She comes back at dawn stinking of candles, with her feathers all brushed. I don’t brush her. WHO’S BRUSHING HER?
>k You must worry about her.
- (cross) I do NOT. I’ve had fourteen chickens and three husbands and I’ve never worried about one of them.
? What are the lights in the weather station? [heard:thimble.whats_margaret_done_now] #gerald_lights
- One candle. Upstairs. I’ve got good eyes for far off. There was that girl up there, Tilda. Lovely manners. She used to wave a lamp at me, goodnight, twice.
- (quiet) It’s twice now, too. Every night. I’ve never been up. My knees. ...It’s not my knees.
>b You’re scared it isn’t her.
- Have you eaten?
? How long has the wind been gone? #still_thimble
- Since the spring. This one. I’d just had the washing out. ...Don’t look at me like that. I know when my own SPRING was.
? Has one of us ever landed on you?
- One came through my henhouse. Six eggs in one go. He stood there with yolk on his ears and said “sorry, are these yours?” I said “that’s six pence”. He’d been alive a MINUTE and he’d no pockets. I took a sock.
? Have you got a kite picked out?
- Course I have. Yellow. I’m not going up in BEIGE. I’ve told Ivo, I want a long tail and a bell on it, so they know I’m coming.

@wilmot likes=blunt hates=cheeky
hi OI! ...Oh. It’s you. You’re allowed. That’s annoying.
hi GET OFF MY... no, you’re off it. By an inch. I measured.
hi[died] They told me you’d died. I said, “Not on my land.” I was quite worried, as it goes.
hi[kills:crowkite:15] Fewer crows. I’ve nothing to shout at before breakfast. I had to shout at the breakfast.
hi[lvl:woodcutting:20] That’s a good axe. You keep it pointed AWAY from my trees.
hi[night] WHO’S THERE? ...What time d’you call this? No, really. My clock’s one of Ambrose’s.
bye Stick to the path!
bye And stay orf! ...Mind how you go.
again I’ve shouted that already. It’s still echoing.
again I’m not saying it twice. I’m only on my second-best voice as it is.
? Why do your trees have to be straight?
- Because THAT’s straight, and THAT’s straight, and if THAT one’s straight as well then I know where I am in the morning.
>b That one’s leaning.
- (scared) You can SEE it? Everyone’s been so polite.
- I stake it. Every night. Every morning it’s gone over again. Same way. Up the hill. Toward that Cradle. It’s pulled the stake OUT. #ways_tree
>h Maybe it wants to leave.
- (cross) It’s a PEAR!
? What have you got against Jory? [met:jory]
- That scarecrow! It used to stand there and wave! I told him, a scarecrow’s meant to put things OFF! It was WELCOMING them!
- (cross) He’s not been eating! So I put soup on the wall! And I SHOUTED, so he’d know it wasn’t me being NICE!
? Do people really walk on your grass?
- One in spring. Came straight down. Feet first, right in the lawn, up to the KNEES. I’d a whole speech ready. I got as far as “get”, and they looked round at my trees, and they said, “Oh. They’re all STRAIGHT.”
- (sad) Thirty years I’ve waited for somebody to say that. I’d got nothing ready for afterwards. I gave them a pear.
? What do you do of an evening?
- Look at the trees. Thirty-six. All straight.
>b Thirty-seven. I counted.
- (cross) Thirty-six. And a mistake.
>k That sounds peaceful.
- (cross) Well, it isn’t.
? What’s round the back, Wilmot? [heard:wilmot.what_do_you_do_of_an_evening]
- Nettles.
>c Only nettles?
- (cross) And a wasp. STICK TO THE PATH!
>k I’ll keep off it.
- (quiet) ...You needn’t keep OFF it. You needn’t tell me about it, neither.
? It’s a good circle. [know:small_wilmot]
- (scared) What circle?
- * He goes and straightens a tree that is already straight. It takes him some time.
- (quiet) She’d have liked your boots. Now HOP it.
`;
