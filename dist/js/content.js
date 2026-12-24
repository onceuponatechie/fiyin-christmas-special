// All the words live here, Essy. Change anything between the quotes.

export const HOME={
  title:'Merry Christmas, Batman.',
  text:'I like that somewhere along the line, talking to you became part of my everyday life. I wish I could see you more often, but today I wanted you to have something that was made just for you.',
  extra:'A little bit of what you love, a little bit of what I like about you, and something I’ve been meaning to tell you. Take your time, okay?',
};

// One attainable wish, rather than a list of things Essy has to buy.
export const WISH_MIN=600;
export const GIFTS=[
  {min:0,id:'surprise',name:'a Christmas keepsake',short:'a keepsake',note:'A little card to remember today. You haven’t missed out on the important part of this Christmas, by the way.'},
  {min:WISH_MIN,id:'wish',name:'one Christmas wish',short:'a wish',note:'You get to ask me for a Christmas gift of your choice. If it’s something I can afford, I’ll get it for you. Choose wisely, Batman.'},
];

// These are the small messages that lead him from one part of the gift to the next.
export const CHAPTERS=[
  {title:'First, a little something for the developer.',text:'Of course I had to include what you do. Three small things to fix. Relax, it’s Christmas, not a technical interview.'},
  {title:'I couldn’t leave out the racing.',text:'I know how much you enjoy this one, so I’ve given you a seat at Essy Racing. Your team principal might be a little biased.'},
  {title:'And then there’s Messi.',text:'I could hardly make something for you without including the man you idolise. Five penalties, number 10. Let’s see what you’ve got.'},
  {title:'A little break from the competition.',text:'There are five things on this tree that I wanted you to know. Open them whenever you’re ready.'},
  {title:'Now, something you can keep.',text:'You’ve done all the hard work. Let’s see what your points unlocked. Whatever the score, the rest is still yours.'},
  {title:'Something to look forward to.',text:'One thing I want more of is time with you. Pick something we can actually do together.'},
  {title:'Before you go, Batman.',text:'There’s one more thing. No game, no points, no right answer. This one is just for you.'},
];

export const LEVELS=[
  {id:'code',   name:'warm-up lap',        sub:'Three small bugs',     max:150},
  {id:'race',   name:'the Christmas GP',   sub:'Three laps, seven rivals', max:450},
  {id:'shoot',  name:'the Messi test',     sub:'Five penalties',       max:300},
  {id:'tree',   name:'the tree',           sub:'Five little surprises', max:100},
  {id:'prize',  name:'your gift',          sub:'What your points won'},
  {id:'date',   name:'our next date',      sub:'No points needed'},
  {id:'letter', name:'one last thing',     sub:'From me to you'},
];

// ---- Race ----
export const DRIVER={code:'FIY',name:'Fiyin',team:'Essy Racing',num:10};
// Seven rivals. Change names and three-letter codes if you want.
export const RIVALS=[
  {code:'MOR',name:'Moretti',  a:0x1f6fff,b:0xffc800,pace:1.000},
  {code:'LIN',name:'Lindqvist',a:0xff8a1f,b:0x17294d,pace:.992},
  {code:'OKA',name:'Okafor',   a:0x22b45d,b:0xffffff,pace:.984},
  {code:'DUV',name:'Duval',    a:0xff6fb5,b:0x1f6fff,pace:.976},
  {code:'TAN',name:'Tanaka',   a:0xf4f7fb,b:0xff4b4b,pace:.966},
  {code:'BRA',name:'Brandt',   a:0x2fd0c8,b:0x17294d,pace:.956},
  {code:'REY',name:'Reyes',    a:0x7b4bff,b:0xffc800,pace:.946},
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
  lap2:['Handsome and fast? Pick a struggle.'],
  lap3:['Last lap, Batman. I’m still cheering.'],
  lead:['P1! I’m telling everybody that’s my man.'],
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
  {file:'gift.css',code:['.box {','  display: grid;','  /* one line missing */','}'],box:['display:grid;place-items:center','display:grid;text-align:center','display:grid'],
   q:'Centre the present. Yes, really.',o:['place-items: center;','text-align: center;','margin: vibes;'],a:0,
   yes:'You centred a div on Christmas Day. I’ll try not to be too impressed.',no:['','Nothing moved. We’ve all been there.','I respect it, but the browser doesn’t.']},
  {file:'Gift.tsx',code:['function Gift() {','  const [open, setOpen] = useState(false);','  return (','    <button onClick={setOpen(true)}>','      {open ? "love" : "Open me"}','    </button>','  );','}'],lines:true,
   q:'This crashes before you can open it. Tap the broken line.',a:3,
   yes:'Yes! Too many re-renders. Good thing I didn’t pay you to build this.',no:'That line is innocent. Look at what happens on click.'},
];

