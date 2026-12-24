import * as A from './art.js';import {HOME,LEVELS,GIFTS,CHAPTERS,WISH_MIN} from './content.js';import * as St from './state.js';
import {confetti,sfx,setSound} from './fx.js';import {code,tree,prize,date,letter} from './small.js';import {shoot} from './shoot.js';
const $=i=>document.getElementById(i),app=$('app'),bar=$('bar');
if(location.hash==='#reset'){try{localStorage.removeItem(St.KEY)}catch{}history.replaceState(null,'',location.pathname+location.search)}
let raw=null;try{raw=localStorage.getItem(St.KEY)}catch{}
const S=St.restore(raw),debug=location.hash==='#debug';if(debug)window.__S=S;
const save=()=>{try{localStorage.setItem(St.KEY,JSON.stringify(S))}catch{}};
let off=null;const swap=()=>{off?.();off=null;app.onclick=null;document.body.classList.remove('snow-on');document.body.style.background='';scrollTo(0,0)};
const snow=$('christmasSnow');
if(snow)for(let i=0;i<26;i++){const flake=document.createElement('i');flake.className=i%5===0?'glint':'flake';flake.style.cssText=`--x:${(i*37.7)%100}%;--size:${i%5===0?8:3+(i%4)}px;--duration:${16+(i*7)%14}s;--delay:-${(i*11)%29}s;--drift:${i%2?26:-32}px`;snow.append(flake)}
$('ptstar').innerHTML=A.star();
$('marks').innerHTML=GIFTS.filter(g=>g.min).map(g=>`<span class="mark" data-m="${g.min}" style="left:${g.min/10}%"><span>${g.short}</span></span>`).join('');
let shown=St.total(S);function meter(anim=true){const n=St.total(S);$('fill').style.width=n/10+'%';$('meter').setAttribute('aria-valuenow',n);document.querySelectorAll('.mark').forEach(m=>m.classList.toggle('on',n>=+m.dataset.m));
  if(!anim||n===shown){$('pts').textContent=shown=n;return}const a=shown,t0=performance.now(),p=document.querySelector('.pts');p.classList.remove('bump');void p.offsetWidth;p.classList.add('bump');shown=n;(function f(t){const k=Math.min(1,Math.max(0,(t-t0)/800));$('pts').textContent=Math.round(a+(n-a)*k);if(k<1)requestAnimationFrame(f)})(t0)}
const ctx={S,save,debug,path,finish(id){St.finish(S,id);save()},points(id,n){St.score(S,id,n);save();meter()},
  win(id,pts,r){const before=S.pts[id]||0;St.score(S,id,pts);St.finish(S,id);save();swap();bar.hidden=false;document.body.classList.remove('game');document.body.classList.add('snow-on');
    app.innerHTML=`<section class="res in"><div class="art drop">${r.art}</div><h2>${r.title}</h2><p></p><div class="chips">${r.chips.map(([l,v,c,t])=>`<div class="chip" style="--c:${c};--t:${t||'#fff'}"><span>${l}</span><b>${v}</b></div>`).join('')}</div>${before&&pts<=before?`<p class="tip">Your earlier score was better, so you’re keeping ${before}.</p>`:''}<div class="acts" style="justify-content:center">${r.again?'<button class="btn w" id="ag">Use my one rematch</button>':''}<button class="btn g" id="nx">Continue</button></div></section>`;
    app.querySelector('.res>p').textContent=r.text;meter();sfx.win();confetti(120);$('nx').onclick=path;if($('ag'))$('ag').onclick=()=>open(LEVELS.findIndex(l=>l.id===id))}};

