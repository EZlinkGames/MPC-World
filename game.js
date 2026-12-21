// ===== MPC World: game =====
const cv=document.getElementById('game'),c=cv.getContext('2d');
const $=id=>document.getElementById(id);
let S=null, frame=0, keys={}, AC=null, muted=false;

// ---------- sound ----------
function snd(f,d=0.12,type='square',v=0.05,when=0){ if(muted)return; try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();
 const o=AC.createOscillator(),g=AC.createGain(),t0=AC.currentTime+when;o.type=type;o.frequency.setValueAtTime(f,t0);
 g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);o.connect(g).connect(AC.destination);o.start(t0);o.stop(t0+d+0.02);}catch(e){} }
const SFX={talk:()=>snd(660,0.05,'square',0.03),pick:()=>{snd(880,0.08);snd(1320,0.12,'square',0.05,0.08);},door:()=>snd(220,0.1,'triangle',0.06),
 siren:()=>{for(let i=0;i<6;i++){snd(880,0.18,'sawtooth',0.04,i*0.36);snd(620,0.18,'sawtooth',0.04,i*0.36+0.18);}},
 bonk:()=>{snd(90,0.25,'sine',0.25);snd(60,0.3,'triangle',0.15,0.02);},hurt:()=>snd(160,0.25,'sawtooth',0.08),
 lift:()=>{snd(523,0.1,'sine',0.08);snd(784,0.15,'sine',0.08,0.1);},clear:()=>[523,659,784,1047].forEach((f,i)=>snd(f,0.2,'triangle',0.07,i*0.12))};
function playShow(){ // Adelie & Fonjum's song
 const mel=[659,784,880,784,659,587,523,587,659,659,587,523,587,659,784,880,988,880,784,659,698,784,880,1047],bass=[131,131,165,165,175,175,196,196];
 mel.forEach((f,i)=>{snd(f,0.32,'triangle',0.07,1+i*0.42);}); for(let r=0;r<2;r++)bass.forEach((f,i)=>snd(f,0.6,'sine',0.12,1+(r*8+i)*0.63));
 for(let i=0;i<24;i++)snd(i%2?2400:70,0.06,i%2?'square':'sine',i%2?0.015:0.18,1+i*0.42);
}

// ---------- helpers ----------
const mapOf=k=>ROOMS[k].map;
function tileAt(k,x,y){const tx=Math.floor(x/T),ty=Math.floor(y/T);if(tx<0||ty<0||tx>=COLS||ty>=ROWS)return '#';return mapOf(k)[ty][tx];}
function blocked(k,x,y){for(const[dx,dy]of[[-10,-10],[10,-10],[-10,0],[10,0]]){if(SOLID.has(tileAt(k,x+dx,y+dy)))return true;}return false;}
function move(o,k,dx,dy){let m=false;if(dx&&!blocked(k,o.x+dx,o.y)){o.x+=dx;m=true;}if(dy&&!blocked(k,o.x,o.y+dy)){o.y+=dy;m=true;}
 else if(dy&&Math.abs(dx)<0.5){for(const s of[-1,1])for(let off=2;off<=14;off+=2)if(!blocked(k,o.x+s*off,o.y+dy)){if(!blocked(k,o.x+s*1.5,o.y)){o.x+=s*1.5;return true;}}}
 return m;}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function freeTiles(k){const out=[],ex=ROOMS[k].exits;for(let y=1;y<ROWS-1;y++)for(let x=1;x<COLS-1;x++){
 if(!'.dsN,'.includes(mapOf(k)[y][x]))continue;if(ex.some(e=>Math.abs(e[0]-x)+Math.abs(e[1]-y)<3))continue;
 if(k==='corridor'&&y<2)continue; if(k==='stage'&&y<4&&x>6&&x<14)continue; out.push([x,y]);}return out;}
