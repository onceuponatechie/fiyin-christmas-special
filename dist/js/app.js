import * as A from './art.js';import {HOME,LEVELS,GIFTS,CHAPTERS,WISH_MIN,SIGN} from './content.js';import * as St from './state.js';
import {confetti,sfx,setSound} from './fx.js';
import {revealJourney} from './journey-transition.js';import {code,tree,prize,date,letter} from './small.js';import {shoot} from './shoot.js';
const $=i=>document.getElementById(i),app=$('app'),bar=$('bar');
if(location.hash==='#reset'){try{localStorage.removeItem(St.KEY)}catch{}history.replaceState(null,'',location.pathname+location.search)}
let raw=null;try{raw=localStorage.getItem(St.KEY)}catch{}
const S=St.restore(raw),debug=location.hash==='#debug';if(debug)window.__S=S;
const save=()=>{try{localStorage.setItem(St.KEY,JSON.stringify(S))}catch{}};
let off=null;const swap=()=>{off?.();off=null;app.onclick=null;document.body.classList.remove('snow-on','story-mode');document.body.style.background='';scrollTo(0,0)};
const snow=$('christmasSnow');
if(snow)for(let i=0;i<26;i++){const flake=document.createElement('i');flake.className=i%5===0?'glint':'flake';flake.style.cssText=`--x:${(i*37.7)%100}%;--size:${i%5===0?8:3+(i%4)}px;--duration:${16+(i*7)%14}s;--delay:-${(i*11)%29}s;--drift:${i%2?26:-32}px`;snow.append(flake)}
$('ptstar').innerHTML=A.star();
$('marks').innerHTML=GIFTS.filter(g=>g.min).map(g=>`<span class="mark" data-m="${g.min}" style="left:${g.min/10}%"><span>${g.short}</span></span>`).join('');
let shown=St.total(S),meterRun=0;function meter(anim=true){const run=++meterRun,n=St.total(S);$('fill').style.width=n/10+'%';$('meter').setAttribute('aria-valuenow',n);document.querySelectorAll('.mark').forEach(m=>m.classList.toggle('on',n>=+m.dataset.m));
  if(!anim||n===shown){$('pts').textContent=shown=n;return}const a=shown,t0=performance.now(),p=document.querySelector('.pts');p.classList.remove('bump');void p.offsetWidth;p.classList.add('bump');shown=n;(function f(t){if(run!==meterRun)return;const k=Math.min(1,Math.max(0,(t-t0)/800));$('pts').textContent=Math.round(a+(n-a)*k);if(k<1)requestAnimationFrame(f)})(t0)}
const ctx={S,save,debug,path,end:closing,finish(id){St.finish(S,id);save()},points(id,n){St.score(S,id,n);save();meter()},
  win(id,pts,r,record=true){const before=S.pts[id]||0;if(record)St.score(S,id,pts);St.finish(S,id);save();swap();bar.hidden=false;document.body.classList.remove('game');document.body.classList.add('snow-on');
    app.innerHTML=`<section class="res in"><div class="art drop">${r.art}</div><h2>${r.title}</h2><p></p><div class="chips">${r.chips.map(([l,v,c,t])=>`<div class="chip" style="--c:${c};--t:${t||'#fff'}"><span>${!record&&l==='points'?'this run':l}</span><b>${v}</b></div>`).join('')}</div>${!record?`<p class="tip">Just for fun this time. Your saved score is still ${before}.</p>`:before&&pts<=before?`<p class="tip">You’re keeping your best score of ${before}.</p>`:''}<div class="acts" style="justify-content:center">${['code','race','shoot'].includes(id)?`<button class="btn w" id="ag">${St.canRecordScore(S,id)?'Use my one rematch':'Play again'}</button>`:''}<button class="btn g" id="nx">Continue</button></div></section>`;
    app.querySelector('.res>p').textContent=r.text;meter();sfx.win();confetti(120);$('nx').onclick=path;if($('ag'))$('ag').onclick=()=>open(LEVELS.findIndex(l=>l.id===id))}};

