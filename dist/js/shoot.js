// The Messi test: five penalties against a snowman.
import * as A from './art.js';import {KICK} from './content.js';import {kickPoints,canRetry} from './state.js';import {artImage} from './card.js';import {sfx,confetti,pick,radio,teamHTML,flash} from './fx.js';
// Goal space: x -1..1 across, y 0..1 up.
export const ringAt=(t,n)=>.05+.33*(.5+.5*Math.cos(t*(3.4+n*.45)));
export function guess(hist,r){const w=[1,1,1];hist.forEach(h=>w[h+1]+=1.1);let k=r*(w[0]+w[1]+w[2]);for(let i=0;i<3;i++){k-=w[i];if(k<0)return i-1}return 1}
export const third=x=>x<-.33?-1:x>.33?1:0;
export function outcome(b,k){if(Math.abs(b.x)>1||b.y>1)return 'miss';return Math.abs(b.x-k.x)<.27&&Math.abs(b.y-k.y)<.36?'save':'goal'}
export function shoot(app,ctx){const rad=radio();let alive=true,raf=0;
  app.innerHTML=`<section class="stage full kick" id="st"><canvas id="cv" aria-label="Penalty shootout" tabindex="0"></canvas><div class="hud"><div class="lights" id="dots" style="top:auto;bottom:calc(16px + env(safe-area-inset-bottom));background:rgba(18,28,52,.9)">${'<i style="width:26px"></i>'.repeat(5)}</div>${teamHTML}<div class="flash" id="flash"></div></div><button class="rbtn" id="lv" aria-label="Leave"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></button>
   <div class="cover" id="co"><div style="width:130px">${A.svg('-115 -165 230 335',A.goat({arm:'x'}))}</div><h2>the Messi test</h2><p>${KICK.intro}</p><div class="keys"><div>${A.svg('-20 -20 40 40','<circle r="15" fill="none" stroke="#ffc800" stroke-width="5"/><circle r="4" fill="#fff"/>')}<span>Aim anywhere in the goal</span></div><div>${A.svg('-20 -20 40 40','<circle r="6" fill="none" stroke="#fff" stroke-width="5"/>')}<span>Shoot when the ring is small</span></div><div>${A.svg('-110 -130 220 250',A.snowman())}<span>He learns your favourite side</span></div></div><button class="btn y" id="go">Take the first one</button></div></section>`;
  const $=i=>document.getElementById(i),cv=$('cv'),g=cv.getContext('2d');let W,H,gw,gh,gx,gy,by,bg;const im={};
  const Z={n:0,res:[],hist:[],aim:{x:0,y:.5},t:0,ph:'wait',ft:0,ball:null,keep:{x:0,y:.34,r:0},k0:null,mood:''};
  function size(){const r=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*r;cv.height=H*r;g.setTransform(r,0,0,r,0,0);gw=Math.min(W*.88,H*.98,860);gh=gw*(H>W?.5:.4);gx=W/2;gy=H*(H>W?.52:.56);by=H*(H>W?.74:.8);back(r)}
  const X=x=>gx+x*gw/2,Y=y=>gy-y*gh;
  function back(r){bg=document.createElement('canvas');bg.width=W*r;bg.height=H*r;const b=bg.getContext('2d');b.scale(r,r);b.fillStyle='#3db8ff';b.fillRect(0,0,W,H);
    const top=gy-gh*1.5,s=Math.max(13,W/48);b.fillStyle='#17294d';b.fillRect(0,top-30,W,gy);const cs=['#ff4b4b','#ffc800','#fff','#22b45d','#3db8ff','#ff6fb5'];let q=9;const rn=()=>(q=q*16807%2147483647)/2147483647;
    for(let y=top-10,j=0;y<gy-34;y+=s*1.25,j++)for(let x=(j%2)*s*.6;x<W+s;x+=s*1.2){b.fillStyle=cs[rn()*6|0];b.beginPath();b.roundRect(x-s*.42,y+s*.25,s*.84,s,s*.3);b.fill();b.fillStyle=['#8a5630','#c98754','#5c3820','#ffd2a8'][rn()*4|0];b.beginPath();b.arc(x,y,s*.34,0,7);b.fill()}
    b.fillStyle='rgba(23,41,77,.42)';b.fillRect(0,top-30,W,gy);b.fillStyle='#fff';b.beginPath();b.moveTo(0,top-30);for(let x=0;x<=W;x+=60)b.quadraticCurveTo(x+30,top-52-((x/60)%3)*7,x+60,top-30);b.lineTo(W,top-20);b.lineTo(0,top-20);b.fill();
    b.fillStyle='#ff4b4b';b.fillRect(0,gy-40,W,40);b.fillStyle='#fff';b.font='700 22px Fredoka';b.textBaseline='middle';const t='MERRY CHRISTMAS, BATMAN';const tw=b.measureText(t).width+70;for(let x=-40;x<W;x+=tw)b.fillText(t,x,gy-19);
    b.fillStyle='#22b45d';b.fillRect(0,gy,W,H);b.fillStyle='#1ea553';for(let i=0;i<8;i+=2){const a=i/8,c=(i+1)/8;b.fillRect(0,gy+(H-gy)*a*a,W,(H-gy)*(c*c-a*a))}
    b.strokeStyle='#fff';b.lineWidth=6;b.beginPath();b.moveTo(X(-1.18),gy+3);b.lineTo(X(-1.4),gy+(H-gy)*.34);b.lineTo(X(1.4),gy+(H-gy)*.34);b.lineTo(X(1.18),gy+3);b.stroke();b.beginPath();b.moveTo(0,gy+3);b.lineTo(W,gy+3);b.stroke();b.fillStyle='#fff';b.beginPath();b.ellipse(W/2,by+12,13,6,0,0,7);b.fill();
    b.beginPath();b.ellipse(0,H,W*.24,H*.075,0,0,7);b.ellipse(W,H,W*.26,H*.085,0,0,7);b.fill()}
  function draw(){g.drawImage(bg,0,0,W,H);
    // net
    const bul=Z.ph==='after'&&Z.last==='goal'?Math.max(0,1-Z.ft*2.2):0;g.fillStyle='rgba(23,41,77,.45)';g.fillRect(X(-1),Y(1),gw,gh);g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=2;g.beginPath();const push=(x,y)=>{if(!bul)return[X(x),Y(y)];const d=Math.hypot(x-Z.ball.tx,(y-Z.ball.ty)*.7),f=Math.max(0,1-d/.5)*bul*18;return[X(x)+(x-Z.ball.tx)*f*2,Y(y)-f]};
    for(let i=0;i<=18;i++)for(let j=0;j<=8;j++)g[j?'lineTo':'moveTo'](...push(-1+i/9,j/8));for(let j=0;j<=8;j++)for(let i=0;i<=18;i++)g[i?'lineTo':'moveTo'](...push(-1+i/9,j/8));g.stroke();
    g.strokeStyle='#fff';g.lineWidth=Math.max(9,gw*.018);g.lineJoin='round';g.lineCap='round';g.beginPath();g.moveTo(X(-1),Y(0));g.lineTo(X(-1),Y(1));g.lineTo(X(1),Y(1));g.lineTo(X(1),Y(0));g.stroke();
    const ballBehind=Z.ph!=='aim'&&Z.last==='goal'&&Z.p>=1;if(ballBehind)ballD();
    const k=Z.keep,h=gh*.98,w=h*.93,ig=Z.mood&&im[Z.mood]||im.snow;if(ig){g.save();g.translate(X(k.x),Y(k.y));g.rotate(k.r);g.drawImage(ig,-w/2,-h*.6,w,h);g.restore()}
    if(!ballBehind)ballD();
    if(Z.ph==='aim'){const r=ringAt(Z.t,Z.n)*gw/2,x=X(Z.aim.x),y=Y(Z.aim.y),small=ringAt(Z.t,Z.n)<.14;g.lineWidth=7;g.strokeStyle='rgba(23,41,77,.55)';g.beginPath();g.arc(x,y+3,r,0,7);g.stroke();g.strokeStyle=small?'#4fff9b':'#ffc800';g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(x,y,6,0,7);g.fill()}}
  function ballD(){let x=W/2,y=by,s=Math.max(27,gw*.062),rot=0;if(Z.ball){const p=Math.min(1,Z.p),e=1-(1-p)*(1-p);x=W/2+(X(Z.ball.tx)-W/2)*e;y=by+(Y(Z.ball.ty)-by)*e-Math.sin(e*Math.PI)*gh*.22;s*=1-.48*e;rot=p*9;if(Z.ph==='after'&&Z.last!=='miss'){const f=Math.min(1,Z.ft*2.2);y+=(Y(.06)-Y(Z.ball.ty))*f*f;if(Z.last==='save')x+=(Z.ball.tx<0?-1:1)*f*gw*.05}}
    g.fillStyle='rgba(23,41,77,.25)';if(!Z.ball){g.beginPath();g.ellipse(x,y+s*.95,s,s*.28,0,0,7);g.fill()}if(im.ball){g.save();g.translate(x,y);g.rotate(rot);g.drawImage(im.ball,-s,-s,s*2,s*2);g.restore()}}
  function fire(){if(Z.ph!=='aim')return;const r=ringAt(Z.t,Z.n)*Math.sqrt(Math.random()),a=Math.random()*6.283;let tx=Z.aim.x+Math.cos(a)*r,ty=Math.max(.04,Z.aim.y+Math.sin(a)*r*gw/2/gh);const d=guess(Z.hist,Math.random());Z.hist.push(third(Z.aim.x));
    Z.ball={tx,ty};Z.k0={...Z.keep};Z.k1={x:d*.6+(Math.random()-.5)*.16,y:d?.3+Math.random()*.32:.42+Math.random()*.2,r:d*(.75+Math.random()*.3)};Z.last=outcome({x:tx,y:ty},Z.k1);Z.ph='fly';Z.p=0;Z.ft=0;sfx.kick()}
  function land(){Z.ph='after';Z.ft=0;Z.res.push(Z.last);const d=$('dots').children[Z.n];d.style.background=Z.last==='goal'?'#22b45d':'#ff4b4b';d.style.boxShadow=`inset 0 0 0 5px ${Z.last==='goal'?'#7df0ae':'#ff9c9c'}`;
    if(Z.last==='goal'){sfx.cheer();sfx.good();confetti(60,.5,.35);Z.mood='shock'}else{sfx.bad();Z.mood=Z.last==='save'?'happy':''}
    flash({goal:'GOAL!',save:'saved!',miss:'missed!'}[Z.last]);rad.say(pick(ctx,KICK[Z.last]),1)}
  function next(){Z.n++;if(Z.n>=5)return end();Z.ph='aim';Z.ball=null;Z.t=Math.random()*2;Z.mood='';Z.keep={x:0,y:.34,r:0}}
  function end(){Z.ph='end';alive=false;const n=Z.res.filter(r=>r==='goal').length,pts=kickPoints(n);ctx.S.tries.shoot=(ctx.S.tries.shoot||0)+1;ctx.win('shoot',pts,{title:n===5?'five out of five!':`${n} out of 5`,text:KICK.end[n],art:n>=3?A.svg('-115 -165 230 335',A.goat({mood:'happy',arm:'x'})):A.svg('-115 -165 230 335',A.goat({mood:'flat',look:[6,3]})),chips:[['points',pts,'var(--yel)','var(--navy)'],['goals',n,'var(--green)']],again:n<5&&canRetry(ctx.S,'shoot')})}
  let last=0;function tick(dt){Z.t+=dt;if(Z.ph==='aim'||Z.ph==='wait'){Z.keep.x=Math.sin(Z.t*2.1)*.16;Z.keep.r=Math.sin(Z.t*4.2)*.05}
    if(Z.ph==='fly'){Z.p+=dt/.52;const e=Math.min(1,Math.max(0,(Z.p-.18)/.8)),q=e*e*(3-2*e);for(const k of['x','y','r'])Z.keep[k]=Z.k0[k]+(Z.k1[k]-Z.k0[k])*q;if(Z.p>=1)land()}
    else if(Z.ph==='after'){Z.ft+=dt;if(Z.ft>2.3)next()}}
  function loop(t){if(!alive)return;const dt=Math.min(.04,(t-(last||t))/1000);last=t;if(!document.hidden)tick(dt);if(alive&&bg)draw();raf=requestAnimationFrame(loop)}
  const at=e=>{const r=cv.getBoundingClientRect();Z.aim.x=Math.max(-1.05,Math.min(1.05,(e.clientX-r.left-gx)/(gw/2)));Z.aim.y=Math.max(.05,Math.min(1.05,(gy-(e.clientY-r.top))/gh))};let down=false;
  cv.addEventListener('pointerdown',e=>{down=true;try{cv.setPointerCapture(e.pointerId)}catch{}at(e)});cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||down)at(e)});cv.addEventListener('pointerup',e=>{if(down){at(e);fire()}down=false});cv.addEventListener('pointercancel',()=>down=false);
  const key=e=>{const m={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];if(m){e.preventDefault();Z.aim.x=Math.max(-1,Math.min(1,Z.aim.x+m[0]));Z.aim.y=Math.max(.05,Math.min(1,Z.aim.y+m[1]))}else if(e.key===' '&&Z.ph==='aim'){e.preventDefault();fire()}};addEventListener('keydown',key);
  const ro=new ResizeObserver(size);ro.observe(cv);
  const sn=(m)=>artImage(A.snowman({mood:m}),'-125 -140 250 270',500,540);
  Promise.all([sn(''),sn('shock'),sn('happy'),artImage(A.ball(),'-40 -40 80 80',240,240),document.fonts.load('700 22px Fredoka')]).then(([a,b,c,d])=>{Object.assign(im,{snow:a,shock:b,happy:c,ball:d});if(alive)size()});
  $('go').onclick=()=>{$('co').remove();Z.ph='aim';sfx.tap()};$('lv').onclick=()=>ctx.path();raf=requestAnimationFrame(loop);
  if(ctx.debug)window.__K=Z;
  return()=>{alive=false;cancelAnimationFrame(raf);rad.stop();ro.disconnect();removeEventListener('keydown',key)}}
