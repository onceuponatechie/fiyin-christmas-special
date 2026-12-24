// Draws the shareable cards (date + gift) as real 1080x1920 images.
import * as A from './art.js';
const load=src=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=src});
export const artImage=(inner,vb='-160 -180 320 360',w=900,h=1012)=>load('data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">${inner}</svg>`));
const ART={goat:()=>A.goat({mood:'happy'}),f1:()=>A.f1('#fff','#dff3ff'),trophy:A.trophy,penguin:A.penguin,ginger:A.ginger,code:A.code,snowman:A.snowman,wish:()=>A.gift(A.C.red,A.C.redD,A.C.yel,A.C.yelD),surprise:()=>A.gift()};
const BOX={trophy:'-85 -80 170 160',code:'-90 -75 180 160',wish:'-80 -100 160 170',surprise:'-80 -100 160 170',ginger:'-95 -110 190 210',penguin:'-105 -115 210 225',snowman:'-135 -140 270 265',goat:'-115 -165 230 335',f1:'-170 -120 340 200'};
const cache={};
export async function drawCard({t,b,bg,dk,art,head,foot,stamp=null}){const key=JSON.stringify([t,b,bg,dk,art,head,foot,stamp]);if(cache[key])return cache[key];
  await Promise.all(['700 90px Fredoka','700 40px Round','800 40px Round'].map(f=>document.fonts.load(f).catch(()=>0)));
  const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d');
  x.fillStyle=bg;x.fillRect(0,0,1080,1920);
  // big flat rays behind the picture
  x.fillStyle=dk;x.save();x.beginPath();x.rect(0,0,1080,1920);x.clip();for(let i=0;i<14;i++){const a=i*Math.PI/7+.12;x.beginPath();x.moveTo(540,830);x.lineTo(540+Math.cos(a)*1600,830+Math.sin(a)*1600);x.lineTo(540+Math.cos(a+.22)*1600,830+Math.sin(a+.22)*1600);x.fill()}x.restore();
  x.fillStyle='#fff';for(let i=0;i<34;i++){const px=(i*397)%1080,py=(i*283)%1300,r=6+(i*7)%11;x.globalAlpha=.85;x.beginPath();x.arc(px,py,r,0,7);x.fill()}x.globalAlpha=1;
  x.fillStyle='#fff';x.beginPath();x.arc(540,830,390,0,7);x.fill();
  // snow floor + panel
  x.beginPath();x.moveTo(0,1180);x.bezierCurveTo(260,1090,420,1270,640,1200);x.bezierCurveTo(820,1140,960,1190,1080,1150);x.lineTo(1080,1920);x.lineTo(0,1920);x.fill();
  const [vx,vy,vw,vh]=BOX[art].split(' ').map(Number),k=Math.min(660/vw,700/vh),img=await artImage(ART[art](),BOX[art],vw*k|0,vh*k|0);
  x.drawImage(img,540-vw*k/2,1190-vh*k,vw*k,vh*k);
  x.textAlign='center';x.fillStyle='#fff';x.font='700 132px Fredoka';x.fillText(head,540,250);
  x.font='700 46px Round';x.fillText('fiyin + essy',540,130);
  if(stamp){x.save();x.translate(785,392);x.rotate(-.14);x.fillStyle='#fff3ac';x.strokeStyle='#17294d';x.lineWidth=8;x.beginPath();x.roundRect(-195,-55,390,110,18);x.fill();x.stroke();x.lineWidth=3;x.beginPath();x.roundRect(-183,-43,366,86,12);x.stroke();x.fillStyle='#17294d';x.font='800 48px Round';x.textBaseline='middle';x.fillText(stamp,0,0);x.restore()}
  const wrap=(t,y,size,lh,font,col,w)=>{x.font=`${font.split('|')[0]} ${size}px ${font.split('|')[1]}`;x.fillStyle=col;let row='',out=[];for(const word of t.split(' ')){if(x.measureText(row+word).width>w&&row){out.push(row.trim());row=''}row+=word+' '}out.push(row.trim());out.forEach((l,i)=>x.fillText(l,540,y+i*lh));return y+out.length*lh};
  let y=wrap(t,1350,92,98,'700|Fredoka','#17294d',920);y=wrap(b,y+4,47,63,'700|Round','#3c4b57',900);
  x.strokeStyle='#cfd8de';x.lineWidth=6;x.setLineDash([18,20]);x.beginPath();x.moveTo(90,1778);x.lineTo(990,1778);x.stroke();x.setLineDash([]);
  x.fillStyle=bg;for(const px of[0,1080]){x.beginPath();x.arc(px,1778,40,0,7);x.fill()}
  wrap(foot,1856,38,48,'800|Round','#17294d',960);
  const blob=await new Promise(r=>c.toBlob(r,'image/png'));return cache[key]={blob,url:URL.createObjectURL(blob)}}

let hosted=null;try{window.claude?.use?.('downloads').then(d=>hosted=d)}catch{}
const file=(blob,name)=>new File([blob],name,{type:'image/png'});
export const canShare=()=>{try{return !!navigator.canShare?.({files:[file(new Blob(['x'],{type:'image/png'}),'x.png')]})}catch{return false}};
// returns 'shared' | 'saved' | 'cancelled' | 'hold'
export async function share(card,name){try{await navigator.share({files:[file(card.blob,name)]});return 'shared'}catch(e){return e.name==='AbortError'?'cancelled':saveCard(card,name)}}
export async function saveCard(card,name){if(hosted){try{await hosted.save({filename:name,data:card.blob});return 'saved'}catch{return 'hold'}}
  if(window.claude)return 'hold';
  const a=document.createElement('a');a.href=card.url;a.download=name;document.body.append(a);a.click();a.remove();return 'saved'}
