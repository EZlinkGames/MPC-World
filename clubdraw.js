// ===== MPC World: drawing the Clubhouse, gear and pop-up stores =====
function drawGear(c,k,x,y,s=1){const g=GEAR[k];if(!g)return;c.save();c.translate(x,y);c.scale(s,s);c.lineJoin='round';c.lineCap='round';c.strokeStyle='#24304a';c.lineWidth=1.6;
 if(k==='sneakers'){c.fillStyle=g.col;c.beginPath();c.moveTo(-13,4);c.lineTo(-11,-8);c.lineTo(-3,-8);c.quadraticCurveTo(2,-2,12,0);c.quadraticCurveTo(15,2,14,6);c.lineTo(-13,6);c.closePath();c.fill();c.stroke();
  c.fillStyle='#fff';c.fillRect(-13,5,27,4);c.strokeRect(-13,5,27,4);c.strokeStyle='rgba(36,48,74,.5)';c.beginPath();c.moveTo(-21,-4);c.lineTo(-16,-4);c.moveTo(-22,1);c.lineTo(-17,1);c.stroke();}
 else if(k==='spring'){c.strokeStyle='#8a929c';c.lineWidth=2.5;c.beginPath();c.moveTo(0,12);for(let i=0;i<6;i++)c.lineTo(i%2?-7:7,10-i*2.6);c.lineTo(0,-3);c.stroke();
  c.strokeStyle='#24304a';c.lineWidth=1.6;c.fillStyle=g.col;c.beginPath();c.ellipse(1,-7,13,5,0,0,7);c.fill();c.stroke();}
 else if(k==='cape'){c.fillStyle=g.col;c.beginPath();c.moveTo(-6,-12);c.lineTo(6,-12);c.lineTo(13,12);c.quadraticCurveTo(0,7,-13,12);c.closePath();c.fill();c.stroke();E(c,0,-11,3,3,'#ffd23f');}
 else if(k==='tiny'){c.fillStyle=g.col;c.beginPath();c.ellipse(0,7,13,3.5,0,0,7);c.fill();c.stroke();c.fillRect(-7,-10,14,17);c.strokeRect(-7,-10,14,17);c.fillStyle='#ffd23f';c.fillRect(-7,1,14,3);}
 else if(k==='giant'){c.lineWidth=7;c.strokeStyle=g.col;c.beginPath();c.moveTo(-12,-6);c.quadraticCurveTo(0,4,12,-6);c.stroke();c.beginPath();c.moveTo(6,-2);c.lineTo(8,13);c.stroke();
  c.strokeStyle='#e8453c';c.lineWidth=2;c.beginPath();c.moveTo(4,6);c.lineTo(11,6);c.moveTo(5,10);c.lineTo(11,10);c.moveTo(-6,-4);c.lineTo(-6,2);c.stroke();}
 else if(k==='gloves'){c.fillStyle=g.col;c.beginPath();c.arc(2,-3,10,0,7);c.fill();c.stroke();c.beginPath();c.arc(-7,-1,4.5,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.fillRect(-6,6,14,6);c.strokeRect(-6,6,14,6);}
 else if(k==='helmet'){c.fillStyle=g.col;c.beginPath();c.arc(0,4,13,Math.PI,0);c.closePath();c.fill();c.stroke();c.strokeStyle='rgba(36,48,74,.45)';c.lineWidth=1;
  c.beginPath();c.moveTo(-12,-1);c.lineTo(12,-1);c.moveTo(-8,-6);c.lineTo(8,-6);c.moveTo(-4,4);c.lineTo(-4,-1);c.moveTo(5,4);c.lineTo(5,-1);c.moveTo(0,-1);c.lineTo(0,-6);c.stroke();
  c.strokeStyle='#24304a';c.lineWidth=1.5;c.beginPath();c.moveTo(-11,4);c.quadraticCurveTo(0,14,11,4);c.stroke();}
 else if(k==='lucky'){c.strokeStyle='#1f6e33';c.lineWidth=2.5;c.beginPath();c.moveTo(0,2);c.quadraticCurveTo(3,9,7,13);c.stroke();c.lineWidth=1.4;
  [[-5,-5],[5,-5],[-5,5],[5,5]].forEach(([a,b])=>{c.fillStyle=g.col;c.beginPath();c.arc(a*0.9,b*0.9-2,5.5,0,7);c.fill();c.stroke();});}
 c.restore();}

function bubble(x,y,t){c.font='14px "Trebuchet MS"';const w=Math.min(440,c.measureText(t).width+24);c.fillStyle='#fff';RR(c,x-w/2,y-30,w,28,12);c.fill();c.strokeStyle='#24304a';c.lineWidth=2;c.stroke();
 c.beginPath();c.moveTo(x-6,y-2);c.lineTo(x,y+8);c.lineTo(x+6,y-2);c.fill();c.fillStyle='#24304a';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y-16,w-16);}
