// The circuit: a closed loop of points turned into evenly spaced samples.
const P=[[-260,215],[-90,222],[90,218],[250,205],[338,160],[352,82],[300,28],[212,14],[158,-34],[196,-98],[300,-124],[356,-190],[318,-268],[214,-286],[96,-250],[30,-172],[-14,-78],[-92,-40],[-168,-84],[-206,-170],[-286,-214],[-364,-176],[-384,-84],[-352,8],[-392,96],[-356,180]];
const cr=(a,b,c,d,t)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);
export const HALF=8.5; // half the road width, in metres
export const STEP=2;
export function build(){const raw=[],n=P.length;for(let i=0;i<n;i++)for(let k=0;k<80;k++){const q=j=>P[(i+j+n)%n],t=k/80;raw.push([cr(q(-1)[0],q(0)[0],q(1)[0],q(2)[0],t),cr(q(-1)[1],q(0)[1],q(1)[1],q(2)[1],t)])}
  const acc=[0];for(let i=1;i<=raw.length;i++){const a=raw[i-1],b=raw[i%raw.length];acc.push(acc[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}
  const len=acc.at(-1),N=Math.round(len/STEP),ds=len/N,x=new Float32Array(N),z=new Float32Array(N),h=new Float32Array(N),k=new Float32Array(N);let j=0;
  for(let i=0;i<N;i++){const s=i*ds;while(acc[j+1]<s)j++;const f=(s-acc[j])/(acc[j+1]-acc[j]),a=raw[j],b=raw[(j+1)%raw.length];x[i]=a[0]+(b[0]-a[0])*f;z[i]=a[1]+(b[1]-a[1])*f}
  for(let i=0;i<N;i++){const a=(i+1)%N,b=(i-1+N)%N;h[i]=Math.atan2(x[a]-x[b],z[a]-z[b])}
  const kr=new Float32Array(N);for(let i=0;i<N;i++){let d=h[(i+1)%N]-h[(i-1+N)%N];d=Math.atan2(Math.sin(d),Math.cos(d));kr[i]=d/(2*ds)}
  for(let i=0;i<N;i++){let t=0;for(let q=-7;q<=7;q++)t+=kr[(i+q+N)%N];k[i]=t/15}   // + = turns left
  // fastest safe speed at every point, with braking worked out backwards
  const VMAX=88,GRIP=34,BRAKE=30,v=new Float32Array(N);for(let i=0;i<N;i++)v[i]=Math.min(VMAX,Math.sqrt(GRIP/Math.max(1e-4,Math.abs(k[i]))));for(let r=0;r<2;r++)for(let i=N-1;i>=0;i--){const nx=v[(i+1)%N];v[i]=Math.min(v[i],Math.sqrt(nx*nx+2*BRAKE*ds))}
  const wrap=s=>((s%len)+len)%len;
  const at=(s,o={})=>{const f=wrap(s)/ds,i=Math.floor(f)%N,b=(i+1)%N,t=f-Math.floor(f);let dh=h[b]-h[i];dh=Math.atan2(Math.sin(dh),Math.cos(dh));o.x=x[i]+(x[b]-x[i])*t;o.z=z[i]+(z[b]-z[i])*t;o.h=h[i]+dh*t;o.k=k[i]+(k[b]-k[i])*t;o.v=v[i]+(v[b]-v[i])*t;o.i=i;return o};
  // d = metres to the right of the centre line
  const pos=(s,d,o={})=>{at(s,o);o.x-=Math.cos(o.h)*d;o.z+=Math.sin(o.h)*d;return o};
  return{len,N,ds,x,z,h,k,v,at,pos,wrap}}
