// All the words live here, Essy. Change anything between the quotes.

export const HOME={
  title:'Well, hello, Fiyin.',
  text:'I could have sent you a Christmas text like a normal person. Unfortunately, I had other ideas.',
  extra:'So I made you a little something instead. A few things that reminded me of you, plus a few things I wanted you to know. You’re going to have to open them to find out.',
};

// One attainable wish, rather than a list of things Essy has to buy.
export const WISH_MIN=600;
export const GIFTS=[
  {min:0,id:'surprise',name:'a Christmas keepsake',short:'a keepsake',note:'A little card to remember today. You haven’t missed out on the important part of this Christmas, by the way.'},
  {min:WISH_MIN,id:'wish',name:'one Christmas wish',short:'a wish',note:'You get to ask me for a Christmas gift of your choice. If it’s something I can afford, I’ll get it for you. Choose wisely, Batman.'},
];

// These are the small messages that lead him from one part of the gift to the next.
export const CHAPTERS=[
  {title:'First, a little something for the developer.',text:'Of course I had to include what you do. Three little things to work on. Relax, it’s Christmas, not a technical interview. There’s a reason for each one.'},
  {title:'I couldn’t leave out the racing.',text:'I know how much you enjoy this one, so I’ve given you a seat at Essy Racing. Your team principal might be a little biased.'},
  {title:'And then there’s Messi.',text:'I could hardly make something for you without including the man you idolise. Five penalties, number 10. Let’s see what you’ve got.'},
  {title:'A little break from the competition.',text:'There are five things on this tree that I wanted you to know. Open them whenever you’re ready.'},
  {title:'Now, something you can keep.',text:'You’ve done all the hard work. Let’s see what your points unlocked. Whatever the score, the rest is still yours.'},
  {title:'Something for later.',text:'This one has nothing to do with your points. Open it and see what I have in mind.'},
  {title:'Before you go, Batman.',text:'There’s one more thing. No game, no points, no right answer. This one is just for you.'},
];

export const LEVELS=[
  {id:'code',   name:'warm-up lap',        sub:'Three little surprises',     max:150},
  {id:'race',   name:'the Christmas GP',   sub:'Three laps, seven rivals', max:450},
  {id:'shoot',  name:'the Messi test',     sub:'Five penalties',       max:300},
  {id:'tree',   name:'the tree',           sub:'Five little surprises', max:100},
  {id:'prize',  name:'your gift',          sub:'What your points won'},
  {id:'date',   name:'something for later', sub:'Open to find out'},
  {id:'letter', name:'one last thing',     sub:'From me to you'},
];

// ---- Race ----
export const DRIVER={code:'FIY',name:'Fiyin',team:'Essy Racing',num:10};
// Seven rivals. Change names and three-letter codes if you want.
export const RIVALS=[
  {code:'MOR',name:'Moretti',  a:0x1f6fff,b:0xffc800,pace:1.028},
  {code:'LIN',name:'Lindqvist',a:0xff8a1f,b:0x17294d,pace:1.020},
  {code:'OKA',name:'Okafor',   a:0x22b45d,b:0xffffff,pace:1.012},
  {code:'DUV',name:'Duval',    a:0xff6fb5,b:0x1f6fff,pace:1.004},
  {code:'TAN',name:'Tanaka',   a:0xf4f7fb,b:0xff4b4b,pace:0.994},
  {code:'BRA',name:'Brandt',   a:0x2fd0c8,b:0x17294d,pace:0.984},
  {code:'REY',name:'Reyes',    a:0x7b4bff,b:0xffc800,pace:0.974},
];
// Essy on the radio. Each line is only ever used once.
export const RADIO={
  start:['I’m right here on the radio. Go on, Batman.','Lights out, Batman. Bring my car back in one piece.'],
  pass:['{r} has been handled. Next.','You passed {r} like he owed you money.','Bye, {r}. Drive safe.','That move on {r} was very attractive.','{r} is going to need a minute.','One more down. {r} will cry about it later.','You didn’t even wave at {r}.','Clean. Tell {r} I said Merry Christmas.','Did {r} even see you?','I just screamed. That was {r}!'],
  lost:['{r} got you there. We move.','Excuse me, who let {r} through?','I’m not angry about {r}. I’m just disappointed.','Go and collect your position back from {r}.','{r} is feeling himself. Humble him.'],
  off:['Track limits. Interesting driving choices, Fiyin.','That’s snow. The track is the grey part.','Are you sightseeing?','The trees did nothing to you.','Tyres on the road, Batman.'],
  hit:['That’s {r}’s car, not a trolley.','{r} would like your insurance details.','We’re not playing bumper cars.','Gentle! {r} has a family.'],
  cane:['Sugar rush. Use it well.','Candy cane power. Very scientific.','Go, go, go!'],
  gifts:['Shopping during a race. I respect it.','Ten presents! Are any of those for me?'],
  drs:['DRS is open. Go and get him.','Rear wing open. Fly!','Zoom. That’s the technical term.'],
  lap2:['Okayyy, handsome and fast? Pick a struggle.'],
  lap3:['Last lap, Batman. I’m still cheering.'],
  lead:['Okayyy! P1. I’m telling everybody that’s my man.'],
  fastest:['Fastest lap! Show-off.'],
};
export const RACE_END=[
  {p:1,t:'you won the Christmas GP',s:'I’d like to thank the team owner, who is also very attractive.'},
  {p:3,t:'that’s a podium',s:'Stand up straight, they’re taking pictures.'},
  {p:6,t:'solid points finish',s:'Look at you. I’ll take that.'},
  {p:8,t:'you finished, and that’s what counts',s:'The team owner is biased, so you still have the seat.'},
];