function windowAt(x,y){c.fillStyle='#f4f6f8';c.fillRect(x-4,y-4,78,88);c.fillStyle='#5aa0e0';c.fillRect(x,y,70,80);c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.moveTo(x,y+50);c.lineTo(x+40,y);c.lineTo(x+60,y);c.lineTo(x,y+70);c.fill();c.fillStyle='#f4f6f8';c.fillRect(x+33,y,4,80);c.fillRect(x,y+38,70,4);}

function drawRoom(r){const w=r.x1-r.x0;c.fillStyle=r.wall;c.fillRect(r.x0,40,w,FL-40);
 c.fillStyle=r.iglo?'#bfe0f0':r.dark?'#2a2440':'#b88a5a';c.fillRect(r.x0,FL,w,VH-FL);c.fillStyle='rgba(0,0,0,.12)';for(let x=r.x0;x<r.x1;x+=60)c.fillRect(x,FL,2,VH-FL);c.fillRect(r.x0,FL,w,4);
 c.font='bold 16px Georgia';const tw=c.measureText(r.n).width+30;c.fillStyle=r.dark?'#ffd23f':'#24304a';RR(c,r.x0+w/2-tw/2,52,tw,28,10);c.fill();c.fillStyle=r.dark?'#24304a':'#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(r.n,r.x0+w/2,66);
 if(!r.dark&&!r.market)for(let x=r.x0+(r.bed!==undefined?115:40);x<r.x1-80;x+=r.bed!==undefined?400:170)windowAt(x,100);
 if(r.n==='Entrance'){c.fillStyle='#7a4e24';c.fillRect(30,FL-112,60,112);c.strokeStyle='#4a2a12';c.lineWidth=3;c.strokeRect(30,FL-112,60,112);E(c,80,FL-55,3.5,3.5,'#ffd23f');
  c.fillStyle='#2fa84f';RR(c,22,FL-140,76,22,8);c.fill();c.fillStyle='#fff';c.font='bold 12px "Trebuchet MS"';c.fillText('EXIT ▶ MAP',60,FL-129);
  c.fillStyle='#e8453c';c.fillRect(20,FL-4,80,6);c.fillStyle='#f4f6f8';c.fillRect(140,220,64,64);c.fillStyle='#24304a';c.fillRect(146,226,52,52);EMO(c,'🐧',172,250,34);c.fillStyle='#fff';c.font='bold 10px Georgia';c.fillText('MPC',172,272);}
 if(r.market){for(let x=r.x0;x<r.x1;x+=26){c.fillStyle=PCOL[(x/26|0)%5];c.beginPath();c.moveTo(x,100+Math.sin(x*0.02)*6);c.lineTo(x+26,100+Math.sin((x+26)*0.02)*6);c.lineTo(x+13,122+Math.sin((x+13)*0.02)*6);c.fill();}
  c.fillStyle='#24304a';c.font='bold 14px "Trebuchet MS"';c.fillText('🛍️ Pop-up stores: new gear after every level you clear!',r.x0+w/2,150);STALLS.forEach((s,i)=>drawStall(s,i));}
 if(r.n==='Cantine'){c.fillStyle='#8a6a48';c.fillRect(r.x0+30,FL-70,150,70);c.fillStyle='#d9c4a0';c.fillRect(r.x0+24,FL-76,162,8);
  c.fillStyle='#e8453c';RR(c,POWBAR_X-70,FL-150,140,28,10);c.fill();c.fillStyle='#fff';c.font='bold 13px "Trebuchet MS"';c.textAlign='center';c.textBaseline='middle';c.fillText('🎒 POWER BAR',POWBAR_X,FL-136);
  ['fire','star','boom'].forEach((k,i)=>drawPow(c,k,POWBAR_X-40+i*40,FL-104+Math.sin(F*0.08+i)*3,0.75));
  [[r.x0+60,'#6b7280'],[r.x0+110,'#a0522d'],[r.x0+155,'#6b7280']].forEach(([x,col])=>{E(c,x,FL-86,16,10,col);E(c,x,FL-94,13,4,'#f4e3b0',0,false);});
  c.fillStyle='#fff';RR(c,r.x0+30,180,150,86,8);c.fill();c.fillStyle='#24304a';c.font='bold 13px Georgia';c.fillText('MENU',r.x0+105,196);c.font='12px "Trebuchet MS"';['Fish soup','Herring','Ice cream 🍦'].forEach((t,i)=>c.fillText(t,r.x0+105,218+i*18));
  [r.x0+250,r.x0+360].forEach(x=>{c.fillStyle='#7a4e24';c.fillRect(x-40,FL-52,80,8);c.fillRect(x-34,FL-44,5,44);c.fillRect(x+29,FL-44,5,44);drawFish(c,x-14,FL-60,0.55);drawFish(c,x+16,FL-60,0.55);});}
 if(r.bed!==undefined)for(let j=0;j<5;j++){const bx=r.x0+22+j*54;c.fillStyle='#7a4e24';c.fillRect(bx,FL-104,5,104);c.fillRect(bx+41,FL-104,5,104);
  [0,1].forEach(lv=>{const idx=r.bed*10+j*2+lv,ro=ROSTER[idx],y=lv?FL-74:FL-26,ok=ro&&save.rescued.includes(ro.id);
   c.fillStyle='#fff';c.fillRect(bx+2,y-4,42,12);c.fillStyle=ok?PCOL[idx%5]:'#a8afb8';c.fillRect(bx+12,y-6,32,12);E(c,bx+9,y-3,6,4,'#fff');
   c.fillStyle=ok?'#24304a':'#6b7280';c.font='bold 8px "Trebuchet MS"';c.fillText(ro?(ok?(ro.short||ro.n):'?'):'',bx+23,y+15,44);});}
 if(r.n==='Checkroom'){c.fillStyle='#5a3418';c.fillRect(r.x0+20,180,w-40,6);for(let x=r.x0+40;x<r.x1-30;x+=34){c.fillStyle='#ccc';c.fillRect(x,186,3,10);c.fillStyle=PCOL[(x/34|0)%5];c.fillRect(x-6,196,15,50);}
  c.fillStyle='#e8453c';RR(c,r.x0+w/2-140,108,280,40,10);c.fill();c.fillStyle='#fff';c.font='bold 14px "Trebuchet MS"';c.fillText('🐮🚫 Koeguy attack? Hide in here!',r.x0+w/2,128);
  c.fillStyle='#8a6a48';c.fillRect(LOCKER_X-42,FL-150,84,150);c.strokeStyle='#4a2a12';c.lineWidth=3;c.strokeRect(LOCKER_X-42,FL-150,84,150);c.beginPath();c.moveTo(LOCKER_X,FL-150);c.lineTo(LOCKER_X,FL);c.stroke();
  c.fillStyle='#ffd23f';RR(c,LOCKER_X-36,FL-176,72,22,6);c.fill();c.fillStyle='#24304a';c.font='bold 12px "Trebuchet MS"';c.fillText('GEAR LOCKER',LOCKER_X,FL-165,66);
  (save.equip||[]).forEach((k,i)=>drawGear(c,k,LOCKER_X,FL-120+i*36,0.9));}
 if(r.n==='Performance Stage'){for(let k=0;k<3;k++){const lx=3470+k*150,g=c.createLinearGradient(lx,40,lx,FL);g.addColorStop(0,'rgba(255,240,160,.5)');g.addColorStop(1,'rgba(255,240,160,0)');c.fillStyle=g;c.beginPath();c.moveTo(lx-8,40);c.lineTo(lx+8,40);c.lineTo(lx+60*Math.sin(F*0.02+k),FL-30);c.lineTo(lx-60+60*Math.sin(F*0.02+k),FL-30);c.fill();}
  c.fillStyle='#6b3f2a';c.fillRect(3410,FL-30,420,30);c.fillStyle='#8a5a3a';c.fillRect(3410,FL-30,420,5);
  [[3380,3440],[3800,3860]].forEach(([a,b])=>{c.fillStyle='#b51f1f';c.fillRect(a,40,b-a,FL-40);c.fillStyle='rgba(0,0,0,.2)';for(let x=a+8;x<b;x+=14)c.fillRect(x,40,3,FL-40);});
  if(save.rescued.includes('fonjum')){drawChar(c,byId('fonjum'),DUO_X,FL-30,F,{s:1.5,walk:false});c.fillStyle='#ffd23f';c.font='bold 22px Georgia';['♪','♫','♪'].forEach((n,i)=>c.fillText(n,DUO_X-60+i*60,FL-150-((F*0.7+i*30)%50)));}
  else{c.fillStyle='#fff';c.font='bold 15px "Trebuchet MS"';c.fillText('Rescue Fonjum & Adelie at Koefort',DUO_X,FL-110);c.fillText('to start the show! 🎸🎤',DUO_X,FL-88);}}
 if(r.iglo){c.strokeStyle='rgba(140,180,255,.22)';c.lineWidth=1.5;for(let y=90;y<FL;y+=30){c.beginPath();c.moveTo(r.x0,y);c.lineTo(r.x1,y);c.stroke();for(let x=r.x0+((y/30)%2)*30;x<r.x1;x+=60){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+30);c.stroke();}}
  c.fillStyle='#5b636d';for(let k=0;k<5;k++)c.fillRect(r.x0+10+k*14,FL-80+k*16,40,6);c.fillStyle='#ffd23f';c.font='bold 12px "Trebuchet MS"';c.fillText('⬇ downstairs',r.x0+50,FL-96);
  ['#ff4fb0','#4fd8ff'].forEach((col,i)=>{c.strokeStyle=col;c.lineWidth=4;c.shadowColor=col;c.shadowBlur=14;c.beginPath();c.moveTo(r.x0+100,104+i*12);c.lineTo(r.x1-20,104+i*12);c.stroke();});c.shadowBlur=0;
  const dbx=r.x0+w/2;c.strokeStyle='#ccc';c.lineWidth=1;c.beginPath();c.moveTo(dbx,40);c.lineTo(dbx,150);c.stroke();E(c,dbx,168,18,18,'#c9d3dc');for(let k=0;k<6;k++){c.fillStyle=`hsl(${(k*60+F*4)%360},90%,70%)`;c.fillRect(dbx-14+k*5,156+(k%2)*8,4,4);}
  for(let k=0;k<12;k++){c.fillStyle=`hsla(${(k*45+F*3)%360},80%,60%,.45)`;c.fillRect(r.x0+120+k*40,FL+2,38,VH-FL);}
  c.fillStyle='#2a2440';c.fillRect(r.x1-150,FL-60,100,60);E(c,r.x1-125,FL-62,14,4,'#111');E(c,r.x1-75,FL-62,14,4,'#111');c.fillStyle='#ff4fb0';c.font='bold 12px "Trebuchet MS"';c.fillText('DJ',r.x1-100,FL-30);}
}
function drawStall(s,i){const x=s.x,top=FL-200,items=stock(i);
 c.fillStyle='#7a4e24';c.fillRect(x-96,top,6,200);c.fillRect(x+90,top,6,200);
 drawChar(c,byId(s.keeper),x,FL-40,F+i*30,{s:1.1,noShadow:1});
 for(let k=0;k<8;k++){c.fillStyle=k%2?'#fff':s.col;c.beginPath();c.moveTo(x-110+k*27.5,top);c.lineTo(x-110+(k+1)*27.5,top);c.lineTo(x-110+(k+1)*27.5,top+30);c.quadraticCurveTo(x-110+(k+0.5)*27.5,top+42,x-110+k*27.5,top+30);c.fill();}
 c.fillStyle=s.col;c.fillRect(x-90,FL-62,180,62);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(x-90,FL-62,180,6);
 items.forEach((k,j)=>drawGear(c,k,x-56+j*56,FL-74,1));
 c.fillStyle='#fff';RR(c,x-80,top-34,160,28,10);c.fill();c.strokeStyle=s.col;c.lineWidth=3;c.stroke();c.fillStyle='#24304a';c.font='bold 14px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText(s.n,x,top-20,150);
 c.fillStyle='#fff';c.font='bold 10px "Trebuchet MS"';c.fillText('POP-UP STORE',x,FL-30);
 if(CLUB.isNew){c.save();c.translate(x+82,top-30);c.rotate(0.3);c.fillStyle='#ffd23f';RR(c,-24,-11,48,22,8);c.fill();c.fillStyle='#e8453c';c.font='bold 12px "Trebuchet MS"';c.fillText('NEW!',0,0);c.restore();}}