// The opening and closing are the bookends of the gift, not the game menu.
function storyShell(inner){swap();document.body.classList.add('snow-on','story-mode');bar.hidden=true;app.innerHTML=inner;window.scrollTo({top:0,behavior:'instant'})}
function home(){
  // Always start with the invitation, even after the whole gift is complete.
  storyShell(`<section class="story-door" id="invitationDoor"><div class="door-inner in"><span class="story-kicker">25 December, 2026</span><h1>For Fiyin.</h1><p>A little something from me to you.</p><button class="invite-envelope" id="unseal" aria-label="Open your invitation"><span class="invite-paper" aria-hidden="true"><span class="invite-paper-star">✦</span><span class="invite-preview-title">${HOME.title}</span><span class="invite-preview-text">${HOME.text}</span></span><span class="invite-front"></span><span class="invite-flap"></span><span class="invite-seal">✦</span></button><button class="btn g" id="openInvite">Open it</button></div></section>`);
  let opening=false;const open=()=>{if(opening)return;opening=true;const envelope=$('unseal');envelope.classList.add('opening');$('invitationDoor').classList.add('invitation-opening');$('openInvite').disabled=true;sfx.tap();const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;setTimeout(()=>{if(!envelope.isConnected)return;S.introSeen=true;save();welcome(!calm)},calm?0:1390)};
  $('unseal').onclick=$('openInvite').onclick=open
}
function welcome(unfolded=false){storyShell(`<section class="story-door welcome-door"><article class="welcome-paper ${unfolded?'unfolded':''}"><span class="story-kicker">Just for you, Batman.</span><h1>${HOME.title}</h1><p>${HOME.text}</p><p>${HOME.extra}</p><div class="welcome-sign">From ${SIGN}</div><button class="btn g" id="st">${St.current(S)<0?'Revisit the journey':St.current(S)===0&&!St.total(S)?'Let’s begin':'Keep going'}</button></article><span class="door-sparkle" aria-hidden="true">✦</span></section>`);$('st').onclick=()=>{const button=$('st');if(button.disabled)return;button.disabled=true;sfx.tap();S.introSeen=true;save();revealJourney(app,bar,path)}}
function closing(){storyShell(`<section class="story-door ending-door"><article class="final-card in"><span class="story-kicker">25 December, 2026</span><div class="ending-star" aria-hidden="true">✦</div><h1>Merry Christmas, Batman.</h1><p>That’s everything I made for you. I hope it made you smile.</p><span class="welcome-sign">${SIGN}</span><button class="btn w" id="revisit">Reopen your Christmas journey</button></article></section>`);$('revisit').onclick=()=>{sfx.tap();path()}}

