/** What people make of what you have done, how they are with somebody who has been rude to them, and what they only tell a friend.
 *  The marks are the same as in the other files (see talk.ts). @@name adds to somebody who already speaks elsewhere. */
export const DEEDS = `
// ---------------------------------------------------------------- High Town
@@almira
hi[cold] You again. There is a queue. I have put you at the back of it. There is nobody else in it.
hi[flag:toastWind] I am told you kept a seat. (sad) I had mine lowered after the first month. I shall have it put back.
hi[done:clouds] A feast, I hear, and nobody asked what the sky would be doing. I would have come. I would have brought it, in fact, once.
hi[done:stones] The quarry has stopped humming. I had that hum down as “light airs, distant”. I have had to cross out ten years of weather.
? Have you found that paper? [mood:2,heard:almira.what_did_you_sign_the_day_before]
- No. I have found the carbon. One always keeps a carbon. There is my name, and there is the one line.
- (scared) “To be put away until wanted.” I must have thought that it was the good chairs.
>c Whose writing is it?
- Somebody very neat. I remember thinking so. I put a small tick beside it.
>k Anybody would have signed.
- Anybody did not. I have a very clear signature. I was always told so.
>h Did it at least say please?
- (laugh) It did! That is what is so dreadful about it!
@@fallow
hi[cold] Oh. I did not see you. I would like to go on not seeing you.
hi[done:mill] The mill has blown a gap in my morning. I can see right across the city. There is so much of it. I had no idea.
hi[done:cell] They opened something at the Cradle, I heard. My brother will have had to fill in a form about it. He will be so happy.
? What do you keep in the jar now? [mood:2,heard:fallow.what_happened_to_the_last_jar]
- Nothing. It’s behind the ink. I look into it most days, in case some has come home...
>k Leave the lid off tonight.
- (happy) I had not thought of that. I had been keeping it shut, so as not to lose any more of nothing.
>b It won’t come back.
- No. But I breathed on the glass on Sunday. For a moment you couldn’t see a thing. It was lovely...
@@maudie
hi[cold] Busy. There’s no wind to be busy with, and I’m still too busy for you.
hi[flag:toastWind] They say the candles leaned over, when you said it. All one way. Which way? WHICH WAY? Oh, I should have been there with a ruler.
hi[done:stones] That humming’s gone! I’d got it down as his snoring. You mustn’t wake them when they snore. Did you wake him?
hi[done:cell] Off through the Water Gate? Take a bit of string. Tie it to something. When it moves, write to me and say which way.
? Can I post a gust for you? [mood:3]
! give:mote:15
- (happy) Would you? Up on the Downs, noon sharp. Here, it wants opening, not shaking. And tell it the washing’s out.
- * She has written an address on every jar. They are all addressed to “Him Indoors”.
@@cuthbert
hi[cold] It is you. The day has found a way to be greyer. I had wondered if it could.
hi[done:mill] I hear that something is moving. I am against it, personally. But I have opened my window by the width of a biscuit.
hi[done:clouds] They tell me there was singing, and herring. I stayed in and listened to it through the wall. It was the best evening I have had.
? Would Rain mind if I had the second cup? [mood:2]
- * He looks at the second cup for as long as it takes tea to go cold. Then he turns the handle towards you.
- He takes no sugar. You may as well have what he would have had.
>k Thank you. It’s good tea.
- It is dreadful tea. It is the company that has been making it worse.
>h He’ll be furious.
- (laugh) Ha. Oh, I do hope so. He goes a marvellous colour.
? You carry two lunch vouchers. [pocket:cuthbert]
- One is for him. If he comes back, and there is no voucher, then he will think that nobody had expected him.
>k When do they run out?
- They ran out some time ago. The canteen is very good about it. The canteen is also me.
>h I’ll swap you a flatbread for it.
- (quiet) ...No. No, thank you. It is a kind offer, and a good flatbread. No.
@@ottilie
hi[cold] Ssh. No, there is nobody else here. I simply prefer it.
hi[done:soup] You helped Sorrel to an ending. I do not know that I approve. She came in after, and asked for a book with one.
hi[done:blade] So nobody came for the sword in the end, and it was you. That is an ending somebody ought to have torn out. I am glad they did not.
? May I read just one last chapter? [mood:3] #small_ottilie
- (cross) Certainly not. (sly) ...Which one would you have asked for?
>k The saddest one.
- Then you know already. He goes home, and there is a light on. I read it standing up. I was no use for a week.
>c The one you like least.
- Everybody is happy, and there is a dog. I have never forgiven it. I have read it thirty times to be sure.
>h The one about the drains.
- (laugh) “Now wash your hands.” It is the only honest ending in the building.
@@basil
hi[cold] Please do not touch the spoons. That was never a rule until today.
hi[done:stones] A real glowing thing, out of our own quarry, and it fell UP, and I have not got a shelf for up.
hi[done:tatter] You have fought an exhibit, and did you keep a straw, just the one, because I have a case that is exactly one straw long.
? Did you wash the cup? [mood:2,heard:basil.did_you_drink_the_tea]
- Wash it, no, I have put it on a little cushion, and every day I ask it for another, in case it is that sort of cup.
>h Ask it for a biscuit.
- (scared) One does not want to seem GREEDY. ...I asked for a biscuit. On Thursday. I found a crumb! It may have been my crumb.
>c Who do you think made it?
- (quiet) Somebody who knew that I was having a bad morning. I keep having good ones now, and I feel I ought to tell them.
@@hilda
hi[cold] WHO ASKED YOU? ...Stand over there. A bit further. That will do.
hi[done:tatter] They say it hit you with a rake. DID IT RING? WHAT NOTE?
hi[done:blade] BRAM FINISHED IT? WITH THOSE HANDS? I shall send him a cake, and no card. He’d only be embarrassed.
? How is Pauline? [mood:2,heard:hilda.you_havent_got_any_daughters]
- Married well. He is in saddles. I have had a letter. I wrote it myself, and I was still pleased for her.
>k I should like to meet her.
- (quiet) So should I. She has my chin, I think. I have got rather fond of her. ...WOULD SHE LIKE ME, DO YOU THINK?
>b You could just say you made her up.
- AND TELL BASIL? He is knitting for the baby.
>h Is there any news of Greaves?
- (laugh) At sea. There isn’t any sea. It’s the perfect place for her. Nobody can go and check.
@@ambrose
hi[cold] You are taking up a moment. It was not a very good one. You may keep it.
hi[done:stones] All my clocks missed one tick last night. The same one. Then they went on as if it had been somebody else.
hi[done:cell] You opened something, and nothing struck. I sat up for it. I had oiled everything.
? Would you set them all right again? [mood:3]
- I did, on Sunday, with the shutters closed. All sixty. I let them strike once together.
- * He stops. All round the shop, sixty clocks appear to be listening.
- Somebody outside said “Is that the time?” Nobody had asked it for years. I was so ashamed that I put them all wrong again.
>k Let them do it again.
- (happy) Perhaps on Sunday. Bring a coat. It is louder than you would think, being right.
>c What are you afraid they’ll say?
- The time. They would all say the time. And then somebody will want to know where the rest of it went.
@@orla
hi[cold] You can stand at the bar. It’s the deck. It’s a public deck. That’s all I’ll say.
hi[done:mill] She moved last night, an inch, and I was sick in a bucket, and it was the best night’s sleep I’ve had since the river.
hi[done:clouds] I hear Tansy was asked to your supper before I was, and I’m not a jealous woman, so I went anyway, at the back, in a hat.
? Why don’t you just talk to Tansy? [mood:2]
- (laugh) And say what? “Nice dock”? I’ve got her down in my log as weather.
- She threw a man out for calling my ship a shed. I heard it through the wall. Best thing anybody ever said about her.
>h I’ll tell her you said hello.
- (scared) You will not. ...What would she do, d’you think? With her face? What would it do?
>k Send her a pie.
- (happy) A pie. Ha. I’ll say it’s from the ship. She can’t be cross with a ship.
? You’ve got eleven tickets left over. [pocket:orla,heard:orla.how_many_got_on_captain]
- (cross) I’ve thrown men off a pier for going in that coat, and we haven’t got a pier, so you can imagine the walk.
- (quiet) They paid for both ways. That’s what gets me. You don’t buy a return if you’re not coming back.
>c What names were on them?
- Ink ran. It didn’t rain, and the ink ran. I’ve still got the tickets because, legally, I still owe eleven people a boat home.
>k Then you’d better keep her ready.
- (happy) Every morning. I sweep the gangplank. Don’t tell Tansy. She’ll think that I’ve got soft.
@@magda
hi[cold] ONE PIE. TWO COINS. NO CHAT.
hi[flag:toastMe] TO THE COOK! I’VE HAD IT PAINTED UP OVER THE DOOR! I PUT “S” ON THE END! TO THE COOKS!
hi[done:clouds] SKY PIE! FOR THE WHOLE TOWN! AND THEY ASKED WHO MADE THE PASTRY! AND SOMEBODY SAID ME! WASN’T ME! I SAID THANK YOU!
hi[done:mill] FRESH FLOUR! YOU CAN TASTE IT! IT TASTES OF LESS WALLPAPER!
? Can you whisper? [mood:2]
- * She takes a very deep breath. She leans in. All along the street, people cover their ears.
- no.
- (happy) WAS THAT IT? DID I DO IT? IT WENT ALL COLD!
>h I didn’t hear you.
- (laugh) NOBODY’S EVER SAID THAT TO ME! NOT ONCE! OH, THAT’S LOVELY!
>k You did it.
- I SHALL TELL ALMIRA! QUIETLY! FROM HERE!
@@fenwick
hi[cold] We have nettles today. I thought of you.
hi[done:soup] I hear you made Sorrel’s soup. Everybody has been in for a bunch of something since. They can’t say what it’s for. I give them forget-me-nots and don’t explain.
hi[done:tatter] Jory bought a daisy! Jory! One daisy. He said it was “for a post”. I put it in paper. I had to go and stand with the ferns.
? Who buys the lilies for 311? [mood:3] #page_fenwick
- I promised not to say, my darling, and I never do. I shall only tell you it is somebody who comes in, says “those are a disgrace”, and buys all of them.
>h Hollis.
- (sly) I said nothing! I was looking at a tulip! You saw me look at a tulip!
>k I won’t ask, then.
- (happy) That’s the first time anyone hasn’t. Have a daisy. It’s bruised, but so’s everybody.
@@decimal
hi[cold] You bank with my sister. I can always tell. It’s in the walk.
hi[done:cell] The big branch’s humming box has stopped? Ours never hummed AT ALL! Ours was quiet FIRST!
hi[done:stones] You sold star rock and did not come to US? That’s fine! 0.0 of me is hurt! That is rounded!
? How many customers have you had today? [mood:2]
- One. No, that counts you. And you counted yesterday. We carry you over.
>k Then I’ll come back tomorrow.
- (happy) TWO! That’s two! That’s growth! I shall have to buy a second chair!
>c Is the robber still paying in?
- Every Tuesday. He brought his mother last week. She wanted to see where he works.
@@brisk
hi[path:blade] You are dangerous. It says so on a form. I filled it in. I put “dangerous (friendly)”.
hi[cold] Halt. Oh, it is you. Carry on. That was not said nicely, and I want that noted.
hi[done:tatter] You apprehended a scarecrow. Name? Address? Next of kin? I have done what I can. I have put “field” three times.
hi[done:cell] The gate is to stop being shut. By order. I had to salute it. Nobody could tell me which end.
? What if something really did come? [mood:2]
- (happy) I would say “Halt.” It would halt, or it would not. I have a second sentence prepared. It has never been needed.
>c What’s the second sentence?
- (quiet) “Please.”
>h What if it’s barley?
- It is always barley. I have searched every sack since the spring. I know the farmers by their knots. I still open them.
@@dobbs
hi[cold] Oh. You said that thing, before. I thought about it all the way round. Twice.
hi[done:mill] The vane moved! It did! I saw it, and I said “hello”, and then I came over all shy.
hi[done:clouds] I had a bit of your pie at the supper. I was on duty, so I ate it at attention.
? Who is behind the wall on Fridays? [mood:2,heard:dobbs.what_do_you_do_on_fridays]
- Nobody. That is what is nice. When I go round the other way, I see the backs of things.
- (happy) There’s a cat back there who thinks I’m two people.
>k That sounds perfect.
- It is. I don’t tell Brisk. He’d want to come, and he’d want to know what it was for.
>h So you do your round twice.
- (laugh) Oh! ...Oh no. I do, don’t I?
? You drew the vane. And then you wrote “it DID though”. [pocket:dobbs]
- Oh! Oh, you’ve seen it. I’m glad, really. I’ve been carrying it about for ages. It’s heavy, for a drawing.
- I wrote “no” because Sergeant Brisk asked me, and I wanted to be a good constable. And then I wrote the other because I wanted to be... well. A good one.
>k I believe you.
- (happy) Do you? Oh. Oh, that’s nice. I’m going to walk round again now. I think it’ll be a shorter one.
>h Which way was it blowing?
- (quiet) That’s just it. It wasn’t. It didn’t turn like something pushed it. It turned like something had said its name.
@@hedley
hi[cold] Keep to the path, would you? They can feel feet that don’t like them.
hi[done:soup] You’ve been picking for Sorrel. I can tell, you pinch at the joint. Most folk pull. Most folk are thugs.
hi[done:clouds] I did the table flowers for your supper. Nobody noticed. That’s right, that is. If they notice, you’ve overdone it.
? Would you ever cut another swan? [mood:2,heard:hedley.it_was_a_good_swan_wasnt_it]
- I’ve still got the wire for the neck. It’s on a nail. I don’t look at it. I know which nail.
- (sad) I cut that neck first, you know. I thought, if the neck goes, I shan’t mind the rest.
>k Mabel would want to see it.
- She’d say “lovely”, and go home, and put her shears in a drawer. I’ve been putting bonemeal on her side of the hedge instead.
>b She ought to know.
- (cross) She ought to have a SWAN, is what she ought to have!
@@perpetua
hi[cold] One sees that you have come back. One had just finished having the place aired.
hi[done:clouds] There was a supper, one understands. On trestles. One was not hungry. One could smell it from the balcony for three hours, being not hungry.
hi[done:blade] One’s grandfather had a sword like that. One sold it. To make room. For the smell of the sword.
? Will you walk down to the market with me? [mood:3]
- (scared) Down? Where people simply... stand about? One would not know what to do with one’s hands.
>k Carry something. That’s what I do.
- (happy) One could carry a turnip. Hettie Barrow once said good morning to one. One has been composing a reply since the winter.
>h Nod at the turnips.
- (laugh) One has nodded at worse! One has nodded at dukes!
@@oswin
hi[cold] Two paces back. Three. The air you were standing in will need doing again.
hi[done:mill] It goes round FOURTEEN times a minute! Fourteen! I have been so happy that I have had to lie down on a known surface!
hi[done:soup] You carried hot soup over the bridge. There are drops. I have measured between the drops. You walk like somebody deciding something.
? Did you find the extra street? [mood:3] #ways_street2
- I told you I only remembered lamps. That was a rounding error. I followed the tape. I turned left where there is no left. There were eight doors, and washing out. Somebody said “evening”.
- (scared) I said “evening” BACK. Then I wound the tape in as fast as I could, and it came back a foot longer.
>c Would you go again?
- I have been trying to. It appears that you must not be looking for it. I am always looking for it. It is my JOB.
>k At least they were friendly.
- (happy) They were, weren’t they? One of them had a tape too.
// ---------------------------------------------------------------- the harbour
@@brannagh
hi[cold] Oh, it’s the driftwood. Tie yourself up somewhere downwind.
hi[flag:toastRiver] You drank to her. In front of the lot of them. There’s a berth here for you, any size of boat, and I’ll not chalk it up.
hi[done:clouds] Fish on the tables, and folk singing out of tune. First night this place has smelled like a harbour since she went. You’ll do.
hi[done:cell] Water Gate’s to open? Then there’s water leaning on it. You don’t bar a gate against a field. Get your boots off the quay, I’m chalking.
? Do you really think it’s coming back? [mood:2] #page_harbour
- Tides do. She was forty minutes late for my wedding, and she came. In her good blue.
>c How will you know?
- The gulls’ll go quiet. Then the chains’ll lift. Then Gerald’ll shout something rude from round the bend.
>k I’ll listen for it.
- (happy) You listen with your feet. Boots off. There. Feel that? ...No. Nor me. But you took your boots off.
@@twyla
hi[cold] There’s a knot for you. It’s a slip.
hi[done:mill] Those are my ropes on that mill! Every one! I went up to look, and one of them was humming with it. I cried on a coil.
hi[done:cell] You’ll be going through the gate. Take a long rope. Not for climbing. So somebody can stand at this end of it.
? Do you still make ladders? [mood:3,heard:twyla.did_you_make_a_ladder_for_the_heath_station] #gerald_ladder
- One. It’s upstairs. Sixty rungs. I do another rung when I can’t sleep, and then I take one off, so it’s always sixty.
- * She has tied her own thumb to the counter. She does not seem to have noticed.
>k It’ll be there when she needs it.
- (happy) That’s what it’s for. Sixty rungs. I left the price tag on the bottom one, so she’ll know it’s mine.
>b Rope can’t bring her back.
- (cross) You’d be surprised what’s on the other end of a rope. I have been. Twice.
@@ned
hi[cold] *cough* Shop’s full. *cough* It’s full of not you.
hi[done:clouds] They served FRIED! At a FEAST! With my smokehouse RIGHT THERE! *cough* I had four. Don’t tell Sizzle.
hi[done:tatter] You had straw all over you, after! You know what burns nice and slow? No, go on. Guess. *cough* I’m only asking.
? How are the fence worms? [mood:2]
- (laugh) *cough* TERRIBLE this year! Had three more posts away last night! Oak worms, those!
>h I saw one carrying a saw.
- (laugh) *cough* *cough* Don’t! Don’t, I’ll DIE! A little saw!
>b Hollis knows it’s you.
- He never! ...Does he? Then why’s he keep putting up nicer fences?
@@maggs
hi[cold] Shift. You’re in my light. It’s all my light.
hi[done:blade] That blue edge. Off his forge. With his hands. I went round and shook them. He went red. Redder than a billet.
hi[done:stones] Dorrit’s rocks gone quiet, have they? So’s my lump. It used to tick when they hummed. Now it just sits. Listening.
? Is your lump still warm? [mood:2] #night_lump
- Warm? It’s been in a furnace. My sandwich is warm.
- I took it out Sunday. I put it on the step. Monday there was a cat on it, and no frost for a yard round.
>c Is it alive?
- It’s iron. (scared) ...It moved the blanket. It didn’t move the blanket. The cat moved the blanket.
>h You’ve knitted it a blanket.
- (cross) Crocheted. It’s a different hook.
@@willa
hi[cold] You’ve come in brown. I mean the mood. Mind the clean ones.
hi[done:clouds] There was a bit of green in people the day after your supper. Round the edges. I went down the street with a swatch.
hi[done:mill] The sky had a stripe in it, over the mill. Thin as a thread. I ran all the way with a jar. I don’t know what I thought the jar was for.
? How much of the blue is left? [mood:3,heard:willa.whats_in_the_tin] #small_willa
- * She locks the door. She unlocks a box. She unlocks a smaller box. She does not breathe on it.
- * It is only blue. It is only the exact blue that things were, before. You find that you have taken your hat off.
>k Keep it. Don’t ever use it.
- (happy) That’s what I say! And then I say, well, who’s it FOR, Willa? And I put it back.
>c What would you dye with it?
- (quiet) A kite. A small one. So that when the wind comes back, it’ll have something to recognise.
@@tansy
hi[flag:toldStint,!flag:toldMended] Back wall’s empty. Four chairs. Somebody told somebody.
hi[flag:toldMended] They’re in again. Back wall. Don’t look round.
hi[flag:keptQuiet] That Stint was in. Says you were no help at all. ...Sit. It’s paid for.
hi[cold] No.
hi[done:clouds] Good spread. You cleared your own plates. I saw.
hi[done:tatter] You took a beating off a scarecrow and got up. Folk here talk about it. I don’t. Drink that.
? Do you like stout yet? [mood:3,heard:tansy.whose_cup_is_that_on_the_end] #gerald_tansy
- No.
- * She turns the cup so that its handle faces the empty stool.
- Eleven o’clock. Every night. You get so you’d miss it.
>k You could tell Nan.
- She knows. She said to me once, “He’s off his stout, he leaves a drop.” So now I don’t leave a drop.
>b Then let it stay full, one night.
- * She puts a chair down as if it were asleep.
- You go and tell her, then. Go on. Door’s there.
? It was me. I told Stint. [flag:toldStint,!flag:toldMended] #small_stint
- I know. You paid for your supper in new coins.
>k I’m sorry.
- Not me you say it to. And they’ve gone.
>b He’d have found them anyway.
- Then he could have WALKED.
>c Can I put it right?
- He wrote it down. Things get unwritten, if you pay enough. That’s all he is. A price.
? I got the page back. [flag:toldMended]
- * She burns it in the stove, and watches until it is all the way gone.
- Right. That’s that, then. ...Took you long enough.
@@dov
hi[cold] Some things aren’t worth picking up. I’m not naming any names.
hi[done:stones] You moved that seam. Dorrit told me the weight. I had to sit down. I thought about it all evening, like a song.
hi[done:cell] Going through the gate. You’ll want to pack light. I can’t help you with that. I’ve never seen the point of light.
? Would you ever open the box? [mood:2,heard:dov.who_is_it_addressed_to] #gerald_crate
- No. If I open it, it’s things. If I don’t, it’s a box. I’ve carried things. Nobody ever stopped me in the street about things.
>c What happens when you put it by the wall?
- It stops pulling. Then I get my breath back. Then it goes light. (scared) As if somebody had got hold of the other end.
>h It’s herring.
- (laugh) I’ve lifted herring. Herring gives up halfway.
@@nan
hi[cold] Sit over there today, would you? I’ve got my good wool out.
hi[flag:toastRiver] That was a kind thing you said, with your cup up. He’ll have heard that. He’s got ears like jugs.
hi[done:clouds] That was a lovely supper. I put a bit by. Somebody ate it, too. (happy) Clean plate. Now isn’t that funny.
hi[done:cell] They say there’s water at the other side of that gate. If you meet a man with terrible thumbs, tell him nobody’s cross.
? Did you ever go and look for him? [mood:4] #gerald_nan
- Every night that first month. I had a lamp. I went right along the bottom, where the fish used to be. You could hear your own feet.
- Then one night I looked up at the bank, and half the street was stood there with lamps, so I wouldn’t fall. Not saying a word. Pretending they were out for the air.
- So I said, “He’ll be late, then,” and I went home. Somebody had to let them off.
>k You’re looking after all of them.
- Well. They’ve no idea how to manage. Hold this end.
>b You know he’s not coming.
- * She does four stitches. She hands you the wool to hold, as if you had asked her for it.
- That’s a cold sort of a thing to carry about on your own, love. You’d best leave it here with me.
@@sizzle
hi[cold] (quiet) You can have three chips. Three. I’m counting them.
hi[done:clouds] (quiet) They sent for my oil. For the feast. It’s been to a feast, and I hadn’t. So I followed it.
hi[done:tatter] (quiet) Did you bring any of him back? The scarecrow? I’m not saying I’d fry it. I’m saying it’s hot.
? What do you think the end of the letter said? [mood:2] #small_letter
- (quiet) It’ll have been “love, Mum”. That’s what they put. It’s nearly always that.
>k I’m sure it was.
- (happy) Some nights I think it was a recipe. I’ve been trying to guess it. That’s what the menu is, really.
>h It said “stop frying the post”.
- (laugh) SHE WOULD! Oh. Oh no. (quiet) Stand still. Nobody move.
@@minnow
hi[cold] Pirates don’t talk to LANDLUBBERS. You can watch, though. From there.
hi[done:tatter] You beat the scarecrow?! Did you make him walk the PLANK? There’s a plank! I’ve GOT a plank!
hi[done:cell] You’re going through the gate? To a SEA? With real wet? (scared) ...You’d tell me, wouldn’t you? If it was rubbish?
? Did you give Nan the whistle? [mood:3,heard:minnow.whats_that_round_your_neck] #gerald_whistle
- * It is brass. Somebody has worn a thumb into it. There is a G, and it is not a pirate’s G.
- I got as far as knocking. She said, “Come to polish that, have you, love?” And she gave me a cloth.
- So she KNOWS. She’s letting me mind it. For the captain.
>k You’re a good first mate.
- (happy) I know! I polish it with SPIT!
>b It’s hers, Minnow.
- (cross) I KNOW it’s hers! That’s why I’m looking after it! You don’t look after your OWN stuff! You just leave it on the STAIRS!
// ---------------------------------------------------------------- the West End
@@plod
hi[cold] Admiral has asked me not to speak to you. He wrote. It was mostly hoof.
hi[done:mill] The mill’s going. He’ll have felt that. Wherever he is, he’ll have put his ears up. I’ve swept the stall.
hi[done:tatter] You’ve had a fight with something made of straw. I do bed-changing. We should compare notes.
? What would you write to Admiral? [mood:2,heard:plod.do_you_miss_him]
- “Dear Admiral. Everything here is the same. I have moved your bucket a bit to the left. If you don’t like it I can move it back.”
>k He’d like that.
- He’d eat it. But he’d like it first.
>h Can he read?
- Better than me. I used to hold the paper up, and he’d breathe on the good bits.
@@una
hi[flag:toldStint,!flag:toldMended] (scared) There was a thin man in. He asked me where I learnt to bake. ...You haven’t said anything, have you? No. No, you wouldn’t.
hi[cold] Dough’s resting. So am I. From you.
hi[done:mill] Fresh flour. It’s got some go in it. I made a loaf this morning that stood up and looked at me.
hi[done:soup] Sorrel brought me a jar of it. The soup. It’s on the shelf. I turn it round so I can’t see the label. It hasn’t got a label.
? Has Nettie said anything? [mood:2,heard:una.does_nettie_know]
- Not a word. She left an extra coin under the tray on Monday. In a bit of paper. It said “for Auntie Pru”.
- (happy) I’ve bought Pru a hat. I wear it Sundays.
>h How are the other aunties?
- Jealous.
>k She’s looking after you.
- I know she is. I’ve never told her I know. You can’t go round thanking people. They’d stop.
? I saw a bit of paper in your pocket. [pocket:una,mood:1]
- (quiet) Did you. ...And what did it say, this bit of paper?
>k Nothing. I must have dreamt it.
- (happy) You’re a good one, you are. There’s a crusty loaf there with your name on it. Off you go.
>c It had a number on it, like mine.
- (quiet) Does it? They get in everywhere, numbers. Like flour. ...I should burn that. I’m only ever stood next to an oven.
@@ivo
hi[cold] There’s a lot of string about up here. I’d mind where I stood, if I’d a tongue like yours.
hi[done:stones] The kites rustled when that humming stopped. All of them. Then they stopped too. It was like when somebody comes into a room.
hi[done:clouds] You caught a sky fish on a string! Then the string still works! That’s all I needed to know. I’ve been out waxing.
? What happens when the wind comes back? [mood:3]
- I open the big doors, and we all go up to the Downs, and we cut them. In order. Mrs Penn’s been waiting the longest, and she hated a queue.
- (happy) And then we have a party! You have to! They’ll be able to SEE us! We’ll look like CRUMBS!
>k I’ll hold a string.
- Then you can have my dad’s. He pulls to the left. He always did.
>c Aren’t you frightened it won’t come?
- Every morning. Then I do the ribbons. You can’t be frightened and do ribbons, you get them in a mess.
@@thimble
hi[cold] Bog off. That’s from Margaret.
hi[flag:brake] They stop that mill at night now, on your say-so. The hens thank you. Margaret doesn’t. She liked it.
hi[done:mill] Mill’s clattering. Hens have stopped laying. It’s your fault, and it’s the best noise I’ve heard in years, so you can pick which.
hi[done:clouds] Your herring was dry. I had five.
? Has Margaret ever laid an egg? [mood:2] #small_margaret
- ...No. Now you say it. No. Not one. She sits there looking as though it’s beneath her.
>h Is she a chicken?
- (cross) She’s got feathers and she’s rude! What else is there?
>c Would you ever follow her up the Heath?
- As far as the gate. It’s uphill. She can walk home. She’s got more legs than sense, and she’s only got the two.
@@wilmot
hi[cold] OFF MY... no. Stay. I want you to see how straight they are, and I want you to know they aren’t for you.
hi[flag:clatter] It goes ALL NIGHT! I haven’t slept a WINK! I’ve had the most marvellous ideas!
hi[done:mill] THAT RACKET! Morning, noon and... it’s rather nice. I’ve been pruning to it. Don’t tell the mill.
hi[done:tatter] So Stook’s monster’s dead, is it? Good! ...He was very good with crows. I’ll say that for him. I never said it to him.
? Has the leaning tree moved? [mood:2] #ways_tree
- HALF AN INCH! I’ve staked it, I’ve roped it, I’ve had a word! It leans at that blasted Cradle like a dog at a door!
>k Perhaps it’s homesick.
- (sad) They grew those walls from cuttings, did you know that? From somewhere. I never asked my grandfather where. It’s the oldest tree I’ve got.
>h Lean the others.
- (laugh) Then it’d be STRAIGHT! By thunder! ...No. No! Get out!
// ---------------------------------------------------------------- the market and the river
@@aldo
hi[cold] Tide’s against you, friend. Sit up that end.
hi[done:clouds] I had two plates at your supper, and I looked round for the river, to tell her. Old habit.
hi[done:cell] So there’s water behind that gate. Then she didn’t end. She only went somewhere. (happy) I can wait for somewhere.
@@mabel
hi[flag:toldOdda] You told her. ...She came round. She said “I hear I’ve finished”. She’d got her coat on. She never wears a coat to come here.
hi[flag:toldOdda,done:cell] She’s still counting. I’m still pruning. We had tea on the wall. Nobody said sorry. She brought the good cups. ...You’re not forgiven. You can have a biscuit.
hi[flag:lettieTunic] Never washed it? Good. Soil’s soil. I’d put a marrow in that.
hi[cold] Mind the hedge. Mind me. Shears are out.
hi[done:tatter] You bested Jory’s straw man. Good. Straw’s for mulch. ...He used to lift his hat to my hedge, mind. Nobody else has.
hi[done:soup] My marrows leaned over when you came by with that soup. All one way. I’ve staked them. I’ve told them it was a one-off.
? What did Odda say to you? [flag:toldOdda]
- Not a word that you could complain of. “If you’d told me, I could have made less soup.” That’s all. I’ve been over it all night, looking for the bottom.
>k I’m sorry. I made it worse.
- (cross) You did. ...It wanted saying. It didn’t want saying by YOU.
>b Somebody had to say it.
- (cross) Somebody did. Me. In my own time, with a cake.
>h At least it’s out of the hedge.
- * She cuts something off that she did not mean to cut off.
@@tobin
hi[cold] Noted. I have noted you. It is not a good note.
hi[done:mill] There is a tremble in stone nineteen when the mill turns. I have marked it “happy”. There is no box for that. I drew one.
hi[done:clouds] Supper: sound. Herring: sound. Singing: not to any standard I am aware of.
@@winna
hi[cold] Come in, if you like. It’s open to everybody. I do have to keep saying that.
hi[done:stones] It’s gone so quiet under the altar. I keep stopping in the middle of the hymn, to let it have its turn.
hi[done:cell] I tried a new last line on Sunday. I sang it to the candles. One of them went out, and I thought, well, that’s fair.
@@kip
hi[flag:lettieDoor] Lettie says you’re scared of a DOOR! Pell says that’s allowed. I said it isn’t. We had a fight about it. I lost.
hi[cold] I’m not playing with you. You’re not even it. You’re NOTHING.
hi[done:tatter] You did the scarecrow? With a SWORD? Did his head come off? Did it say anything? Did it ROLL?
hi[done:cell] There’s a road south now! I’ve been as far as the gate! I’ve been one step PAST it! Don’t tell!
@@hettie
hi[flag:lettieTunic] HA! The great unwashed! Lettie says it’d stand up on its own! I said, so would I, for two coins!
hi[cold] Turnips to YOU. That’s not an offer. That’s how I feel.
hi[done:clouds] My honeybulbs, at a feast! On a PLATE! With a DOILY! I stood by the table and told people their names!
hi[done:tatter] No straw in the barley this week! I didn’t like finding straw. It was always one piece. It was always laid ever so neat.
@@osric
hi[cold] For you? Burlap. We have it in burlap, and in worse burlap.
hi[done:mill] There’s a breeze! There’s something for a cape to DO! I’ve sold six! I’ve sold one to Perrin! He said it was for a friend! In the MOUNTAINS!
hi[done:blade] That blue on the sword! Hold it still! No, don’t! Oh, I’ve been trying to weave that for years, and somebody’s gone and hit it out of a lump of metal!
@@morrow
hi[cold] The skate has asked not to be introduced.
hi[done:clouds] You did my lot proud. Laid out on a white cloth, with a sprig. That’s more than I’ll get.
hi[done:cell] Water, behind a gate. River water? With a river fish in it? Even a small one? I shan’t sleep. Tell the skate gently.
@@isolde
hi[cold] I’ve a charm against people like... oh, never mind. It’s working.
hi[done:stones] You brought star rock up into daylight. Corvin wept on MY stall, and I said, Corvin, that’s... anyway I’ve still got the hanky. It’s three coins.
hi[done:tatter] They say you talked to Jory after. Not just the fighting. That’s the bit people are repeating. I thought you’d want to...
? Corvin knows about the star. [flag:starTold] #small_star2
- (scared) He... who told... oh. He came by. He stood just there. He bought a charm, the cheapest one, and he said “certificate”, and he went away.
- (happy) He’d paid for it with a drawing. He’s got the hands. He’s finally got the...
>k So now what?
- So now I’ve got to put my prices up. Or he’ll think I...
>h Two coins well spent.
- (laugh) It was never worth a... I’d not sell it for the whole of...
@@nock
hi[path:blade] You have hit. A great many things. I have been counting. From up here. Your feet are. Better!
hi[cold] You stand. Like a door. Good day.
hi[done:mill] The flags are. Moving. I shall have to aim. Differently! I have waited so long to be wrong!
hi[done:tatter] It threw. A rake? At what range? No. Don’t tell me. I’ll only want to see it.
? Would you go up on the wall with me? [heard:nock.whos_that_up_on_the_range_being_you,mood:2] #small_nock
- No. (quiet) ...I went last night. When nobody could. See me.
- I counted the steps. I shut my eyes at nine. I sat down at the top. With my back to. All of it.
>k What was it like?
- Windy, I thought. Then I thought. There isn’t any. It was me. Breathing.
>b And then you came down?
- (happy) And then I turned round. You can see. EVERYTHING. You could hit. Anything! ...I came down on my hands and knees.
>h What does the boy do now?
- He’s very good. I’ve had to. Let him keep the name.
? What do you see when I fight? [path:blade]
- You stop. Before you swing. Just for a. Moment. Nobody taught you that.
>c Is that bad?
- It is what I do. Before I let go. It took me. Nine years. Where did YOU get it?
>h I’m just remembering which end is which.
- (happy) Ha! Yes. That’s. That is also what I do.
@@sable
hi[cold] They’ve leaned away from you. The candles. All of them. I’d not take it lightly.
hi[done:mill] That’s wind up there. New. I held out a bottle. It got in by itself, and it turned round twice, like a cat. I’ve two hundred and one.
hi[done:soup] Somebody has remembered something. Every flame in here stood up straight. Then one of them bowed.
@@reed
hi[path:nose] Twenty pockets. Three stalls. I’ve got it all written down. In pencil, mind. I keep dropping the rubber on it.
hi[flag:toldStint,!flag:toldMended] That Stint came in with a list. Four names. Fourteen years, and I never wrote that list. On purpose.
hi[flag:lettieDoor] I hear you’ve been having trouble with a door. Laundry queue. (quiet) If it helps, mine’s a gate.
hi[cold] I’ve opened a file on you. It’s a nice fresh one. Don’t make me put anything in it.
hi[done:clouds] There was singing after dark, down at the Edge. I had to go and disapprove of it. Took me three hours and a lot of herring.
hi[done:blade] Forty years I’ve... well, the hut’s had that sword down as “lost property, pointy”. Crossed it off this morning. Felt a bit flat, after.
@@muddle
hi[flag:muddleWick] I gave it to him! He read it and he didn’t say anything. Then he moved over. On the bench. So I sat. I didn’t lose anything ALL evening.
hi[cold] Sorry! Oh, it’s you. I’m not sorry, then. Sorry.
hi[done:cell] They’ve opened the south road, and I’ve been asked to direct people down it. Me! I’ve drawn an arrow. I’m fairly sure about the arrow.
hi[done:stones] I went to find where the humming had gone. It hasn’t gone. It’s just further down. Sorry. I don’t think I was meant to find that.
? Tilda kept the weather station, up on the Heath. [know:gerald_tilda,heard:muddle.what_have_you_found_lately] #small_letterhome
- (scared) She’s REAL? I’ve been saying it to people’s backs! In the market! “Tilda?” Just quietly! To see who’d turn round!
- * She takes the half letter out of her helmet. She flattens it, very carefully, on her knee.
>k Her brother fishes the clouds. Wick.
! flag:muddleWick
- Then it isn’t lost. It’s only late. (happy) I can DO late! I’ll take it down to him tonight. I’ll take the long way, in case I need to turn round.
>c What does the rest of it say?
- “...it does not matter about the bucket. It never did.” And then it’s torn. I think that’s the good half.
>b She isn’t coming back.
- (sad) No. ...No, I’d got that far. But he might like to have the bucket bit.
@@ada
hi[cold] Can’t stop. I could, actually. But I shan’t.
hi[done:mill] Flour deliveries! Six streets! By noon! With a WIND! It blew my list away, and do you know, I just stood there. It was lovely. Must dash.
hi[done:cell] There’s post for the south! There’s a sack of it! It’s been under the counter so long that some of the stamps have got moss!
? Can I post a letter to somebody in this town? [!flag:pellPost,heard:pell.what_happened_to_the_last_chosen_one]
- In THIS town? You could just walk over and... who’s it for?
>k It’s for Pell. From a chosen one. #small_pellpost
! flag:pellPost
- * She stops. She takes the letter in both hands. She does not run anywhere.
- (quiet) Sixty-two of them said they’d write. I’m the post. I’d KNOW. ...I’ll take it now. I’ll do it first. I’ll put it on top of the bread.
>h It’s to me. I like getting things.
- (laugh) That’s the saddest thing I ever heard, and I’ve got a man called Trevor!
@@garrick
hi[cold] ...Mm? ...No, I was asleep. ...I’m still asleep.
hi[done:mill] Woke up. ...Something on my face. ...A draught. ...I lay there, and I thought, well, hello.
hi[done:cell] There’s a river past that gate. ...I expect they’ll want a pilot. ...I’ll go tomorrow. ...I’ve said that before, haven’t I.
@@lettie
hi[path:nose] You’ve had your nose in more doors than I have. I’m not cross. I’m... no, I am cross. How did you DO it?
hi[cold] I’ve seen your pockets. I’ll say no more. I’ll say it to everybody else.
hi[done:clouds] Nineteen tablecloths. NINETEEN. There’s herring on all of them, and there’s one with a drawing of you on it. I haven’t washed that one.
hi[done:tatter] Is that straw in your cuffs? Give it here. No. (sad) He used to hold my line up, you know. Tatter did. When the prop broke.
? Can you keep a secret? [heard:lettie.you_must_learn_a_lot_from_peoples_pockets,!flag:lettieTold] #small_told
- Me? Like the grave. Like a grave with a lid on. Go on. What is it? Sit down. Is it a big one?
>k I’m frightened of a door in my dreams.
! flag:lettieTold flag:lettieDoor
- (sad) Oh, my love. Oh, you poor thing. I shan’t breathe a word of it. Not to a soul.
- * She is already looking over your shoulder, to see who is about.
>h I’ve never washed this tunic. Not once.
! flag:lettieTold flag:lettieTunic
- * She puts one hand on the wall.
- (quiet) I shan’t tell anybody. I don’t think I could say it.
>c I think Hollis is lovely, really.
! flag:lettieTold flag:lettieHollis
- (happy) I KNEW it! I mean, are you? Is he? My lips are sealed. They’re pegged.
>b No. You’d tell everybody.
- (cross) I NEVER! Who said so? Was it Ada? It was Ada. She wants to see what I’ve got on ADA.
? You told everybody what I said. [spread]
- I told ONE person. ...At a time. In a queue.
>b That was a secret.
- It was ever such a good one. You can’t give a person one like that and expect her to just fold it up and put it away.
>k I know you didn’t mean harm.
- (happy) There, you see? That’s what I said you’d say! I told Hettie, I said, they won’t mind!
>h I’ll know what to tell you next time.
- (sly) Will you? What is it? Is it about Tobin?
? All right. What have you found out about ME? [path:nose] #small_nose
- (happy) Oh, sit down, sit DOWN. You turn left out of every door. You talk in your sleep, and it isn’t words, it’s counting. And you always leave the last chip.
>c Counting what?
- Backwards, love. Odda says you get as far as four, and you stop, and you hold on to the bed.
>b You had no right to listen.
- (quiet) No. No, I hadn’t. ...It’s a thin wall. It was the not getting to three that kept me up.
>h The last chip is for the house.
- That’s what I SAID! I said it’ll be manners, or it’ll be a curse!
@@barnaby
hi[flag:lettieHollis] You told Lettie that he’s lovely! He’s been hiding in a drain since breakfast. I’ve been posting him sandwiches.
hi[cold] Lovely to see you. I always say it wrong way round, mind.
hi[done:tatter] You beat that windmill, then! And mended that scarecrow! That’s what I heard. No? Well, one of them’s better for it.
hi[done:stones] Quarry’s stopped singing. It was always a bit flat. My wife could sing it back. She used to do it over the washing up, to annoy it.
@@col
hi[cold] Sssh. Not in front of the barley. It takes things to heart.
hi[flag:newCrow] New one on the post has got Jory’s shirt on. I thought it was Jory. I’d told it the whole of my morning.
hi[done:soup] The barley’s been restless since that soup. I think it remembers being seeds. I’ve been reading to it.
hi[done:cell] Jory says there’s a road. I’ve got three coins. (happy) They’re mine. How far d’you get, for three?
@@bess
hi[cold] I’ve lifted things I like more. One was dead.
hi[done:stones] Dorrit says you shifted that seam wall by hand. Brick by brick. Brick’s nothing. It’s a LOT of nothing, though. Good arms.
hi[done:cell] If you’re going down to the water, will you take a letter? It’s for my cousin. It only says “are you all right”. I’ve written it a few times.
? I’ve seen a letter from your cousin. [know:lands_chair,heard:bess.who_writes_to_you] #small_marnie
- WHERE? Whose? What did she say? Did she say about the barrel?
+ It went to the wrong bank. She isn’t cross with you. They’ve shut the road, and the post goes by eel.
- * She sits down on a sack of barley. It gives way before she does.
- (sad) She’s all right. She’s all RIGHT, she’s only... by EEL! (laugh) That’s why they’re all WET!
>k She’d been trying the whole time.
- (happy) Course she had! She’s a Tiller! We don’t put things DOWN!
>b There was something about a chair.
- (scared) What chair? ...No. Tell me tomorrow. I’m having today.
>h So who’s stronger, you or the eel?
- (laugh) Give me a week and a big enough eel!
@@ferrow
hi[cold] Subject is unpleasant. Was the subject unpleasant on landing? I must check. It may be the altitude.
hi[flag:holeShut] You had it bricked up AGAIN? That is twice! That is a PATTERN! Do you know what you do with a pattern? You do NOT brick it UP!
hi[done:soup] You drank it? All of it? What was your name? BEFORE. Quickly! ...No? No. I have three pages of “no”.
hi[done:cell] Locked from OUR side. Then you were not thrown, and you did not slip. Somebody held it OPEN. (quiet) I have been measuring the wrong end.
? There was a cross on your map. [pocket:ferrow] #small_ferrowmap
- (scared) What map? I have no... Whose hand was that? Was that YOUR hand?
>b You go out and wait for us.
- (quiet) When it is one of the wide ones, I go and stand there. In the road, in the dark. I bring a blanket.
- Then I hear the cart coming, and I leave the blanket on a gate, and I go home. I have lost nine blankets.
>>k I’d have liked a blanket.
- (sad) Would you? Was it cold? I never get to ask. That is not a scientific question. Was it very cold?
>>b You could have told somebody.
- Told WHOM? The council? They would put a lid on it! There would be a FORM to fall!
>c The cross was empty. Nobody came.
- (cross) No. I know. I stood there until my feet went. (quiet) I have never been wrong before. I do not at all like what that means.
// ---------------------------------------------------------------- the old town, again
@@odda
hi[flag:toldOdda,done:cell] I went round to Mabel’s. I said I’d stop if she stopped with the swan. We looked at each other. So that’s that. We’re both of us carrying on.
hi[flag:toldOdda] I didn’t put a mark up last night. Somebody came through, and I stood there, and I thought: what for? ...I did it this morning. It’s a bit wobbly.
hi[flag:lettieHollis] Lettie’s been in. She says that you’ve taken to Hollis. He had his soup under the table last night, 4,112. Under it.
hi[cold] Your stool’s there. I’ve kept it. I’d keep it for anybody. I want you to know that.
hi[done:mill] There’s a draught under my door, 4,112, and I’ve not put the sausage dog down. I’ve been sitting with my feet in it.
hi[done:stones] The glasses have stopped ringing on the shelf at night. Dorrit came in for the quiet. She stayed till two, talking over it.
hi[manner:kind:12] You’re a kind one. I’ve got a mark for that. It’s only a dot. There aren’t as many dots as you’d hope.
hi[manner:cheeky:12] Here comes trouble. I’ve had to put the good spoons up. Not because of theft. You make people laugh with their mouths full.
? It’s about Mabel. She told me something. [know:page_mabel,!flag:toldOdda]
- (quiet) Did she? ...Is it a thing that I shall wish I’d not heard?
>b She thinks the counting’s finished. #small_sisters
! flag:toldOdda
- * She puts the pencil down on the bar, and moves it until it is exactly straight.
- Does she. ...How long has she thought that?
- (sad) Thirty bowls of soup a day I carry past that door. And she’s stood in her hedge, thinking “poor Odda”. Thank you. I’ve glasses to see to.
>k It ought to come from her.
- Then it is. (quiet) You’ve a good face for keeping things, and a bad one for hiding them. I’ll wait. I’m good at waiting for people.
>h She says that your pie’s dry.
- (laugh) She does NOT! She has three slices and she wraps up a fourth! ...That isn’t it, though, is it? Never mind. Eat.
hi[flag:doorDot] Look. By the hinge. That’s you, and that’s your dot. Don’t tell 3,906. He sang and he didn’t get one.
hi[flag:doorDeep] I’ve been over your mark with the good knife. It was getting rubbed. You go past it every day, with your elbows.
hi[flag:doorRing] A lad came in and asked why one of them has a ring round it. I said, that one’s coming back for supper.
hi[flag:doorFinger] I dusted the door this morning, and I went round you. I’ve never gone round anybody.
hi[flag:doorName] (happy) Evening, {name}. ...There. I’ve been practising that. It’s got no digits in it at all.
? You cut my name into your door. [flag:doorName] #one_name
- I did. Gran would have had my hide. “They’re not to be named, Odda. You name a thing, and then you miss it.”
- * She licks her thumb, and rubs at a letter that is already clean.
- Well. I’d started missing you at the dot. So it seemed a waste.
>k Thank you, Odda.
- (quiet) You’re welcome, 4,112. ...Oh, listen to me. {name}. You’re welcome, {name}.
>c What about the other four thousand?
- (sad) I know. I looked at them all night after I’d done it. I’ve asked Bram for a finer knife. I’ll need the names. Do you know anybody’s?
>h You’ve spelled it wrong.
- (scared) I have NOT! ...(laugh) Oh, you terror. I had it written on my wrist!
@@bram
hi[flag:cellHammer] You took Bertha to my hinges. ...Hm. Good hinges, those. She said so herself. Dorrit told me.
hi[flag:cellKey] That key. Never seen metal lean before. I put it down pointing at the door, and I went and had my tea in the yard.
hi[path:hands] Show me your hands. ...Hm. That’s a blister. That’s a burn. THAT’S a proper one. You can stop calling yourself new.
hi[cold] Hm. ...That was the seventh one.
hi[flag:bladeWarm] How’s the hand? Hm. Mine went like that when I was twenty. No. It didn’t. I never let it. That’s the point.
hi[flag:bladeFed] I’ve put a crust by the bellows. In case any of the OTHERS want something. ...It’s good bread. It’s a waste. Hm.
hi[flag:bladeNo] Wrestled it, didn’t you? I’d have paid to see who blinked. It’s metal. It can’t blink. Still.
hi[flag:bladeName,hold:nobody_blade] Edge is good. Name’s holding. ...I practised it first. On a spoon. Had to look up how you spell it.
hi[flag:bladeRoom] Had a customer look at that blade of yours. Asked who the space was for. I said I didn’t know. He went a funny colour, and left.
hi[done:mill] Heard the mill. Went out to look. Left the iron in. ...Burnt it. First in thirty years. Worth it.
hi[done:tatter] You were hit with a rake. I made that rake. Good rake. Sorry.
? You said that I wasn’t new any more. [path:hands] #small_hands
- Did I. Hm. ...When they come out of the hay, their hands are soft. All of them. Doesn’t matter how old they are. Like nobody’s ever used them.
- Yours were. I noticed. I notice hands. ...They’re not now. That’s all. That’s all I was going to say.
>k Thank you, Bram.
- Don’t thank me. Thank the hammer.
>c What does that mean, soft hands?
- Means you never made anything, before. Or it means that whatever you made, they took it off you. ...Pass me that hinge.
@@pell
hi[flag:pellPost] (happy) I GOT A LETTER! It’s got a STAMP! It’s from YOU, and you’re only over THERE! It’s in the box! It’s the first one! I shut the lid and I opened it and it was STILL IN THERE!
hi[cold] I had you down as my best one. I’ve moved you. You’re second. There isn’t a first.
hi[flag:newCrow] There’s a NEW scarecrow! He’s rubbish! He doesn’t say ANYTHING! I’ve told him about you anyway!
hi[done:blade] Is that the HOODED ONE’S SWORD? You’ve got a destiny sword AND landing boots? You’re not even TRYING to be normal!
hi[done:clouds] I ate a whole pie and then I ate a pie! Kip was sick! It was the BEST!
? What did you think of my letter? [flag:pellPost]
- (happy) You spelt “heroic” wrong! I’ve read it to the duck! Kip says that it doesn’t count, because you live here. I said that’s the BEST kind!
>k I’ll write you another one.
- You don’t have to. ...You DO have to. Every month. I’ve put it on the list.
>c Did you write back?
- (quiet) I wrote back to all of them. I did it before they went, so it’d be ready. I’ve got yours here. I might not need to give it to you.
@@sorrel
hi[cold] Some plants want a lot of light, dear, and give you a rash for it.
hi[flag:soupMe] You had the last cup. I’ve seen you since, with your hand shut round nothing. Everybody does that, dear. It wears off. It doesn’t, but it wears softer.
hi[flag:soupAway] The beans are up. Two of them were facing the wall. I’ve turned them round.
hi[done:mill] The dandelions have gone off, all over the hill. They’d been holding on to those since the Still Night. You could hear it, if you got down low.
hi[done:tatter] He was good straw, once. Somebody filled him with something. You can do that to anybody, dear. Eat.
@@juno
hi[cold] For you? Everything’s a hundred coins. That includes the goose.
hi[done:mill] The sheep faced the other way this morning. That’s the way the wind will come from. I put a coin on it with one of them, and I’ve still not been paid.
hi[done:blade] I knew somebody who ordered a sword and never went back. They said that they had only wanted it made. Suits you.
@@corvin
hi[cold] For you, my friend, a very special price! It is the ordinary one, and I’m not smiling!
hi[done:mill] MILL-WIND! Bottled this morning! Still turning! ...It’s a wasp. I’ll be honest, it’s a wasp. I’ve had a long day.
hi[done:clouds] They asked ME to lend the bunting! For the SUPPER! I didn’t even charge! I’ve felt strange ever since!
? She wears something round her neck. Isolde does. [heard:corvin.about_that_real_star,heard:isolde.who_bought_the_real_star,!flag:starTold] #small_star2
- (scared) What sort of something? On a cord? How big? Is it... does she hold it when it’s cold?
>k I think you gave it to her. By mistake.
! flag:starTold
- * He sits down on the good stool. Nobody is allowed to sit on the good stool.
- (quiet) The basket. It was HER basket. She said “oh, thank you”. ...I’ve been looking in all the wrong windows.
- (happy) Don’t say a word to her. I’m going to do nothing about it! I’m going to do nothing about it ALL DAY!
>h It’s probably gravel.
- (cross) Get out of my shop! ...No, come back! Is it?
? Who are the two old coins for? [pocket:corvin]
- (scared) What coins? Those are... that’s the float! That is the shop’s FLOAT!
- (quiet) It’s what she paid me. For the real one. If I ever find it, I shall buy it back, at cost. I’m very strict about it.
>h At cost? You?
- (cross) Don’t tell ANYBODY! I’ve got a reputation! It took me YEARS to get it this low!
>b You could just tell her.
- I could just walk off the cliff! Lovely view! Very quick!
@@ilse
hi[cold] Stand where I can see you. ...Fine. Now stand where I can’t.
hi[flag:cellHammer] There’s a dent in my floor the shape of Dorrit’s hammer. I’ve decided that I like it. I’ve put a plant next to it.
hi[flag:hidIlse] You folded that paper before the end. Eleven years of corridor, I know what a folded paper looks like. Tell me when you can. I’ll be up.
? There was more on that paper. [flag:hidIlse]
- * You unfold it. She reads the other half. She reads it standing perfectly straight.
- (quiet) I know. I went back and looked, that same night. I wanted to see if you’d come and say it.
>k I did not want to frighten you.
- (laugh) I kept a knocking door under my rug for years. ...Thank you, though. I’ve not been spared anything in a long time.
>c Which one do you think I am?
- I think you’re the one that came back and told me. That’s neither. They’ll have to add a line.
? What is the council so afraid of? [heard:ilse.there_was_more_on_that_paper]
- Two of you. One mends it, one ends it, and you couldn’t pick them out of a line. So they do nothing, to all of you, very politely.
- (cross) I did it too. I kept you in the dark because somebody told me one of you was a match.
>k And now?
- (happy) Now I open windows. Reed has asked for it in writing, which ones.
>c What if it’s me?
- Then you’ll have a town full of people who’ve seen you carry fish. That’s a hard thing to end.
hi[flag:toldIlse] You read me all of it. You could have stopped at the good half. I’ve slept twice since. Two whole nights. (happy) It was horrible. I had dreams.
hi[done:mill] There’s wind on the wall walk. An inch of it. I took my helmet off. If anybody asks, I was scratching.
hi[done:tatter] Clean job in that field. Jory’s sleeping. I walked past at three to check. I was up anyway.
@@tamsin
hi[cold] MIND THE SACK. That was the sack. You were the... never mind.
hi[flag:armTug] I tried it! I tugged the arm! TWICE! And then I ran and hid behind the flour before it could do the other one!
hi[flag:armHeld] I’ve been leaving it a bun. On the sill, up top. (quiet) They’re gone in the morning. Could be crowkites. I haven’t asked them.
hi[flag:armLet] I haven’t painted over the new marks. Seems rude, now we’ve sort of met. I’ve just gone round them.
hi[flag:clatter,night] Listen to her GO! Four complaints and a cake! The cake was from Dorrit!
hi[flag:brake,night] Hear that? No. That’s the brake. I sit up here with my hand on it, telling her “morning, love, morning”.
hi[done:clouds] I did the ROLLS for that supper! Did you see? With the MILL! The one you... (laugh) Oh, you know which mill!
hi[done:stones] Dorrit came up and stood under the sails with her good ear out. She said “THAT’S a noise.” Nicest thing she’s ever said about anything!
@@dorrit
hi[cold] What? NO. I heard you. I’m using the other ear.
hi[flag:cellHammer] BERTHA’S back on her hook. She’s been telling the other hammers. They’re all being very NICE to her.
hi[flag:holeOpen] I put a lamp by that hole. It was OUT this morning. So I filled it. It was out, and it was POLISHED.
hi[flag:holeShut] It’s bricked. I did it by myself, by lamp. I’d run one brick short. There was one ON THE STEP, when I turned round.
hi[flag:cellHammer,cold] BERTHA says hello.
hi[done:blade] Hollow ORE, that sword. I dug it. He’s been looking at my ore on that wall for forty years, and he never SAID.
hi[done:mill] I went up to your mill, for the RACKET. I had a lovely sleep. They had to move me off the sacks.
@@wick
hi[flag:wickTold] (quiet) I’ve got it in a bucket. The trout. It swims round to the south side and stops there. Every time. I turn the bucket. It swims round again.
hi[flag:wickLied] ...That weed you caught. It had scales, for weed. (quiet) You’re all right. I wouldn’t have told me either.
hi[flag:wickKept] He’s in the trough. I’ve called him Neighbour. It’s been empty since the horse went. I think he likes the company.
hi[flag:muddleWick] ...That constable came down. Walked past me four times. Then she gave me half a letter. (quiet) “It does not matter about the bucket.” I’ve been sorry about that bucket for ten years.
hi[cold] ...You’ve got a heavy tread. They can feel it down the line.
hi[done:mill] There’s a pull on the line that isn’t a fish. Little tugs, from the side. I’d forgotten it did that. I’d forgotten it was company.
hi[done:cell] That gate goes to the water. (quiet) If you see a woman with a pencil on a string... no. Never mind. Mind your feet.
@@jory
hi[cold] Mud’s that way. That way.
hi[flag:newCrow] There’s a new lad on the post. I say goodnight, and he doesn’t say it back. He doesn’t say it back. It’s lovely.
hi[flag:noCrow] Post’s empty still. I weed round it. A crow sat on it yesterday, and it took its hat off. It hadn’t got a hat. It did the wing.
hi[done:mill] Barley’s waving. It hasn’t waved since... I waved back. Felt daft. Did it again.
hi[done:soup] Sorrel gave me a cup. I remembered his hat was my dad’s. I’d forgot that. I’d forgot that.
@@nettie
hi[cold] I’ll feed you. I’d feed anybody. But you’ll have it without butter.
hi[done:mill] Fresh flour! Una’s been singing! I mean, I have. I’ve been singing. In Una’s house. While she... have a bun.
hi[done:tatter] Look at you! All elbows! That scarecrow took it out of you. Sit. That’s not a question, that’s a pie.
@@perrin
hi[flag:lettieTunic] (scared) One has heard about the tunic. From four people. Please stand by the window. No. The other side of the window.
hi[cold] I have seen better manners on a sock.
hi[done:clouds] I attended your supper. I wore the plum. Half the room was in brown. I wept, I ate, I wept again. The crust was superb.
hi[done:mill] Movement! In a hem! At last! I ran outside in a sample cloak and just STOOD there. People clapped. Lettie clapped!
@@gunnel
hi[path:hands] Heard you’ve been through the lot. Axe, pick, furnace, hammer. They’ve been talking about you. In the rack. Nicely.
hi[cold] Tools, meet nobody. Nobody, tools.
hi[done:stones] That pick of yours has been somewhere. It’s gone all thoughtful. Give it an easy week. Take it for a walk.
hi[done:blade] Bram borrowed Susan for that sword. She came back changed. She’s been very quiet. She’s proud, I think.
@@quill
hi[cold] We have counted you. We have got to one. We do not intend to round up.
hi[done:blade] The hooded party’s sword is collected. That leaves one box, one night’s storage, and one small unpaid fee. We have waited. We are good at it.
hi[done:mill] A sack of flour now weighs what it says on the sack. We have been shaking hands with one another all morning. There is only one of us.
@@lumen
hi[cold] All who fall are holy. ALL. I have been saying it to myself on the way over here. Hello.
hi[done:soup] You drank from the cup of memory! It is in the hymn! Well, it will be! What rhymes with “nettles”?
hi[done:mill] The sails turned! I declared it a sign! Then a sail caught my robe. I was a sign for some time. They had to fetch a ladder.
@@grudge
hi[flag:lettieHollis] (scared) What have you been saying to that laundry woman? Four people SMILED at me. Before breakfast. One of them patted my ladder.
hi[cold] Drop.
hi[flag:clatter] I hear you told her to leave the brake off. (cross) Drop.
hi[flag:toastMe] “To the cook.” Hm. I didn’t laugh. That was wind. ...There isn’t any wind. Shut up.
hi[done:clouds] Your supper blocked every drain from the bridge to the bakery. Herring bones. I was out till dawn. (cross) It was very good herring.
hi[done:stones] That hum was in my pipes, you know. Every pipe. I’d just learned to sleep to it. Typical.
@@fitch
hi[flag:toldIlse] The paper says one of us does something BAD? Please don’t let it be the candle thing.
hi[flag:soupTeach] Smooth good, spotty bad! I haven’t forgotten! I told it to a cow!
hi[flag:soupSpotted] They were NOT freckles. Sorrel’s got me looking at stems until Thursday. I can see stems when I shut my eyes.
hi[flag:soupAlone] (quiet) I’ve still got the bucket. Nothing’s happened to it. You can check.
hi[flag:lettieDoor] Lettie says you get the door dream as well! She told the whole queue! I thought it was only me! ...Are your boots in it?
hi[cold] Did I do something? I probably did something. I’ll put it back.
hi[flag:soupFitch] She gave me the cup. I didn’t spill it. (quiet) I had hold of somebody’s sleeve. That’s all there was. I keep holding on to my own, to see if it was mine.
hi[flag:soupAway] Sorrel says there was a cup left, and you poured it out. That’s all right. I’d only have dropped it. ...I’d have liked to drop it.
hi[done:tatter] You fought him ON PURPOSE? I fight things by accident! I fought a gate on Monday! It won!
hi[done:clouds] I carried plates at your supper! A whole tower! And I dropped NONE! Well, I dropped one, but it was already on the floor!
@@posy
hi[cold] Welcome to Stillwind! That’s it. That’s all you get. It’s still true.
hi[done:mill] The banner FLAPPED! It says WELCOME, and nobody’s ever been able to read the back! It says WELCOME on the back too! I checked!
hi[done:clouds] I did the place cards! I did one for everybody you’ve ever met! Some of them said they hadn’t been invited! They had NOW!
`;