function drawClub(){const cam=Math.round(CLUB.cam);c.fillStyle='#6b7480';c.fillRect(0,0,VW,VH);
 c.save();c.translate(-cam,0);
 for(const r of ROOMS)if(r.x1>cam-10&&r.x0<cam+VW+10)drawRoom(r);
 for(const r of ROOMS)if(r.x0>0&&r.x0>cam-20&&r.x0<cam+VW+20){c.fillStyle='#7d858f';c.fillRect(r.x0-8,40,16,FL-180);c.fillStyle='rgba(0,0,0,.18)';c.fillRect(r.x0+8,40,4,FL-180);}
 c.fillStyle='#5b636d';c.fillRect(cam,0,VW,40);c.fillStyle='#4a5159';for(let x=cam-(cam%80);x<cam+VW;x+=80)c.fillRect(x,30,40,10);
 for(const n of CLUB.npc){const x=npcX(n);if(x<cam-60||x>cam+VW+60)continue;const y=FL-(n.kind==='dance'?Math.abs(Math.sin(F*0.12+n.h))*10:0);
  drawChar(c,byId(n.id),x,y,F+n.h,{s:1,face:n.kind==='eat'?1:(Math.cos(F*0.01+n.h)>0?1:-1),walk:n.kind!=='eat'});}
 CLUB.pl.forEach(p=>{drawChar(c,charOf(p.slot),p.x,FL,F,{s:1.1*gearSize(),face:p.face,walk:p.walk});
  if(CLUB.pl.length>1){c.fillStyle=PCOL[p.slot];RR(c,p.x-13,FL-96,26,16,8);c.fill();c.fillStyle='#fff';c.font='bold 11px "Trebuchet MS"';c.textAlign='center';c.textBaseline='middle';c.fillText('P'+(p.slot+1),p.x,FL-88);}});
 const p1=CLUB.pl[0],t=p1&&CLUB.shop<0?target(p1):null;
 if(t&&!(CLUB.bub&&CLUB.bub.t>0)){const ty=t.type==='stall'?FL-250:t.type==='powshop'?FL-170:t.type==='locker'?FL-190:t.type==='duo'?FL-160:FL-80;c.fillStyle='#24304a';c.font='bold 12px "Trebuchet MS"';const tx=`▲ / A : ${t.lab}`,w=c.measureText(tx).width+18;RR(c,t.x-w/2,ty-12,w,22,10);c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(tx,t.x,ty-1);}
 if(CLUB.bub)bubble(CLUB.bub.x,CLUB.bub.y,CLUB.bub.text);
 c.restore();
 const room=(ROOMS.find(r=>p1&&p1.x>=r.x0&&p1.x<r.x1)||ROOMS[0]).n;
 c.fillStyle='rgba(255,255,255,.92)';RR(c,10,48,300,46,14);c.fill();c.fillStyle='#24304a';c.textAlign='left';c.textBaseline='middle';c.font='bold 15px Georgia';c.fillText('🏠 MPC Clubhouse · '+room,22,64,280);
 c.font='13px "Trebuchet MS"';c.fillText(`🐟 ${save.fish}   ·   Gear: ${(save.equip||[]).length}/${GEAR_MAX}`,22,84);(save.equip||[]).forEach((k,i)=>drawGear(c,k,200+i*32,82,0.7));
 c.fillStyle='rgba(36,48,74,.85)';RR(c,VW/2-330,VH-34,660,26,13);c.fill();c.fillStyle='#fff';c.textAlign='center';c.font='13px "Trebuchet MS"';
 c.fillText('← → walk (Shift / X to run)  ·  ▲ / Space / A : talk, shop, open  ·  Q / Esc / − or the EXIT door : back to the map',VW/2,VH-21,640);
 if(CLUB.shop>=0)drawShop();}

