/** The market, the lanes, the Watch and the fields. How to write these lines is explained at the top of ../talk.ts. */
export const MARKET = `
@aldo likes=curious hates=blunt
hi Come aboard. She’s not going anywhere. That’s what’s restful about her.
hi Tide’s out. Tide’s been out a good while.
hi[died] You went over the side, I heard, and came back on the next boat. Not many get the return.
hi[lvl:fishing:15] You’ve got salt on you. Off a cloud, but still. Salt.
hi[night] She rocks at night, sometimes. No water. I don’t mention it to her.
bye Mind the gap. It’s all gap.
bye Easy ashore.
again We’ve been down that stretch already.
again Round again, is it? That’s all right. I went back and forth for thirty years.
? How much to ride in the boat?
- One coin.
- * You pay one coin. You sit. A duck goes past, walking. After a while he gives you the coin back.
>k That was nice.
- Smooth crossing, that. Some days it’s choppy.
>h We didn’t go anywhere.
- (laugh) That’s what the last fella said, and he fell out!
>c Why give it back?
- I only charge for the other side. When I get somebody to the other side, I’ll keep it.
? What did you see that night? #night_called
- (quiet) I sleep aboard. I felt her settle. I looked over the edge and it was going. Not rushing. Going. The way a dog gets up when it hears its name.
>c Called by who?
- I stuck my head over the side and listened. It was somebody humming. Downhill.
>b Rivers don’t get called.
- No. I know. I told it that.
>k You must miss it.
- (sad) I had thirty years of her under my feet. I’ve still got the walk. Look at me on a pavement. I’m a disgrace.
? Why not build a bridge?
- Tobin’s got a bridge. He’s ever so proud. What’s it do? It gets you over a thing without you ever meeting it.
>h So does a boat.
- (cross) A boat ASKS.
? Is Garrick a friend of yours? [met:garrick]
- He was the pilot, I was the ferry. He went along, I went across. Every day at noon we’d nearly hit each other. You get fond of a man.
? What do you say to Juno? [met:juno]
- I tell her the fare, she tells me a road. She said once, “You’re the only one in town who knows he’s waiting.” I’ve been chewing on that since.
? Do you believe the prophecy?
- The harbour lot say it’s about the tide. “One who falls.” What falls and comes back? Not people. Well. Not usually. #page_harbour

@mabel likes=blunt hates=cheeky
hi Mind the beak. It’ll be a beak.
hi Snip. Hello. Snip.
hi[died] Dead? You look all right. Bit leggy. I’d cut you back.
hi[has:bellmint] Is that bellmint? You picked it low. Good. Somebody’s been taught.
hi[night] Slugs come out at night. So do I. We’ve an arrangement.
bye Off the edging.
bye Mind the swan.
again Cut that one already.
again Told you. It hasn’t grown back.
? Is it really a swan?
- Beak. Neck. That’s the wing. That’s the other wing. That’s a mistake.
>b It’s a hedge.
- (cross) SAY that a bit louder. Go on. He’s two streets over, he might have missed it.
>k I can see the neck.
- You can’t. That’s a drainpipe. But bless you.
>h Is it swimming or drowning?
- (cross) Out. ...No, come back. Which end?
? Do you know about Hedley’s swan? [met:hedley] #small_swan
- (cross) Keep your voice down. ...What do you know about a swan?
- I saw it. I went up there with a sandwich. Feathers. It had FEATHERS. Then I went again on the Friday and he’d cut it square.
>c Why would he do that?
- He says it “got away from him”. A man who can do feathers doesn’t let a thing get away from him. I’ve not worked out if I’m touched or furious.
>k He did it for you.
- Hm? Pass me those. No, the little ones.
? Something’s wrong between you and Odda. [met:odda]
- Wrong? Nothing’s wrong. She’s got her door and I’ve got my hedge.
>b You don’t look at the inn when you go past it.
- There’s a draught comes off it. ...There used to be.
>k I’m sorry. I’ll leave it.
- (quiet) You don’t have to leave it. Just don’t prune it.
>c Is it about the tally?
- (cross) It’s a very long tally, is all I’ll say. It’s gone round the corner of the door.
? What would you say to Odda, if you could? [heard:mabel.somethings_wrong_between_you_and_odda,mood:1] #page_mabel
- She counts them. Every one. Four thousand. And I look at that doorframe and I think: it’s DONE, Odda.
- (cross) Number 311 saved a CAT. That’s it. World saved. Nobody said how big. We could all stop looking up and do the garden. ...I can’t tell her that. It’s her whole door.
>k She’d want to know.
- She’d be kind about it. That’s worse.
>b Just tell her.
- I’ve got shears in my hand, and I’m scared of my sister. There. That’s the size of it.
? How do you know number 311 did it?
- Cat’s real. Grave’s real. World’s still here, isn’t it? I’m open to offers.
? How many slugs today?
- Thirty-six. There’s one that’s back. I put it over the wall on Monday. It’s got a scratch on its hat.
>c Slugs don’t have hats.
- I call it a hat.
? Which flower is unlucky here?
- Sorrow lily indoors. It drops its petals when somebody lies. Our mother kept a bowl of them. Mealtimes were very quiet.

@tobin likes=curious hates=cheeky
hi Bridge is sound. You may proceed. You may also stay and admire it.
hi Good morning. Weight? Approximate? Thank you. It can take you.
hi[died] I have you down as crossing once and coming back twice. That has made a mess of my sheet.
hi[done:stones] The stones have changed their note. I have written “improved”. I hope that is right.
hi[night] I check it at night by ear. One tap. It says the same thing. It is a great comfort, a bridge.
bye Do not run on it.
bye Sound. Good day.
again See my earlier report.
again That is in the book. Page four. It is also on pages five to ninety.
? What does a bridge inspector inspect? 
- Forty-four stones, two rails, one crack I am watching.
>c What is the crack doing?
- (happy) It is an inch and a half. Sit down. This may take an hour. It has not moved since the river left. I think it is waiting to see.
>b There’s nothing under it.
- There is a great deal under it. There is a DROP under it. That is precisely when you want a bridge.
>h Do you ever let it have a day off?
- I do not follow.
? Two of the stones hum? [heard:tobin.what_does_a_bridge_inspector_inspect] #ways_hum
- The ninth and the thirty-first. At dusk. I put it in the report, and in the morning the page was blank. Same page, and no page torn out.
- So now I do not write it down. I hum back. I am told that I am flat.
>c What does it hum?
- Four tunes, one after another. Then a gap, the same length as a tune. I have caught myself leaving room for it.
? What day is it?
- Monday. #still_tobin
>b It isn’t.
- They pay me on Tuesdays. I have not been paid. Therefore. I would be delighted to hear another explanation.
>h Happy Monday.
- Thank you. You are the first person to observe it.
? Do you know Oswin Tape? [met:oswin]
- (happy) A great man. He measured my bridge in both directions, and it was the same. We shook hands.
? Aldo says a bridge is rude. [met:aldo]
- Aldo sits in a boat on some grass. I say nothing. I have written it down, but I say nothing.
? Nobody comes in from the south?
- Nobody. I log it each time. She has a tricorn hat, and she waves.

@winna likes=kind hates=blunt
hi Come in out of the bright. Mind the third pew, it’s where I keep the mop.
hi Sit as long as you like. Nobody will sing at you. I’ve sent him out for wicks.
hi[died] I lit one for you. Then I heard you were up again, and I left it going. It seemed rude to blow it out.
hi[done:soup] Mother Sorrel hasn’t been to sing for a while. She stands outside. Did I choose a wrong hymn, do you think?
hi[night] It’s kindest at night in here. You can’t see the ceiling, so it might be as high as you like.
bye Go gently, love.
bye I’ll leave the side door on the latch. I always do.
again You asked me that before. I hummed at you, I think. Shall I hum again?
again I’m not hiding from it, love. I’ve just walked all the way round it, and there’s no way in.
? What do the hymns mean? #knock_winna
- They’re older than the walls. This one’s my favourite. “Two by two in the light we came, and the light was good, and it knew our name...”
- “...and then they shut the door.” They all end like that. All thirty-one of them. You get so you can feel it coming.
>c You stopped before the last note.
- Did I? ...You’ve good ears. I always do. I keep hoping that if I leave it a moment, somebody will write a different one.
>k It’s beautiful.
- Thank you. It’s rather high for me, if I’m honest.
>b It’s a bit bleak.
- (laugh) We had a visitor from the coast who asked for “something for a wedding”. We gave her the tune, and told her not to learn the words.
? Somebody’s scratched a word off this altar.
- Whoever it was for. There was a name, and it’s gone, and somebody has written “whoever” in its place. In quite nice writing.
>c Who scratched it off?
- (quiet) I’ll tell you what bothers me. It was gone already when they built the chapel. They put a roof over a stone that somebody had been THAT angry with. #one_altar
>h At least it covers everybody.
- (laugh) That’s what I tell people! And it does. I’ve never had one complaint from a whoever.
? What happens to people here when they die? #kites_winna
- They go up, love. We sew them to a kite with their name on the ribbon, and we wait for a good wind, and we let go.
- (sad) So you see we’ve got rather a long queue. My husband’s in it. Ivo keeps him near the window.
>k I’m so sorry.
- Oh, he’d be all right. He was never on time for anything.
>c And the Fallen? #kites_stones
- We give you stones. Somebody decided it long ago. “They came down, so down they stay.” I’ve never thought it was kind.
? Is Lumen a help? [met:lumen]
- He gave a sermon to an empty room on Thursday. An hour and ten. I was behind the curtain, eating a sandwich. It was rather good.
- He’s the only one who has never asked me if any of it’s true. I think he’s afraid I’ll know.
? Does Warden Ilse ever come in? [met:ilse]
- She sits at the back with her helmet on. We’ve never spoken about it. I put a cushion there. She’s never mentioned the cushion.
? What do you believe, Winna?
- That people should have somewhere to sit. I’ve been over it for thirty years and I keep coming out at the same place.

@kip likes=cheeky hates=kind
hi You’re it.
hi Bet you can’t catch me. Bet you can’t. You’re not even TRYING.
hi[died] Did you see any BONES? Were they yours?
hi[lvl:might:10] You’re quite strong. I could still get you. I’d bite.
hi[night] If you tell my mum I’m out, I’ll tell everybody you snore.
hi[kills:dripling:10] You’ve been down the HOLE. You’ve got the smell. Told you there was a puddle that throws itself.
bye You’re still it!
bye Can’t catch me, you’re old!
again BORING. You said that one already.
again I only answer things once, and then you have to dare me.
? What’s down the river hole? #night_hole
- Nothing. A ladder. A sad puddle. Don’t go past the bit where it goes narrow.
>c What’s past the narrow bit?
- (scared) I didn’t go past the narrow bit.
- Somebody’s put a CHAIR down there. In the dark. Facing the water, only there’s no water. I didn’t sit in it. I’m not scared. I just didn’t want to sit.
>h I dare you to go back.
- I would, but it’s nearly supper. It’s always nearly supper. I’m very busy.
>k You were brave to go.
- (cross) Ugh. Don’t. You sound like Winna.
? Is Pell your best friend? [met:pell]
- No. Yes. Pell can’t play Drop properly, Pell keeps stopping to tell people they’re chosen.
- And I got taller than last year and Pell didn’t. I did it on the door with a pencil. Pell got all quiet, so I rubbed mine out. #ways_pell
? What’s Drop? [heard:kip.whats_down_the_river_hole] #ways_drop
- It’s tag, but if you’re it you have to lie on your back and say “where am I” before you can get up.
>h That’s about us.
- (laugh) Yeah! You’re all really good at it!
>b That’s rude.
- You’re just cross ’cause you’re it.
? What are you thinking about?
- Where does the dark go when you light a candle? Lumen said it goes home. Where’s home? He went and had a sit down.
>k Maybe it waits outside.
- (scared) ...It’s got to come back in past ME.
>b It doesn’t go anywhere.
- So it’s still IN there. With the candle ON.
>h Under your bed.
- That’s full. I looked. It’s all socks and one of Pell’s.
? Can you teach me the skipping rhyme? #ways_rhyme
- “One fell up and one fell down, one fell on a chimney in our town.”
- “One shut the door and one had the key, how many knocks till they let out me?” Then you count. If you get past three you have to stop.
>c Why stop at three?
- (scared) ’Cause it’s not you counting any more. Everyone knows that.
? Who’s Minnow?
- Pirate. She’s nine. She’s got a boat that’s a crate. She’s got a real whistle and she won’t say where it’s from and she won’t blow it.

@hettie likes=blunt hates=kind
hi CARROTS! Oh, it’s you. Carrots.
hi Ugly potatoes! Bent leeks! A cabbage with a face like my uncle!
hi[died] You died? You should’ve eaten your greens. I’m not saying it’d have helped. I’m saying you’d have died regular.
hi[poor] No money? Have the soft ones. They’re not for you. They’re for the bin. You ARE the bin. Take them.
hi[lvl:thieving:10] I’ve got my eye on you. I’ve got my OTHER eye on Fitch. It’s murder on the head.
bye Mind the turnip!
bye Go on, you’re blocking the sprouts!
again I’m not a parrot. Buy a parsnip.
again Heard it, answered it, sold it. NEXT!
? Can I buy the turnip?
- You can NOT. That’s Hollis. Look at the chops on it. Look at the disappointment.
>h How much for the disappointment?
- (laugh) That’s free with everything!
>b It’s a turnip.
- It’s five months old and it hasn’t gone off. It hasn’t DARED.
>c Does Hollis know?
- Ask him.
? You know Fitch steals from you. [met:fitch] #small_fitch
- (cross) That thieving little scrap of a... keep your voice down.
- (cross) Because he won’t take a HANDOUT, will he? He’s PROUD! He’ll only take a PEAR! So I put the soft ones at the front, and turn my back, and I count to ten. SLOWLY! He’s got little legs!
>k You’re a good woman, Hettie.
- (cross) I’ll have you up for slander!
>c Does Reed know?
- Reed’s been told to catch him, by me, at the top of my voice, every day for a year. If he ever manages it I’ll never forgive him.
>h Hanging’s too good for him.
- (laugh) That’s what I say! Boil him! With a bit of butter!
? What happened to your cabbages?
- One of your lot. Straight down on the cart. A whole cartful. I had coleslaw to the KNEES.
- Polite boy. He said “where am I”, and I said “you’re in my cabbages”, and do you know, he said “thank goodness”. I’ve never got over that.
? What have you got against Corvin? [met:corvin]
- He polished a potato. He POLISHED a potato and sold it to a clerk as a “moon egg”. It was one of MINE.
? Do you do a lot for people, Hettie? [mood:1]
- I fill Magda’s pies. That’s business. She does the crust and the bellowing. If anybody asks, it’s meat. #small_pie

@osric likes=curious hates=blunt
hi Touch this. Don’t touch that. Touch this AND that. Now you’re a customer.
hi Ah! The shoulders are back! I’ve missed those shoulders. They could carry a stripe.
hi[died] You were dead in that? I’d have come down personally and put a shawl on you.
hi[tier:kiteweave] Kiteweave! It remembers being up there, you know. On quiet nights the bolts all lean toward the window.
hi[rich] I can hear velvet money! I can hear it from here!
bye Wear something with a bit of nerve!
bye Come back! Bring your coins and your elbows!
again I told you! No, I didn’t! Yes, I did! Feel this.
again Same thread, friend. It doesn’t get longer when you pull it.
? What’s the best cloth you have?
- The best is the green. No, the grey. The best is whatever you’re holding. You’re holding my sleeve.
>h I’ll take the sleeve.
- (laugh) Eighty! It’s attached to a tax problem!
>c What’s that blue one at the back?
- Drownlands blue. My last bolt. Been my last bolt for ten years.
? Your last bolt, for ten years? [heard:osric.whats_the_best_cloth_you_have] #lands_blue
- (scared) I sell a yard. I sell two yards. I cut a whole sail once. I put it back on the shelf and it’s the same size.
- Nothing’s come up that road since the wind stopped. It ought to be gone. I don’t measure it any more. I say thank you to it, and I cut.
>b That’s impossible.
- Is it? ...Is it? Don’t tell the cloth.
>c Does it do anything else?
- Damp. It’s always a bit damp. And if you put your ear on it... don’t put your ear on it.
? Who is the blue cape for? [heard:osric.whats_the_best_cloth_you_have]
- (quiet) Nobody. I cut it from the last bolt, and then the bolt was... still a bolt. I priced it so that nobody would ever ask.
>k It’s beautiful. I’ll save up.
- (happy) Two thousand four hundred! You’ll be old! You’ll be old and MAGNIFICENT!
>b Two thousand four hundred? For damp?
- Dry is two hundred. Anybody can be dry.
>c Would it get shorter, if I wore it?
- (scared) I’ve had it on the hook six winters. The hem was up here, once.
? Somebody bought the blue one. [has:drown_cape]
- (happy) Turn round. Again. Oh, I could WEEP. Don’t stand near a puddle. I don’t know why I said that. Just don’t.
? Perrin says he buys from the mountains. [met:perrin]
- (laugh) The mountains! He comes at six in the morning in a false beard! He HAS a beard! He puts it on over the beard!
- (sad) I only want him to say it once. In the market. In daylight. “This is Osric’s linen.” I’d weep. I’d give him the buttons.
? What’s going to be in fashion?
- Purple. It’s coming back. It’s been coming back since before my knees went. I’ve got a whole shelf.
>h Bet you a coin it isn’t.
- (cross) You’re young. Purple has a long stride.
? Do you and Hettie get on? [met:hettie]
- She calls my silks “the bedding”. When I had the cough she left soup behind the green velvet, and told me the cat had done it. There isn’t a cat.

@morrow likes=cheeky hates=curious
hi Dead fish! Get your dead fish! They were lovely fellas!
hi They’re all looking at you. That one’s asking after you.
hi[died] You were a goner! How was it? Was it like a tray?
hi[has:raw_eel] An eel! Alive? Not alive. No. He’s doing the thing where he isn’t.
hi[lvl:fishing:20] Wick says you’re good. Wick once called a thunderstorm “quite good”.
bye Mind how you go. We’ll all be on ice in the end!
bye Ta-ta. Say bye, Kevin. Kevin’s the haddock.
again You’ve asked me that. I’ve gutted that one.
again Same as before, only it’s starting to smell.
? How’s business?
- Terrible! Marvellous! I sell fish in a town with no water. Every day I wake up and it’s a miracle and a disgrace.
>h Any shark?
- (happy) Just the wife’s brother!
>k You always seem cheerful.
- Look at it from my side of the slab. Whatever sort of a morning you’ve had, somebody here’s had a worse one.
? Do you talk to them? #small_skate
- Fish? No! That’d be... no.
- (happy) The skate. Just the skate. She’s got one of those faces. I tell her about my day, and she looks as if she thinks I did my best.
>c What does she say?
- (cross) She’s a SKATE. ...She doesn’t have to say anything. That’s what’s so good about it.
>h Does she know what’s in the pie?
- * He puts both hands over a skate.
? Do you miss river fish?
- (sad) One roach. That’s all I want. Ugly little thing, red eyes, tastes of mud. When I was a lad I’d have thrown it back.
- You don’t get mud off a cloud fish. They’re ever so clean. It’s like eating a letter.
? What’s wrong with vegetables?
- They never had to swim for it. Where’s the character? Hettie’s got a turnip looks like Hollis, and it’s still the dullest thing on the stall.
? What do you hear from Southbank?
- Rats got a foreman. Ned smoked a boot. And old Nan’s been asking for a nice piece of herring for Gerald’s tea. So you wrap it. You don’t say anything. You wrap it nicely. #gerald_morrow

@isolde likes=cheeky hates=kind
hi Oh, it’s... yes. I was just thinking about... never mind.
hi You’ve got a look. It’s a two-coin look. I can do you a...
hi[died] They say you... and then you didn’t. Hm. I sell a thing for that. Clearly you don’t...
hi[has:starglass] That thing in your bag. Does it ever get... warm? No reason.
hi[lvl:binding:15] You tie a better knot than I do. I’d be annoyed, only...
bye Off you go, then. Unless...
bye Mind how you... yes.
again You asked. And I nearly said. Let’s leave it there.
again Ooh. Twice. Now you’re only fishing.
? Do your charms work?
- They work if you... well. It’s more that you stand up straighter. And then the thing you were afraid of sees somebody who’s...
>h Who’s been overcharged?
- (laugh) There it is. Yes. It’s very good for the spine.
>b So they’re fake.
- Hold this one. Go on. ...Feel it tug? That’s a hill, asking for it back. You tell me what’s fake.
>c Is there one you’d never sell?
- (quiet) There’s one I made for me. For a particular... anyway. It doesn’t work. It’s been six years. Perhaps he’s wearing one of his own.
? Is Corvin’s glass real, then? [met:corvin]
- (cross) A fraud. A peacock. He blew on a wet pebble and told a bishop it was “breathing”.
- * She laughs, puts her hand over it, and is a stern woman again.
>h You like him.
- I like the way he says “certificate”. That’s all. It’s a very... it has a lot of parts.
>c He’s got a drawing of your stall.
- (scared) He’s... in what? Pencil? Did he get the... did he do the hands? Don’t tell me. Did he?
>k You should say something.
- And then what? Then it’s been said. You can’t put a thing like that back in the tray.
? Who bought the real star? [heard:corvin.about_that_real_star] #small_star2
- (sly) Oh, is that what he’s been looking in windows for? All these years? The poor silly...
- * She touches something on a cord at her neck, under the collar, where you cannot see it.
- No idea.
? Would you show me a knot? [met:isolde]
- Hands. No, the other... yes. Twine over the stone, under, and then you sort of... let it decide.
- Everyone pulls. If you pull, it’s string. If you wait, it’s a charm. That’s all of Binding, really. The rest is...
>c The rest is what?
- (laugh) Knots! It’s knots. I was building up to that.
>h Mine’s eaten my thumb.
- (happy) Oh, that’s good! It likes you. Give it a minute, and it’ll want paying.
? How do you hear all the gossip?
- You sit still and look at a tray, and people think you’re furniture. Lady Vale paid me with a button last week. She said it was the change that was wrong. I said yes.
? Is the hum in the stones all the same?
- Four of them. Four notes. If you line them up there’s a... your ear goes to where the next one ought to be. And you wait. It’s really quite...
- Rude, I was going to say.

@nock likes=blunt hates=cheeky
hi Breathe in. Hold it. ...What do you need?
hi Quietly. I’m halfway through a breath.
hi[lvl:aim:15] You release on the out-breath now. Good. I’d stopped looking for it.
hi[lvl:aim:30] There’s nothing left I can say to you that I wouldn’t rather watch.
hi[died] Somebody closed the distance, didn’t they? It’s always distance.
hi[wear:ash_bow] That bow’s one of mine. She pulls left when she’s sulking.
bye Loose.
bye Watch your. Elbow.
again Same target. Same arrow.
again You’ve heard it. You were looking at the target.
? How do I shoot better?
- You’re trying to hit it. Don’t. Look at it until. There’s nothing else. Then let it be hit.
>b That’s nonsense.
- * She looks at you, not at the target. Behind her the arrow has already arrived.
- Yes.
>h What if I miss?
- Then it’s a very expensive stick. Go and fetch it.
>c Why do you stop halfway?
- I hold my breath to shoot. Twenty years of it. Now I do it when I. Buy fish.
? Is there anything you’re afraid of?
- No. Who’s been talking?
>b Nobody. You’ve gone white.
- That’s flour.
>k There’s no shame in it.
- (cross) In what? I didn’t say there was an it.
>h Is it spiders?
- I LIKE spiders.
? Who’s that up on the range, being you? [heard:nock.is_there_anything_youre_afraid_of,mood:1] #small_nock
- (cross) A boy. I pay him to stand up there and say he’s me. That’s called delegation.
- (quiet) I can hit a moth, at night. It’s ladders. I can’t. Do. Ladders.
>k That’s nothing to be ashamed of.
- My mother was wall guard. My grandmother was wall guard. I’ve been on that wall once, on my hands and knees.
>b Then don’t go up.
- (happy) That’s the first sensible thing anyone’s said about it.
? What are you waiting for?
- One shot. Something quick, that knows I’m here. The straw man’s very good, but his heart’s not in it.
? Who’s the best shot you ever saw?
- Brannagh. Threw a boathook at a rat. Thirty paces. From a chair. I took a day off to think about it.
? Could you hit somebody falling?
- (cross) I’ve worked it out. That’s not the same as wanting to. ...Two arrow lengths ahead. And you’d have to not be looking at their face.

@sable likes=curious hates=blunt
hi One moment. ...Yes, I see them. They’ve only just come in. Sorry. Hello.
hi The tall one says you’re late. Ignore it, it’s nearly out.
hi[died] You’ve been snuffed and lit again. It shows at the edges. It’s rather becoming.
hi[lvl:spellcraft:15] You’ve stopped flinching when it goes off. That’s most of magic. The rest is hats.
hi[lvl:spellcraft:30] They all lean toward you when you come in. They used to do that for me.
hi[night] Come in and shut the door. Slowly. You’ll upset the tall ones.
bye Don’t slam it. Please. They panic.
bye Burn low.
again Yes, they were just asking. No. Same answer.
again You’ve had that one, and it’s gone out.
? Do the candles really talk?
- No.
- * All the flames on the left-hand shelf lean over, slightly, as if to hear how that went.
>c What do they say?
- Mostly weather. They’re very bored. They’ve had nothing to dance with since it stopped.
>h They say you’re overcharging.
- (sly) That’s the fat one by the till. He’s bitter. He was meant to be a birthday.
>b That’s a draught.
- (cross) In THIS town?
? How many motes are left? #ways_motes
- Plenty.
- Two hundred bottles. I had six thousand. A mote is a mouthful of real wind, and nobody’s made a new one since. The little ones I sell you are thinned.
>k I’ll use less.
- (happy) Nobody has ever said that to me. No, use them. Somebody ought to let them out. But thank you. The candles thank you.
>c What happens when they’re gone?
- Then your staff’s a stick, High Town’s lamps go out, and I shall have to talk to people.
>b You should tell somebody.
- I told Almira. She asked for it in writing. I wrote it down. She had it framed.
? What was Mage Wren like? #cradle_wren
- We learned together. She did the big things, I did the small. She could make a tree hold its breath.
- (sad) Then the council asked her to weave them a wall, and she was so pleased to be asked that she never said “what for”. She folds birds now. I get one, some springs.
>c What do the birds say?
- They’re blank. She folds them out of blank paper. She used to talk all the time.
? What’s behind the curtain?
- More curtain.
? Are you friends with Isolde? [met:isolde]
- She sells charms and doesn’t believe in them. I sell candles and wish I didn’t. We have a drink on Fridays and don’t talk shop.

@reed likes=blunt hates=cheeky
hi Right. What’s missing, who had it, and can it wait till I’ve sat down?
hi You again. I’m not saying anything. I’m just saying “you again”.
hi[died] Heard you died. I’ve had to put you down as “allegedly”.
hi[lvl:thieving:10] Somebody’s been in Quill’s pocket. Lovely neat job. I’m not looking at you. I’m looking near you.
hi[night] Fourteen years of nights. My feet have got their own opinions.
bye Go on, then. Before I notice something.
bye Mind how you go. That’s an order, technically.
again You asked me that. Allegedly.
again Same answer. My knees went up and down for that, you know.
? How is the crime rate?
- One bun a day. On the bell. It’s always the one bun. I’m starting to take it personally.
>b You know it’s Fitch.
- Course I know it’s Fitch. I’ve hid behind that stall four times. And every time, just before he gets there, Hettie sneezes like a horse.
>h It could be an inside bun.
- (cross) No. No, I’m not having jokes. I’ve got WET SOCKS.
>k It must be a thankless job.
- I got a thank-you card once. Turned out it was for the butcher. I’ve still got it up.
? What are you writing? #small_reed
- Charge sheet.
- * He covers it with his arm. You can see the words “O lamp, O patient lamp”.
>c Is that a poem?
- (cross) It’s a WITNESS STATEMENT. From a lamp-post. They’ve got rights.
>k It’s good.
- (scared) Is it? You’re not just... no, go on, which bit? The second verse is weak. You try finding a rhyme for “loitering”.
>h “Reconnoitring.”
- * He writes that down very fast.
- You never saw me do that.
? What’s it like sharing a hut with Muddle? [met:muddle]
- Couldn’t find a wall if she leaned on it. She comes in every night with her helmet full of something, and shoves it under the bed, and says “don’t ask”. So I don’t. I’m off duty.
? Have you always been a constable?
- Gravedigger’s boy, me. In a town that sends its dead up on KITES. Nobody told me. I got there with my own shovel and everything. #kites_reed
? How do the Fallen get on here?
- There’s three of you with papers. There’s a few more without, who go very quiet when I sit down next to them. I’ve not asked. I’m tired. I’m not cruel. #living_reed

@muddle likes=kind hates=blunt
hi Oh! Sorry. Is this your street? I was just using it.
hi Stop there! Please. If you’ve got a minute. You don’t have to.
hi[died] You were lost property! I had a label out and everything!
hi[night] I like nights. Things get dropped at night. Nobody’s stood on them yet.
hi[found:kite_ribbon] You found a ribbon? With a name? Oh, take it to Ivo. Please take it to Ivo. I never know what to say to him.
hi[lvl:thieving:10] You’ve got very light hands. I’m not accusing you. I’d just like some.
bye Sorry! Bye! Sorry!
bye Shout if you lose anything! Or if you find me!
again Did I not say? I’m sorry. I did say. I’m sorry I said it badly.
again I wrote it on my hand last time. It says “no”. That might be about something else.
? What have you found lately? #small_muddle
- A glove. A left one. A key to nothing. Half a letter that says “Dear Tilda, about the bucket”.
- And a door handle, down behind the vane. It turns. Only a bit, and only by itself, and then it lets go. I’ve got it in my helmet. I wear the helmet very carefully.
>c Whose letter was it?
- I don’t know any Tilda. Do you? I’ve been carrying it about, in case I hear somebody say it. #gerald_letter
>h Did you find a Tuesday?
- (scared) WHO TOLD YOU? ...Tobin was missing one. I gave it to him. He said it wasn’t his.
>b You should hand those in.
- I AM “in”. I’m the person you hand it in TO. Isn’t that awful?
? Does Ilse know what you find? [met:ilse]
- (quiet) She doesn’t ask. She just says “anything, Constable?” and I say “no, Captain”, and she nods, and then she moves the patrol to wherever I’ve been. It’s funny, that.
? You were looking behind the vane? [heard:muddle.what_have_you_found_lately] #ways_vane
- There’s a grating. I wasn’t lost. Everyone was so nice about me being lost that I didn’t like to say.
- (scared) It breathes. In. Not out. Just in, very slowly, all night. I timed it. I lost count. But it’s in.
>k You’re braver than they think.
- Am I? I had a good cry on Dobbs.
? Is Reed strict with you? [met:reed]
- He says I’m a disgrace. Then he does my half of the paperwork. He leaves me poems. I don’t think he knows he’s left them.
? Do you want to catch a thief?
- Oh, no. What would I DO with them?

@ada likes=blunt hates=curious
hi Bread-thread-hinge, bread-thread-hinge, hello, bread-thread...
hi Walk with me, walk with me, I can’t stand still or I’ll remember something.
hi[died] You DIED? When did you find the TIME?
hi[has:bread] Is that bread? Are you using that bread? No, no, I’ll queue, I like queuing, it’s the only time I sit.
hi[done:clouds] Lovely supper, I washed ninety forks, ninety-ONE, somebody brought their own.
bye Must dash!
bye Bread, thread, HINGE!
again Said it, did it, crossed it off!
again No time to say it twice, I barely had time to say it once!
? What’s the hinge for? #small_hinge
- The door. The new door. For the, um. For the door.
>c What door?
- There isn’t one yet. It’s a blue one. It’s got nobody else’s boots behind it. I’m starting with the hinge because I can carry a hinge.
>b You haven’t got a door.
- I’ve got a HINGE! That’s a fifth of a door! Nobody else in my house has got a fifth of a door!
>h You’re un-hinged.
- (laugh) Barnaby said that! He said it backwards!
? Who do you do all this for?
- Mum, two brothers, a lodger, Barnaby’s knee, Mrs Dill’s cat, the chapel, and a man called Trevor I think somebody gave me by mistake.
>k Who does anything for you?
- * She stops walking. It is as if somebody has stopped a clock.
- (quiet) ...Lettie hung my coat up once.
>b Say no to some of it.
- To WHICH, though? Which one of them do I put down?
>c Who’s Trevor?
- I do NOT know, and he’s been so nice about it, and it’s too late to ask!
? How’s Barnaby’s knee? [met:barnaby]
- It’s the other knee today. He says it’s always been the other knee. He’s teasing. He gets me to sit down and argue about it. ...Oh. OH, the old devil.
? What would you do with an afternoon?
- I’d sit on the bench by the pond and be bored. Garrick does it. He’s never bored, he’s wasted on it. I’d be so GOOD at it.
? Does anything here strike you as odd?
- The houses move! No, listen, I’ve got every step in this town in my feet. Post office to the well, ninety-one. Last month: ninety-two. I told Oswin. He had to sit down. #ways_street

@garrick likes=cheeky hates=blunt
hi Afternoon. ...Or thereabouts.
hi Pull up some bench. ...There’s plenty of bench.
hi[died] Heard you died. ...Restful?
hi[lvl:fishing:10] Been fishing? ...That’s nearly work, that is. Careful.
hi[total:80] You’ve got ever so good at things. ...I got tired just hearing about it.
bye Don’t get up. ...Oh, you are up.
bye Mind how you go. ...Slowly, I’d say.
again We did that one. ...It was yesterday. Or it was spring.
again I’d answer. ...But I already did, so I’ve got that in hand.
? What did you do before benches?
- River pilot. ...Barges, mostly. You stand at the front and look as if you know. It’s all sandbanks and confidence.
>h And now you’re beached.
- (laugh) That’s good. ...I’m having that.
>c Were you good at it?
- Nineteen years, never touched bottom. ...Then I touched all of it at once.
>b So get another job.
- (cross) In what? ...I know one thing. It’s which side of a river to be on.
? Where were you on the Still Night? #night_garrick
- Tuesday. ...I was at the wheel. Night run. Six barrels and a goat. #still_garrick
- I saw it go. ...Great roar. ...Well. A gurgle.
- ...It might have been a gurgle. I had my eyes shut. Just the one long blink. ...And then we were in a field.
>k You couldn’t have stopped it.
- No. ...But I’d have been the only one who saw. That’s a thing to have missed.
>h How was the goat?
- (happy) Fine. ...Better than fine. She’s got a farm now.
>c Aldo says it was called.
- Does he? ...I dreamed about humming. I thought that was the goat.
? Which is the best bench?
- Pond bench for thinking. Chapel wall for not. Market for faces. ...There’s one up in High Town facing the vane, and nobody will sit there after dark. Dobbs says it’s warm. I don’t want a bench that’s already warm.
? How often does Ada go by? [met:ada]
- Goes past a lot. ...Seventeen times, yesterday. ...I count them. I’ve started saying a thing each time, to make her slow down. Got her to stop for a whole pear on Friday.
? Will you go back to the river?
- If it comes back. ...If it comes back, I’ll have to stop resting and find out if I’ve still got it. I’m not in a hurry about that river.

@lettie likes=blunt hates=cheeky
hi That collar’s a disgrace. Give it here. Not NOW.
hi Still damp. Feel that. STILL damp.
hi[died] You’ve got death on your cuffs. Cold water and salt. Never hot. Hot sets it.
hi[done:mill] There was a puff! From up by the mill! One sock moved! I SAW it!
hi[wear:cape] That cape’s never seen soap. It’s seen everything else.
hi[night] I bring them in at night. Not for damp. They look like people, on the line, at night.
bye Wash that!
bye And turn it inside OUT first!
again Wrung that one dry already.
again I’ve told you, and I’ve told the sheets, and none of you listen.
? How long has it been like this? #still_lettie
- A WEEK. A week and I’ve got nineteen sheets up and not one of them dry!
>b It’s been longer than a week.
- (cross) Does that sheet look like it’s been out longer than a week? It’s WET. A sheet doesn’t lie.
>c Nineteen sheets? All still wet?
- (scared) ...I put them out the same morning. That one’s got moss on. It’s a WEEK. I’m not discussing it.
? You must learn a lot from people’s pockets. #small_pockets
- I turn out every one. Somebody’s got to. Hollis: lily petals. Dobbs: birdseed. Almira: a tiny umbrella. TINY.
- (cross) And I’m saying NOTHING about Perpetua Vale’s seven good dresses. Which are one dress. Which comes Thursday nights and goes back Friday mornings. Not a WORD.
>c What’s in Ilse’s?
- Earplugs. Wax ones. For years. None since you did whatever you did. I noticed. I didn’t say.
>k You keep a lot of secrets.
- Who’d I tell? The pegs?
>b You shouldn’t look.
- You try washing a love letter! It gets on EVERYTHING!
? Whose drawers are those on the line?
- Garrick’s. He won’t claim them. Every day he walks past, and looks at the sky, and whistles. INDOORS he’d be arrested.
? Do you know Maudie at the Weather House? [met:maudie]
- Lovely woman. Every noon, all the years she worked there, one little gust, straight down the drying green. I never knew it was HER. I found out when it stopped. I took her a pillowcase.
? What do you miss about the wind?
- The snap. You’d hang out a double sheet and it’d go CRACK, like it was glad. (I’ve started flapping them myself. Mornings, when there’s nobody about.)

@barnaby likes=cheeky hates=blunt
hi Goodbye! No. The other one.
hi Ah, young man. Or old woman. I never forget a hat.
hi[died] You died, did you? I did that once. Or I was born. It was a Wednesday.
hi[wear:tatter_hat] I had a hat like that. It left me for a taller man.
hi[total:60] You’ve come on. When you got here you couldn’t tell a tree from a guard. Or that was the guard.
bye Hello!
bye Mind the ceiling. No. The floor.
again You’ve asked me that before, or you will.
again I gave you the wrong answer last time. I’ll give you the other wrong one.
? What was it like in your day?
- Better. The hills were higher, and you had to walk down them both ways.
>h And bread was a coin.
- (laugh) A coin was a BREAD! You couldn’t get change! You had to eat it!
>b That makes no sense.
- (sad) Neither did it then. But there were more of us there who’d say so.
>c What’s your earliest memory?
- Falling off that oak. Or somebody small falling PAST it. In the dark. With a light on. I’ve never been sure which of us said “ow”.
? Do you get it wrong on purpose? [mood:2] #small_barnaby
- * He waits until Ada has gone past. For a moment his face is very clear, and rather younger.
- (sly) Course I do. When you get it right, folk say “mm”. When you get it wrong, they sit down next to you and explain.
>k I like sitting here either way.
- (happy) Do you? Then I’ll get one right for you. It’s going to be a nice evening. ...There. Took it out of me, that did.
>h I’ll sit down next time.
- (happy) You’ll have to tell me how many shops there were. I’ll say one pie.
? How long since the wind stopped? #still_barnaby
- Before the pie.
>c Which pie?
- (cross) There’s only ever been the one pie!
? What do you remember about the hooded visitor? [heard:barnaby.what_was_it_like_in_your_day] #hood_barnaby
- I was a lad of thirty. It asked me the way to the smith. I pointed the wrong way, for a joke.
- It said, “You always do that.” And went the right way.
? Is Hollis your friend? [met:grudge]
- Never met him! Every day, on that bench. He’s wonderful company. He’s wrong about everything, and he tells me I am.

@col likes=kind hates=blunt
hi (quiet) Keep it down. It’s only just stood up.
hi (quiet) Tread between. That’s it. They know.
hi[died] (quiet) You got knocked flat? I told the barley. It was very sorry.
hi[done:tatter] (quiet) It’s stopped looking at me. The post. I mean, it’s only a post now. Thank you.
hi[has:barley] (quiet) You’ve got some IN YOUR BAG? Shh, shh. Don’t let the others see.
bye (quiet) Slow. Heel and toe.
bye (quiet) Say bye. It’s only manners.
again (quiet) You asked. It heard. Don’t upset it.
again (quiet) Same as I said, but quieter.
? Can barley really hear?
- (quiet) It’s got ears.
>h ...That’s terrible.
- * His shoulders shake for some time without a sound.
>c What does it like?
- (quiet) Singing, but only low. Bess sang to it Sunday, and the whole west side leaned over.
>b It’s grass.
- (scared) Don’t... it’s all right, it’s all RIGHT, they didn’t mean it...
? What’s in your pocket? #small_col
- (quiet) Nothing. ...Seven grains. They’ve got faces. Look. That one’s Jory.
>k That one looks like you.
- (happy) That’s the first one I found! I thought I was the only one who could see it!
>c Whose is the seventh?
- (scared) It hasn’t got one yet. It had half of one this morning.
? What would you do with a coin of your own?
- (quiet) Look at it. A whole day. Then buy Bess a ribbon, and then I’d have had it for a whole day AND got the ribbon.
? Does Bess know you like her? [heard:col.whats_in_your_pocket]
- (scared) SHH. Not you, barley. Well. Yes. You as well.
? I met the one with the fence. [know:small_ear]
- (scared) Did you tread between? Did it say anything? No, don’t tell me. It’s private.
- (quiet) The hogs came through that corner. Flattened the lot. In the morning there was one stood up. I thought, somebody ought to say well done.
? Are you frightened of me?
- (quiet) You come down so hard, and you get up so soft. Barley’s like that. I think you’d get on.

@bess likes=cheeky hates=kind
hi Morning! I’ve done a day’s work already! It’s not even heavy!
hi You here to help or to lean?
hi[died] You died? I had a hayrick fall on me once. I wore it home.
hi[lvl:might:15] Arm. Show me. ...Not bad. Not THREE sacks, but not bad.
hi[lvl:might:30] All right. All RIGHT. Best of three. After supper. Bring a cushion for when you cry.
bye Off you pop, twig!
bye Mind your back! No, bend your KNEES!
again Told you. I can carry it, I can’t keep repeating it.
again Ask me something heavier!
? What’s the most you’ve ever lifted?
- Three sacks and Col. He’d fallen asleep on them. I didn’t like to wake him.
>h I bet I could do four.
- (happy) FINALLY! Somebody with a mouth on them! There’s sacks in the barn! I’ll fetch the doctor!
>k That’s amazing.
- (happy) It IS! I think about it when I’m brushing my teeth!
>c Did he wake up?
- He said “thank you, barley” and turned over.
? Who writes to you? #lands_bess
- Nobody. (sad) I’ve got a cousin on the Drownlands side. We wrote every month, who’d lifted what. Mine still go down with the barley cart. Nothing comes up.
- Last one she sent said the water was behaving oddly. “It has started coming when it is called.” I thought she’d been at the cider.
>c Called by who?
- She didn’t say! She spent the rest of it on a barrel she’d lifted. A BARREL. With a man in it!
>b She might not be there.
- (cross) She’s there. She owes me a barrel.
? Does Jory always say it twice? [met:jory]
- He says everything twice, so you only need to listen half the time. He’s soft as butter. He cried when we sold the ram. He cried when the ram came back.
? Does Col ever speak up? [met:col]
- He whispers all day and then he snores like a plough. He gave me a barley grain last week and went red. I’ve got it in a tin. It’s got my chin.
? Is there anything you won’t lift? [mood:1]
- Yes. There’s a cradle in the hay loft. Weighs nothing. I could do it with a finger.
- I walk round it. Dad made it for my sister’s first, and then it wasn’t wanted. Anyway! Feel this SACK!
>k I could move it for you.
- No. It’s not in the way. ...You’re all right, twig.
>b It’s only wood.
- So’s a door, and there’s days you don’t open one.

@ferrow likes=curious hates=kind
hi Quickly, before you forget: when you landed, which ear was coldest?
hi Hold out your arms. Drop them. Hm. Slower than mine. Do it again. Slower than mine AGAIN.
hi[died] How long were you dead? Did you count? And I had a CHART for it!
hi[done:stones] UP? You are certain? Up? I have to go and turn four hundred pages the other way round.
hi[lvl:vigour:25] You are sturdier than you were. Measurably. I measured you while you were buying onions.
bye Do not fall! Or do, but tell me first!
bye Yes, yes. Goodbye. Carry the nine.
again You asked that at the same speed as last time. Interesting. Same answer.
again Repeat the question, by all means. That is how one gets an average.
? What have you worked out so far? #fall_ferrow
- One: you fall from very high. Two: you arrive as if from a stool. Three: something takes the rest of it, and I want to know where it PUTS it.
>c Where do you think it goes?
- The mill stopped. The river stopped. The sea past the edge has gone flat. I think it is being saved up.
>b Maybe we’re just tough.
- I have dropped a tough thing. I dropped a cobbler’s anvil. It was not tough afterwards.
>h Maybe we bounce.
- I had a grant for that. It was a very happy summer.
? Can you tell where the next one will land?
- No! Certainly not. Nobody could. The wind alone... there is no wind. Nobody could.
>b You’re lying.
- (cross) I am ROUNDING.
>c What’s that map, then?
- This? It is a chart of pies.
>k All right. I believe you.
- * He breathes out, in four equal parts.
? Tell me about the map, Doctor. [heard:ferrow.can_you_tell_where_the_next_one_will_land,mood:1] #fall_map
- (scared) ...To the very chimney. Every one, for six years. I stood in Hollis’s lane the night before his, with a blanket, and I lost my nerve, and I went home.
>c What would happen if people knew?
- They would put up a net, or a wall, or a cannon. I have met people. I thought it best that only I should feel sick about it.
>k That’s a lot to carry.
- (sad) It is a lot to calculate. I know what I did. She was very polite about the chimney.
? Where will the next one land? [heard:ferrow.tell_me_about_the_map_doctor]
- * He looks at his map. He folds it up, small, then smaller.
- Not on anybody. That is all I am prepared to say. Somebody has left a haystack there. It was not me. It never is. #fall_hay
? You don’t like Brother Lumen. [met:lumen]
- He has four hundred jars of EVIDENCE and he prays at them! I asked for one straw. One! He said he would light a candle for me!
? Who do you work with?
- Oswin Tape measures things. I ask why. Between us, we have made the city half a street wider and upset a duchess.
`;
