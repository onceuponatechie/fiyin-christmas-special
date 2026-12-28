// Confetti, sounds and Essy's radio messages.
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const COL=['#ff4b4b','#ffc800','#22b45d','#3db8ff','#ff6fb5','#7b4bff'];
export function confetti(n=90,x=.5,y=.45){if(calm())return;const box=document.getElementById('fx'),W=innerWidth,H=innerHeight;
  for(let i=0;i<n;i++){const e=document.createElement('i'),s=8+Math.random()*10;e.style.cssText=`left:${x*W}px;top:${y*H}px;width:${s}px;height:${s*(Math.random()<.5?1:.45)}px;background:${COL[i%6]};border-radius:${Math.random()<.3?'50%':'3px'}`;box.append(e);
    const a=-Math.PI/2+(Math.random()-.5)*2.7,v=180+Math.random()*Math.min(W,620)*.75,dx=Math.cos(a)*v,dy=Math.sin(a)*v,r=(Math.random()-.5)*1100;
    e.animate([{transform:'none',easing:'cubic-bezier(.1,.7,.4,1)'},{transform:`translate(${dx}px,${dy}px) rotate(${r*.5}deg)`,offset:.35,easing:'cubic-bezier(.4,0,.9,.6)'},{transform:`translate(${dx*1.3}px,${dy+H}px) rotate(${r}deg)`}],{duration:1900+Math.random()*900}).onfinish=()=>e.remove()}}
let ac=null,on=true;
export const setSound=v=>{on=v;if(!v&&ac)ac.suspend();else if(ac)ac.resume()};
export function audio(){if(!on)return null;try{ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac}catch{return null}}
function note(f,t,d,type='triangle',v=.16,to){const c=audio();if(!c)return;const o=c.createOscillator(),g=c.createGain(),n=c.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(c.destination);o.start(n);o.stop(n+d)}
export const sfx={
  tap:()=>note(420,0,.07,'triangle',.1,560),
  good:()=>{note(660,0,.12);note(990,.09,.2)},
  bad:()=>{note(230,0,.14,'square',.06);note(170,.12,.22,'square',.06)},
  coin:()=>{note(1050,0,.06,'square',.05);note(1400,.06,.14,'square',.05)},
  win:()=>[523,659,784,1047,1319].forEach((f,i)=>note(f,i*.1,.3)),
  light:()=>note(440,0,.16,'sine',.2),go:()=>note(880,0,.5,'sine',.22),
  boost:()=>note(180,0,.6,'sawtooth',.08,900),
  bump:()=>note(120,0,.18,'square',.12,50),
  kick:()=>note(160,0,.12,'sine',.4,50),
  cheer:()=>{const c=audio();if(!c)return;const b=c.createBuffer(1,c.sampleRate*1.4,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/d.length);const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=1100;f.Q.value=.6;g.gain.value=.22;s.connect(f).connect(g).connect(c.destination);s.start()},
};
// Picks a line that has never been used, or nothing at all.
export function pick(ctx,pool,vars={}){const used=ctx.radioSaid??ctx.S.said,left=pool.filter(t=>!used.includes(t));if(!left.length)return null;const t=left[Math.random()*left.length|0];used.push(t);if(!ctx.radioSaid)ctx.save();return t.replace(/\{r\}/g,vars.r||'')}
export const teamHTML='<div class="team" id="team" role="status"><div class="f">E</div><div><small>Essy <i></i><i></i><i></i></small><p id="teamT"></p></div></div>';
export function radio(){let tm=0,until=0;return{say(t,force){if(!t)return false;const now=performance.now();if(!force&&now<until)return false;const b=document.getElementById('team');if(!b)return false;document.getElementById('teamT').textContent=t;b.classList.add('on');const d=1900+t.length*38;until=now+d;clearTimeout(tm);tm=setTimeout(()=>b.classList.remove('on'),d);return true},busy:()=>performance.now()<until,stop(){clearTimeout(tm)}}}
export function flash(t){const f=document.getElementById('flash');if(!f)return;f.textContent=t;f.classList.remove('on');void f.offsetWidth;f.classList.add('on')}
