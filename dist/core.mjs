export const STAGES=['Welcome','How we started','Grand Prix','Messi test','Dev side quest','Christmas tree','Gift reveal','Date ticket','Christmas letter'];
export const MAX={race:400,messi:250,dev:200,tree:100,stars:50};
export const blank=()=>({stage:0,high:0,scores:{race:0,messi:0,dev:0,tree:0,stars:0},completed:{},stars:[],ornaments:[],date:null,letter:false,devAnswers:[],quizAnswers:[],messiShots:[]});
export const total=s=>Object.values(s.scores).reduce((a,b)=>a+b,0);
export const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
export function restore(raw){const base=blank();try{const x=JSON.parse(raw);if(!x||typeof x!=='object')return base;const s={...base,...x,scores:{...base.scores,...x.scores},completed:{...base.completed,...x.completed}};for(const k in MAX)s.scores[k]=clamp(Number(s.scores[k])||0,0,MAX[k]);for(const k of ['stars','ornaments','devAnswers','quizAnswers','messiShots'])if(!Array.isArray(s[k]))s[k]=[];s.stage=clamp(Number(s.stage)||0,0,8);s.high=clamp(Number(s.high)||0,s.stage,8);return s}catch{return base}}
export function complete(s,k,score){if(!s.completed[k]){s.scores[k]=clamp(Math.round(score),0,MAX[k]);s.completed[k]=true}return s.scores[k]}
export function advance(s){if(s.stage===2&&!s.completed.race||s.stage===3&&!s.completed.messi||s.stage===4&&!s.completed.dev||s.stage===5&&!s.completed.tree)return false;s.stage=Math.min(8,s.stage+1);s.high=Math.max(s.high,s.stage);return true}
export function collectStar(s,i){if(![0,1,2].includes(i)||s.stars.includes(i)||s.stage>=6)return 0;s.stars.push(i);const before=s.scores.stars;s.scores.stars=s.stars.length===3?50:s.stars.length*15;return s.scores.stars-before}
export function collectOrnament(s,i){if(![0,1,2,3,4].includes(i)||s.ornaments.includes(i))return 0;s.ornaments.push(i);s.scores.tree=s.ornaments.length*20;if(s.ornaments.length===5)s.completed.tree=true;return 20}
export const racePoints=gifts=>100+clamp(gifts,0,15)*20;
export const messiPoints=(goals,quiz)=>clamp(goals,0,5)*30+quiz.reduce((a,b,i)=>a+(b?[35,35,30][i]:0),0);
export const developerPoints=answers=>answers.reduce((a,x,i)=>a+(x?[70,65,65][i]:40),0);
// Draft gift ladder, editable by Essy before sharing.
export const REWARDS=[{min:750,name:'Wristwatch',icon:'⌚',note:'Top tier unlocked.'},{min:400,name:'Monoposto',icon:'🏎️',note:'A little something for your racing obsession.'},{min:0,name:'A Christmas surprise',icon:'🎁',note:'A little something from me.'}];
export const rewardFor=points=>REWARDS.find(r=>points>=r.min);