function place(n,k){const f=freeTiles(k),p=f[Math.floor(Math.random()*f.length)];n.room=k;n.x=(p[0]+0.5)*T;n.y=(p[1]+0.8)*T;n.tx=n.x;n.ty=n.y;n.wait=Math.random()*120;}
function npcBy(name){return S.npcs.find(n=>n.ch.n===name);}
function toast(t,ms=2600){const el=$('toast');el.textContent=t;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),ms);}

// ---------- setup ----------
function start(pi){
 const me=MPC[pi];
 S={me,p:{x:10*T,y:11*T,face:1,moving:false,inv:0},room:'garden',floor:1,bed:1,hearts:3,
  npcs:MPC.filter(m=>m!==me).map(ch=>({ch})),dialog:[],items:{},Q:{started:false,done:{},invited:new Set(),show:0},
  A:{on:false},entry:{x:10*T,y:11*T},nextAttack:Infinity,show:null,party:false};
 homeAll();
 S.pickups=[{id:'vlaai',room:'cantine',x:12*T,y:10.6*T,e:'🍰',name:'a slice of Limburgse vlaai'},
  {id:'ice',room:'iglo',x:16.5*T,y:2.6*T,e:'🧊',name:'a bucket of ice cubes'},
  {id:'bulb',room:'bedroom',bed:12,x:16.5*T,y:10.6*T,e:'💡',name:'the spare spotlight bulb'}];
 $('select').classList.add('hide');$('hud').classList.remove('hide');
 say(null,`Welcome to MPC World, ${me.n}! This is the clubhouse of the Maastrichtse Penguin Club.`,
  null,'Walk with WASD or the arrow keys. Press E or Space to talk. Press B to open the Clubhouse Book.',
  'Adelie',"Psst, come find me on the Performance Stage! Go in through the front door and walk straight up through the hall.");
 if(me.n==='Adelie')S.dialog[2]={who:'Fonjum',text:"Adelie! Come to the Performance Stage, we have a problem with the show!"};
 hud();
}
function homeAll(){S.npcs.forEach(n=>{const f=FIXED[n.ch.n];if(f){n.room=f[0];n.x=f[1]*T;n.y=f[2]*T;n.tx=n.x;n.ty=n.y;n.fixed=1;}
 else if(n.ch.star){n.room='stage';const s=STAGE_SPOT[n.ch.n];n.x=s[0]*T;n.y=s[1]*T;n.tx=n.x;n.ty=n.y;n.fixed=1;}
 else{place(n,n.ch.home);n.fixed=0;}});}

// ---------- dialog ----------
function say(...a){for(let i=0;i<a.length;i+=2)S.dialog.push({who:a[i],text:a[i+1]});showDialog();}
function showDialog(){const d=S.dialog[0],box=$('dialog');if(!d){box.classList.add('hide');return;}
 box.classList.remove('hide');$('dwho').textContent=d.who||'MPC World';$('dtext').textContent=d.text;
 const pc=$('dface'),x=pc.getContext('2d');x.clearRect(0,0,70,70);const ch=d.who==='Koeguy'?KOEGUY:MPC.find(m=>m.n===d.who);
 if(ch)drawPlush(x,ch,35,62,frame,1.3,{still:1});else emo(x,'🐧',35,35,40);SFX.talk();}
function advance(){S.dialog.shift();if(S.dialog.length===0&&S.after){const f=S.after;S.after=null;f();}showDialog();}

// ---------- quest ----------
const giverOf={tray:'Mac',mic:'Artis'};
const leadName=()=>S.me.n==='Adelie'?'Fonjum':'Adelie';
function ready(){const q=S.Q;return q.done.tray&&q.done.mic&&q.done.bulb&&q.invited.size>=10;}
function gotItem(id,label){S.Q.done[id]=true;SFX.pick();toast('Got '+label+'!');
 if(!S.Q.firstAttack){S.Q.firstAttack=true;S.nextAttack=frame+200;} hud();}
