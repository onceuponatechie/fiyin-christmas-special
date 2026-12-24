export async function makeTicket(date){await document.fonts.ready;const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');
 const rect=(a,b,w,h,r,col)=>{x.fillStyle=col;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()};
 function text(t,a,b,size,col='#fff8ea',font='Nunito'){x.font='bold '+size+'px '+font+', sans-serif';x.fillStyle=col;x.fillText(t,a,b)}
 function wrap(t,a,b,width,size,line,col,font='Nunito'){x.font='bold '+size+'px '+font+', sans-serif';x.fillStyle=col;let row='';for(const w of t.split(' ')){let test=row+w+' ';if(x.measureText(test).width>width&&row){x.fillText(row.trim(),a,b);b+=line;row=w+' '}else row=test}x.fillText(row.trim(),a,b);return b+line}
 rect(0,0,1080,1350,0,'#f9d34b');rect(36,36,1008,1278,50,'#143e34');rect(72,72,936,270,36,'#e94249');
 text('FIYIN × ESSY',120,158,47);text('IT’S A DATE.',120,283,88,'#fff5de','Poppins');text('★',875,157,54,'#ffd34b');
 text(date.icon,120,445,70);let y=wrap(date.name,120,550,840,78,91,'#fff8ea','Poppins');y=wrap(date.desc,120,y+24,840,40,52,'#f9ead2');
 x.strokeStyle='#f9d34b';x.setLineDash([12,13]);x.lineWidth=4;x.beginPath();x.moveTo(110,1045);x.lineTo(970,1045);x.stroke();x.setLineDash([]);
 text('VALID WHENEVER WE’RE BOTH FREE.',120,1125,34,'#ffd34b');text('Send this to Essy. No excuses.',120,1190,38);text('CHRISTMAS 2026',120,1265,28,'#c8e7d2');
 return new Promise(resolve=>c.toBlob(resolve,'image/png'))}
export async function downloadTicket(date,share=false){const blob=await makeTicket(date);if(!blob)throw new Error('Could not create ticket');const file=new File([blob],'fiyin-and-essy-date.png',{type:'image/png'});if(share&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file],title:'It’s a date!'});return}catch(err){if(err.name==='AbortError')return}}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000)}