// ---- Tree ----
export const ORNAMENTS=[
  {t:'a little compliment',b:'You’re sweet with your words. And quite handsome, too, but you’ve heard enough about that today.'},
  {t:'something I notice',b:'I notice that you think about what would make me happy, even when you can only do a little. It matters to me more than you probably realise.'},
  {t:'for the days that feel a bit long',b:'I know you’re putting a lot into the things you want to do. I hope you give yourself some credit for how far you’ve come, too. I’m rooting for you.'},
  {t:'something I enjoy',b:'I like hearing about your day. Even when neither of us has anything remotely interesting to report, I’m still quite happy to hear from you.'},
  {t:'one very generous free pass',b:'Good for one “Essy was wrong”, said out loud, with my full chest. Works once. Please use it responsibly.'},
];

// ---- Dates ---- (art: which picture goes on the card)
export const DATES=[
  {t:'the Messi masterclass',b:'You pick his best match and explain why he’s the greatest. I ask annoying questions the whole way through.',bg:'#3db8ff',dk:'#1b8fdc',art:'goat'},
  {t:'the race day date',b:'We watch a Grand Prix together and each pick a driver. If yours loses, you’re buying the snacks for the next one.',bg:'#ff4b4b',dk:'#d8343c',art:'f1'},
  {t:'the competitive date',b:'Games, far too much banter, and the loser owes the winner food.',bg:'#ffb800',dk:'#e09a00',art:'trophy'},
  {t:'the chill date',b:'A movie, snacks and absolutely no productive activities.',bg:'#7b4bff',dk:'#5d30d6',art:'penguin'},
  {t:'food and gist',b:'We find somewhere good to eat and spend far too long talking.',bg:'#22b45d',dk:'#16894a',art:'ginger'},
  {t:'the developer date',b:'We build something completely useless together. I’m the client, and I will change my mind.',bg:'#17294d',dk:'#0d1a35',art:'code'},
  {t:'a little adventure',b:'A place neither of us has been. We walk around, get food and take our first proper pictures.',bg:'#ff6fb5',dk:'#dd4a94',art:'snowman'},
];

// ---- Letter ----
export const LETTER=[
  'Fiyin,',
  'I hope I got a few smiles out of you today. I had fun making this for you, even though I probably gave it a little more attention than I originally planned.',
  'I’ve really enjoyed getting to know you these past few months. I like that we can go from a proper conversation about something serious to teasing each other over the most ridiculous things. And somehow, hearing about your day has become one of the things I look forward to in mine.',
  'You’re really sweet to me, you know. I notice the effort you make, the things you think to do for me, and the way you care even in the smallest ways. I appreciate it. You don’t have to do anything extraordinary for those things to mean something to me.',
  'I hope the coming year is good to you. I hope the things you’ve been working towards start to fall into place, and that you get to do work you’re proud of. On the days when things don’t quite go your way, I hope you’re kind to yourself, too. I’m rooting for you, Fiyin.',
  'I wish we got to see each other more often, but I’m happy we found our way into each other’s everyday lives. I’m looking forward to more time with you, and getting to know all the other sides of you I haven’t met yet.',
  'Merry Christmas, Batman. I love you.',
];
export const SIGN='Essy';