function talk(n){
 const ch=n.ch,q=S.Q,nm=ch.n;n.face=Math.sign(S.p.x-n.x)||1;
 if(S.A.on){ if(ch.guard&&S.room==='checkroom'){say(nm,"Everyone's inside! Pulling the lever... DOOR LOCKED!");lockDown();return;}
  say(nm,S.room==='checkroom'?"Shh! Pull the lever by the door so Koeguy can't get in!":"KOEGUY IS ATTACKING! Run to the checkroom! It's the red COAT door in the main hall!");return;}
 if(nm===leadName()){
  if(!q.started){q.started=true;say(nm,ch.line,nm,`${nm==='Adelie'?'Fonjum':'Adelie'} and I have the big MPC Show tonight, but we're not ready!`,
   nm,'We need: 🎤 a microphone, 💡 a spotlight bulb, 🍱 a snack tray for the audience, and 👥 an audience: invite 10 MPC\'ers by talking to them!',
   nm,'Artis always has a spare microphone. Mac runs the cantine. And Celeste sees everything through that telescope in the garden...');hud();return;}
  if(q.show&&!S.show){say(nm,'That was amazing! Want to hear it again? Take a seat!');S.after=startShow;return;}
  if(ready()){say(nm,"You did it! Everything's ready... and look at that crowd!",nm,'Everyone take a seat. It\'s SHOWTIME!');S.after=startShow;return;}
  const m=[];if(!q.done.mic)m.push('🎤 microphone');if(!q.done.bulb)m.push('💡 spotlight bulb');if(!q.done.tray)m.push('🍱 snack tray');if(q.invited.size<10)m.push(`👥 ${10-q.invited.size} more MPC'ers`);
  say(nm,'Still missing: '+m.join(', ')+'.');return;}
 if(ch.star){say(nm,q.started?"Help "+leadName()+" get the show ready! I'm warming up my voice. Mi-mi-miiii!":ch.line);return;}
 if(q.started&&nm==='Mac'&&!q.done.tray){ if(S.items.ice){delete S.items.ice;say(nm,'Ice cubes from the Iglo Club! Now the lemonade is cold. Here, one snack tray with frikandellen, fries and lemonade for the audience!');gotItem('tray','the snack tray 🍱');}
  else say(nm,"A snack tray for the show? Sure! But the lemonade is warm. Bring me ice cubes from the Underground Iglo Club."); return;}
 if(q.started&&nm==='Artis'&&!q.done.mic){ if(S.items.vlaai){delete S.items.vlaai;say(nm,'Is that vlaai? Come on down! Deal: here is my spare microphone. 🎤');gotItem('mic','the microphone 🎤');}
  else say(nm,"My spare microphone? I'll swap it... for a slice of Limburgse vlaai! The cantine has some on a table."); return;}
 if(q.started&&nm==='Celeste'&&!q.done.bulb){say(nm,"I pointed my telescope at the clubhouse windows... I saw a spotlight bulb glowing in Bedroom 12! Take the lift in the Bedroom Wing to floor 3.");return;}
 if(q.started&&!q.show&&!q.invited.has(nm)&&q.invited.size<10){q.invited.add(nm);say(nm,ch.line,nm,`The MPC Show? I'll be there! (${q.invited.size}/10 invited)`);hud();return;}
 if(ch.guard){say(nm,ch.line,nm,'There\'s room for every MPC\'er between the coats. Koeguy has never got through that door.');return;}
 if(nm==='Nono'){say(nm,ch.line,nm,'Bedrooms are in the east wing: 25 rooms with 10 beds each. The cantine is west, the stage is north, and the stairs go down to the Iglo Club.');return;}
 say(nm,ch.line);
}
function interactTile(){
 const p=S.p,k=S.room;
 for(const[dx,dy]of[[0,-20],[S.p.face*24,-8],[0,8],[-S.p.face*24,-8],[0,-44]]){
  const x=p.x+dx,y=p.y+dy,t=tileAt(k,x,y),tx=Math.floor(x/T),ty=Math.floor(y/T);
  if(t==='E'){S.floor=S.floor%5+1;SFX.lift();toast(`Lift: floor ${S.floor} (Bedrooms ${(S.floor-1)*5+1}–${S.floor*5})`);return true;}
  if(t==='L'){if(S.A.on&&S.A.phase==='run')lockDown();else say(null,S.A.on?'The door is already locked tight.':'The emergency lever. Only for when Koeguy attacks!');return true;}
  if(t==='O'){say(null,'You look through Celeste\'s telescope. You see the stars over the Sint Servaas... and a tiny cow-shaped cloud. Hmm.');return true;}
  if(t==='j'){S.party=!S.party;say('Seahorse',S.party?'PARTY MODE! 🪩':'Chill mode. Nice and smooth.');return true;}
  if(t==='b'&&k==='bedroom'){const top=(ty===2||ty===3)?0:5,idx=top+[2,5,8,11,14].indexOf(tx),who=bedsOf(S.bed)[idx];
   if(who===S.me){S.hearts=3;hud();say(null,'Your own bed! You take a quick nap... Hearts restored. ❤️❤️❤️');}
   else say(null,who?`Bed ${idx+1} in Bedroom ${S.bed}: this is ${who.n}'s bed.`:`Bed ${idx+1} in Bedroom ${S.bed} is free, waiting for a new plushie.`);return true;}
 }
 return false;
}
function bedsOf(r){const a=[];for(let i=0;i<10;i++)a.push(MPC[(r-1)*10+i]||null);return a;}