function home(){swap();document.body.classList.add('snow-on');bar.hidden=true;const a=(x,y,s,g,c,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="drop" style="animation-delay:${d}s"><g class="${c}">${g}</g></g></g>`;
  const pic=A.svg('0 0 600 560',a(300,350,1.45,A.slab(),'',0)+a(118,150,.8,A.gift(),'float',.45)+a(500,120,.8,A.ball(),'float',.55)+a(300,165,1.12,A.goat(),'',.3)+a(120,330,.95,A.penguin(),'',.6)+a(478,300,.88,A.snowman(),'',.7)+a(215,440,.72,A.ginger(),'',.85)+a(415,455,.8,A.f1(),'',.95)+a(48,70,.5,A.star(),'float',.9)+a(415,50,.62,A.cane(),'float',.8)+a(560,215,.42,A.star(),'float',1),'pic','A goat in a number 10 shirt, a penguin with a headset, a snowman goalkeeper and a gingerbread man jumping out of a race track');
  app.innerHTML=`<div class="home"><div class="top"><div class="copy"><span class="gift-kicker">25 December &nbsp; · &nbsp; From Essy, for Fiyin</span><h1>${HOME.title}</h1><p>${HOME.text}</p><p class="home-extra">${HOME.extra}</p><button class="btn g" id="st">${St.current(S)===0&&!St.total(S)?'Open your Christmas gift':'Keep going'}</button></div>${pic}</div><div class="hills"><svg viewBox="0 0 1200 210" preserveAspectRatio="none"><path d="M0 70C160 10 300 90 470 60S800 0 960 50 1120 60 1200 40V210H0z" fill="#dff3ff"/><path d="M0 120C200 80 340 140 560 112S960 84 1200 118V210H0z" fill="${A.C.red}"/><path d="M0 178C300 160 700 168 1200 176V210H0z" fill="${A.C.redD}"/></svg>${A.svg('-170 -60 340 115',A.f1(A.C.green,A.C.greenD),'run')}</div></div>`;
  $('st').onclick=()=>{sfx.tap();path()}}

const LOOK={code:['#7b4bff','#5a2fd6',A.code],race:['#17294d','#0a152c',A.helmet],shoot:['#22b45d','#16894a',A.ball],tree:['#3db8ff','#1b8fdc',A.pine],prize:['#ffc800','#e0a100',()=>A.gift('#ff4b4b','#d8343c','#fff','#dff3ff')],date:['#ff6fb5','#dd4a94',A.cal],letter:['#ff4b4b','#d8343c',A.envelope]};
const XS=[0,-70,-96,-40,46,70,0];
function path(){swap();document.body.classList.remove('game');document.body.classList.add('snow-on');bar.hidden=false;meter();const cur=St.current(S),n=St.total(S);
  const msg=cur<0?{title:'Merry Christmas, Batman.',text:'That’s everything I made for you. I hope you enjoyed it. You can come back to any of these whenever you like.'}:CHAPTERS[cur];
  const beat=cur<0?'':`<div class="chapter-note" id="chapterNote"><span class="chapter-spark" aria-hidden="true">✦</span><div><h2>${msg.title}</h2><p>${msg.text}</p>${cur===0?`<small>${WISH_MIN} points unlock one Christmas wish. The date and letter are yours regardless.</small>`:''}</div></div>`;
  const buddies={1:['l',()=>A.svg('-115 -165 230 335',A.goat({look:[5,2]}))],4:['r',()=>A.svg('-105 -115 210 225',A.penguin())]};
  app.innerHTML=`<section class="path"><div class="hello"><div><h2>${cur<0?msg.title:'your Christmas journey'}</h2><p>${cur<0?msg.text:'A few things that reminded me of you, all in one place.'}</p></div></div>${LEVELS.map((l,i)=>{const d=!!S.done[l.id],now=i===cur,lock=!d&&!now,[c,dk,art]=LOOK[l.id];const again=d&&['race','shoot'].includes(l.id)&&St.canRetry(S,l.id);
    return `${now?beat:''}<div class="stop ${lock?'lock':''} ${now?'now':''} ${XS[i]>0?'flip':''}" style="--x:${XS[i]*Math.min(1,innerWidth/480)}px;--c:${c};--d:${dk}">${now?'<div class="go">Start</div>':''}<button class="node" data-i="${i}" aria-label="${l.name}${lock?', locked':d?', finished':''}" ${lock?'aria-disabled="true"':''}>${lock?A.svg('-60 -50 120 100',A.lock()):A.svg('-75 -80 150 155',art())}</button><div class="tag"><b>${l.name}</b><span>${d&&l.max?`${S.pts[l.id]||0} of ${l.max} points${again?', one rematch left':''}`:l.sub}</span></div>${buddies[i]?`<div class="buddy ${buddies[i][0]}">${buddies[i][1]()}</div>`:''}</div>`}).join('')}</section>
   <svg class="edge" viewBox="0 0 1200 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40C200 0 380 70 600 36S1000 0 1200 40V70H0z" fill="${A.C.green}"/></svg><div class="foot"><pre>v1.0.0  Added Fiyin to the plot. Good feature.
v1.0.1  Daily talking enabled. Can’t find the off switch.
v2.0.0  Christmas wishes enabled. Within reason, please.
Known issue: he still thinks he’s Batman.
Directed and overthought by Essy.</pre></div>`;
  app.onclick=e=>{const b=e.target.closest('.node');if(!b)return;const i=+b.dataset.i;if(!S.done[LEVELS[i].id]&&i!==cur){sfx.bad();b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');return}sfx.tap();open(i)};
  const now=$('chapterNote');if(now&&cur>0)now.scrollIntoView({block:'start',behavior:'instant'})}

async function open(i){const id=LEVELS[i].id;if(S.done[id]&&(id==='code'||(['race','shoot'].includes(id)&&!St.canRetry(S,id))))return again(id);
  swap();app.focus?.();if(id==='race'){bar.hidden=true;app.innerHTML='<section class="stage full"><div class="cover"><h2>warming the tyres</h2><div class="load"><i id="ld"></i></div></div></section>';let live=true;off=()=>live=false;try{const m=await import('./race.js');if(live)off=await m.race(app,ctx)}catch(e){console.error(e);if(live)app.innerHTML='<section class="res"><h2>the car won’t start</h2><p>This browser couldn’t open the race. Try Chrome or Safari, or switch to your laptop.</p><button class="btn g" id="nx">Back</button></section>',$('nx').onclick=path}return}
  bar.hidden=id==='shoot'||id==='letter';if(['tree','prize','date','letter'].includes(id))document.body.classList.add('snow-on');off={code,shoot,tree,prize,date,letter}[id](app,ctx)||null}
function again(id){const n=app.querySelector('.hello p');if(n){n.textContent=id==='code'?'You already fixed those. Go outside.':'You’ve used your rematch. The result stands.';n.scrollIntoView({block:'center'})}}

$('quit').onclick=()=>{if(app.querySelector('.path'))home();else path()};
let buf='';addEventListener('keydown',e=>{if(e.key.length!==1)return;buf=(buf+e.key.toLowerCase()).slice(-6);if(buf==='batman'){buf='';confetti(200)}});
setSound(S.sound);home();
console.log('%cOf course you opened the console.','font:700 24px Fredoka,sans-serif;color:#ff4b4b');
console.log('%cHi Fiyin. I had a feeling you’d look here.\nYes, you could edit your points in localStorage. I would know.\nNow close dev tools and come and talk to me.','font-size:14px;line-height:1.6');
