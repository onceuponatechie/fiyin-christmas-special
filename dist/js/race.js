// The Christmas GP: camera, controls, timing screen, sound and radio.
import * as T from '../vendor/three.module.min.js';import * as A from './art.js';import {HALF} from './track.js';import {makeSim,LAPS,GRID} from './racesim.js';import {world,car} from './world.js';
import {DRIVER,RADIO,RACE_END,RIVALS} from './content.js';import {racePoints,canRetry} from './state.js';import {sfx,confetti,pick,radio,teamHTML,flash,audio,setSound} from './fx.js';
const clamp=(x,a,b)=>x<a?a:x>b?b:x,hex=n=>'#'+n.toString(16).padStart(6,'0'),fmt=t=>`${Math.floor(t/60)}:${(t%60).toFixed(1).padStart(4,'0')}`;
export async function race(app,ctx){await document.fonts.load('700 80px Fredoka').catch(()=>0);
  const S=makeSim(),rad=radio(),touch=matchMedia('(pointer:coarse)').matches;let alive=true,raf=0,paused=false,phase='ready',tm=0,last=0,eng=null;
  const canvas=document.createElement('canvas');canvas.setAttribute('aria-label','3D race track');const R=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});R.setPixelRatio(Math.min(devicePixelRatio||1,touch?1.6:2));
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(62,1,.3,1100);const W=world(S,scene);
  const paint=[{me:true,a:0xff4b4b,b:0xffffff,code:'FIY',ref:S.me},...S.cars.map(c=>({...c,ref:c}))].map(c=>{const m=car(c);scene.add(m.g);return{...m,ref:c.ref,h:null}}),mine=paint[0];
  const path=(()=>{let s='',x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;const t=S.track;for(let i=0;i<t.N;i+=8){s+=(i?'L':'M')+(-t.x[i]).toFixed(0)+' '+(-t.z[i]).toFixed(0);x0=Math.min(x0,-t.x[i]);x1=Math.max(x1,-t.x[i]);z0=Math.min(z0,-t.z[i]);z1=Math.max(z1,-t.z[i])}return{d:s+'Z',vb:`${x0-40} ${z0-40} ${x1-x0+80} ${z1-z0+80}`}})();
  app.innerHTML=`<section class="stage full" id="rs"><div class="hud">
    <div class="tower"><header><span>Lap <b id="hl">1</b>/${LAPS}</span><span id="hg"></span></header><ol id="ht">${S.all.map(c=>`<li class="${c.me?'me':''}" style="--k:${c.me?'#ff4b4b':hex(c.a)}"><span></span><i></i><b>${c.code}</b><em></em></li>`).join('')}</ol></div>
    <div class="times"><b id="hc">0:00.0</b><span id="hb">best –</span></div>
    ${teamHTML}<div class="lights" id="lt" hidden>${'<i></i>'.repeat(5)}</div><div class="flash" id="flash"></div>
    <div class="dash"><span class="gear" id="dg">N</span><b id="dv">0</b><span>km/h</span></div>
    <button class="drs" id="drs" tabindex="-1">DRS</button>
    <svg class="map" viewBox="${path.vb}" aria-hidden="true"><path d="${path.d}" fill="none" stroke="#17294d" stroke-width="40" stroke-linejoin="round"/><path d="${path.d}" fill="none" stroke="#fff" stroke-width="17" stroke-linejoin="round"/>${S.all.map(c=>`<circle r="${c.me?27:19}" fill="${c.me?'#ff4b4b':hex(c.a)}" stroke="#17294d" stroke-width="7"/>`).join('')}</svg></div>
    <button class="rbtn" id="ps" aria-label="Pause"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="4.500" stroke-linecap="round"/></svg></button>
    <div class="cover" id="cv0"><h2>the Christmas GP</h2><p>You start last. There are seven cars ahead of you and three laps to deal with them.</p><div class="keys"><div>${A.svg('-20 -20 40 40','<path d="M-15 0H15M-9-6l-6 6 6 6M9-6l6 6-6 6" fill="none" stroke="#ffc800" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>')}<span>${touch?'Hold and slide your thumb to steer':'Steer with the arrow keys, or drag'}</span></div><div>${A.svg('-20 -20 40 40','<rect x="-20" y="-11" width="40" height="22" rx="6" fill="#22b45d"/><text x="0" y="5.500" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="14" fill="#fff">DRS</text>')}<span>${touch?'Tap DRS':'Press space for DRS'} when it goes green</span></div><div>${A.svg('-62 -90 124 145',A.gift())}<span>Presents are worth 10 points each</span></div><div>${A.svg('-45 -45 90 100',A.cane())}<span>Candy canes make you faster</span></div></div><button class="btn y" id="go">I’m ready</button></div></section>`;
  const $=i=>document.getElementById(i),stage=$('rs');stage.prepend(canvas);const rows=[...$('ht').children],dots=[...stage.querySelectorAll('.map circle')];
  const size=()=>{const w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};const ro=new ResizeObserver(size);ro.observe(stage);size();

  // --- radio: every caption is used once, then never again
  const vip={};const talk=(k,vars,force)=>{if(rad.busy()&&!force)return;const t=pick(ctx,RADIO[k],vars);if(t)rad.say(t,force)};let lastSaid=-9;
  function events(){for(const e of S.ev.splice(0)){
    if(e.t==='gift'){sfx.coin();if(e.n===3||e.n===10)talk('gifts')}
    else if(e.t==='cane'){sfx.boost();if(Math.random()<.6)talk('cane')}
    else if(e.t==='drs'){sfx.boost();flash('DRS open');talk('drs')}
    else if(e.t==='pass'){if(S.t-lastSaid>3.2&&!rad.busy()){lastSaid=S.t;talk('pass',e)}}
    else if(e.t==='lost'){if(S.t-lastSaid>4){lastSaid=S.t;talk('lost',e)}}
    else if(e.t==='off')talk('off');else if(e.t==='wall')sfx.bump();
    else if(e.t==='hit'){sfx.bump();if(S.t>4)talk('hit',e)}
    else if(e.t==='lead'){flash('P1');vip.lead=1}
    else if(e.t==='lap'){if(e.n===2)vip.lap2=1;else vip.lap3=1;flash(e.n===LAPS?'final lap':`lap ${e.n}`);if(e.fast)vip.fastest=1}
    else if(e.t==='finish')end(e.pos)}
    // the important lines wait their turn instead of being skipped
    for(const k of['lap2','lead','lap3','fastest'])if(vip[k]&&!rad.busy()){vip[k]=0;const t=pick(ctx,RADIO[k]);if(t){rad.say(t,1);break}}}

  // --- controls
  const key={l:0,r:0};let ptr=null,x0=0,px=0,ks=0;const KM={ArrowLeft:'l',a:'l',A:'l',ArrowRight:'r',d:'r',D:'r'};
  const kd=e=>{if(KM[e.key]){key[KM[e.key]]=1;e.preventDefault()}else if((e.key===' '||e.key==='Shift')&&phase==='race'){S.press();e.preventDefault()}else if(e.key==='Escape'&&(phase==='race'))pause()},ku=e=>{if(KM[e.key])key[KM[e.key]]=0},blur=()=>{key.l=key.r=0;ptr=null};addEventListener('keydown',kd);addEventListener('keyup',ku);addEventListener('blur',blur);
  canvas.addEventListener('pointerdown',e=>{if(ptr!=null)return;ptr=e.pointerId;x0=px=e.clientX;try{canvas.setPointerCapture(ptr)}catch{}});canvas.addEventListener('pointermove',e=>{if(e.pointerId===ptr)px=e.clientX});for(const n of['pointerup','pointercancel'])canvas.addEventListener(n,e=>{if(e.pointerId===ptr)ptr=null});
  $('drs').addEventListener('pointerdown',e=>{e.preventDefault();S.press()});canvas.addEventListener('contextmenu',e=>e.preventDefault());
  function steer(dt){if(ptr!=null){const rng=Math.min(75,innerWidth*.16);if(px-x0>rng)x0=px-rng;if(x0-px>rng)x0=px+rng;const v=(px-x0)/rng;S.me.steer=Math.sign(v)*Math.pow(Math.abs(v),1.15);return}const w=key.r-key.l;ks+=clamp(w-ks,-dt*(w?6:9),dt*(w?6:9));S.me.steer=ks}

  // --- engine note
  function engine(on){const c=on&&audio();if(on&&c&&!eng){const o=c.createOscillator(),o2=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o2.type='square';f.type='lowpass';f.frequency.value=900;g.gain.value=0;o.connect(f);o2.connect(f);f.connect(g).connect(c.destination);o.start();o2.start();eng={o,o2,f,g,c}}if(eng&&!on)eng.g.gain.setTargetAtTime(0,eng.c.currentTime,.06)}
  const gearOf=v=>clamp(1+Math.floor(v/11.5),1,8);function rev(){if(!eng||!ctx.S.sound)return;const v=S.me.v,G=gearOf(v),r=clamp((v-(G-1)*11.5)/11.5,0,1.15),f=62+r*70+G*7,n=eng.c.currentTime;eng.o.frequency.setTargetAtTime(f,n,.03);eng.o2.frequency.setTargetAtTime(f*1.502,n,.03);eng.f.frequency.setTargetAtTime(500+r*1300,n,.05);eng.g.gain.setTargetAtTime(phase==='race'?.045:.02,n,.08)}

  // --- timing screen
  let hudT=0;function hud(){const o=S.order(),lead=o[0];o.forEach((c,i)=>{const li=rows[S.all.indexOf(c)],h=li.offsetHeight||25;li.style.transform=`translateY(${i*h}px)`;li.children[0].textContent=i+1;li.children[3].textContent=i?S.t<3?'':'+'+Math.min(99,(lead.p-c.p)/Math.max(24,c.v)).toFixed(1):S.t<3?'':'lead'});
    $('hl').textContent=S.me.lap;$('hc').textContent=fmt(S.lapT);$('hb').textContent=S.best?`best ${fmt(S.best)}`:'best –';$('hg').textContent=`${S.me.gifts}🎁`.replace('🎁','')+(S.me.gifts===1?' gift':' gifts');
    S.all.forEach((c,i)=>{const p=S.track.pos(c.p+GRID,0,{});dots[i].setAttribute('cx',-p.x);dots[i].setAttribute('cy',-p.z)})}
  const o={},A1={};let camH=null,sway=0;
  function pose(dt){for(const c of paint){const r=c.ref;S.track.pos(r.p+GRID,r.d,o);const lean=Math.atan2(r.vd,Math.max(14,r.v))*1.15,h=o.h-lean;c.g.position.set(o.x,Math.abs(r.d)>HALF+.4?Math.random()*.07:0,o.z);c.g.rotation.set(0,h,clamp(r.vd*.006,-.05,.05));const spin=r.v*dt/.42;c.ws.forEach(({pv,w},i)=>{w.rotation.x+=spin;if(i<2)pv.rotation.y=clamp(-(r.me?r.steer:r.vd*.12)*.34+o.k*4,-.45,.45)});const op=r.drs?-1.15:0;c.flap.rotation.x+=(op-c.flap.rotation.x)*Math.min(1,dt*12);c.fire.visible=!!(r.boost||r.me&&r.drs);if(c.fire.visible)c.fire.scale.set(1,.8+Math.random()*.7,1)}
    S.items.forEach((i,n)=>{const m=W.picks[n],g=i.p-S.me.p;m.visible=!i.got&&g>-12&&g<260;if(m.visible){m.rotation.y=tm*2.2;m.position.y=.3+Math.sin(tm*4+n)*.16}});
    const me=S.me;S.track.pos(me.p+GRID,me.d*.86,o);S.track.at(me.p+GRID+9,A1);let dh=Math.atan2(Math.sin(A1.h-o.h),Math.cos(A1.h-o.h));let th=o.h+dh*.55;if(camH==null)camH=th;camH+=Math.atan2(Math.sin(th-camH),Math.cos(th-camH))*Math.min(1,dt*7);sway+=(me.steer*.5-sway)*Math.min(1,dt*4);
    const tall=cam.aspect<.8,sp=clamp(me.v/95,0,1.1),back=(tall?9.6:8.2)+sp*.9,up=tall?4.3:3.35,sh=me.shake*.12;let fx=Math.sin(camH),fz=Math.cos(camH);
    if(phase==='ready'){const a=tm*.25+2.6;cam.position.set(o.x+Math.sin(o.h+a)*9,3.1,o.z+Math.cos(o.h+a)*9);cam.lookAt(o.x,1,o.z)}
    else{cam.position.set(o.x-fx*back+(Math.random()-.5)*sh,up+(Math.random()-.5)*sh,o.z-fz*back+(Math.random()-.5)*sh);cam.lookAt(o.x+fx*10,1.25,o.z+fz*10);cam.rotateZ(sway*.035)}
    const fov=(tall?76:58)+sp*8+(me.drs||me.boost?7:0);cam.fov+=(fov-cam.fov)*Math.min(1,dt*5);cam.updateProjectionMatrix();W.tick(tm,cam.position)}
  function frame(dt){tm+=dt;if(phase==='race'){steer(dt);let k=dt;while(k>1e-5){const s=Math.min(k,1/90);S.step(s);k-=s}events()}else if(phase==='flag'){S.auto(1);S.step(dt);S.ev.length=0}
    pose(dt);R.render(scene,cam);const v=Math.round(S.me.v*3.75);$('dv').textContent=v;$('dg').textContent=v<4?'N':gearOf(S.me.v);const b=$('drs');b.classList.toggle('can',S.me.can&&!S.me.drs&&phase==='race');b.classList.toggle('on',S.me.drs);rev();if((hudT-=dt)<0){hudT=.18;hud()}}
  function loop(t){if(!alive)return;const dt=clamp((t-(last||t))/1000,0,.05);last=t;if(!paused&&!document.hidden)frame(dt||.001);raf=requestAnimationFrame(loop)}

  function lights(){phase='grid';camH=null;$('cv0').remove();const l=$('lt');l.hidden=false;let i=0;engine(ctx.S.sound);const t0=pick(ctx,[RADIO.start[0]])||pick(ctx,RADIO.start);if(t0)setTimeout(()=>alive&&rad.say(t0,1),350);
    const on=()=>{if(!alive)return;if(i<5){l.children[i].classList.add('on');W.lamps[i].material.color.set(0xff3030);i++;sfx.light();setTimeout(on,720)}else setTimeout(()=>{if(!alive)return;l.hidden=true;W.lamps.forEach(m=>m.material.color.set(0x31405f));sfx.go();flash('go!');S.go=true;phase='race'},500+Math.random()*900)};setTimeout(on,900)}
  function pause(){if(paused||phase!=='race')return;paused=true;engine(false);const c=document.createElement('div');c.className='cover';c.innerHTML=`<h2>pit stop</h2><button class="btn g" id="rs1">Back to the race</button><button class="btn w" id="sn">${ctx.S.sound?'Turn sound off':'Turn sound on'}</button><button class="btn n" id="qt">Leave the race</button>`;stage.append(c);$('rs1').focus();$('rs1').onclick=()=>{c.remove();paused=false;last=0;engine(ctx.S.sound)};$('sn').onclick=e=>{ctx.S.sound=!ctx.S.sound;setSound(ctx.S.sound);ctx.save();e.target.textContent=ctx.S.sound?'Turn sound off':'Turn sound on'};$('qt').onclick=()=>ctx.path()}
  $('ps').onclick=()=>phase==='race'?pause():ctx.path();$('go').onclick=lights;const vis=()=>{if(document.hidden)pause()};document.addEventListener('visibilitychange',vis);
  function end(pos){phase='flag';ptr=null;rad.stop();$('team').classList.remove('on');flash(pos===1?'you won!':`P${pos}`);sfx.win();if(pos<=3)confetti(160);const pts=racePoints(pos,S.me.gifts),r=RACE_END.find(e=>pos<=e.p);ctx.S.tries.race=(ctx.S.tries.race||0)+1;if(!ctx.S.best||S.t<ctx.S.best)ctx.S.best=S.t;ctx.save();
    setTimeout(()=>{if(!alive)return;ctx.win('race',pts,{title:r.t,text:r.s,art:A.svg('-85 -75 170 140',pos<=3?A.trophy():A.helmet()),chips:[['points',pts,'var(--yel)','var(--navy)'],['finished','P'+pos,'var(--red)'],['presents',S.me.gifts,'var(--green)'],['best lap',fmt(S.best||S.t),'var(--navy)']],again:canRetry(ctx.S,'race')&&pts<450})},2600)}
  if(ctx.debug)window.__R={S,frame,stop(){cancelAnimationFrame(raf);paused=true},go(){phase='race';S.go=true;$('cv0')?.remove();camH=null},rad,events,info:R.info};
  pose(.016);raf=requestAnimationFrame(loop);
  return()=>{alive=false;cancelAnimationFrame(raf);rad.stop();engine(false);if(eng){try{eng.o.stop(eng.c.currentTime+.3);eng.o2.stop(eng.c.currentTime+.3)}catch{}}ro.disconnect();removeEventListener('keydown',kd);removeEventListener('keyup',ku);removeEventListener('blur',blur);document.removeEventListener('visibilitychange',vis);scene.traverse(m=>{m.geometry?.dispose?.();if(m.material){m.material.map?.dispose?.();m.material.dispose()}});wheelReset();R.dispose()}}
import {wheelReset} from './world.js';