// ---------- Koeguy ----------
function startAlarm(){const A=S.A;A.on=true;A.phase='run';A.spawn=frame+100;A.k=null;S.dialog=[];showDialog();SFX.siren();
 S.npcs.forEach(n=>{if(!n.ch.star||true){place(n,'checkroom');}});
 $('alarm').classList.remove('hide');toast('🐄 KOEGUY IS ATTACKING! Get to the checkroom!',4000);}
function lockDown(){const A=S.A;A.phase='locked';A.t=frame+420;A.k=null;SFX.bonk();$('alarm').textContent='🔒 DOOR LOCKED. Koeguy is banging on the door...';}
function allClear(){S.A={on:false};$('alarm').classList.add('hide');$('alarm').textContent='🐄 KOEGUY IS ATTACKING! Run to the checkroom (red COAT door in the Main Hall)';
 homeAll();SFX.clear();say('Sheppard','All clear! Koeguy got bored and stomped back to his meadow. Everyone back to what you were doing!');
 S.nextAttack=frame+60*(150+Math.random()*90);}
function koeguyTick(){const A=S.A,p=S.p;
 if(A.phase==='locked'){if(frame%70===0){SFX.bonk();S.shake=10;}if(frame>A.t)allClear();return;}
 if(S.room==='checkroom'){A.k=null;return;}
 if(!A.k&&frame>A.spawn){A.k={x:S.entry.x,y:S.entry.y,face:1};say('Koeguy','MOOOOOO! Where are those penguins?!');}
 if(!A.k||S.dialog.length)return;
 const k=A.k,dx=p.x-k.x,dy=p.y-k.y,d=Math.hypot(dx,dy)||1,sp=1.75;k.face=Math.sign(dx)||k.face;
 if(!move(k,S.room,dx/d*sp,dy/d*sp)){move(k,S.room,Math.sign(dx)*sp,0)||move(k,S.room,0,Math.sign(dy)*sp);}
 if(d<24&&frame>(S.inv||0)){S.hearts--;S.inv=frame+90;SFX.hurt();S.shake=12;move(p,S.room,Math.sign(dx)*24,0);hud();
  if(S.hearts<=0){S.hearts=3;say('Koeguy','Got you! Into the laundry basket you go!','Sheppard','Hang on! I dragged you into the checkroom. Quick, pull the lever!');
   S.after=null;go('checkroom',12*T,10*T);}}
}

// ---------- rooms ----------
function go(room,x,y){S.room=room;S.p.x=x;S.p.y=y;S.entry={x,y};SFX.door();
 if(S.A.on&&S.A.phase==='run'){S.A.k=null;S.A.spawn=frame+130;}
 $('room').textContent=room==='bedroom'?`Bedroom ${S.bed}`:ROOMS[room].name;hud();}