// ---- Penalties ----
export const KICK={
  intro:'Five penalties. Don’t embarrass your idol.',
  goal:['Top bins. Messi felt that one.','The snowman didn’t even move.','Okay, number 10. I see you.','Ice cold. He’s a snowman and you’re still colder.','Somebody call Argentina.'],
  save:['Saved. By a man with no legs.','He read you like a WhatsApp message.','A snowman, Fiyin. A snowman.','He has sticks for arms and still got there.','We’ll say the wind did that.'],
  miss:['That ball is in another state.','Over the bar. Somebody’s window is gone.','Wide. Messi has asked me to stop the test.','The goal is the big white rectangle.','That was a clearance, not a penalty.'],
  end:['We won’t tell Messi about this.','One is one. We move.','Not bad. You’re on the bench.','Decent! Messi would nod politely.','So close to perfect it hurts.','Five out of five. The GOAT has competition.'],
};

// ---- Code ----
export const BUGS=[
  {file:'christmas.tsx',code:['const christmas = {','  recipient: "Fiyin",','  gifts: 5,','  joy: Infinity,','  from: "Essy",','};'],
   q:'Forget JavaScript for a second. Which property is causing all this joy?',o:['recipient','gifts','joy','from'],a:0,
   yes:'Correct. It’s you. Annoying, isn’t it?',no:['','Gifts are nice, but think about who’s getting them.','That’s the symptom. Find the cause.','Flattering, and I’ll remember it. But no.']},
  {file:'message.css',kind:'opacity',q:'There’s a little message hiding in the preview. Bring its opacity up to 1 to read it.',
   note:'I like having you to talk to about the little things that happen in my day. Even the ones that really didn’t need reporting.',
   yes:'There you go. Some things are worth making visible.'},
  {file:'Inbox.tsx',kind:'inbox',q:'Something isn’t quite right with this inbox. Fix the click handler, run the preview, and open the notification.',
   note:'I never know whether the next screenshot you send me is going to make me laugh or have me raising an eyebrow. Please don’t stop sending them.',
   yes:'Okayyy, the inbox works. You may now resume your very important work of sending me random things.'},
];

// ---- Tree ----
export const ORNAMENTS=[
  {t:'a compliment',b:'You’re handsome, by the way. I don’t think I’ve actually told you that. So there you go. Don’t let it get to your head.'},
  {t:'a small confession',b:'Sometimes your name pops up on my phone and I’m already smiling before I’ve even opened the message. So much for being nonchalant.'},
  {t:'an unsolicited report',b:'Your flirting is working, by the way. This is all the feedback you’re getting. I refuse to be responsible for what it does to your ego.'},
  {t:'the Batman clause',b:'Gotham is going to have to share you with me. I think that’s a perfectly reasonable arrangement.'},
  {t:'a free pass',b:'Redeemable for one very well-deserved “I told you so” when you’re right. I’ll even admit it. Use it wisely, Batman.'},
];

// ---- Dates ---- (art: which picture goes on the card)
export const DATES=[
  {t:'the Messi masterclass',b:'You pick his best match and explain why he’s the greatest. I ask annoying questions the whole way through.',bg:'#3db8ff',dk:'#1b8fdc',art:'goat'},
  {t:'the question jar',b:'We go somewhere quiet and bring a few questions we’ve never asked each other. No phones until we run out of things to say.',bg:'#ff4b4b',dk:'#d8343c',art:'ginger'},
  {t:'the competitive date',b:'Arcade games or board games. Winner gets bragging rights until the next time we play.',bg:'#ffb800',dk:'#e09a00',art:'trophy'},
  {t:'my movie pick',b:'I pick a movie I think you’ll actually enjoy and try to convince you to watch it with me. Give me a chance, Batman.',bg:'#7b4bff',dk:'#5d30d6',art:'penguin'},
  {t:'the developer date',b:'We build something completely useless together. I’m the client, and I will change my mind.',bg:'#22b45d',dk:'#16894a',art:'code'},
  {t:'the playlist swap',b:'We make each other a five-song playlist and listen together. I want the reasoning behind every single song.',bg:'#17294d',dk:'#0d1a35',art:'surprise'},
  {t:'a little adventure',b:'Pick a place neither of us has been. We explore it, take pictures and see what we find.',bg:'#ff6fb5',dk:'#dd4a94',art:'snowman'},
];

// ---- Letter ----
export const LETTER=[
  'Fiyin,',
  'I hope I got a few smiles out of you today. I had fun making this for you, even though I probably gave it a little more attention than I originally planned.',
  'I’ve really enjoyed getting to know you these past few months. I like that we can go from a conversation about something serious to you sending me the most unserious things you find on Twitter. Between the screenshots that make me laugh and the outright weird Reddit posts you send me, I never quite know what I’m about to open. And somehow, hearing about your day has become one of the things I look forward to in mine.',
  'You’re really sweet, you know. I notice the effort you make and the way you care even in the smallest ways. I appreciate it. You don’t have to do anything extraordinary for those things to mean something to me.',
  'I hope the coming year is good to you. I hope the things you’ve been working towards start to fall into place, and that you get to do work you’re proud of. On the days when things don’t quite go your way, I hope you’re kind to yourself, too. I’m rooting for you, Fiyin.',
  'I wish we got to see each other more often, but I’m happy we found our way into each other’s everyday lives. I’m looking forward to more time with you, and getting to know all the other sides of you I haven’t met yet.',
  'Merry Christmas, Batman. I love you.',
];
export const SIGN='Estherr';