const LOOK={code:['#7b4bff','#5a2fd6',A.code],race:['#17294d','#0a152c',A.helmet],shoot:['#22b45d','#16894a',A.ball],tree:['#3db8ff','#1b8fdc',A.pine],prize:['#ffc800','#e0a100',()=>A.gift('#ff4b4b','#d8343c','#fff','#dff3ff')],date:['#ff6fb5','#dd4a94',()=>A.gift(A.C.sky,A.C.skyD,'#fff',A.C.iceD)],letter:['#ff4b4b','#d8343c',A.envelope]};
const XS=[0,-70,-96,-40,46,70,0];
function path(){swap();document.body.classList.remove('game');document.body.classList.add('snow-on');bar.hidden=false;meter();const cur=St.current(S),n=St.total(S);
  const msg=cur<0?{title:'Merry Christmas, Batman.',text:'That’s everything I made for you. I hope you enjoyed it. You can come back to any of these whenever you like.'}:CHAPTERS[cur];
  const beat=cur<0?'':`<div class="chapter-note" id="chapterNote"><span class="chapter-spark" aria-hidden="true">✦</span><div><h2>${msg.title}</h2><p>${msg.text}</p>${cur===0?`<small>${WISH_MIN} points unlock one Christmas wish. Everything after the games is yours regardless.</small>`:''}</div></div>`;
  const buddies={1:['l',()=>A.svg('-115 -165 230 335',A.goat({look:[5,2]}))],4:['r',()=>A.svg('-105 -115 210 225',A.penguin())]};
  app.innerHTML=`<section class="path"><div class="hello"><div><h2>${cur<0?msg.title:'your Christmas journey'}</h2><p>${cur<0?msg.text:'A few things that reminded me of you, all in one place.'}</p></div></div>${LEVELS.map((l,i)=>{const d=!!S.done[l.id],now=i===cur,lock=!St.unlocked(S,i),[c,dk,art]=LOOK[l.id];const again=d&&St.canRecordScore(S,l.id);
    return `${now?beat:''}<div class="stop ${lock?'lock':''} ${now?'now':''} ${XS[i]>0?'flip':''}" style="--x:${XS[i]*Math.min(1,innerWidth/480)}px;--c:${c};--d:${dk}">${now?'<div class="go">Start</div>':''}<button class="node" data-i="${i}" aria-label="${l.name}${lock?', locked':d?', finished':''}" ${lock?'aria-disabled="true"':''}>${lock?A.svg('-60 -50 120 100',A.lock()):A.svg('-75 -80 150 155',art())}</button><div class="tag"><b>${l.name}</b><span>${d&&l.max?`${S.pts[l.id]||0} of ${l.max} points${again?', one rematch left':' · replay anytime'}`:l.sub}</span></div>${buddies[i]?`<div class="buddy ${buddies[i][0]}">${buddies[i][1]()}</div>`:''}</div>`}).join('')}</section>
   <svg class="edge" viewBox="0 0 1200 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40C200 0 380 70 600 36S1000 0 1200 40V70H0z" fill="${A.C.green}"/></svg><footer class="foot"><pre>v1.0.0  Added Fiyin to the plot. Good feature.
v1.0.1  Daily talking enabled. Can’t find the off switch.
v2.0.0  Christmas wishes enabled. Within reason, please.
Known issue: he still thinks he’s Batman.
Directed and overthought by Essy.</pre><div class="foot-actions"><button type="button" class="reset-link" id="resetJourney">Reset my progress</button></div></footer>
   <dialog class="reset-dialog" id="resetDialog" aria-labelledby="resetTitle" aria-describedby="resetDescription"><span class="reset-star" aria-hidden="true">✦</span><h2 id="resetTitle">Back to the beginning, Batman?</h2><p id="resetDescription">This will clear your points, unlocked chapters and chosen date on this device. You can enjoy the whole Christmas journey from scratch.</p><div class="reset-actions"><button type="button" class="btn g" id="keepProgress" autofocus>Keep my progress</button><button type="button" class="btn w reset-confirm" id="confirmReset">Yes, start over</button></div></dialog>`;
  app.onclick=e=>{const b=e.target.closest('.node');if(!b)return;const i=+b.dataset.i;if(!LEVELS[i]||!St.unlocked(S,i)){sfx.bad();b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');return}sfx.tap();open(i)};
  const dialog=$('resetDialog'),resetLink=$('resetJourney');
  resetLink.onclick=()=>{sfx.tap();if(typeof dialog.showModal==='function'){dialog.showModal();$('keepProgress').focus({preventScroll:true})}else if(window.confirm('Back to the beginning, Batman? This clears your points, unlocked chapters and chosen date on this device.'))resetProgress()};
  $('keepProgress').onclick=()=>{dialog.close();resetLink.focus({preventScroll:true})};
  $('confirmReset').onclick=()=>{if(!dialog.open)return;dialog.close();resetProgress()};
  const now=$('chapterNote');if(now&&cur>0)now.scrollIntoView({block:'start',behavior:'instant'})}

// Reset only the Christmas save, never other site data or the sound preference.
function resetProgress(){const sound=S.sound;Object.assign(S,St.fresh(),{sound});save();meter(false);home()}

async function open(i){const id=LEVELS[i]?.id;if(!id||!St.unlocked(S,i))return;
  // Scoring rematches are still limited, but revisiting a chapter is always free.
  const record=St.canRecordScore(S,id),runCtx={...ctx,radioSaid:S.done[id]&&['race','shoot'].includes(id)?[]:null,win:(id,pts,r)=>ctx.win(id,pts,r,record)};
  swap();app.focus?.();if(id==='race'){bar.hidden=true;app.innerHTML='<section class="stage full"><div class="cover"><h2>warming the tyres</h2><div class="load"><i id="ld"></i></div></div></section>';let live=true;off=()=>live=false;try{const m=await import('./race.js');if(live)off=await m.race(app,runCtx)}catch(e){console.error(e);if(live)app.innerHTML='<section class="res"><h2>the car won’t start</h2><p>This browser couldn’t open the race. Try Chrome or Safari, or switch to your laptop.</p><button class="btn g" id="nx">Back</button></section>',$('nx').onclick=path}return}
  bar.hidden=id==='shoot'||id==='letter';if(['tree','prize','date','letter'].includes(id))document.body.classList.add('snow-on');off={code,shoot,tree,prize,date,letter}[id](app,runCtx)||null}

$('quit').onclick=()=>{if(app.querySelector('.path'))home();else path()};
let buf='';addEventListener('keydown',e=>{if(e.key.length!==1)return;buf=(buf+e.key.toLowerCase()).slice(-6);if(buf==='batman'){buf='';confetti(200)}});
setSound(S.sound);home();
console.log('%cOf course you opened the console.','font:700 24px Fredoka,sans-serif;color:#ff4b4b');
console.log('%cHi Fiyin. I had a feeling you’d look here.\nYes, you could edit your points in localStorage. I would know.\nNow close dev tools and come and talk to me.','font-size:14px;line-height:1.6');
