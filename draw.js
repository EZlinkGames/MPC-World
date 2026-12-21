// ===== MPC World: drawing =====
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function emo(c,e,x,y,s){c.font=s+'px "Segoe UI Emoji","Apple Color Emoji",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(e,x,y);}

function bodyFill(c,ch,x,y,h){
 if(ch.c!=='rainbow') return ch.c;
 const g=c.createLinearGradient(x,y-h,x,y);
 ['#e74c3c','#f39c12','#f1c40f','#2ecc71','#3498db','#9b59b6'].forEach((col,i)=>g.addColorStop(i/5,col));
 return g;
}

// Draw a plushie standing at (x,y) = feet position
function drawPlush(c,ch,x,y,t,s=1,opt={}){
 c.save(); c.translate(x,y); c.scale(s,s);
 const bob=opt.still?0:Math.abs(Math.sin(t*0.18))*(opt.moving?3:0.8);
 const wave=opt.cheer?Math.sin(t*0.3)*0.6:0;
 c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(0,0,15,5,0,0,7); c.fill();
 c.translate(0,-bob);
 if(ch.cape){c.fillStyle=ch.cape;c.beginPath();c.moveTo(-12,-30);c.lineTo(12,-30);c.lineTo(16,-2);c.lineTo(-16,-2);c.fill();}
 if(ch.k==='blob'){
  c.fillStyle=bodyFill(c,ch,0,0,34); rr(c,-15,-34,30,32,13); c.fill();
  c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=1.5;c.stroke();
  if(ch.spots){c.fillStyle=ch.spots;[[-8,-24,4],[7,-12,5],[-4,-8,3]].forEach(p=>{c.beginPath();c.arc(p[0],p[1],p[2],0,7);c.fill();});}
  // stubby arms
  c.fillStyle=bodyFill(c,ch,0,0,34);
  c.beginPath();c.ellipse(-16,-16-wave*10,4,7,0.4+wave,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(16,-16-wave*10,4,7,-0.4-wave,0,7);c.fill();c.stroke();
  eyes(c,ch,-5,5,-24); c.fillStyle='rgba(255,120,140,.45)';c.beginPath();c.arc(-9,-18,2.5,0,7);c.arc(9,-18,2.5,0,7);c.fill();
  c.strokeStyle='#4a2a2a';c.lineWidth=1.4;c.beginPath();c.arc(0,-18,3,0.2,Math.PI-0.2);c.stroke();
  if(ch.navel){c.fillStyle='#8b5a2b';c.beginPath();c.arc(0,-11,2.6,0,7);c.fill();}
 } else {
  const owl=ch.k==='owl';
  c.fillStyle='#f0a030'; c.beginPath();c.ellipse(-6,-1,5,2.5,0,0,7);c.ellipse(6,-1,5,2.5,0,0,7);c.fill();
  c.fillStyle=bodyFill(c,ch,0,0,36);
  c.beginPath(); c.ellipse(0,-17,owl?16:14,17,0,0,7); c.fill();
  c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=1.5;c.stroke();
  if(owl){c.beginPath();c.moveTo(-13,-28);c.lineTo(-11,-38);c.lineTo(-5,-31);c.moveTo(13,-28);c.lineTo(11,-38);c.lineTo(5,-31);c.fill();}
  // flippers / wings
  c.fillStyle=bodyFill(c,ch,0,0,36);
  c.beginPath();c.ellipse(-15,-15-wave*10,4,10,0.35+wave,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(15,-15-wave*10,4,10,-0.35-wave,0,7);c.fill();c.stroke();
  c.fillStyle=owl?'rgba(255,240,215,.9)':'#fbfbf7'; c.beginPath();c.ellipse(0,-13,9,11,0,0,7);c.fill();
  if(owl){c.strokeStyle='rgba(150,90,40,.5)';c.lineWidth=1;for(let i=0;i<3;i++){c.beginPath();c.arc(0,-16+i*5,4,0.3,Math.PI-0.3);c.stroke();}}
  if(ch.dot){c.fillStyle='#d61f26';c.beginPath();c.arc(0,-14,4.5,0,7);c.fill();}
  eyes(c,ch,-5,5,owl?-24:-25,owl);
  c.fillStyle='#f6a21c';c.beginPath();c.moveTo(-3.5,-21);c.lineTo(3.5,-21);c.lineTo(0,owl?-16:-17);c.fill();
 }
 hat(c,ch,t);
 if(ch.item && !opt.noItem) emo(c,ch.item,ch.k==='blob'?0:13,ch.k==='blob'?-6:-6,ch.k==='blob'?13:12);
 c.restore();
 if(opt.label){c.font='bold 11px "Trebuchet MS",sans-serif';c.textAlign='center';c.textBaseline='alphabetic';
  const w=c.measureText(ch.n).width+10; c.fillStyle='rgba(255,255,255,.85)';rr(c,x-w/2,y+5,w,15,7);c.fill();
  c.fillStyle='#24304a';c.fillText(ch.n,x,y+16);}
}
function eyes(c,ch,lx,rx,y,owl){
 c.fillStyle='#fff';c.beginPath();c.arc(lx,y,owl?5:3.6,0,7);c.arc(rx,y,owl?5:3.6,0,7);c.fill();
 c.fillStyle='#111';c.beginPath();c.arc(lx+0.6,y+0.6,owl?2.6:2,0,7);c.arc(rx+0.6,y+0.6,owl?2.6:2,0,7);c.fill();
 if(ch.half){c.fillStyle='#22223a';c.fillRect(lx-4,y-4.5,8,4.5);c.fillRect(rx-4,y-4.5,8,4.5);}
}
function hat(c,ch,t){
 const top=ch.k==='blob'?-34:-33;
 if(ch.hat==='crown'){c.fillStyle='#f5c518';c.beginPath();c.moveTo(-8,top+2);c.lineTo(-8,top-6);c.lineTo(-4,top-2);c.lineTo(0,top-8);c.lineTo(4,top-2);c.lineTo(8,top-6);c.lineTo(8,top+2);c.fill();c.fillStyle='#d63a3a';c.beginPath();c.arc(0,top-1,1.6,0,7);c.fill();}
 else if(ch.hat==='santa'){c.fillStyle='#d62828';c.beginPath();c.moveTo(-10,top+3);c.quadraticCurveTo(0,top-14,13,top-6);c.lineTo(10,top+3);c.fill();c.fillStyle='#fff';c.fillRect(-11,top+1,22,4);c.beginPath();c.arc(13,top-6,3,0,7);c.fill();}
 else if(ch.hat==='phones'){c.strokeStyle='#222';c.lineWidth=3;c.beginPath();c.arc(0,top+12,14,Math.PI*1.1,Math.PI*1.9);c.stroke();c.fillStyle='#e23d6b';c.fillRect(-16,top+9,5,9);c.fillRect(11,top+9,5,9);}
 else if(ch.hat==='hair'){c.strokeStyle='#111';c.lineWidth=1.2;for(let i=0;i<6;i++){const hx=-6+i*2.4;c.beginPath();c.moveTo(hx,top+3);c.lineTo(hx+Math.sin(t*0.1+i)*0.8,top-6);c.stroke();}}
 else if(ch.hat==='horns'){c.fillStyle='#e8dcc0';c.beginPath();c.moveTo(-12,top+5);c.lineTo(-17,top-5);c.lineTo(-7,top+3);c.moveTo(12,top+5);c.lineTo(17,top-5);c.lineTo(7,top+3);c.fill();}
 else if(ch.hat){emo(c,ch.hat,0,top-1,14);}
}

// ---- Tiles ----
function drawRoom(c,room,key,t,extra){
 const R=ROOMS[key];
 c.fillStyle=R.floor;c.fillRect(0,0,COLS*T,ROWS*T);
 for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){
  const ch=R.map[y][x],px=x*T,py=y*T;
  // floor texture
  if(key==='garden'){ if((x*7+y*3)%5===0){c.fillStyle='rgba(60,120,40,.15)';c.fillRect(px+8,py+20,2,6);c.fillRect(px+26,py+8,2,6);} }
  else if(key==='hall'||key==='cantine'||key==='checkroom'){c.fillStyle=(x+y)%2?'rgba(0,0,0,.035)':'rgba(255,255,255,.2)';c.fillRect(px,py,T,T);}
  else if(key==='iglo'){c.strokeStyle='rgba(120,170,210,.25)';c.strokeRect(px+.5,py+.5,T-1,T-1);}
  else if(key==='bedroom'||key==='corridor'){c.fillStyle='rgba(120,90,60,.06)';if(x%2)c.fillRect(px,py,T,T);}
  tile(c,ch,px,py,x,y,key,t,extra);
 }
 if(key==='garden') drawHouse(c,t);
}
function tile(c,ch,px,py,x,y,key,t,extra){
 switch(ch){
 case '#': c.fillStyle=key==='stage'?'#5b2333':key==='checkroom'?'#7d6a55':'#9aa3ad';c.fillRect(px,py,T,T);
  c.fillStyle='rgba(255,255,255,.12)';c.fillRect(px,py,T,4);
  if(key==='hall'&&y===0&&x%4===2){c.fillStyle='#4a9be0';c.fillRect(px+8,py+8,24,22);c.fillStyle='#bfe2ff';c.fillRect(px+10,py+10,9,8);}break;
 case 'T': c.fillStyle='#3f7d3a';c.fillRect(px,py,T,T);c.fillStyle='#4f9a46';c.beginPath();c.arc(px+20,py+20,17,0,7);c.fill();c.fillStyle='#62b257';c.beginPath();c.arc(px+15,py+14,7,0,7);c.fill();break;
 case ',': c.fillStyle='#d9cdb5';c.fillRect(px,py,T,T);c.fillStyle='#c7b99c';c.fillRect(px+4+(y%2)*16,py+4,14,10);c.fillRect(px+20-(y%2)*16,py+22,14,12);break;
 case 'f': ['#ff7aa2','#ffd23f','#ff9f43'].forEach((col,i)=>{c.fillStyle='#3d8a35';c.fillRect(px+8+i*11,py+20,2,12);c.fillStyle=col;c.beginPath();c.arc(px+9+i*11,py+18,5,0,7);c.fill();});break;
 case 'O': c.strokeStyle='#5a4632';c.lineWidth=3;c.beginPath();c.moveTo(px+20,py+20);c.lineTo(px+8,py+38);c.moveTo(px+20,py+20);c.lineTo(px+32,py+38);c.stroke();
  c.fillStyle='#3b4a7a';c.save();c.translate(px+20,py+16);c.rotate(-0.6);c.fillRect(-16,-5,32,10);c.fillStyle='#ffd23f';c.fillRect(14,-6,4,12);c.restore();break;
 case 'D': case 'K':{ const isK=ch==='K';
  c.fillStyle=isK?(extra.locked?'#b02a2a':'#c0392b'):'#7a5a3a';c.fillRect(px,py,T,T);
  c.fillStyle='rgba(255,255,255,.18)';c.fillRect(px+4,py+4,T-8,T-8);
  if(isK){c.fillStyle='#fff';c.font='bold 10px sans-serif';c.textAlign='center';c.fillText(extra.locked?'🔒':'COAT',px+20,py+22);}break;}
 case 'p': c.fillStyle='#b5651d';rr(c,px+11,py+22,18,14,3);c.fill();c.fillStyle='#3c9a46';c.beginPath();c.arc(px+20,py+16,11,0,7);c.arc(px+12,py+20,7,0,7);c.arc(px+28,py+20,7,0,7);c.fill();break;
 case 'N': c.fillStyle='#2f5fa3';c.fillRect(px,py,T,T);c.fillStyle='#ffd23f';c.fillRect(px,py+3,T,2);c.fillRect(px,py+T-5,T,2);break;
 case 'S': case 'U': c.fillStyle='#6b7c8f';c.fillRect(px,py,T,T);c.fillStyle='#8fa1b5';for(let i=0;i<5;i++)c.fillRect(px+2,py+3+i*7,T-4,4);
  c.fillStyle='#fff';c.font='bold 9px sans-serif';c.textAlign='center';c.fillText(ch==='S'?'▼ IGLO':'▲ UP',px+20,py+38);break;
 case 'c': c.fillStyle='#8a5a3a';c.fillRect(px,py+6,T,T-6);c.fillStyle='#c98b5a';c.fillRect(px,py+4,T,8);
  emo(c,['🍟','🥤','🍰','🥨','🍕','🧁','🍩','🥐'][x%8],px+20,py+4,16);break;
 case 't': c.fillStyle='#d4a373';rr(c,px+2,py+2,T-4,T-4,5);c.fill();c.fillStyle='rgba(255,255,255,.25)';c.fillRect(px+2,py+2,T-4,4);if((x+y)%3===0)emo(c,'🍽️',px+20,py+20,16);break;
 case 'E': c.fillStyle='#c0c8d2';c.fillRect(px+2,py+0,T-4,T);c.fillStyle='#8892a0';c.fillRect(px+19,py+2,2,T-4);c.fillStyle='#24304a';c.font='bold 10px sans-serif';c.textAlign='center';c.fillText('LIFT '+extra.floor,px+20,py+12);break;
 case 'u': c.fillStyle='#4a7bbf';rr(c,px+1,py+8,T-2,28,6);c.fill();c.fillStyle='#6b9be0';rr(c,px+3,py+4,T-6,12,5);c.fill();break;
 case 'b': { const top=key==='bedroom'&&(y===2||y===7);
  c.fillStyle='#8b5e3c';c.fillRect(px+4,py,T-8,T);
  if(top){c.fillStyle='#fff';rr(c,px+8,py+4,T-16,12,4);c.fill();}
  c.fillStyle=['#5aa9e6','#ff7aa2','#7bd389','#ffd23f','#b28dff'][(x+y)%5];c.fillRect(px+6,top?py+18:py,T-12,top?22:30);
  if(!top&&extra.beds){const idx=(y===3?0:5)+[2,5,8,11,14].indexOf(x);const who=extra.beds[idx];
   c.fillStyle='#fff';rr(c,px+1,py+28,T-2,11,3);c.fill();c.fillStyle='#24304a';c.font='bold 7px sans-serif';c.textAlign='center';c.fillText(who?who.n.slice(0,9):'free bed',px+20,py+36);}
  break;}
 case 'w': c.fillStyle='#a0703f';c.fillRect(px+4,py,T-8,T);c.fillStyle='#7a5530';c.fillRect(px+19,py+2,2,T-4);break;
 case 'i': c.fillStyle='#bfe3f5';c.fillRect(px,py,T,T);c.strokeStyle='#e9f7ff';c.lineWidth=2;c.strokeRect(px+2,py+2+((x%2)*6),T-4,16);c.strokeRect(px+2,py+20,T-4,16);break;
 case 'j': c.fillStyle='#1f2b45';c.fillRect(px,py+6,T,T-6);c.fillStyle=`hsl(${(t*4+x*60)%360},80%,60%)`;c.fillRect(px+6,py+12,10,4);c.beginPath();c.arc(px+26,py+24,7,0,7);c.fill();break;
 case 'd': c.fillStyle=`hsl(${((x*37+y*61)+t*(extra.party?6:2))%360},75%,${extra.party?68:78}%)`;c.fillRect(px+1,py+1,T-2,T-2);break;
 case 'o': c.fillStyle='#e9f7ff';rr(c,px+8,py+2,24,36,6);c.fill();c.strokeStyle='#9fd3ef';c.stroke();break;
 case 'r': c.fillStyle='#6b4a2f';c.fillRect(px,py+4,T,3);
  c.fillStyle=['#c0392b','#2e86de','#27ae60','#8e44ad','#f39c12','#34495e'][(x*3+y)%6];c.beginPath();c.moveTo(px+8,py+7);c.lineTo(px+32,py+7);c.lineTo(px+35,py+36);c.lineTo(px+5,py+36);c.fill();break;
 case 'L': c.fillStyle='#555';c.fillRect(px+12,py+16,16,20);c.strokeStyle='#222';c.lineWidth=4;c.beginPath();c.moveTo(px+20,py+24);c.lineTo(px+(extra.locked?30:10),py+6);c.stroke();
  c.fillStyle='#e74c3c';c.beginPath();c.arc(px+(extra.locked?30:10),py+6,5,0,7);c.fill();break;
 case 's': c.fillStyle='#7a4a2a';c.fillRect(px,py,T,T);c.fillStyle='rgba(255,255,255,.06)';c.fillRect(px,py+(x%2)*20,T,2);
  if(y===1){c.fillStyle='#a3263a';c.fillRect(px,py-40+40,T,10);}break;
 case 'h': c.fillStyle='#b8233a';rr(c,px+4,py+6,T-8,30,6);c.fill();c.fillStyle='#d94a5e';rr(c,px+6,py+4,T-12,12,5);c.fill();break;
 case '1':case '2':case '3':case '4':case '5':{ c.fillStyle='#9aa3ad';c.fillRect(px,py,T,T);c.fillStyle='#8a5a3a';c.fillRect(px+4,py+2,T-8,T-2);
  c.fillStyle='#ffd23f';c.font='bold 13px sans-serif';c.textAlign='center';c.fillText((extra.floor-1)*5+ +ch,px+20,py+24);break;}
 }
}
function drawHouse(c,t){
 const x=4*T,y=2*T,w=12*T,h=4*T;
 c.fillStyle='rgba(0,0,0,.15)';c.fillRect(x+8,y+h-6,w,10);
 c.fillStyle='#8d949c';c.fillRect(x,y+18,w,h-18);
 c.fillStyle='#5b636d';c.beginPath();c.moveTo(x-12,y+22);c.lineTo(x+40,y-30);c.lineTo(x+w-40,y-30);c.lineTo(x+w+12,y+22);c.fill();
 c.fillStyle='#4a5059';for(let i=0;i<10;i++)c.fillRect(x+30+i*44,y-24+((i%2)*4),30,3);
 c.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<8;i++)c.fillRect(x,y+30+i*16,w,1);
 const win=(wx,wy)=>{c.fillStyle='#fff';c.fillRect(wx-3,wy-3,38,32);c.fillStyle='#2e7fd6';c.fillRect(wx,wy,32,26);
  c.fillStyle='#8fd0ff';c.fillRect(wx+3,wy+3,11,9);c.fillStyle='#fff';c.fillRect(wx+15,wy,2,26);c.fillRect(wx,wy+12,32,2);};
 [20,72,124,300,352,404].forEach(o=>win(x+o,y+34)); [20,72,124,300,352,404].forEach(o=>win(x+o,y+96));
 // door
 c.fillStyle='#2e5f9e';rr(c,9*T+3,5*T-34,T-6,34+T-4,8);c.fill();c.fillStyle='#ffd23f';c.beginPath();c.arc(9*T+30,5*T+4,2.5,0,7);c.fill();
 // logo sign
 c.fillStyle='#d63a3a';c.beginPath();c.arc(x+w/2,y+40,24,0,7);c.fill();c.strokeStyle='#ffd23f';c.lineWidth=3;c.stroke();
 drawPlush(c,{k:'peng',c:'#26304d'},x+w/2,y+58,0,0.75,{still:1});
 c.fillStyle='#fff';c.font='bold 11px "Trebuchet MS"';c.textAlign='center';c.fillText('MPC',x+w/2,y+24);
 c.fillStyle='#fff';rr(c,x+w/2-70,y+h-22,140,16,4);c.fill();c.fillStyle='#24304a';c.font='bold 10px "Trebuchet MS"';c.fillText('MAASTRICHTSE PENGUIN CLUB',x+w/2,y+h-11);
}
