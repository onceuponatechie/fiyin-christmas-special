// All the words live here, Essy. Change anything between the quotes.

export const HOME={
  title:'well, hello, fiyin',
  text:'I could have sent you a Christmas text like a normal person. I built you four games instead, and there’s a real gift riding on your score.',
};

// Gifts: "min" is the number of points he needs. The best one he reaches is the one he wins.
export const GIFTS=[
  {min:0,  id:'surprise',name:'a surprise from momma',short:'surprise',note:'You’ll find out what it is when you see me. No, I won’t give you a hint.'},
  {min:450,id:'mono',    name:'a Monoposto subscription',short:'Monoposto sub',note:'Now you can race whenever you like and tell me about every single lap.'},
  {min:800,id:'watch',   name:'a wristwatch',short:'wristwatch',note:'So you’ll never have an excuse for replying late.'},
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
  start:['Your girlfriend believes in you. No pressure.','Lights out, Batman. Bring my car back in one piece.'],
  pass:['{r} has been handled. Next.','You passed {r} like he owed you money.','Bye, {r}. Drive safe.','That move on {r} was very attractive.','{r} is going to need a minute.','One more down. {r} will cry about it later.','You didn’t even wave at {r}.','Clean. Tell {r} I said Merry Christmas.','Did {r} even see you?','I just screamed. That was {r}!'],
  lost:['{r} got you there. We move.','Excuse me, who let {r} through?','I’m not angry about {r}. I’m just disappointed.','Go and collect your position back from {r}.','{r} is feeling himself. Humble him.'],
  off:['Track limits. Interesting driving choices, Fiyin.','That’s snow. The track is the grey part.','Are you sightseeing?','The trees did nothing to you.','Tyres on the road, my love.'],
  hit:['That’s {r}’s car, not a trolley.','{r} would like your insurance details.','We’re not playing bumper cars.','Gentle! {r} has a family.'],
  cane:['Sugar rush. Use it well.','Candy cane power. Very scientific.','Go, go, go!'],
  gifts:['Shopping during a race. I respect it.','Ten presents! Are any of those for me?'],
  drs:['DRS is open. Go and get him.','Rear wing open. Fly!','Zoom. That’s the technical term.'],
  lap2:['Handsome and fast? Pick a struggle.'],
  lap3:['Last lap. Momma is watching.'],
  lead:['P1! I’m telling everybody that’s my man.'],
  fastest:['Fastest lap! Show-off.'],
};
export const RACE_END=[
  {p:1,t:'you won the Christmas GP',s:'I’d like to thank the team owner, who is also very attractive.'},
  {p:3,t:'that’s a podium',s:'Stand up straight, they’re taking pictures.'},
  {p:6,t:'solid points finish',s:'The car was heavy. It was full of my love.'},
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
   yes:'You centred a div on Christmas Day. I’ve never been more attracted to you.',no:['','Nothing moved. We’ve all been there.','I respect it, but the browser doesn’t.']},
  {file:'Gift.tsx',code:['function Gift() {','  const [open, setOpen] = useState(false);','  return (','    <button onClick={setOpen(true)}>','      {open ? "love" : "Open me"}','    </button>','  );','}'],lines:true,
   q:'This crashes before you can open it. Tap the broken line.',a:3,
   yes:'Yes! Too many re-renders. Same thing happens in my head when you text.',no:'That line is innocent. Look at what happens on click.'},
];

// ---- Tree ----
export const ORNAMENTS=[
  {t:'a reminder',b:'You look really good, by the way. Consider this your Christmas reminder.'},
  {t:'a thank you',b:'You’ve thought about what to give me, and you’ve given what you could. I notice the little ways you care. They mean a lot to me.'},
  {t:'for the developer',b:'I hope you give yourself enough credit for everything you’re working towards. I’m rooting for you.'},
  {t:'something to look forward to',b:'Seeing more of you in person. Our schools are doing entirely too much.'},
  {t:'a free pass',b:'Good for one “momma was wrong”, said out loud, with my full chest. Works once, so choose your moment.'},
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
  'I didn’t know what to get you for Christmas, so I did the reasonable thing and made you a whole website.',
  'It’s funny to think we met as interns at Nithub. For months we were just two people who had a deep conversation every now and then. Now we talk every single day, and it’s one of my favourite parts of the day.',
  'I wish I saw you more. Since our schools have refused to move closer together, this is me showing up on your screen instead.',
  'Thank you for being sweet to me, and for caring the way you do. I notice it, even when I’m busy making fun of you.',
  'I love you. Merry Christmas, Batman.',
];
export const SIGN='Essy (yes, momma)';