function drawPowShop(){const n=POWSHOP.length,col='#e8453c';c.fillStyle='rgba(20,30,50,.5)';c.fillRect(0,0,VW,VH);
 const w=700,h=400,x0=VW/2-w/2,y0=VH/2-h/2-6;
 c.fillStyle='#fffdf6';RR(c,x0,y0,w,h,18);c.fill();c.strokeStyle=col;c.lineWidth=5;c.stroke();c.fillStyle=col;RR(c,x0,y0,w,46,18);c.fill();c.fillRect(x0,y0+26,w,20);
 c.fillStyle='#fff';c.font='bold 22px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText('🎒 Power Bar · power-ups for your backpack',VW/2,y0+24);
 POWSHOP.forEach(([k,p],i)=>{const cx=x0+80+(i%5)*135,cy=y0+108+Math.floor(i/5)*118,sel=i===CLUB.sel;
  c.fillStyle=sel?'#fff3c4':'#f1f3f6';RR(c,cx-58,cy-44,116,104,14);c.fill();c.strokeStyle=sel?'#f5b81c':'#c9ced6';c.lineWidth=sel?4:2;c.stroke();
  drawPow(c,k,cx,cy-8+(sel?Math.sin(F*0.2)*3:0),1.3,true);
  c.fillStyle='#24304a';c.font='bold 12px "Trebuchet MS"';c.fillText(POW[k].n,cx,cy+28,108);
  c.fillStyle=save.fish>=p?'#24304a':'#e8453c';c.fillText(`${p} 🐟`,cx,cy+46);});
 const [k,p]=POWSHOP[CLUB.sel];c.fillStyle='#24304a';c.font='15px "Trebuchet MS"';c.fillText(POWDESC[k],VW/2,y0+302,w-30);
 c.font='bold 14px "Trebuchet MS"';c.fillStyle='#2e7fd6';c.fillText(`Space / A : buy for ${p} fish`,VW/2,y0+326);
 c.fillStyle='#24304a';c.font='13px "Trebuchet MS"';c.fillText(`Your fish: 🐟 ${save.fish}   ·   Backpack: ${save.items.length}/${BAG_MAX}`,VW/2,y0+350);
 save.items.forEach((it,i)=>drawPow(c,it,VW/2-(save.items.length-1)*13+i*26,y0+374,0.5,true));
 c.fillText('← → ▲ ▼ choose   ·   Q / Esc / − : close',VW/2,y0+392);
 if(CLUB.msgT>0){c.globalAlpha=Math.min(1,CLUB.msgT/20);c.font='bold 15px "Trebuchet MS"';const mw=c.measureText(CLUB.msg).width+30;c.fillStyle='#24304a';RR(c,VW/2-mw/2,y0-40,mw,30,15);c.fill();c.fillStyle='#fff';c.fillText(CLUB.msg,VW/2,y0-25);c.globalAlpha=1;}}