function checkExit(){const p=S.p,t=tileAt(S.room,p.x,p.y-4),tx=Math.floor(p.x/T),ty=Math.floor((p.y-4)/T);
 if(S.room==='corridor'&&'12345'.includes(t)){S.bed=(S.floor-1)*5+ +t;go('bedroom',10*T,11.4*T);
  const b=bedsOf(S.bed).filter(Boolean);toast(b.length?`Bedroom ${S.bed}: ${b.map(m=>m.n).join(', ')}`:`Bedroom ${S.bed}: 10 free beds`,3500);return;}
 if(S.room==='bedroom'&&ty===12){const i=(S.bed-1)%5;S.floor=Math.floor((S.bed-1)/5)+1;go('corridor',(DOORX[i]+0.5)*T,1.6*T);return;}
 const e=ROOMS[S.room].exits.find(e=>e[0]===tx&&e[1]===ty);if(!e)return;
 if(S.room==='checkroom'&&S.A.on&&S.A.phase==='locked'){p.x+=14;toast('The door is locked until Koeguy is gone!');return;}
 go(e[2],e[3]*T,e[4]*T);
}

// ---------- show ----------
function startShow(){S.show={t:0};S.dialog=[];showDialog();S.room='stage';$('room').textContent='Performance Stage: THE MPC SHOW';
 const seats=[];mapOf('stage').forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch==='h')seats.push([x,y]);}));
 seats.sort((a,b)=>a[1]-b[1]||Math.abs(a[0]-9.5)-Math.abs(b[0]-9.5));
 let i=0;S.p.seat=seats[i++];S.npcs.forEach(n=>{if(n.ch.star){n.room='stage';const s=STAGE_SPOT[n.ch.n];n.x=s[0]*T;n.y=s[1]*T;}else{n.room='stage';n.seat=seats[i++];}});
 if(S.me.star){S.p.seat=null;const s=STAGE_SPOT[S.me.n];S.p.x=s[0]*T;S.p.y=s[1]*T;}
 playShow();S.confetti=[];}
function endShow(){S.show=null;S.p.seat=null;S.npcs.forEach(n=>n.seat=null);S.p.x=10*T;S.p.y=4.8*T;S.Q.show=1;homeAll();
 say(leadName(),'THANK YOU MAASTRICHT! 🐧✨','Nono','That was the best MPC Show ever. You can keep exploring MPC World. And keep an eye out for Koeguy...');hud();
 if(S.nextAttack===Infinity)S.nextAttack=frame+60*120;}

// ---------- HUD ----------
function hud(){if(!S)return;const q=S.Q;$('hearts').textContent='❤️'.repeat(S.hearts)+'🤍'.repeat(3-S.hearts);
 const inv=Object.keys(S.items).map(k=>S.pickups.find(p=>p.id===k).e);
 $('inv').textContent=inv.length?'Carrying: '+inv.join(' '):'';
 $('quest').innerHTML=!q.started?'<b>Goal:</b> Find Adelie on the Performance Stage':q.show?'<b>Show complete! ⭐</b> Free play':
  `<b>The MPC Show</b><span class="${q.done.mic?'ok':''}">🎤 Microphone</span><span class="${q.done.bulb?'ok':''}">💡 Spotlight bulb</span><span class="${q.done.tray?'ok':''}">🍱 Snack tray</span><span class="${q.invited.size>=10?'ok':''}">👥 Audience ${Math.min(10,q.invited.size)}/10</span>`;}

// ---------- input ----------
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(!S)return;const k=e.key.toLowerCase();
 if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();
 if(k==='b'){$('book').classList.toggle('hide');buildBook();return;}
 if(k==='escape'){$('book').classList.add('hide');return;}
 if(k==='m'){muted=!muted;toast(muted?'Sound off':'Sound on');return;}
 if(['e',' ','enter'].includes(k)&&!e.repeat)act();});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;});
