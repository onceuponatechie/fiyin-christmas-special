// The race itself, with no drawing in it, so it can be tested quickly.
import {build,HALF} from './track.js';import {RIVALS} from './content.js';
export const LAPS=3,GRID=230; // start line sits 230 m into the main straight's sample loop
const clamp=(x,a,b)=>x<a?a:x>b?b:x;
export function makeSim(track=build(),rand=Math.random){const L=track.len,o={},q={};
  const at=(p,out)=>track.at(p+GRID,out);
  // DRS zones: long flat-out stretches
  const zones=[];{let a=-1;const st=4;for(let p=0;p<=L*1.3;p+=st){at(p,o);const flat=o.v>78&&Math.abs(o.k)<.0032;if(flat&&a<0)a=p;if(!flat&&a>=0){if(p-a>210&&a<L)zones.push([a+20,p-25]);a=-1}}}
  const inZone=p=>{const m=((p%L)+L)%L;return zones.some(([a,b])=>(m>=a&&m<=b)||(m+L>=a&&m+L<=b))};
  const cars=RIVALS.map((r,i)=>({...r,i,p:-9-i*8.5,d:i%2?3.4:-3.4,v:0,vd:0,own:(i%3-1)*1.5,ahead:true,said:-9,drs:false}));
  const me={me:true,code:'FIY',p:-9-7*8.5,d:3.4,v:0,vd:0,steer:0,drs:false,can:false,boost:0,hit:0,off:false,lap:1,gifts:0,shake:0};
  const all=[...cars,me],items=[];
  for(let l=0;l<LAPS;l++){let s=7;const rn=()=>(s=s*16807%2147483647)/2147483647;for(let m=170,j=0;m<L-60;m+=150,j++){at(m,o);const cane=j%5===3,inside=o.k>0?-1:1,dd=Math.abs(o.k)>.006?inside*(2+rn()*3):(rn()-.5)*11;items.push({p:m+l*L,d:dd,t:cane?'cane':'gift',got:false})}}
  const S={t:0,go:false,done:false,pos:8,me,cars,all,items,zones,track,L,ev:[],laps:[],lapT:0,best:null,at,total:L*LAPS};
  const emit=(t,x)=>S.ev.push({t,...x});
  S.order=()=>[...all].sort((a,b)=>b.p-a.p);
  S.press=()=>{if(me.can&&!me.drs){me.drs=true;emit('drs');return true}return false};
  S.step=dt=>{if(!S.go)return;S.t+=dt;S.lapT+=dt;
    // --- rivals
    for(const c of cars){at(c.p,o);at(c.p+16+c.v*.35,q);let cap=o.v*c.pace*.985;const gap=c.p-me.p;if(gap>90)cap*=.965;else if(gap<-110)cap*=1.025;
      let want=clamp(-q.k*170,-4.4,4.4)+c.own*(Math.abs(q.k)<.006?1.6:.6),front=null,fg=30;
      for(const e of all){if(e===c)continue;const g=e.p-c.p;if(g>0&&g<fg&&Math.abs(e.d-c.d)<2.7){front=e;fg=g}}
      if(front){if(fg<22)want=front.d+(front.d>0?-3.1:3.1);if(fg<8&&Math.abs(front.d-c.d)<2.2)cap=Math.min(cap,front.v*.985)}
      for(const e of all)if(e!==c&&Math.abs(e.p-c.p)<5.6&&Math.abs(e.d-c.d)<2.7)want=c.d+(c.d>=e.d?1:-1)*1.6;
      c.drs=S.t>15&&inZone(c.p)&&front&&fg<28;if(c.drs)cap+=4;
      want=clamp(want,-HALF+1.4,HALF-1.4);c.vd+=(clamp((want-c.d)*1.8,-5,5)-c.vd)*Math.min(1,dt*5);c.d+=c.vd*dt*Math.min(1,c.v/20);
      c.v+=c.v<cap?Math.min(cap-c.v,(25*(1-c.v/98)+2)*dt):Math.max(cap-c.v,-36*dt);c.p+=c.v*dt/(1+o.k*c.d)}
    // --- Fiyin
    at(me.p,o);me.boost=Math.max(0,me.boost-dt);me.hit=Math.max(0,me.hit-dt);me.shake=Math.max(0,me.shake-dt*2.5);
    const zone=inZone(me.p);let ahead=1e9;for(const c of cars){const g=c.p-me.p;if(g>0&&g<ahead)ahead=g}
    me.can=S.t>8&&zone&&ahead<Math.max(26,me.v*1.15);if(!zone||Math.abs(me.d)>HALF)me.drs=false;
    const off=Math.abs(me.d)>HALF+.5;let cap=o.v*1.025*(1+clamp(-o.k*me.d*.35,-.02,.03));if(me.drs)cap+=14;if(me.boost)cap+=10;
    // slipstream
    if(ahead<24&&ahead>5&&cars.some(c=>c.p-me.p>0&&c.p-me.p<24&&Math.abs(c.d-me.d)<1.6))cap+=4;
    if(off){cap=Math.min(cap,34);me.shake=Math.max(me.shake,.5)}if(me.hit>.6)cap*=.75;
    if(off&&!me.off)emit('off');me.off=off;
    me.v+=me.v<cap?Math.min(cap-me.v,((me.drs||me.boost?34:27)*(1-me.v/108)+2)*dt):Math.max(cap-me.v,-(off?46:34)*dt);
    const push=clamp(me.v*me.v*o.k*.17,-7,7);me.vd+=(me.steer*12.5*Math.min(1,me.v/28)+push-me.vd)*Math.min(1,dt*7);me.d+=me.vd*dt;
    if(Math.abs(me.d)>HALF+5.6){me.d=Math.sign(me.d)*(HALF+5.6);if(Math.abs(me.vd)>4){me.v*=.86;me.shake=1;emit('wall')}me.vd*=-.3}
    me.p+=me.v*dt/(1+o.k*me.d);
    // --- contact
    for(const c of cars){const g=c.p-me.p,x=c.d-me.d;if(Math.abs(g)<5.3&&Math.abs(x)<2.05){const side=x>=0?1:-1;if(Math.abs(g)>3.4&&g>0&&me.v>c.v){me.v=Math.max(12,c.v*.86);me.p=Math.min(me.p,c.p-5.3);c.v+=3}else{c.d=clamp(c.d+side*.09,-HALF,HALF);me.d-=side*.09;me.v*=1-.35*dt}
        if(!me.hit){me.hit=1.2;me.shake=1;emit('hit',{r:c.name})}}
      if(c.ahead&&g<-4){c.ahead=false;emit('pass',{r:c.name})}else if(!c.ahead&&g>5){c.ahead=true;emit('lost',{r:c.name})}}
    for(const i of items){if(i.got)continue;const g=i.p-me.p;if(g<-4||g>4)continue;if(Math.abs(i.d-me.d)<1.9){i.got=true;if(i.t==='gift'){me.gifts++;emit('gift',{n:me.gifts})}else{me.boost=1.9;emit('cane')}}}
    const pos=1+cars.filter(c=>c.p>me.p).length;if(pos===1&&S.pos!==1)emit('lead');S.pos=pos;
    const lap=Math.floor(me.p/L)+1;if(lap>me.lap&&me.p>0&&S.laps.length<LAPS){S.laps.push(S.lapT);const fast=S.best===null||S.lapT<S.best;if(fast)S.best=S.lapT;if(lap<=LAPS){me.lap=lap;emit('lap',{n:lap,fast:fast&&S.laps.length>1})}S.lapT=0}
    if(me.p>=S.total&&!S.done){S.done=true;emit('finish',{pos})}};
  // A simple driver, used for tests and for the lap after the flag.
  S.auto=(skill=1)=>{at(me.p+14+me.v*.3,q);let w=clamp(-q.k*165,-4.6,4.6);for(const c of cars){const g=c.p-me.p;if(g>0&&g<30&&Math.abs(c.d-w)<2.7)w=c.d+(c.d>0?-3.3:3.3)}at(me.p,o);const push=me.v*me.v*o.k*.17;me.steer=clamp(((w-me.d)*2.2*skill-push*skill)/12.5,-1,1)};
  return S}
