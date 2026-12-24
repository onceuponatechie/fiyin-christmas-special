// Builds the 3D circuit, the scenery and the cars. Everything is made from simple shapes with baked colours.
import * as T from '../vendor/three.module.min.js';import {HALF} from './track.js';import {GRID} from './racesim.js';
const col=new T.Color();
export function merge(parts){const pos=[],nor=[],cs=[];for(const [g0,c,m] of parts){const g=g0.index?g0.toNonIndexed():g0;if(m)g.applyMatrix4(m);if(!g.attributes.normal)g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(n.getX(i),n.getY(i),n.getZ(i));col.set(typeof c==='function'?c(p.getX(i),p.getY(i),p.getZ(i),i):c);cs.push(col.r,col.g,col.b)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(cs,3));return g}
const M=(x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),typeof s==='number'?new T.Vector3(s,s,s):new T.Vector3(...s));
const box=(w,h,l)=>new T.BoxGeometry(w,h,l);
// box whose front (+z) end is scaled and shifted
const taper=(w,h,l,sx,sy,dy=0)=>{const g=box(w,h,l),p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getZ(i)>0){p.setX(i,p.getX(i)*sx);p.setY(i,p.getY(i)*sy+dy)}g.computeVertexNormals();return g};
const mat=()=>new T.MeshLambertMaterial({vertexColors:true});
export function label(text,bg,fg,w=512,h=128,size=78){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle=fg;x.font=`700 ${size}px Fredoka,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(text,w/2,h/2+4);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}

const NAVY=0x17294d,DARK=0x1d2742;
let wheelG=null;export const wheelReset=()=>{wheelG=null};
function wheel(){if(wheelG)return wheelG;const r=.37,w=.4;const t=new T.CylinderGeometry(r,r,w,18);t.rotateZ(Math.PI/2);const h=new T.CylinderGeometry(r*.62,r*.62,w+.02,14);h.rotateZ(Math.PI/2);const h2=new T.CylinderGeometry(r*.36,r*.36,w+.04,6);h2.rotateZ(Math.PI/2);return wheelG=merge([[t,0x20283c],[h,0xffc800],[h2,0x20283c]])}
export function car(c){const a=c.a,b=c.b,g=new T.Group(),P=[];const ad=new T.Color(a).multiplyScalar(.62).getHex();
  P.push([box(1.5,.07,3.5),DARK,M(0,.17,-.35)],[box(1.62,.05,2.2),b,M(0,.2,-.5)]);
  P.push([taper(.66,.46,1.9,.42,.42,-.1),a,M(0,.5,1.62)],[taper(.2,.05,1.7,.5,1,-.17),b,M(0,.74,1.6)]);              // nose
  P.push([box(.8,.52,1.5),a,M(0,.5,.05)],[box(.52,.1,.8),NAVY,M(0,.75,.22)]);                                           // tub
  for(const s of[-1,1]){P.push([taper(.5,.44,1.9,.94,1.12,.03),a,M(s*.6,.44,-.62)],[box(.05,.3,.36),NAVY,M(s*.6,.5,.33)],[taper(.34,.04,1.7,1,1),b,M(s*.6,.7,-.62)]);
    P.push([box(.05,.34,.62),a,M(s*1.0,.3,2.58)]);                                                                      // front end plates
    P.push([box(.06,.72,.66),a,M(s*.74,.82,-2.38)]);                                                                    // rear end plates
    P.push([box(.95,.05,.07),DARK,M(s*.62,.42,1.72)],[box(.9,.05,.07),DARK,M(s*.62,.42,-1.72)]);
    P.push([box(.2,.09,.06),NAVY,M(s*.52,.86,.62)])}
  P.push([box(2,.05,.36),b,M(0,.17,2.72)],[box(1.96,.05,.2),a,M(0,.27,2.5,-.35)],[box(1.9,.05,.16),b,M(0,.36,2.36,-.5)]);
  P.push([taper(.44,.3,2.2,1.05,2.1,.17),a,M(0,.62,-1.2)],[box(.05,.34,1.3),b,M(0,.92,-1.35)],[box(.3,.32,.4),b,M(0,.98,-.32)],[box(.2,.2,.05),NAVY,M(0,1,-.11)]);
  P.push([box(1.44,.06,.4),ad,M(0,.82,-2.4)],[box(.1,.5,.2),NAVY,M(0,.6,-2.3)],[box(.18,.14,.06),0xff2b2b,M(0,.38,-2.64)]);
  const halo=new T.TorusGeometry(.36,.05,6,14,Math.PI);halo.rotateX(Math.PI/2);P.push([halo,NAVY,M(0,1.02,.2,0,0,0)],[box(.06,.3,.06),NAVY,M(0,.88,.56,.35)],[box(.05,.05,.5),NAVY,M(-.36,1.0,-.02)],[box(.05,.05,.5),NAVY,M(.36,1.0,-.02)]);
  P.push([new T.SphereGeometry(.23,14,10),c.me?0xffc800:b,M(0,.98,.08)],[box(.36,.1,.12),NAVY,M(0,.99,.25)]);
  if(c.me){P.push([new T.ConeGeometry(.2,.42,10),0xff4b4b,M(0,1.3,.02,-.35)],[new T.SphereGeometry(.08,8,6),0xffffff,M(0,1.5,-.08)],[new T.TorusGeometry(.19,.05,6,12),0xffffff,M(0,1.15,.07,Math.PI/2)])}
  const body=new T.Mesh(merge(P),mat());g.add(body);
  const flap=new T.Mesh(box(1.42,.32,.05),new T.MeshLambertMaterial({map:null,color:b}));flap.position.set(0,1.04,-2.52);
  const plate=new T.Mesh(new T.PlaneGeometry(1.38,.31),new T.MeshBasicMaterial({map:label(c.me?'BATMAN':c.code,c.me?'#17294d':'#'+new T.Color(b).getHexString(),c.me?'#ffc800':(new T.Color(b).getHSL({}).l>.55?'#17294d':'#fff'),512,116,c.me?92:98)}));plate.position.set(0,0,-.032);plate.rotation.y=Math.PI;flap.add(plate);g.add(flap);
  const ws=[[-.86,1.72,0],[.86,1.72,0],[-.86,-1.72,1],[.86,-1.72,1]].map(([x,z,r])=>{const pv=new T.Group(),w=new T.Mesh(wheel(),mat());pv.position.set(x,.38,z);if(r)w.scale.set(1.2,1.06,1.06);pv.add(w);g.add(pv);return{pv,w}});
  const sh=new T.Mesh(new T.CircleGeometry(1,40),new T.MeshBasicMaterial({color:0x0d1730,transparent:true,opacity:.32,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.scale.set(1.25,2.9,1);sh.position.y=.04;g.add(sh);
  const fire=new T.Mesh(new T.ConeGeometry(.17,1.3,8),new T.MeshBasicMaterial({color:0xffc800}));fire.rotation.x=-Math.PI/2;fire.position.set(0,.5,-3.3);fire.visible=false;g.add(fire);
  g.scale.setScalar(1.12);return{g,flap,ws,fire,body}}

export function world(S,scene){const t=S.track,N=t.N,L=t.len;let seed=42;const rn=()=>(seed=seed*16807%2147483647)/2147483647;const anim=[];
  scene.background=new T.Color(0x4fc0ff);scene.fog=new T.Fog(0x9bdcff,190,620);
  scene.add(new T.HemisphereLight(0xffffff,0xa9cdf0,2.1));const sun=new T.DirectionalLight(0xfff2d8,2.3);sun.position.set(-120,200,90);scene.add(sun);
  const ground=new T.Mesh(new T.PlaneGeometry(3000,3000),new T.MeshLambertMaterial({color:0xeaf6ff}));ground.rotation.x=-Math.PI/2;ground.position.y=-.06;scene.add(ground);
  // flat ribbons that follow the road; colour can change along the way
  const ribbon=(d0,d1,y,c,y1=y)=>{const pos=new Float32Array(N*18),cs=new Float32Array(N*18);let n=0,q=0;const A={},B={};for(let i=0;i<N;i++){const cc=typeof c==='function'?c(i):c,f=typeof d0==='function';const e0=cc==null?0:f?d0(i):d0,e1=cc==null?0:f?d1(i):d1,g0=cc==null?0:f?d0(i+1):d0,g1=cc==null?0:f?d1(i+1):d1,yy=cc==null?-1:y,y2=cc==null?-1:y1;t.pos(i*t.ds,e0,A);const ax=A.x,az=A.z;t.pos(i*t.ds,e1,A);const bx=A.x,bz=A.z;t.pos((i+1)*t.ds,g0,B);const cx=B.x,cz=B.z;t.pos((i+1)*t.ds,g1,B);
      for(const v of[[ax,yy,az],[bx,y2,bz],[cx,yy,cz],[cx,yy,cz],[bx,y2,bz],[B.x,y2,B.z]]){pos[n++]=v[0];pos[n++]=v[1];pos[n++]=v[2];col.set(cc??0);cs[q++]=col.r;cs[q++]=col.g;cs[q++]=col.b}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(cs,3));const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));m.frustumCulled=false;scene.add(m);return m};
  const near=i=>{let m=0;for(let q=-10;q<=10;q+=5)m=Math.max(m,Math.abs(t.k[(i+q+N)%N]));return m>.0055};
  ribbon(-HALF-6.6,HALF+6.6,-.03,i=>(i>>2)%2?0xcfe9fb:0xdaf0ff);
  ribbon(-HALF,HALF,0,i=>(i>>3)%2?0x46557a:0x42517a);
  // darker rubber on the racing line, so you can see where to put the car
  const line=i=>{let a=0;for(let q=-14;q<=14;q++)a+=t.k[(i+q+N*2)%N];return Math.max(-4.4,Math.min(4.4,-a/29*175))};ribbon(i=>line(i)-1.5,i=>line(i)+1.5,.008,i=>(i>>3)%2?0x3a4870:0x384569);
  for(const s of[-1,1]){ribbon(s*(HALF-.45),s*(HALF-.12),.012,0xffffff);ribbon(s*HALF,s*(HALF+1.25),.02,i=>near(i)?((i>>1)%2?0xff4b4b:0xffffff):null);
    ribbon(s*(HALF+6.6),s*(HALF+6.62),0,i=>(i>>2)%2?0xff4b4b:0x3db8ff,.95);ribbon(s*(HALF+6.6),s*(HALF+7.1),.95,0xffffff)}
  // DRS boards painted on the road
  const place=(m,p,d,y,ry=0)=>{const o=t.pos(p+GRID,d,{});m.position.set(o.x,y,o.z);m.rotation.y=o.h+ry;scene.add(m);return m};
  const paint=(tx,p,w,l)=>{const g=new T.PlaneGeometry(w,l);g.rotateX(-Math.PI/2);g.rotateY(Math.PI);const m=new T.Mesh(g,new T.MeshBasicMaterial({map:tx,transparent:true}));return place(m,p,0,.03)};
  const road=(text)=>{const c=document.createElement('canvas');c.width=512;c.height=512;const x=c.getContext('2d');x.fillStyle='#fff';x.font='700 210px Fredoka,sans-serif';x.textAlign='center';x.setTransform(1,0,0,2,0,0);x.fillText(text,256,190,500);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;return tx};
  for(const z of S.zones)paint(road('DRS'),z[0]+6,9,16);
  {const c=document.createElement('canvas');c.width=256;c.height=48;const x=c.getContext('2d');for(let i=0;i<16;i++)for(let j=0;j<3;j++){x.fillStyle=(i+j)%2?'#17294d':'#fff';x.fillRect(i*16,j*16,16,16)}const tx=new T.CanvasTexture(c);tx.magFilter=T.NearestFilter;paint(tx,0,HALF*2,3.2)}
  for(let i=0;i<8;i++){const m=new T.Mesh(box(2.6,.02,.22),new T.MeshBasicMaterial({color:0xffffff}));place(m,-9-i*8.5+3.6,i%2?3.4:-3.4,.03)}
  // start gantry with lights
  const lamps=[];{const g=new T.Group();g.add(new T.Mesh(merge([[box(.7,8,.7),0xff4b4b,M(-HALF-2,4)],[box(.7,8,.7),0xff4b4b,M(HALF+2,4)],[box(HALF*2+5,2.4,.8),NAVY,M(0,8.2)]]),mat()));const bn=new T.Mesh(new T.PlaneGeometry(HALF*2+3,2),new T.MeshBasicMaterial({map:label('ESSY RACING  ·  CHRISTMAS GP','#17294d','#ffffff',1280,128,80)}));bn.position.set(0,8.2,-.42);bn.rotation.y=Math.PI;g.add(bn);
    for(let i=0;i<5;i++){const l=new T.Mesh(new T.SphereGeometry(.42,12,8),new T.MeshBasicMaterial({color:0x31405f}));l.position.set(2.6-i*1.3,6.5,-.3);g.add(l);lamps.push(l)}place(g,6,0,0)}
  // boards along the walls
  const words=[['GO FIYIN GO','#ffc800','#17294d'],['ESSY RACING','#ff4b4b','#fff'],['MERRY CHRISTMAS','#22b45d','#fff'],['BATMAN','#17294d','#ffc800'],['CHRISTMAS GP','#3db8ff','#17294d'],['ESSY IS CHEERING','#ff6fb5','#17294d'],['NUMBER 10','#fff','#17294d']].map(w=>new T.MeshBasicMaterial({map:label(w[0],w[1],w[2],768,128,84)}));
  for(let p=40,j=0;p<L-30;p+=62,j++){const o=t.at(p+GRID,{});const s=o.k>.004?1:o.k<-.004?-1:(j%2?1:-1);const m=new T.Mesh(new T.PlaneGeometry(11,1.85),words[j%words.length]);place(m,p,s*(HALF+6.4),1.05,Math.PI+s*.5)}
  // trees, kept clear of every part of the road
  const free=(x,z,r)=>{for(let i=0;i<N;i+=4){const dx=x-t.x[i],dz=z-t.z[i];if(dx*dx+dz*dz<r*r)return false}return true};
  const cone=(r,h)=>new T.ConeGeometry(r,h,8);const lampsC=[0xff4b4b,0xffc800,0x3db8ff,0xff6fb5];const tp=[[new T.CylinderGeometry(.5,.6,2,6),0x8a5630,M(0,1)],[cone(3.4,4.6),0x16894a,M(0,3.6)],[cone(2.7,4),0x22b45d,M(0,5.8)],[cone(1.9,3.4),0x4fd486,M(0,8)],[cone(.8,1.3),0xffffff,M(0,9.2)]];
  for(let i=0;i<16;i++){const lv=i%3,a=i*2.4,r=[3,2.35,1.6][lv],y=[2.2,4.5,6.9][lv];tp.push([new T.IcosahedronGeometry(.34,0),lampsC[i%4],M(Math.cos(a)*r,y,Math.sin(a)*r)])}
  const treeG=merge(tp),spots=[];for(let i=0;i<2600&&spots.length<430;i++){const p=rn()*L,s=rn()<.5?-1:1,d=s*(HALF+11+rn()*rn()*62),o=t.pos(p,d,{});if(free(o.x,o.z,HALF+10.5))spots.push([o.x,o.z])}
  const trees=new T.InstancedMesh(treeG,mat(),spots.length);spots.forEach(([x,z],i)=>trees.setMatrixAt(i,M(x,0,z,0,rn()*6,0,.75+rn()*.75)));trees.frustumCulled=false;scene.add(trees);
  // grandstands and crowd
  const seats=[];const stand=(p,s,len)=>{const g=new T.Group(),parts=[];for(let r=0;r<6;r++)parts.push([box(len,1.2,2),r%2?0x3db8ff:0x1b8fdc,M(0,.6+r*1.15,r*2)]);parts.push([box(len+1,.4,14),0xff4b4b,M(0,12.4,5)],[box(.5,12.4,.5),0xffffff,M(-len/2,6.2,11)],[box(.5,12.4,.5),0xffffff,M(len/2,6.2,11)],[box(.35,12.4,.35),0xffffff,M(-len/2,6.2,-1)],[box(.35,12.4,.35),0xffffff,M(len/2,6.2,-1)]);g.add(new T.Mesh(merge(parts),mat()));const o=t.pos(p+GRID,s*(HALF+11),{});g.position.set(o.x,0,o.z);g.rotation.y=o.h+(s>0?-Math.PI/2:Math.PI/2);scene.add(g);g.updateMatrixWorld();for(let r=0;r<6;r++)for(let x=-len/2+.8;x<len/2;x+=1.25)if(rn()<.86)seats.push(new T.Matrix4().multiplyMatrices(g.matrixWorld,M(x,1.75+r*1.15,r*2)))};
  stand(20,-1,60);stand(95,-1,60);stand(-70,1,46);stand(L*.46,1,40);
  const fan=new T.InstancedMesh(merge([[box(.7,.95,.5),0xffffff,M(0,0)]]),mat(),seats.length),head=new T.InstancedMesh(new T.IcosahedronGeometry(.33,1),new T.MeshLambertMaterial(),seats.length);const fc=[0xff4b4b,0xffc800,0x22b45d,0xff6fb5,0xffffff,0x7b4bff],sk=[0x8a5630,0x5c3820,0xc98754,0xa96a3b];const up=new T.Matrix4().makeTranslation(0,.78,0),tmp=new T.Matrix4();seats.forEach((m,i)=>{fan.setMatrixAt(i,m);fan.setColorAt(i,col.set(fc[rn()*6|0]));head.setMatrixAt(i,tmp.multiplyMatrices(m,up));head.setColorAt(i,col.set(sk[rn()*4|0]))});scene.add(fan,head);
  anim.push(tm=>{fan.position.y=head.position.y=Math.abs(Math.sin(tm*6))*.16});
  // giant candy canes, presents and snowmen
  const caneG=(()=>{const parts=[];for(let i=0;i<9;i++)parts.push([new T.CylinderGeometry(.8,.8,1.05,10),i%2?0xff4b4b:0xffffff,M(0,.5+i)]);for(let i=0;i<8;i++){const a=(i+.5)/8*Math.PI;parts.push([new T.CylinderGeometry(.8,.8,1.12,10),i%2?0xffffff:0xff4b4b,M(2.2-Math.cos(a)*2.2,9+Math.sin(a)*2.2,0,0,0,-a)])}return merge(parts)})();
  for(let p=130;p<L;p+=235)for(const s of[-1,1]){const o=t.pos(p+GRID,s*(HALF+9.5),{});if(free(o.x,o.z,HALF+8)){const m=new T.Mesh(caneG,mat());place(m,p,s*(HALF+9.5),0,s>0?0:Math.PI)}}
  const giftG=(a,b)=>merge([[box(6,5,6),a,M(0,2.5)],[box(6.5,1.4,6.5),a,M(0,5.4)],[box(1.3,6.24,6.6),b,M(0,3.05)],[box(6.6,6.24,1.3),b,M(0,3.05)],[new T.TorusGeometry(1.1,.38,6,12),b,M(1.1,7,0,0,0,.5)],[new T.TorusGeometry(1.1,.38,6,12),b,M(-1.1,7,0,0,0,-.5)]]);
  const gg=[giftG(0xff4b4b,0xffc800),giftG(0x7b4bff,0xffffff),giftG(0xffc800,0xff4b4b),giftG(0xff6fb5,0xffffff)];for(let i=0,c=0;i<200&&c<26;i++){const p=rn()*L,s=rn()<.5?-1:1,d=s*(HALF+13+rn()*10),o=t.pos(p+GRID,d,{});if(!free(o.x,o.z,HALF+12))continue;const m=new T.Mesh(gg[c++%4],mat());place(m,p,d,0,rn());m.scale.setScalar(.6+rn()*.6)}
  const sn=merge([[new T.SphereGeometry(1.7,14,10),0xffffff,M(0,1.4)],[new T.SphereGeometry(1.2,14,10),0xffffff,M(0,3.6)],[new T.CylinderGeometry(.85,.85,1.3,12),NAVY,M(0,5.2)],[new T.CylinderGeometry(1.4,1.4,.18,12),NAVY,M(0,4.6)],[new T.TorusGeometry(1.05,.28,6,14),0xff4b4b,M(0,2.75,0,Math.PI/2)],[new T.ConeGeometry(.18,1,6),0xff8a1f,M(0,3.6,1.5,Math.PI/2)],[new T.SphereGeometry(.15,6,5),NAVY,M(-.42,3.9,1.08)],[new T.SphereGeometry(.15,6,5),NAVY,M(.42,3.9,1.08)]]);
  for(let i=0,c=0;i<200&&c<22;i++){const p=rn()*L,s=rn()<.5?-1:1,o=t.pos(p+GRID,s*(HALF+9.5),{});if(!free(o.x,o.z,HALF+8.5))continue;c++;place(new T.Mesh(sn,mat()),p,s*(HALF+9.5),0,s>0?Math.PI/2+.7:-Math.PI/2-.7)}
  // hills and bauble balloons
  const hills=[];for(let i=0;i<34;i++){const a=i/34*6.283,r=560+rn()*90;hills.push([new T.SphereGeometry(1,16,8),i%3?0xf7fcff:0xcdeafd,M(Math.cos(a)*r*1.12,-20,Math.sin(a)*r,0,0,0,[90+rn()*70,60+rn()*70,90+rn()*60])])}const hm=new T.Mesh(merge(hills),new T.MeshLambertMaterial({vertexColors:true,fog:false}));scene.add(hm);
  [[0xff4b4b,-120,70,-300],[0xffc800,140,86,120],[0x7b4bff,-300,78,40],[0x22b45d,430,82,-60],[0xff6fb5,80,74,-420],[0xff8a1f,120,64,330]].forEach(([c,x,y,z],i)=>{const m=new T.Mesh(merge([[new T.SphereGeometry(15,20,14),(a,b)=>Math.abs(b)<3.4?0xffffff:c],[new T.CylinderGeometry(3,3,4,10),0xffc800,M(0,16.5)],[box(6,4,6),0x8a5630,M(0,-24)],[box(.3,10,.3),NAVY,M(2.5,-18)],[box(.3,10,.3),NAVY,M(-2.5,-18)]]),new T.MeshLambertMaterial({vertexColors:true,fog:false}));m.position.set(x,y,z);scene.add(m);anim.push(tm=>{m.position.y=y+Math.sin(tm*.5+i)*4;m.rotation.y=tm*.15})});
  // clouds
  const cl=[];for(let i=0;i<16;i++){const a=rn()*6.283,r=300+rn()*260,x=Math.cos(a)*r,z=Math.sin(a)*r,y=120+rn()*60;for(let j=0;j<4;j++)cl.push([new T.SphereGeometry(12+rn()*10,10,7),0xffffff,M(x+j*15-22,y+rn()*5,z,0,0,0,[1.3,.62,1])])}scene.add(new T.Mesh(merge(cl),new T.MeshBasicMaterial({vertexColors:true,fog:false})));
  // things to pick up
  const pg=merge([[box(1.3,1.1,1.3),0xff4b4b,M(0,.55)],[box(1.42,.34,1.42),0xff4b4b,M(0,1.18)],[box(.32,1.4,1.46),0xffc800,M(0,.72)],[box(1.46,1.4,.32),0xffc800,M(0,.72)],[new T.TorusGeometry(.26,.1,5,10),0xffc800,M(.27,1.6,0,0,0,.4)],[new T.TorusGeometry(.26,.1,5,10),0xffc800,M(-.27,1.6,0,0,0,-.4)]]);
  const picks=S.items.map(i=>{const m=new T.Mesh(i.t==='gift'?pg:caneG,mat());const o=t.pos(i.p+GRID,i.d,{});m.position.set(o.x,.25,o.z);const s=i.t==='gift'?1.05:.27;m.scale.setScalar(s);m.visible=false;scene.add(m);return m});
  // falling snow, wrapped around the camera
  const sp=new Float32Array(420*3);for(let i=0;i<420;i++){sp[i*3]=rn()*80;sp[i*3+1]=rn()*34;sp[i*3+2]=rn()*80}const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(sp,3));const dot=document.createElement('canvas');dot.width=dot.height=32;const dx=dot.getContext('2d');dx.fillStyle='#fff';dx.beginPath();dx.arc(16,16,15,0,7);dx.fill();const snow=new T.Points(sg,new T.PointsMaterial({size:.3,map:new T.CanvasTexture(dot),transparent:true,depthWrite:false,opacity:.95}));snow.frustumCulled=false;scene.add(snow);
  const wrap=(v,m)=>((v%m)+m)%m;const drift=(cam,tm)=>{for(let i=0;i<420;i++){const x=(i*37.7)%80,y=(i*13.3)%34,z=(i*61.3)%80;sp[i*3]=cam.x-40+wrap(x-cam.x+Math.sin(tm+i)*.8,80);sp[i*3+1]=wrap(y-tm*(3+i%3),34);sp[i*3+2]=cam.z-40+wrap(z-cam.z,80);if(Math.hypot(sp[i*3]-cam.x,sp[i*3+2]-cam.z)<9)sp[i*3+1]=-9}sg.attributes.position.needsUpdate=true};
  return{lamps,picks,tick(tm,cam){anim.forEach(f=>f(tm));drift(cam,tm)}}}