function act(){if(!S||S.show)return;if(S.dialog.length){advance();return;}
 const n=nearNpc();if(n){talk(n);return;}
 const pk=nearPick();if(pk){S.items[pk.id]=1;pk.taken=1;SFX.pick();
  if(pk.id==='bulb'){delete S.items.bulb;say(null,'You found the spare spotlight bulb under the bed! 💡');gotItem('bulb','the spotlight bulb 💡');return;}
  const g=giverOf[pk.id==='ice'?'tray':'mic'];
  if(g===S.me.n){delete S.items[pk.id];say(null,pk.id==='ice'?'You chill the lemonade yourself and fill a snack tray!':'You swap the vlaai for your own spare mic... wait, that\'s just your mic. Fine!');gotItem(pk.id==='ice'?'tray':'mic',pk.id==='ice'?'the snack tray 🍱':'the microphone 🎤');return;}
  say(null,'You picked up '+pk.name+'!');hud();return;}
 interactTile();}
cv.addEventListener('pointerdown',e=>{if(!S)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*cv.width/r.width,y=(e.clientY-r.top)*cv.height/r.height;
 if(S.dialog.length){advance();return;}const n=nearNpc();if(n&&Math.hypot(n.x-x,n.y-15-y)<30){talk(n);return;}S.target={x,y};});
$('dialog').addEventListener('pointerdown',()=>S&&S.dialog.length&&advance());
function nearNpc(){let best=null,bd=48;S.npcs.forEach(n=>{if(n.room!==S.room||(S.room==='bedroom'))return;const d=dist(n,S.p);if(d<bd){bd=d;best=n;}});return best;}
function nearPick(){if(!S.Q.started)return null;return S.pickups.find(p=>!p.taken&&p.room===S.room&&(p.room!=='bedroom'||p.bed===S.bed)&&dist(p,S.p)<40&&!(S.Q.done.tray&&p.id==='ice')&&!(S.Q.done.mic&&p.id==='vlaai'));}

// ---------- loop ----------
function update(){frame++;if(!S)return;const p=S.p;
 if(S.show){S.show.t++;if(S.show.t%4===0)S.confetti.push({x:Math.random()*800,y:-10,vy:1+Math.random()*2,c:`hsl(${Math.random()*360},90%,60%)`,r:Math.random()*6});
  S.confetti.forEach(f=>{f.y+=f.vy;f.r+=0.1;});S.confetti=S.confetti.filter(f=>f.y<540);if(S.show.t>60*13)endShow();return;}
 if(!S.dialog.length){let dx=0,dy=0;
  if(keys.a||keys.arrowleft)dx--;if(keys.d||keys.arrowright)dx++;if(keys.w||keys.arrowup)dy--;if(keys.s||keys.arrowdown)dy++;
  if(dx||dy)S.target=null;else if(S.target){const tx=S.target.x-p.x,ty=S.target.y-p.y,d=Math.hypot(tx,ty);if(d<4)S.target=null;else{dx=tx/d;dy=ty/d;}}
  const l=Math.hypot(dx,dy)||1,sp=2.6;p.moving=!!(dx||dy)&&move(p,S.room,dx/l*sp,dy/l*sp);if(dx)p.face=Math.sign(dx);if(!p.moving&&S.target)S.target=null;
  checkExit();
  if(!S.A.on&&frame>S.nextAttack&&S.room!=='checkroom')startAlarm();
 }
 if(S.A.on)koeguyTick();
 S.npcs.forEach(n=>{if(n.fixed||n.room!==S.room||S.dialog.length)return;
  if(n.wait>0){n.wait--;n.moving=false;return;}const dx=n.tx-n.x,dy=n.ty-n.y,d=Math.hypot(dx,dy);
  if(d<2){n.wait=60+Math.random()*200;const f=freeTiles(n.room);const q=f[Math.floor(Math.random()*f.length)];
   if(Math.hypot(q[0]*T-n.x,q[1]*T-n.y)<200){n.tx=(q[0]+0.5)*T;n.ty=(q[1]+0.8)*T;}return;}
  n.moving=move(n,n.room,dx/d*0.7,dy/d*0.7);if(!n.moving)n.wait=40,n.tx=n.x,n.ty=n.y;n.face=Math.sign(dx)||n.face;});
}
function marker(n){const q=S.Q,nm=n.ch.n;if(S.A.on)return '';
 if(nm===leadName())return(!q.started||ready()||q.show)?'!':'';
 if(!q.started||q.show)return '';
 if(nm==='Mac'&&!q.done.tray)return S.items.ice?'!':'?';if(nm==='Artis'&&!q.done.mic)return S.items.vlaai?'!':'?';
 if(nm==='Celeste'&&!q.done.bulb)return '?';if(!n.ch.star&&!q.invited.has(nm)&&q.invited.size<10)return '✉';return '';}
