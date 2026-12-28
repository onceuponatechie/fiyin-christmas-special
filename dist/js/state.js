// Points, progress and unlocking. Pure functions first so they can be tested.
import {LEVELS,GIFTS} from './content.js';
export const KEY='fiyin-xmas-v3';
export const MAX=Object.fromEntries(LEVELS.filter(l=>l.max).map(l=>[l.id,l.max]));
export const TOTAL=Object.values(MAX).reduce((a,b)=>a+b,0);
export const RETRIES=1; // one rematch each for the race and the penalties
export const fresh=()=>({done:{},pts:{},tries:{},orn:[],date:null,said:[],opened:false,introSeen:false,best:null,sound:true});
const num=(v,a,b)=>Math.min(b,Math.max(a,Number(v)||0));
export function restore(raw){const s=fresh();let x;try{x=JSON.parse(raw)}catch{return s}if(!x||typeof x!=='object')return s;
  for(const k in MAX)if(x.pts?.[k]!=null)s.pts[k]=num(x.pts[k],0,MAX[k]);
  // a level only counts as done if every level before it is done too
  for(const l of LEVELS){if(!x.done?.[l.id])break;s.done[l.id]=true}
  for(const k of ['race','shoot'])if(x.tries?.[k])s.tries[k]=num(x.tries[k],0,99);
  if(Array.isArray(x.orn))s.orn=[...new Set(x.orn)].filter(i=>i>=0&&i<5);if(Array.isArray(x.said))s.said=x.said.filter(t=>typeof t==='string');
  if(Number.isInteger(x.date)&&x.date>=0)s.date=x.date;s.opened=!!x.opened;s.introSeen=!!x.introSeen;s.sound=x.sound!==false;s.best=Number(x.best)||null;return s}
export const total=s=>Object.values(s.pts).reduce((a,b)=>a+b,0);
export const current=s=>LEVELS.findIndex(l=>!s.done[l.id]);          // -1 when everything is finished
export const unlocked=(s,i)=>i===0||!!s.done[LEVELS[i-1].id];
export const giftFor=n=>[...GIFTS].reverse().find(g=>n>=g.min);
export const nextGift=n=>GIFTS.find(g=>g.min>n);
export function score(s,id,n){s.pts[id]=Math.max(s.pts[id]||0,num(Math.round(n),0,MAX[id]));return s.pts[id]}
export const finish=(s,id)=>{const i=LEVELS.findIndex(l=>l.id===id);if(!unlocked(s,i))return false;s.done[id]=true;return true};
export const canRetry=(s,id)=>(s.tries[id]||0)<=RETRIES&&!s.done.prize;
// Opening a chapter and earning new points are separate permissions.
export const canRecordScore=(s,id)=>Object.hasOwn(MAX,id)&&(!s.done[id]||(['race','shoot'].includes(id)&&(s.pts[id]||0)<MAX[id]&&canRetry(s,id)));
export const racePoints=(pos,gifts)=>[300,265,235,210,185,160,140,120][num(pos,1,8)-1]+Math.min(15,gifts)*10;
export const kickPoints=goals=>goals*60;
export const codePoints=wrong=>wrong.reduce((a,w)=>a+Math.max(20,50-w*15),0);