function drawShop(){if(CLUB.shop===4){drawPowShop();return;}const locker=CLUB.shop===3,list=shopList(),n=list.length,st=locker?{n:'Gear Locker',col:'#8a6a48'}:STALLS[CLUB.shop];
 c.fillStyle='rgba(20,30,50,.5)';c.fillRect(0,0,VW,VH);
 const sp=Math.min(150,(VW-60)/Math.max(n,1)),cw=sp-14,w=Math.max(600,n*sp+40),h=340,x0=VW/2-w/2,y0=VH/2-h/2-14;
 c.fillStyle='#fffdf6';RR(c,x0,y0,w,h,18);c.fill();c.strokeStyle=st.col;c.lineWidth=5;c.stroke();c.fillStyle=st.col;RR(c,x0,y0,w,46,18);c.fill();c.fillRect(x0,y0+26,w,20);
 c.fillStyle='#fff';c.font='bold 22px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText((locker?'🔒 ':'🛍️ ')+st.n+(locker?'':' · pop-up store'),VW/2,y0+24);
 c.fillStyle='#24304a';
 if(!n){c.font='15px "Trebuchet MS"';c.fillText('No gear yet. Buy some at the pop-up stores in the market!',VW/2,y0+150);}
 list.forEach((k,i)=>{const g=GEAR[k],cx=VW/2+(i-(n-1)/2)*sp,cy=y0+118,sel=i===CLUB.sel,own=save.gear.includes(k),on=save.equip.includes(k);
  c.fillStyle=sel?'#fff3c4':'#f1f3f6';RR(c,cx-cw/2,cy-50,cw,140,14);c.fill();c.strokeStyle=sel?'#f5b81c':'#c9ced6';c.lineWidth=sel?4:2;c.stroke();
  drawGear(c,k,cx,cy-8+(sel?Math.sin(F*0.2)*3:0),2);
  c.fillStyle='#24304a';c.font='bold 13px "Trebuchet MS"';c.fillText(g.n,cx,cy+40,cw-8);
  c.fillStyle=on?'#2fa84f':own?'#2e7fd6':save.fish>=g.p?'#24304a':'#e8453c';c.fillText(on?'✓ Wearing':own?'Owned':`${g.p} 🐟`,cx,cy+64,cw-8);});
 if(n){const k=list[CLUB.sel],g=GEAR[k],own=save.gear.includes(k),on=save.equip.includes(k);c.fillStyle='#24304a';c.font='15px "Trebuchet MS"';c.fillText(g.d,VW/2,y0+232,w-30);
  c.font='bold 14px "Trebuchet MS"';c.fillStyle='#2e7fd6';c.fillText(on?'Space / A : take it off':own?'Space / A : wear it':`Space / A : buy for ${g.p} fish`,VW/2,y0+256);}
 c.fillStyle='#24304a';c.font='13px "Trebuchet MS"';c.fillText(`Your fish: 🐟 ${save.fish}   ·   Wearing ${save.equip.length}/${GEAR_MAX}: ${save.equip.map(k=>GEAR[k].n).join(', ')||'nothing'}`,VW/2,y0+284,w-30);
 c.fillText('← → choose   ·   Q / Esc / − : close',VW/2,y0+308);
 if(CLUB.msgT>0){c.globalAlpha=Math.min(1,CLUB.msgT/20);c.font='bold 15px "Trebuchet MS"';const mw=c.measureText(CLUB.msg).width+30;c.fillStyle='#24304a';RR(c,VW/2-mw/2,y0-40,mw,30,15);c.fill();c.fillStyle='#fff';c.fillText(CLUB.msg,VW/2,y0-25);c.globalAlpha=1;}}

function drawMapExtra(){if(menu>=0)return;c.fillStyle='rgba(255,255,255,.92)';RR(c,12,122,170,58,14);c.fill();c.strokeStyle='#24304a';c.lineWidth=2;c.stroke();
 c.fillStyle='#24304a';c.font='bold 14px "Trebuchet MS"';c.textAlign='left';c.textBaseline='middle';c.fillText('🏠 Clubhouse (H / −)',22,138,152);
 const eq=save.equip||[];if(eq.length)eq.forEach((k,i)=>drawGear(c,k,34+i*34,162,0.8));else{c.font='11px "Trebuchet MS"';c.fillText('Pop-up stores & gear inside!',22,162,152);}}