function render(){if(!S)return;c.save();
 if(S.shake>0){S.shake--;c.translate((Math.random()-.5)*S.shake,(Math.random()-.5)*S.shake);}
 const lock=S.A.on&&S.A.phase==='locked';
 drawRoom(c,null,S.room,frame,{floor:S.floor,beds:S.room==='bedroom'?bedsOf(S.bed):null,locked:lock,party:S.party||!!S.show});
 if(S.Q.started)S.pickups.forEach(pk=>{if(pk.taken||pk.room!==S.room||(pk.room==='bedroom'&&pk.bed!==S.bed))return;if(pk.id==='ice'&&S.Q.done.tray||pk.id==='vlaai'&&S.Q.done.mic)return;
  c.fillStyle='rgba(255,230,80,.35)';c.beginPath();c.arc(pk.x,pk.y-10,14+Math.sin(frame*0.1)*3,0,7);c.fill();emo(c,pk.e,pk.x,pk.y-10-Math.abs(Math.sin(frame*0.08))*4,20);});
 const list=[];
 S.npcs.forEach(n=>{if(n.room!==S.room||S.room==='bedroom'||(S.show&&n.ch.star))return;
  if(n.seat)list.push({y:(n.seat[1]+0.8)*T,d:()=>drawPlush(c,n.ch,(n.seat[0]+0.5)*T,(n.seat[1]+0.8)*T,frame+n.ch.id*7,0.8,{cheer:1})});
  else list.push({y:n.y,d:()=>{drawPlush(c,n.ch,n.x,n.y,frame+n.ch.id*9,1,{moving:n.moving,cheer:!!S.show&&n.ch.star,label:!S.show});
   const mk=marker(n);if(mk){c.fillStyle='#ffd23f';c.beginPath();c.arc(n.x,n.y-52,9,0,7);c.fill();c.fillStyle='#24304a';c.font='bold 12px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(mk,n.x,n.y-51);}}});});
 const p=S.p;
 if(!(S.inv>frame&&frame%8<4)&&!(S.show&&S.me.star))list.push({y:p.seat?(p.seat[1]+0.8)*T:p.y,d:()=>{const px=p.seat?(p.seat[0]+0.5)*T:p.x,py=p.seat?(p.seat[1]+0.8)*T:p.y;
  c.fillStyle='rgba(255,210,63,.5)';c.beginPath();c.ellipse(px,py,18,6,0,0,7);c.fill();drawPlush(c,S.me,px,py,frame,p.seat?0.8:1,{moving:p.moving,cheer:!!S.show});
  if(!S.show){c.fillStyle='#ffd23f';c.font='bold 11px sans-serif';c.textAlign='center';c.fillText('▼ YOU',px,py-48);}}});
 if(S.A.k)list.push({y:S.A.k.y,d:()=>drawPlush(c,KOEGUY,S.A.k.x,S.A.k.y,frame*1.6,1.25,{moving:1,label:1})});
 list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
 if(S.show)showFx();
 if(S.A.on&&S.A.phase==='run'){c.fillStyle=`rgba(220,30,30,${0.08+Math.sin(frame*0.15)*0.06})`;c.fillRect(0,0,800,520);}
 if(lock&&S.room==='checkroom'&&frame%70<25){c.fillStyle='#b02a2a';c.font='bold 26px "Trebuchet MS"';c.textAlign='left';c.fillText('BONK!',50,350);}
 if(!S.dialog.length&&!S.show){const n=nearNpc(),pk=nearPick();const txt=n?'E: talk to '+n.ch.n:pk?'E: pick up '+pk.e:'';
  if(txt){c.font='bold 13px "Trebuchet MS"';const w=c.measureText(txt).width+18;c.fillStyle='rgba(36,48,74,.9)';rr(c,p.x-w/2,p.y+22,w,22,11);c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,p.x,p.y+33);}}
 c.restore();}
function showFx(){const t=S.show.t;
 c.fillStyle='rgba(10,10,40,.45)';c.fillRect(0,0,800,520);
 [[8,'#ffd23f'],[12,'#7fd3ff']].forEach(([sx,col],i)=>{const a=Math.sin(t*0.03+i*2)*0.4;c.save();c.globalAlpha=0.3;c.fillStyle=col;c.translate(sx*T+(i?60:-60),0);c.rotate(a);
  c.beginPath();c.moveTo(-6,0);c.lineTo(6,0);c.lineTo(70,520);c.lineTo(-70,520);c.fill();c.restore();});
 ['Adelie','Fonjum'].forEach(nm=>{const s=STAGE_SPOT[nm],ch=MPC.find(m=>m.n===nm);c.fillStyle='rgba(255,240,180,.35)';c.beginPath();c.ellipse(s[0]*T,s[1]*T,34,10,0,0,7);c.fill();
  drawPlush(c,ch,s[0]*T,s[1]*T-Math.abs(Math.sin(t*0.15))*8,t*2,1.4,{cheer:1});});
 for(let i=0;i<6;i++){const nx=(260+i*60+Math.sin(t*0.05+i)*30),ny=(110-((t*1.5+i*40)%120));c.globalAlpha=Math.max(0,ny/110);emo(c,i%2?'♪':'♫',nx,ny,22);c.globalAlpha=1;}
 S.confetti.forEach(f=>{c.fillStyle=f.c;c.save();c.translate(f.x,f.y);c.rotate(f.r);c.fillRect(-3,-2,6,4);c.restore();});
 c.fillStyle='#fff';c.font='bold 28px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillText('★ THE MPC SHOW ★',400,175);
 c.font='bold 16px "Trebuchet MS"';c.fillText('starring Adelie & Fonjum',400,200);}
function loop(){update();render();requestAnimationFrame(loop);}

// ---------- select screen + book ----------
function buildSelect(){const g=$('grid');MPC.forEach((m,i)=>{const b=document.createElement('button');b.className='pick';
 const cc=document.createElement('canvas');cc.width=80;cc.height=72;drawPlush(cc.getContext('2d'),m,40,64,0,1.4,{still:1});
 b.appendChild(cc);const s=document.createElement('span');s.textContent=m.n;b.appendChild(s);b.onclick=()=>start(i);g.appendChild(b);});}
function buildBook(){if(!S)return;let h='<h3>Rooms</h3><ul class="rooms"><li><b>Bedrooms</b> 25 rooms × 10 beds (Bedroom Wing, lift to floors 1–5)</li><li><b>Cantine</b> west of the Main Hall, run by Mac</li><li><b>Underground Iglo Club</b> stairs in the Main Hall</li><li><b>Checkroom</b> red COAT door, the safe room when Koeguy attacks</li><li><b>Performance Stage</b> north of the Main Hall, home of Adelie & Fonjum</li></ul><h3>Who sleeps where</h3><div class="beds">';
 for(let r=1;r<=4;r++)h+=`<div><b>Bedroom ${r}</b>${bedsOf(r).map(m=>m?`<span${m===S.me?' class="me"':''}>${m.n}</span>`:'').join('')}</div>`;
 h+='<div><b>Bedrooms 5–25</b><span>210 free beds for new plushies</span></div></div>';$('bookbody').innerHTML=h;}
buildSelect();loop();
