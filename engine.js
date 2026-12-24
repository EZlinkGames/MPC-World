// ===== MPC World: engine =====
const cv=document.getElementById('cv'),c=cv.getContext('2d'),VW=960,VH=512;
let mode='title',F=0,keys={},L=null,P=null,cam=0,parts=[],lives=5,node=0,curW=0,shake=0,muted=false,AC=null,newConfirm=0,menu=-1,mapMsg='',mapMsgT=0,H=null;
const SAVE_KEY='mpcWorld.platformer';
const freshSave=()=>({rescued:ROSTER.filter(r=>r.start).map(r=>r.id),done:[],fish:0,cur:'nono',curs:[],v:2,items:[],houseUsed:{},pending:null});
let save=(()=>{try{return JSON.parse(localStorage.getItem(SAVE_KEY))}catch(e){return null}})()||freshSave();
const persist=()=>{try{localStorage.setItem(SAVE_KEY,JSON.stringify(save))}catch(e){}shareLink();};
// SakuraBox link: every save also shares the current save code
const LINK_KEY='sakurabox.link.world',HANDOFF_KEY='sakurabox.handoff';let lastLink='',titleMsg='';
function shareLink(){try{if(typeof makeCode!=='function'||typeof ROSTER==='undefined')return;const code=makeCode();if(code===lastLink)return;lastLink=code;
 const n=save.rescued.length,lv=(save.done||[]).filter(Boolean).length;
 localStorage.setItem(LINK_KEY,JSON.stringify({name:`MPC World – ${n}/${ROSTER.length} MPC'ers, ${lv} levels`,code,at:Date.now()}));}catch(e){}}
if(save.v!==2){save.done=[];save.v=2;} // the levels changed: keep rescued MPC'ers, restart the worlds
if(!Array.isArray(save.curs))save.curs=[];if(!Array.isArray(save.items))save.items=[];if(!save.houseUsed)save.houseUsed={};
// powers & items
const POW={
 snow:{n:'Snow Power',msg:'Snow Power! Press X to throw snowballs',aura:'rgba(160,220,255,.5)'},
 fire:{n:'Fire Power',msg:'Fire Power! Press X to throw fireballs',aura:'rgba(255,130,50,.5)'},
 cloud:{n:'Cloud Power',msg:'Cloud Power! Jump again in the air, hold jump to float',aura:'rgba(255,255,255,.7)'},
 boom:{n:'Boomerang Power',msg:'Boomerang Power! Press X: it flies out and comes back to you',aura:'rgba(255,190,60,.45)'},
 bubble:{n:'Bubble Power',msg:'Bubble Power! Press X to blow bubbles that trap enemies',aura:'rgba(120,200,255,.45)'},
 prop:{n:'Propeller Power',msg:'Propeller Power! Press jump in the air for a big spin-jump, hold to float',aura:'rgba(80,200,120,.4)'},
 magnet:{n:'Fish Magnet',msg:'Fish Magnet! Fish fly to you all by themselves',aura:'rgba(232,69,60,.35)'},
 peng:{n:'Penguin Suit',msg:'Penguin Suit! Swim fast, no slipping on ice, run + ↓ to belly-slide',aura:'rgba(40,60,120,.35)'},
 star:{n:'Star Power',msg:'Star Power! Nothing can hurt you!'},
 life:{n:'3 Extra Lives'}};
const POW_POOL=[['snow',13],['fire',13],['cloud',9],['boom',11],['bubble',11],['prop',10],['magnet',8],['peng',10],['star',6]];
function pickPow(r){let t=POW_POOL.reduce((a,b)=>a+b[1],0)*r;for(const [k,w] of POW_POOL){if((t-=w)<0)return k;}return 'snow';}
function givePow(pl,k){if(k==='star'){pl.star=600;}else{pl.power=k;grow(pl);}keepPS(pl);banner(POW[k].msg);S.power();}
// powers and size stay with each player from level to level, until they get hit (like in Mario)
if(!Array.isArray(save.pstate))save.pstate=[];
const PS=i=>{if(!Array.isArray(save.pstate))save.pstate=[];return save.pstate[i]||(save.pstate[i]={power:'',small:false});};
function keepPS(pl){const s=PS(pl.slot);s.power=pl.power||'';s.small=!!pl.small;persist();}
const SMALL=0.6,BIG_H=30,SMALL_H=Math.round(30*SMALL);
function grow(pl){if(pl.small){pl.small=false;pl.h=BIG_H;pl.inv=Math.max(pl.inv,30);}}
let PL=[];
const PCOL=['#f5b81c','#e8453c','#2e7fd6','#2fa84f','#a64ee0'];
function charOf(i){const rs=save.rescued;let id=i===0?save.cur:save.curs[i];
 if(!id||!rs.includes(id)){id=rs[i%rs.length]||'nono';if(i===0)save.cur=id;else save.curs[i]=id;}
 return byId(id)||byId('nono');}
const me=()=>charOf(0);

// ---------- sound ----------
function snd(f,d=0.1,type='square',v=0.04,w=0){if(muted)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),t0=AC.currentTime+w;o.type=type;o.frequency.setValueAtTime(f,t0);g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);o.connect(g).connect(AC.destination);o.start(t0);o.stop(t0+d+0.02);}catch(e){}}
const S={jump:()=>{snd(330,0.08,'square',0.035);snd(520,0.08,'square',0.03,0.05);},fish:()=>{snd(988,0.05,'square',0.03);snd(1319,0.1,'square',0.03,0.05);},
 stomp:()=>{snd(200,0.08,'square',0.05);snd(120,0.1,'triangle',0.06,0.03);},bump:()=>snd(140,0.08,'triangle',0.08),brk:()=>snd(90,0.15,'sawtooth',0.05),
 power:()=>[523,659,784,1047,1319].forEach((f,i)=>snd(f,0.08,'square',0.035,i*0.06)),hurt:()=>snd(180,0.3,'sawtooth',0.06),
 die:()=>[494,440,392,330,262].forEach((f,i)=>snd(f,0.15,'square',0.05,i*0.13)),flag:()=>[392,523,659].forEach((f,i)=>snd(f,0.12,'triangle',0.06,i*0.1)),
 clear:()=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>snd(f,0.18,'square',0.04,i*0.12)),throw:()=>snd(700,0.06,'triangle',0.05),moo:()=>{snd(130,0.5,'sawtooth',0.07);snd(110,0.5,'sawtooth',0.06,0.25);}};
const TUNES=[[523,659,784,659,587,698,880,698],[659,784,988,784,880,784,659,587],[392,494,587,494,440,523,659,523],[330,392,349,330,294,330,262,294],
 [523,587,659,784,659,587,523,440],[587,740,880,740,659,784,988,784],[659,587,523,587,659,659,659,0],[440,523,659,523,494,587,740,587]];
const BASS=[131,131,175,175,196,196,165,165];

// ---------- input: 5 player slots, each can get its own controller ----------
// Player 1 always has the keyboard. Players 2-5 join by connecting a controller with their button.
const SLOTS=[0,1,2,3,4].map(i=>({i,pad:null,on:i===0,cool:0}));
let waitSlot=-1;
const FIELDS=['l','r','u','d','jump','run','ok','start','cyc','quit','n','item'];
const IN=SLOTS.map(()=>({now:{},prev:{}})),ANY={now:{},prev:{}};
let now=ANY.now,prev=ANY.prev;
addEventListener('keydown',e=>{if(e.target&&e.target.tagName==='INPUT')return;keys[e.code]=true;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();if(e.code==='KeyM'){muted=!muted;}});
addEventListener('keyup',e=>{keys[e.code]=false;});
function pads(){try{return [...(navigator.getGamepads?navigator.getGamepads():[])];}catch(e){return [];}}
function readInput(){const k=keys,gps=pads();
 SLOTS.forEach(s=>{if(s.pad!==null&&!(gps[s.pad]&&gps[s.pad].connected)){s.pad=null;if(s.i>0)s.on=false;updButtons();}});
 // Player 1's controller unplugged: the next controller becomes Player 1, so there's never an extra guy without a controller
 if(SLOTS[0].pad===null){const nx=SLOTS.find(s=>s.i>0&&s.pad!==null);if(nx){SLOTS[0].pad=nx.pad;nx.pad=null;nx.on=false;updButtons();}}
 if(waitSlot>=0){for(const g of gps){if(!g||!g.connected||SLOTS.some(s=>s.pad===g.index))continue;
  if(g.buttons.some(b=>b.pressed)){
   // keyboard + 1 controller = still 1 player. A 2nd player only joins when Player 1 already has a controller.
   let tgt=waitSlot;if(tgt>0&&SLOTS[0].pad===null){tgt=0;padNote('This controller is now Player 1. Connect another controller for Player 2.');}
   else if(tgt>0&&SLOTS.some(s=>s.i>0&&s.i<tgt&&!s.on)){tgt=SLOTS.find(s=>s.i>0&&!s.on).i;}
   const s=SLOTS[tgt];s.pad=g.index;s.on=true;s.cool=30;charOf(s.i);waitSlot=-1;updButtons();snd(660,0.08);snd(990,0.12,'square',0.04,0.08);break;}}}
 SLOTS.forEach((s,i)=>{const o=IN[i];Object.assign(o.prev,o.now);
  let gp=s.pad!==null?gps[s.pad]:null;
  if(i===0&&!gp&&waitSlot<0)gp=gps.find(g=>g&&g.connected&&!SLOTS.some(t=>t.pad===g.index))||null;
  const kb=i===0?k:{},on=s.on,b=j=>!!(on&&gp&&gp.buttons[j]&&gp.buttons[j].pressed),ax=j=>on&&gp?gp.axes[j]||0:0,n=o.now;
  n.l=!!(kb.ArrowLeft||kb.KeyA)||b(14)||ax(0)<-0.4;n.r=!!(kb.ArrowRight||kb.KeyD)||b(15)||ax(0)>0.4;n.u=!!(kb.ArrowUp||kb.KeyW)||b(12)||ax(1)<-0.5;n.d=!!(kb.ArrowDown||kb.KeyS)||b(13)||ax(1)>0.5;
  n.jump=!!(kb.Space||kb.KeyZ||kb.ArrowUp||kb.KeyW)||b(0)||b(1);n.run=!!(kb.ShiftLeft||kb.ShiftRight||kb.KeyX||kb.KeyJ)||b(2)||b(3);
  n.ok=!!(kb.Space||kb.Enter)||b(0)||b(1);n.start=!!(kb.Escape||kb.KeyP||kb.Enter)||b(9);n.cyc=!!(kb.KeyC||kb.KeyE)||b(2)||b(4)||b(5);n.item=!!kb.KeyI||b(3);n.quit=!!kb.KeyQ||b(8);n.n=!!kb.KeyN;
  if(s.cool>0){s.cool--;Object.assign(o.prev,o.now);}});
 FIELDS.forEach(f=>{ANY.now[f]=SLOTS.some(s=>s.on&&IN[s.i].now[f]);ANY.prev[f]=SLOTS.some(s=>s.on&&IN[s.i].prev[f]);});
 now=ANY.now;prev=ANY.prev;}
const P_=n=>now[n]&&!prev[n];
const useIn=i=>{now=IN[i].now;prev=IN[i].prev;},useAny=()=>{now=ANY.now;prev=ANY.prev;};

// ---------- the 5 "connect controller" buttons ----------
const padBox=document.getElementById('pads');
const padBtns=SLOTS.map(s=>{const b=document.createElement('button');b.type='button';b.className='padbtn';b.style.setProperty('--pc',PCOL[s.i]);
 b.addEventListener('click',()=>{b.blur();
  if(waitSlot===s.i){waitSlot=-1;}
  else if(s.pad!==null){s.pad=null;if(s.i>0)s.on=false;}
  else if(s.i>0&&s.on){s.on=false;}
  else if(s.i>0&&s.i>1&&!SLOTS[s.i-1].on){padNote(`Connect Player ${s.i}'s controller first.`);}
  else waitSlot=s.i;
  updButtons();});
 if(padBox)padBox.appendChild(b);return b;});
let padNoteEl=null;
function padNote(t){if(!padNoteEl){padNoteEl=document.createElement('div');padNoteEl.style.cssText='width:100%;text-align:center;font:bold 13px "Trebuchet MS",sans-serif;color:#2e5f9e';if(padBox)padBox.appendChild(padNoteEl);}
 padNoteEl.textContent=t;clearTimeout(padNote.tm);padNote.tm=setTimeout(()=>{padNoteEl.textContent='';},5000);}
function updButtons(){padBtns.forEach((b,i)=>{const s=SLOTS[i];let t,st;
 if(waitSlot===i){t=`Player ${i+1}: press a button on the controller… (click to stop)`;st='wait';}
 else if(s.pad!==null){t=`✓ Player ${i+1}: controller connected (click to disconnect)`;st='on';}
 else if(i===0){t='🎮 Player 1: connect controller (keyboard also works)';st='kb';}
 else{t=`🎮 Player ${i+1}: connect controller`;st=SLOTS[i-1].pad!==null?'off':'locked';}
 b.textContent=t;b.dataset.st=st;});}
updButtons();

// ---------- save codes: copy your progress, paste it back later (or on another computer) ----------
function codeHash(j){let h=7;for(let k=0;k<j.length;k++)h=(h*31+j.charCodeAt(k))>>>0;return (h%1679616).toString(36).toUpperCase();}
function makeCode(){const j=JSON.stringify({r:save.rescued,d:save.done.map(x=>x?1:0),f:save.fish,c:save.cur,cs:save.curs,it:save.items,ps:save.pstate||[],g:save.gear||[],e:save.equip||[],l:lives});
 return 'MPC-'+btoa(unescape(encodeURIComponent(j))).replace(/=+$/,'')+'-'+codeHash(j);}
function loadCode(code){try{const m=code.replace(/\s+/g,'').match(/^MPC-([A-Za-z0-9+/]+)-([0-9A-Z]+)$/);if(!m)return false;
 let b=m[1];while(b.length%4)b+='=';const j=decodeURIComponent(escape(atob(b)));if(codeHash(j)!==m[2])return false;const o=JSON.parse(j);if(!Array.isArray(o.r))return false;
 const s=freshSave();s.rescued=o.r.filter(id=>byId(id));ROSTER.filter(r=>r.start).forEach(r=>{if(!s.rescued.includes(r.id))s.rescued.push(r.id);});
 s.done=(o.d||[]).slice(0,LEVELS.length).map(Boolean);s.fish=Math.max(0,o.f|0);s.cur=o.c||'nono';s.curs=Array.isArray(o.cs)?o.cs:[];
 s.items=(Array.isArray(o.it)?o.it:[]).filter(k=>POW[k]).slice(0,10);s.pstate=(Array.isArray(o.ps)?o.ps:[]).map(p=>({power:p&&POW[p.power]?p.power:'',small:!!(p&&p.small)}));
 s.gear=(Array.isArray(o.g)?o.g:[]).filter(k=>GEAR[k]);s.equip=(Array.isArray(o.e)?o.e:[]).filter(k=>s.gear.includes(k)).slice(0,GEAR_MAX);
 save=s;lives=Math.max(1,(o.l|0)||5);persist();goMap();return true;}catch(e){return false;}}
{const box=document.createElement('div');box.id='savebox';
 box.innerHTML='<button type="button" id="mkcode">💾 Make save code</button><input id="codein" placeholder="Paste a save code here…" spellcheck="false" autocomplete="off"><button type="button" id="ldcode">📂 Load save code</button><div id="codemsg"></div>';
 if(padBox&&padBox.parentNode)padBox.parentNode.insertBefore(box,padBox.nextSibling);else document.body.appendChild(box);
 const inp=box.querySelector('#codein'),msg=box.querySelector('#codemsg'),tell=(t,ok)=>{msg.textContent=t;msg.style.color=ok?'#2fa84f':'#e8453c';};
 box.querySelector('#mkcode').onclick=e=>{e.currentTarget.blur();inp.value=makeCode();inp.select();
  try{navigator.clipboard.writeText(inp.value).then(()=>tell('Save code made and copied! Keep it somewhere safe.',1),()=>tell('Save code made! Copy it from the box (Ctrl+C).',1));}catch(err){tell('Save code made! Copy it from the box (Ctrl+C).',1);}};
 box.querySelector('#ldcode').onclick=e=>{e.currentTarget.blur();if(!inp.value.trim()){tell('Paste a save code in the box first.');return;}
  if(loadCode(inp.value)){tell(`Loaded! ${save.rescued.length} MPC'ers rescued, ${save.done.filter(Boolean).length} levels cleared.`,1);snd(660,0.08);snd(990,0.12,'square',0.04,0.08);}
  else tell('That save code doesn\'t work. Check that you copied all of it.');};}

// SakuraBox automatic sign-in: a fresh handoff loads that save and skips the title screen
(function(){let h=null;try{h=JSON.parse(localStorage.getItem(HANDOFF_KEY));}catch(e){h=null;}
 if(!h||h.game!=='world'||typeof h.at!=='number'||Date.now()-h.at>=120000||Date.now()-h.at<-5000)return;
 try{localStorage.removeItem(HANDOFF_KEY);}catch(e){}
 if(typeof h.code==='string'&&loadCode(h.code)){lastLink='';shareLink();}
 else{mode='title';titleMsg='SakuraBox couldn\'t load your save';}})();
shareLink();

// ---------- tiles ----------
const tileAt=(tx,ty)=>{if(tx<0||tx>=L.W)return'#';if(ty<0||ty>=LH)return'.';return L.G[ty][tx];};
const solid=ch=>'#gb?up'.includes(ch);
function collide(o,isP){o.onGround=false;o.hitWall=0;
 o.x+=o.vx;let x0=Math.floor((o.x-o.w/2)/TS),x1=Math.floor((o.x+o.w/2-0.01)/TS);const y0=Math.floor((o.y-o.h+1)/TS),y1=Math.floor((o.y-1)/TS);
 if(o.vx>0){for(let ty=y0;ty<=y1;ty++)if(solid(tileAt(x1,ty))){o.x=x1*TS-o.w/2;o.vx=0;o.hitWall=1;break;}}
 else if(o.vx<0){for(let ty=y0;ty<=y1;ty++)if(solid(tileAt(x0,ty))){o.x=(x0+1)*TS+o.w/2;o.vx=0;o.hitWall=-1;break;}}
 const pb=o.y;o.y+=o.vy;x0=Math.floor((o.x-o.w/2+1)/TS);x1=Math.floor((o.x+o.w/2-1)/TS);
 if(o.vy>=0){const row=Math.floor((o.y-0.001)/TS);for(let tx=x0;tx<=x1;tx++){const t=tileAt(tx,row);if(solid(t)||(t==='='&&pb<=row*TS+0.5&&!o.drop)){o.y=row*TS;o.vy=0;o.onGround=true;break;}}}
 else{const row=Math.floor((o.y-o.h)/TS);let hit=null;for(let tx=x0;tx<=x1;tx++)if(solid(tileAt(tx,row))){if(!hit||Math.abs((tx+.5)*TS-o.x)<Math.abs((hit+.5)*TS-o.x))hit=tx;}
  if(hit!==null){o.y=(row+1)*TS+o.h;o.vy=0;if(isP)headHit(hit,row);}}
}
function headHit(tx,ty){const t=tileAt(tx,ty);L.bump[tx+','+ty]=8;
 if(t==='?'){L.G[ty][tx]='u';if((PL.some(q=>q.small&&!q.dead)&&L.R()<0.8)||(!P.power&&L.R()<0.5)||L.R()<0.15){const kind=pickPow(L.R());L.ents.push(ent({type:'pow',kind,x:tx*TS+16,y:ty*TS,vx:kind==='cloud'?0.8:1.6,vy:-4}));S.power();}else{getFish();parts.push({x:tx*TS+16,y:ty*TS-8,vx:0,vy:-6,life:28,fish:1});}}
 else if(t==='b'){if(P.power){L.G[ty][tx]='.';S.brk();for(let i=0;i<6;i++)parts.push({x:tx*TS+16,y:ty*TS+16,vx:(Math.random()-.5)*6,vy:-4-Math.random()*4,life:50,col:L.th.brick,sz:6,g:1});}else S.bump();}
 else S.bump();
 L.ents.forEach(e=>{if(e.alive&&e.enemy&&Math.abs(e.x-(tx*TS+16))<24&&Math.abs(e.y-ty*TS)<6)kill(e);});
}
const ent=o=>Object.assign({vx:0,vy:0,w:24,h:24,alive:true,dir:-1,t:0},o);

// ---------- level ----------
function startLevel(i){L=genLevel(i);L.R=rng(i*31+F);L.bump={};L.fishL=0;L.cp=null;L.ents=L.ents.map(e=>{const o=ent(e);
  if(['calf','crab','spiky'].includes(e.type)){o.enemy=1;o.w=26;o.h=22;o.stomp=e.type!=='spiky';}
  if(e.type==='flyer'){o.enemy=1;o.stomp=1;o.w=28;o.h=20;o.ph=Math.random()*6;}
  if(e.type==='boss'){Object.assign(o,{enemy:1,boss:1,w:58,h:62,hp:e.hp||3,inv:0,jt:120,snow:0});}
  if(e.type==='cage'){o.w=Math.max(96,(e.caps||[]).length*34);o.h=70;}
  return o;});
 L.boss=L.ents.find(e=>e.boss);spawn();mode='level';parts=[];menu=-1;
 if(save.pending){const k=save.pending;PL.forEach(p=>givePow(p,k));save.pending=null;persist();}}
function newPlayer(slot,x,y){const s=PS(slot);return {slot,x,y,vx:0,vy:0,w:gearHas('tiny')?14:gearHas('giant')?24:20,h:s.small?SMALL_H:BIG_H,small:!!s.small,face:1,power:s.power||'',star:0,shield:gearHas('helmet')?1:0,inv:0,jumps:0,coy:0,buf:0,dead:0,balls:0};}
function spawn(){const s=L.cp||L.start;PL=SLOTS.filter(sl=>sl.on).map((sl,k)=>newPlayer(sl.i,s[0]+k*18,s[1]));P=PL[0];cam=Math.max(0,P.x-VW*0.4);}
function alivePL(){return PL.filter(p=>!p.dead);}
function leader(){const a=alivePL(),g=a.length?a:PL;return g.reduce((m,p)=>p.x>m.x?p:m,g[0]);}
function nearestP(x){const a=alivePL(),g=a.length?a:PL;return g.reduce((m,p)=>Math.abs(p.x-x)<Math.abs(m.x-x)?p:m,g[0]);}
function syncPlayers(){
 PL=PL.filter(p=>SLOTS[p.slot].on);
 SLOTS.forEach(s=>{if(s.on&&!PL.some(p=>p.slot===s.i)){const ld=PL.length?leader():{x:(L.cp||L.start)[0],y:(L.cp||L.start)[1]};const np=newPlayer(s.i,ld.x,ld.y-40);np.inv=90;PL.push(np);}});
 PL.sort((a,b)=>a.slot-b.slot);P=PL[0];}
function getFish(){const n=gearHas('lucky')?2:1;for(let k=0;k<n;k++){save.fish++;if(save.fish%100===0){lives++;banner('1-UP!');}}L.fishL+=n;S.fish();}
let bannerT=0,bannerTxt='';function banner(t){bannerTxt=t;bannerT=90;}
function hurt(pl){if(pl.inv>0||pl.dead||L.clear||pl.star>0)return;
 if(pl.shield>0){pl.shield--;pl.inv=100;S.hurt();shake=4;banner('Your Iglo Helmet blocked the hit!');return;}
 if(pl.power){pl.power='';pl.inv=100;S.hurt();shake=6;keepPS(pl);}           // lose the power, stay normal size
 else if(!pl.small){pl.small=true;pl.h=SMALL_H;pl.inv=100;S.hurt();shake=6;keepPS(pl);for(let i=0;i<8;i++)parts.push({x:pl.x,y:pl.y-12,vx:(Math.random()-.5)*4,vy:-Math.random()*3,life:20,col:'#fff',sz:4});} // shrink by 40%
 else die(pl);}                                                              // hit while small: lose a life
function die(pl){if(pl.dead)return;pl.dead=1;pl.vy=-9;pl.vx=0;pl.power='';pl.small=false;S.die();const s=PS(pl.slot);s.power='';s.small=false;persist();}
function kill(e,how){e.alive=false;e.dying=how==='squash'?30:60;e.vy=how==='squash'?0:-6;S.stomp();}

function updPlayer(pl){
 if(pl.dead){pl.dead++;pl.vy+=0.45;pl.y+=pl.vy;
  if(pl.dead===110){lives--;if(lives<=0){L.gameOver=1;}
   else if(alivePL().length){const ld=leader();Object.assign(pl,newPlayer(pl.slot,ld.x,ld.y-40),{inv:120});}
   else L.restart=1;}
  return;}
 const ch=charOf(pl.slot),ab=ch.ab||'',sw=L.th.swim,ice=L.th.ice,cl=pl.power==='cloud';
 if(pl.star>0){pl.star--;if(F%3===0)parts.push({x:pl.x+(Math.random()-.5)*20,y:pl.y-Math.random()*30,vx:0,vy:-1,life:18,col:`hsl(${F*12%360},95%,60%)`,sz:4});}
 const pen=pl.power==='peng',ic=ice&&!pen;
 pl.slide=pen&&pl.onGround&&now.d&&Math.abs(pl.vx)>2.2;
 const max=(now.run?5:3.3)+(ab==='fast'?0.6:0)+(pl.star>0?1:0)-(sw&&!pen?1:0)+(sw&&pen?1.5:0)+(pl.slide?1.5:0)+gearSpd(),acc=pl.onGround?0.42:0.3,dir=pl.slide?0:(now.r?1:0)-(now.l?1:0);
 if(pl.slide){pl.vx*=0.992;if(F%4===0)parts.push({x:pl.x-pl.face*10,y:pl.y-2,vx:-pl.face,vy:-1,life:14,col:ice?'#e8f6ff':'#d8c7a0',sz:4});}
 else if(dir){pl.vx+=dir*acc*(ic&&pl.onGround?0.45:1);pl.face=dir;}else pl.vx*=pl.onGround?(ic?0.975:0.78):0.96;
 pl.vx=Math.max(-max,Math.min(max,pl.vx));
 const g=sw?0.16:(pl.vy<0&&now.jump?0.38:0.72);pl.vy+=g;pl.vy=Math.min(pl.vy,sw?2.4:11);
 const pr=pl.power==='prop';if(pl.onGround)pl.propUsed=0;const fl=cl?0.8:pr?1.6:1.3;if((ab==='glide'||cl||gearHas('cape')||(pr&&pl.propUsed))&&now.jump&&pl.vy>fl&&!sw)pl.vy=fl;
 pl.coy=pl.onGround?6:pl.coy-1;if(pl.onGround)pl.jumps=0;
 const maxJ=(ab==='dbl'?1:0)+(cl?1:0);
 if(P_('jump'))pl.buf=7;else pl.buf--;
 if(pl.buf>0){if(sw){pl.vy=pen?-5.6:-4.2;pl.buf=0;S.jump();}else if(pl.coy>0){pl.vy=-10.4*gearJump();pl.coy=0;pl.buf=0;S.jump();}
  else if(pl.jumps<maxJ){pl.vy=-9.2;pl.jumps++;pl.buf=0;S.jump();for(let i=0;i<6;i++)parts.push({x:pl.x,y:pl.y,vx:(Math.random()-.5)*3,vy:Math.random()*2,life:20,col:'#fff',sz:4});}}
 if(pr&&pl.buf>0&&!sw&&!pl.onGround&&pl.coy<=0&&!pl.propUsed){pl.vy=-13;pl.propUsed=1;pl.buf=0;pl.spin=30;snd(300,0.3,'triangle',0.05);snd(600,0.2,'square',0.03,0.1);}
 if(pl.spin>0)pl.spin--;
 pl.drop=now.d&&pl.onGround&&!pl.slide;
 const SH={snow:{n:2,vx:6.5,vy:-3,w:12},fire:{n:2,vx:7.5,vy:1,w:12},boom:{n:1,vx:9,vy:0,w:18},bubble:{n:3,vx:5,vy:0,w:18}}[pl.power];
 if(SH&&P_('run')&&pl.balls<SH.n){L.ents.push(ent({type:'ball',kind:pl.power,x:pl.x+pl.face*12,y:pl.y-14*(pl.small?SMALL:1),vx:pl.face*SH.vx,vy:SH.vy,w:SH.w,h:SH.w,life:pl.power==='bubble'?110:150,own:pl,dir0:pl.face}));pl.balls++;
  pl.power==='fire'?snd(500,0.08,'sawtooth',0.04):pl.power==='bubble'?snd(900,0.08,'sine',0.05):pl.power==='boom'?snd(400,0.15,'triangle',0.05):S.throw();}
 collide(pl,true);if(pl.inv>0)pl.inv--;
 const mid=tileAt(Math.floor(pl.x/TS),Math.floor((pl.y-4)/TS));if(mid==='^')hurt(pl);
 if(pl.y>LH*TS+40)die(pl);
}

function updLevel(){
 if(L.paused){if(P_('start'))L.paused=false;if(P_('quit')){goMapAt(L.i);}return;}
 if(P_('start')&&!L.clear&&alivePL().length){L.paused=true;return;}
 if(L.clear){L.clearT++;if(L.clearT>50&&(P_('ok')||P_('start'))){if(L.th.final){mode='end';endT=0;}else goMapAt(L.i,true);}return;}
 if(L.gameOver){L.gameOver++;if(L.gameOver>120){lives=5;goMapAt(L.i);}return;}
 syncPlayers();
 // moving platforms move first and carry whoever stands on them
 L.T=(L.T||0)+1;
 for(const m of L.ents)if(m.type==='mover'){const ox=m.x,oy=m.y,s=Math.sin(L.T*m.sp+m.ph);if(m.ax==='h')m.x=m.bx+s*m.rg;else m.y=m.by+s*m.rg;m.dx=m.x-ox;m.dy=m.y-oy;}
 for(const pl of PL){if(pl.onM&&!pl.dead){pl.x+=pl.onM.dx;pl.y+=pl.onM.dy;}pl.py=pl.y;}
 for(const pl of PL){P=pl;useIn(pl.slot);updPlayer(pl);}
 useAny();P=PL[0];
 for(const pl of PL){pl.onM=null;if(pl.dead||pl.vy<0)continue;
  for(const m of L.ents)if(m.type==='mover'&&Math.abs(pl.x-m.x)<m.w/2+8&&pl.y>=m.y-0.5&&pl.py<=m.y+Math.max(0,m.dy)+3){pl.y=m.y;pl.vy=0;pl.onGround=true;pl.onM=m;pl.jumps=0;pl.coy=6;break;}}
 // spinning fire bars
 for(const f of L.ents)if(f.type==='firebar'){f.a+=f.sp;for(const pl of alivePL()){for(let k=1;k<=f.n;k++){const bx=f.x+Math.cos(f.a)*k*14,by=f.y+Math.sin(f.a)*k*14;if(Math.abs(pl.x-bx)<11&&by>pl.y-pl.h-5&&by<pl.y+3){hurt(pl);break;}}}}
 if(L.gameOver)return;
 if(L.restart){const keepCp=L.cp;startLevel(L.i);L.cp=keepCp;spawn();return;}
 // entities
 const cx=cam+VW/2,live=alivePL();
 for(const e of L.ents){if(!e.alive){if(e.dying){e.dying--;if(e.vy){e.vy+=0.5;e.y+=e.vy;}}continue;}
  if(Math.abs(e.x-cx)>1100&&!e.boss)continue;e.t++;
  if(e.type==='fish'){const mg=live.find(pl=>pl.power==='magnet'&&Math.hypot(e.x-pl.x,e.y-(pl.y-15))<180);if(mg){e.x+=(mg.x-e.x)*0.14;e.y+=(mg.y-15-e.y)*0.14;}if(live.some(pl=>Math.abs(e.x-pl.x)<18&&Math.abs(e.y-(pl.y-15))<24)){e.alive=false;getFish();}continue;}
  if(e.type==='flag'){if(!e.got&&live.some(pl=>Math.abs(e.x-pl.x)<20)){e.got=1;L.cp=[e.x,e.y];S.flag();banner('Checkpoint!');}continue;}
  if(e.type==='cage'){if(e.vy!==undefined&&!e.onGround&&e.fall){e.vy+=0.4;collide(e);}if(!e.fall||e.onGround)if(live.some(pl=>Math.abs(e.x-pl.x)<e.w/2+8&&pl.y>e.y-e.h&&pl.y-30<e.y)){rescue(e);}continue;}
  if(e.type==='pow'){if(e.kind==='cloud'){e.vy=Math.min(e.vy+0.1,0.8);}else e.vy+=0.5;collide(e);if(e.hitWall)e.vx=e.hitWall>0?-Math.abs(e.vx):Math.abs(e.vx);if(e.kind==='star'&&e.onGround)e.vy=-8;
   const pl=live.find(q=>ov(e,q));if(pl){e.alive=false;givePow(pl,e.kind);}if(e.y>LH*TS+50)e.alive=false;continue;}
  if(e.type==='ball'&&(e.kind==='boom'||e.kind==='bubble')){updShot(e);continue;}
  if(e.type==='ball'){const own=e.own||P,fire=e.kind==='fire';e.vy+=fire?0.6:0.45;collide(e);if(e.onGround)e.vy=fire?-4.5:-6;if(e.hitWall||--e.life<0||e.y>LH*TS){e.alive=false;own.balls--;continue;}
   if(fire&&F%2===0)parts.push({x:e.x,y:e.y-6,vx:0,vy:-0.5,life:10,col:'#ffb347',sz:4});
   for(const o of L.ents)if(o.alive&&o.enemy&&ov(e,o)){e.alive=false;own.balls--;if(o.boss){o.snow+=fire?2:1;S.bump();if(o.snow>=4){o.snow=0;bossHit(o);}}else kill(o);break;}continue;}
  if(e.enemy&&!e.boss){
   if(e.type==='flyer'){if(e.t%180===0)e.dir*=-1;e.x+=e.dir*0.9;e.y=e.base+Math.sin(e.t*0.05+e.ph)*34;}
   else{const sp=0.7+L.i*0.025;e.vx=e.dir*sp;e.vy+=0.6;collide(e);if(e.hitWall)e.dir*=-1;
    if(e.onGround){const fx=Math.floor((e.x+e.dir*14)/TS),fy=Math.floor(e.y/TS),t=tileAt(fx,fy);if(!solid(t)&&t!=='=')e.dir*=-1;}
    if(e.y>LH*TS+50)e.alive=false;}
   for(const pl of live){if(!e.alive||pl.dead)continue;if(ov(e,pl)){if(pl.star>0||pl.slide){kill(e);}else if((e.stomp||gearHas('gloves'))&&pl.vy>0&&pl.y-pl.vy<=e.y-e.h+10){kill(e,'squash');if(gearHas('giant')){shake=8;for(const o of L.ents)if(o.alive&&o.enemy&&!o.boss&&o.type!=='flyer'&&Math.abs(o.x-e.x)<150)kill(o);}pl.vy=IN[pl.slot].now.jump?-11:-7;pl.jumps=0;}else hurt(pl);}}
  }
  if(e.boss)updBoss(e);
 }
 L.ents=L.ents.filter(e=>e.alive||e.dying>0);
 for(const p of parts){p.x+=p.vx;p.y+=p.vy;if(p.g||p.fish)p.vy+=p.fish?0.4:0.4;p.life--;}parts=parts.filter(p=>p.life>0);
 for(const k in L.bump)if(--L.bump[k]<=0)delete L.bump[k];
 // camera: follows the group; with more players nobody can walk off screen
 const grp=live.length?live:PL;let want;
 if(grp.length===1)want=grp[0].x-VW*0.4;else{const xs=grp.map(p=>p.x);want=(Math.min(...xs)+Math.max(...xs))/2-VW/2;}
 const tgt=Math.max(0,Math.min(L.W*TS-VW,want));cam+=(tgt-cam)*0.15;
 if(PL.length>1)for(const pl of live){if(pl.x<cam+12){pl.x=cam+12;if(pl.vx<0)pl.vx=0;}if(pl.x>cam+VW-12){pl.x=cam+VW-12;if(pl.vx>0)pl.vx=0;}}
 if(!muted&&F%14===0){const tune=TUNES[L.i%TUNES.length],n=(F/14|0)%8;if(tune[n])snd(L.th.boss?tune[n]*0.75:tune[n],0.12,'square',0.012);if(n%2===0)snd(BASS[n]*(L.th.boss?0.8:1),0.25,'triangle',0.03);}
}
// boomerangs fly out and come back; bubbles float slowly and trap enemies
function shotHit(e,o){if(o.boss){o.snow+=1;S.bump();if(o.snow>=4){o.snow=0;bossHit(o);}}else{kill(o);if(e.kind==='bubble')for(let i=0;i<6;i++)parts.push({x:o.x,y:o.y-12,vx:(Math.random()-.5)*3,vy:-1-Math.random()*2,life:26,col:'rgba(150,215,255,.9)',sz:5});}}
function updShot(e){const own=e.own||P,done=()=>{e.alive=false;own.balls=Math.max(0,own.balls-1);};
 if(e.kind==='boom'){
  if(e.t<22){e.vx-=e.dir0*0.32;e.vy*=0.9;}else{const dx=own.x-e.x,dy=(own.y-15)-e.y,d=Math.hypot(dx,dy)||1;e.vx+=(dx/d*8-e.vx)*0.2;e.vy+=(dy/d*8-e.vy)*0.2;}
  e.x+=e.vx;e.y+=e.vy;if(e.t%8===0)snd(700,0.04,'triangle',0.015);
  if((e.t>22&&ov(e,own))||e.t>220||own.dead){done();return;}
  e.hit=e.hit||new Set();for(const o of L.ents)if(o.alive&&o.enemy&&!e.hit.has(o)&&ov(e,o)){e.hit.add(o);shotHit(e,o);}
 }else{
  e.vx*=0.97;if(Math.abs(e.vx)<1.2)e.vx=e.dir0*1.2;e.vy=-0.35+Math.sin(e.t*0.12)*0.5;e.x+=e.vx;e.y+=e.vy;
  if(--e.life<0||solid(tileAt(Math.floor(e.x/TS),Math.floor((e.y-9)/TS)))){done();for(let i=0;i<5;i++)parts.push({x:e.x,y:e.y-9,vx:(Math.random()-.5)*3,vy:(Math.random()-.5)*3,life:12,col:'rgba(200,235,255,.9)',sz:3});return;}
  for(const o of L.ents)if(o.alive&&o.enemy&&ov(e,o)){shotHit(e,o);done();snd(1200,0.06,'sine',0.05);return;}
 }}
const ov=(a,b)=>Math.abs(a.x-b.x)<(a.w+b.w)/2&&a.y-a.h<b.y&&b.y-b.h<a.y;
function updBoss(b){
 if(b.inv>0)b.inv--;if(b.down){b.vy+=0.3;b.y+=b.vy;b.ang=(b.ang||0)+0.15;return;}
 const tg=nearestP(b.x);
 const sp=1.2+(3-b.hp)*0.6;b.dir=Math.sign(tg.x-b.x)||1;b.vx=b.onGround?b.dir*sp:b.vx;b.vy+=0.6;const wasAir=!b.onGround;collide(b);
 if(b.onGround&&wasAir&&b.t>10){shake=10;S.bump();}
 if(b.onGround&&--b.jt<=0){b.vy=-12-(3-b.hp);b.jt=110+Math.random()*80-(3-b.hp)*20;S.moo();}
 for(const pl of PL){if(pl.dead||b.down)continue;if(ov(b,pl)){if(pl.star>0){if(b.inv<=0){bossHit(b);pl.vy=-9;}}else if(pl.vy>0&&pl.y-pl.vy<=b.y-b.h+16&&b.inv<=0){bossHit(b);pl.vy=-11;}else if(b.inv<=0||pl.y>b.y-b.h+16)hurt(pl);}}
}
function bossHit(b){if(b.inv>0||b.down)return;b.hp--;b.inv=80;S.moo();shake=12;const lx=leader().x;
 if(b.hp<=0){b.down=1;b.vy=-10;banner(L.th.final?'Koeguy is defeated!':'Koeguy runs away to the next world!');setTimeout(()=>{if(!L||!L.th.boss||mode!=='level')return;L.ents.push(ent({type:'cage',x:12*TS,y:-40,vy:0,w:96,h:70,caps:L.th.cap,fall:1}));},1200);}
 else{banner(b.hp===1?'Moo! One more!':'MOOOO! He\'s getting angry!');L.ents.push(ent({type:'calf',enemy:1,stomp:1,x:(lx<L.W*TS/2?L.W-3:3)*TS,y:11*TS,w:26,h:22,dir:lx<L.W*TS/2?-1:1}));}}
function rescue(e){if(L.clear)return;L.clear=true;L.clearT=0;e.open=1;S.clear();
 e.caps.forEach(id=>{if(!save.rescued.includes(id))save.rescued.push(id);});save.done[L.i]=true;save.houseUsed={};persist();
 for(let i=0;i<40;i++)parts.push({x:e.x,y:e.y-35,vx:(Math.random()-.5)*8,vy:-Math.random()*8,life:70,col:`hsl(${Math.random()*360},90%,60%)`,sz:5,g:1});}

// ---------- drawing the level ----------
function drawBG(th,cx){const g=c.createLinearGradient(0,0,0,VH);g.addColorStop(0,th.sky[0]);g.addColorStop(1,th.sky[1]);c.fillStyle=g;c.fillRect(0,0,VW,VH);
 const par=(f,w)=>-(cx*f)%w,bg=th.bg;
 if(['hills','cherry','sky','bridge','market','city','ice'].includes(bg)){c.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<6;i++){const x=par(0.1,1200)+i*240;[[0,0,26],[24,-8,20],[46,0,24]].forEach(([dx,dy,r])=>{c.beginPath();c.arc((x+dx+1200)%1200-120,70+(i%3)*30+dy,r,0,7);c.fill();});}}
 if(bg==='hills'||bg==='cherry'){for(let L2=0;L2<2;L2++){c.fillStyle=L2?'#7fca6a':'#a9dc8f';if(bg==='cherry')c.fillStyle=L2?'#d8a8c8':'#ecc9dd';const o=par(L2?0.4:0.2,600);for(let i=-1;i<4;i++){c.beginPath();c.ellipse(o+i*600+300,VH-40+L2*30,340,190-L2*50,0,Math.PI,0);c.fill();}}
  if(bg==='cherry'){c.fillStyle='#fff';c.beginPath();c.moveTo(par(0.05,2000)+500,170);c.lineTo(par(0.05,2000)+380,330);c.lineTo(par(0.05,2000)+620,330);c.fill();
   for(let i=0;i<8;i++){const x=(par(0.5,1600)+i*200+1600)%1600-200;c.fillStyle='#6b4a3a';c.fillRect(x,330,8,90);c.fillStyle='#ffb7d5';[[0,320,40],[-30,340,30],[30,340,30]].forEach(([dx,y,r])=>{c.beginPath();c.arc(x+4+dx,y,r,0,7);c.fill();});}}}
 if(bg==='city'||bg==='market'||bg==='bridge'){const o=par(0.35,1000);for(let i=-1;i<11;i++){const x=o+i*100,h=120+((i*53)%70);c.fillStyle=['#c9a98a','#b98a6b','#d8c2a8','#a87a60'][(i+20)%4];c.fillRect(x,VH-90-h,92,h+90);
   c.beginPath();c.moveTo(x,VH-90-h);c.lineTo(x+46,VH-120-h);c.lineTo(x+92,VH-90-h);c.fill();c.fillStyle='rgba(255,240,190,.8)';for(let r=0;r<3;r++)for(let k=0;k<3;k++)c.fillRect(x+12+k*26,VH-70-h+r*34,14,18);}
  if(bg==='city'){const x=par(0.2,1400)+700;c.fillStyle='#c0392b';c.fillRect(x,120,46,300);c.beginPath();c.moveTo(x-6,120);c.lineTo(x+23,50);c.lineTo(x+52,120);c.fill();}
  if(bg==='market'){for(let i=0;i<12;i++){const x=(par(0.6,1440)+i*120+1440)%1440-120;for(let s=0;s<6;s++){c.fillStyle=s%2?'#fff':['#e74c3c','#27ae60','#2980b9'][i%3];c.fillRect(x+s*16,VH-160,16,26);}c.fillStyle='#8a5a3a';c.fillRect(x,VH-134,96,70);}}
  if(bg==='bridge'){c.fillStyle='#5aa6d6';c.fillRect(0,VH-110,VW,110);c.fillStyle='#b89c7a';const o2=par(0.5,240);for(let i=-1;i<6;i++){c.beginPath();c.rect(o2+i*240,VH-180,240,40);c.fill();c.fillStyle='#5aa6d6';c.beginPath();c.ellipse(o2+i*240+120,VH-110,100,60,0,Math.PI,0);c.fill();c.fillStyle='#b89c7a';}}}
 if(bg==='cave'||bg==='neon'||bg==='kitchen'||bg==='fort'){const o=par(0.3,200);c.fillStyle=bg==='cave'?'#b79f72':bg==='neon'?'#d7c4ff':bg==='kitchen'?'#fff':'#a8483a';
  for(let i=-1;i<7;i++){if(bg==='kitchen'){for(let r=0;r<12;r++){c.fillStyle=(i+r)%2?'#fff7e6':'#f3e3c3';c.fillRect(o+i*200,r*40,200,40);}c.fillStyle='#8a5a3a';c.fillRect(o+i*200+30,140,140,10);EMO(c,['🍳','🥘','🫖','🍲'][(i+8)%4],o+i*200+70,120,34);EMO(c,'🧂',o+i*200+130,124,22);}
   else{c.beginPath();c.moveTo(o+i*200,0);c.lineTo(o+i*200+40,90+(i%3)*30);c.lineTo(o+i*200+80,0);c.fill();}}
  if(bg==='neon')for(let i=0;i<6;i++){c.fillStyle=`hsla(${(F*2+i*60)%360},90%,65%,.25)`;c.beginPath();c.arc((i*190+F)%1100-60,140+Math.sin(F*0.03+i)*40,60,0,7);c.fill();}
  if(bg==='fort'){c.fillStyle='#5a2a24';const x=par(0.2,1200)+300;c.fillRect(x,180,400,260);for(let k=0;k<10;k++)c.fillRect(x+k*40,160,24,24);c.fillStyle='#2a1512';c.beginPath();c.ellipse(x+200,440,50,80,0,Math.PI,0);c.fill();EMO(c,'🐮',x+200,240,50);}}
 if(bg==='reef'){for(let i=0;i<5;i++){c.fillStyle='rgba(255,255,255,.12)';c.beginPath();const x=par(0.15,1200)+i*260;c.moveTo(x,0);c.lineTo(x+60,0);c.lineTo(x+160,VH);c.lineTo(x+80,VH);c.fill();}
  for(let i=0;i<14;i++){const x=(par(0.5,1400)+i*100+1400)%1400-100;c.strokeStyle='#2e9a6a';c.lineWidth=6;c.beginPath();c.moveTo(x,VH);c.quadraticCurveTo(x+Math.sin(F*0.03+i)*20,VH-80,x+5,VH-150-(i%3)*30);c.stroke();}
  for(let i=0;i<12;i++){c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1.5;c.beginPath();c.arc((i*83)%VW,VH-((F*1.2+i*60)%VH),3+(i%3),0,7);c.stroke();}}
 if(bg==='ice'){c.fillStyle='rgba(120,255,200,.25)';c.beginPath();c.moveTo(0,60);for(let x=0;x<=VW;x+=40)c.lineTo(x,60+Math.sin(x*0.01+F*0.01)*30);c.lineTo(VW,140);c.lineTo(0,140);c.fill();
  const o=par(0.3,500);c.fillStyle='#e8f6ff';for(let i=-1;i<4;i++){c.beginPath();c.moveTo(o+i*500,VH);c.lineTo(o+i*500+120,VH-230);c.lineTo(o+i*500+220,VH-170);c.lineTo(o+i*500+330,VH);c.fill();}}
 if(bg==='lava'){c.fillStyle='#8a3a2a';const o=par(0.2,700);for(let i=-1;i<3;i++){c.beginPath();c.moveTo(o+i*700,VH);c.lineTo(o+i*700+250,VH-260);c.lineTo(o+i*700+320,VH-260);c.lineTo(o+i*700+560,VH);c.fill();c.fillStyle='#ff7a2a';c.fillRect(o+i*700+262,VH-262,48,8);c.fillStyle='#8a3a2a';}}
 if(bg==='sky'){c.fillStyle='rgba(150,120,100,.4)';const o=par(0.15,900);for(let i=-1;i<3;i++)for(let k=0;k<9;k++){const h=40+((k*37)%60);c.fillRect(o+i*900+k*100,VH-h,80,h);}}
}
function drawTile(ch,px,py,th,tx,ty){
 const bump=L.bump[tx+','+ty]?-Math.sin(L.bump[tx+','+ty]/8*Math.PI)*8:0;py+=bump;
 if(ch==='#'||ch==='g'){c.fillStyle=th.fill;c.fillRect(px,py,TS,TS);c.fillStyle='rgba(0,0,0,.08)';if((tx*7+ty*3)%4===0)c.fillRect(px+6,py+10,6,5);if((tx*5+ty)%5===0)c.fillRect(px+20,py+22,5,4);
  if(ch==='g'){c.fillStyle=th.top;c.fillRect(px,py,TS,9);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(px,py,TS,2);if(th.snow||th.ice){c.fillStyle='#fff';c.beginPath();c.arc(px+8,py+9,5,0,Math.PI);c.arc(px+24,py+9,4,0,Math.PI);c.fill();}}}
 else if(ch==='b'){c.fillStyle=th.brick;c.fillRect(px,py,TS,TS);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(px,py+15,TS,2);c.fillRect(px+15,py,2,15);c.fillRect(px+7,py+17,2,15);c.fillRect(px+23,py+17,2,15);c.fillStyle='rgba(255,255,255,.2)';c.fillRect(px,py,TS,2);}
 else if(ch==='?'){c.fillStyle='#f5b81c';RR(c,px+1,py+1,TS-2,TS-2,4);c.fill();c.strokeStyle='#a86a00';c.lineWidth=2;c.stroke();c.fillStyle='#fff';c.font='bold 20px "Trebuchet MS"';c.textAlign='center';c.textBaseline='middle';c.fillText('?',px+16,py+17+Math.sin(F*0.1)*1);}
 else if(ch==='u'){c.fillStyle='#a07a52';RR(c,px+1,py+1,TS-2,TS-2,4);c.fill();c.fillStyle='rgba(0,0,0,.2)';[[6,6],[24,6],[6,24],[24,24]].forEach(([a,b])=>c.fillRect(px+a,py+b,3,3));}
 else if(ch==='p'){c.fillStyle=th.brick;c.fillRect(px+2,py,TS-4,TS);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(px+5,py,5,TS);c.fillStyle='rgba(0,0,0,.15)';c.fillRect(px+TS-9,py,5,TS);}
 else if(ch==='='){if(th.clouds){c.fillStyle='#fff';[[8,10],[16,6],[24,10]].forEach(([a,r])=>{c.beginPath();c.arc(px+a,py+r+2,10,0,7);c.fill();});}
  else{c.fillStyle=th.ice?'#c8ecff':'#b07a45';c.fillRect(px,py,TS,10);c.fillStyle='rgba(0,0,0,.2)';c.fillRect(px,py+8,TS,2);c.fillRect(px+30,py,2,10);}}
 else if(ch==='^'){c.fillStyle=th.ice?'#bfe8ff':'#9aa3ad';for(let k=0;k<3;k++){c.beginPath();c.moveTo(px+k*11,py+TS);c.lineTo(px+k*11+5.5,py+10);c.lineTo(px+k*11+11,py+TS);c.fill();}}
 else if(ch==='~'){c.fillStyle='#ff6a1a';c.fillRect(px,py+8,TS,TS-8);c.fillStyle='#ffc93c';c.beginPath();c.arc(px+16,py+10+Math.sin(F*0.1+tx)*3,8,Math.PI,0);c.fill();}
}
function drawEnemy(e){const sq=e.dying&&e.vy===0;c.save();c.translate(e.x,e.y);if(sq){c.scale(1.3,0.35);}if(e.dying&&e.vy!==0)c.scale(1,-1),c.translate(0,e.h);
 const f=e.dir>0?1:-1,wk=Math.sin(e.t*0.3);
 if(e.type==='calf'){c.scale(-f,1);E(c,-6+wk*2,-2,3,3,'#4a3020');E(c,6-wk*2,-2,3,3,'#4a3020');E(c,0,-11,13,10,'#fff');E(c,-5,-13,4,3,'#222',0,false);E(c,6,-8,3,2.5,'#222',0,false);
  E(c,-12,-15,7,6,'#fff');E(c,-16,-12,4,3,'#f4a3b4');eyeS(c,-12,-17,1.8);c.fillStyle='#e8dcc0';c.beginPath();c.moveTo(-10,-20);c.lineTo(-8,-26);c.lineTo(-6,-20);c.fill();lineP(c,[-14,-20,-10,-19],'#111',1.5);}
 else if(e.type==='crab'){E(c,0,-9,13,8,'#e8553c');eyeS(c,-4,-18,2);eyeS(c,4,-18,2);lineP(c,[-4,-15,-4,-17],'#e8553c',2);lineP(c,[4,-15,4,-17],'#e8553c',2);E(c,-15,-12,5,4,'#e8553c');E(c,15,-12,5,4,'#e8553c');for(let k=-1;k<=1;k+=2)lineP(c,[k*8,-4,k*13,0],'#c43',2);}
 else if(e.type==='spiky'){c.scale(-f,1);c.fillStyle='#6b4a2f';for(let k=0;k<9;k++){const a=Math.PI+k*Math.PI/8;c.beginPath();c.moveTo(Math.cos(a)*8,-10+Math.sin(a)*8);c.lineTo(Math.cos(a)*18,-10+Math.sin(a)*18);c.lineTo(Math.cos(a+0.2)*8,-10+Math.sin(a+0.2)*8);c.fill();}
  E(c,0,-9,13,9,'#8b6a4a');E(c,-11,-7,5,4,'#e8c9a0');eyeS(c,-10,-9,1.5);E(c,-15,-6,1.6,1.6,'#222',0,false);}
 else if(e.type==='flyer'){const k=e.kind,flap=Math.sin(e.t*0.4)*6;
  if(k==='bat'){c.fillStyle='#5a4a7a';c.beginPath();c.moveTo(0,-10);c.lineTo(-20,-16+flap);c.lineTo(-10,-6);c.lineTo(0,-8);c.lineTo(10,-6);c.lineTo(20,-16+flap);c.fill();E(c,0,-10,7,7,'#5a4a7a');eyeS(c,-2,-12,1.5,'#ffd23f',false);eyeS(c,2,-12,1.5,'#ffd23f',false);}
  else if(k==='jelly'){E(c,0,-14,11,9,'rgba(255,140,220,.8)');for(let j=-6;j<=6;j+=4)lineP(c,[j,-6,j+Math.sin(e.t*0.1+j)*3,6],'rgba(255,140,220,.8)',2);eyeS(c,-3,-15,1.5);eyeS(c,3,-15,1.5);}
  else if(k==='fly'){E(c,-6,-18+flap/3,6,4,'rgba(200,230,255,.8)');E(c,6,-18-flap/3,6,4,'rgba(200,230,255,.8)');E(c,0,-10,7,6,'#333');eyeS(c,-3,-12,2,'#c0392b',false);eyeS(c,3,-12,2,'#c0392b',false);}
  else{c.scale(-f,1);E(c,0,-10,10,6,'#fff');c.fillStyle='#ddd';c.beginPath();c.moveTo(-2,-12);c.lineTo(8,-24+flap);c.lineTo(10,-11);c.fill();E(c,-10,-12,5,4,'#fff');c.fillStyle='#f5a623';c.beginPath();c.moveTo(-14,-12);c.lineTo(-21,-11);c.lineTo(-14,-9);c.fill();eyeS(c,-11,-13,1.3);EMO(c,'🐄',6,-2,8);}}
 c.restore();}
function drawBoss(b){c.save();c.translate(b.x,b.y);if(b.down){c.rotate(b.ang);}if(b.inv>0&&F%6<3)c.globalAlpha=0.5;
 drawChar(c,KOEGUY,0,0,F,{s:1.9,face:nearestP(b.x).x<b.x?-1:1,walk:b.onGround,noShadow:1});c.restore();
 c.fillStyle='rgba(36,48,74,.85)';RR(c,VW/2-110+cam,14,220,26,13);c.fill();c.fillStyle='#fff';c.font='bold 14px "Trebuchet MS"';c.textAlign='center';c.textBaseline='middle';c.fillText('KOEGUY  '+'❤'.repeat(Math.max(0,b.hp)),VW/2+cam,27);}
function drawCage(e){const x=e.x,y=e.y,w=e.w,h=e.h;
 (e.caps||[]).forEach((id,i)=>{const ch=byId(id);const n=e.caps.length,px=x-w/2+w*(i+0.5)/n,hop=e.open?-Math.abs(Math.sin(F*0.15+i))*16-Math.min(30,(L.clearT||0)):0;drawChar(c,ch,px,y-6+hop,F,{s:0.8,walk:!!e.open,noBuddy:0});});
 if(!e.open){c.strokeStyle='#5a5f66';c.lineWidth=4;for(let k=0;k<=8;k++){c.beginPath();c.moveTo(x-w/2+k*w/8,y-h);c.lineTo(x-w/2+k*w/8,y-4);c.stroke();}}
 c.fillStyle='#7a5a3a';c.fillRect(x-w/2-4,y-6,w+8,6);if(!e.open){c.fillRect(x-w/2-4,y-h-6,w+8,8);EMO(c,'🔒',x,y-h-14,16);}
 else{c.save();c.translate(x-w/2,y-h);c.rotate(-1.2);c.fillStyle='#7a5a3a';c.fillRect(0,-6,w+8,8);c.restore();}
 if(!e.open&&!L.th.boss){c.fillStyle='rgba(255,255,255,.9)';RR(c,x-56,y-h-48,112,20,10);c.fill();c.fillStyle='#24304a';c.font='bold 11px "Trebuchet MS"';c.textAlign='center';c.textBaseline='middle';c.fillText('Touch to free them!',x,y-h-38);}}
function drawLevel(){const th=L.th;c.save();if(shake>0){shake--;c.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);}
 drawBG(th,cam);c.save();c.translate(-Math.round(cam),0);
 const t0=Math.floor(cam/TS),t1=t0+VW/TS+1;for(let ty=0;ty<LH;ty++)for(let tx=t0;tx<=t1;tx++){const ch=tileAt(tx,ty);if(ch!=='.')drawTile(ch,tx*TS,ty*TS,th,tx,ty);}
 for(const e of L.ents){if(Math.abs(e.x-cam-VW/2)>VW)continue;
  if(e.type==='fish'||e.type==='pow')continue;
  else if(e.type==='flag'){c.fillStyle='#ccc';c.fillRect(e.x-2,e.y-64,4,64);c.fillStyle=e.got?'#2e7fd6':'#aaa';c.beginPath();c.moveTo(e.x+2,e.y-64);c.lineTo(e.x+30,e.y-55);c.lineTo(e.x+2,e.y-46);c.fill();if(e.got)EMO(c,'🐧',e.x+13,e.y-56,10);}
  else if(e.type==='cage')drawCage(e);
  else if(e.type==='mover'){const x0=e.x-e.w/2,ic=L.th.ice||L.th.snow,cl=L.th.clouds;
   if(cl){c.fillStyle='#fff';for(let k=8;k<e.w;k+=14){c.beginPath();c.arc(x0+k,e.y+6,10,0,7);c.fill();}c.fillStyle='rgba(120,150,200,.35)';c.fillRect(x0,e.y+12,e.w,3);}
   else{c.fillStyle=ic?'#bfe6ff':'#a8703e';RR(c,x0,e.y,e.w,12,4);c.fill();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.5;c.stroke();c.fillStyle='rgba(255,255,255,.35)';c.fillRect(x0+3,e.y+2,e.w-6,2);
    c.fillStyle='#5a5f66';[x0+6,x0+e.w-6].forEach(bx=>{c.beginPath();c.arc(bx,e.y+7,2,0,7);c.fill();});}
   c.fillStyle='rgba(255,255,255,.8)';c.font='bold 10px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(e.ax==='h'?'◀ ▶':'▲▼',e.x,e.y+7);}
  else if(e.type==='firebar'){for(let k=1;k<=e.n;k++){const bx=e.x+Math.cos(e.a)*k*14,by=e.y+Math.sin(e.a)*k*14;E(c,bx,by,6.5,6.5,'#ff6a1a',0,false);E(c,bx,by,3.5,3.5,'#ffe066',0,false);}}
  else if(e.type==='ball'&&e.kind==='boom'){c.save();c.translate(e.x,e.y-9);c.rotate(F*0.5);drawPow(c,'boom',0,0,0.7,true);c.restore();}
  else if(e.type==='ball'&&e.kind==='bubble'){c.fillStyle='rgba(140,210,255,.35)';c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=1.5;c.beginPath();c.arc(e.x,e.y-9,10,0,7);c.fill();c.stroke();E(c,e.x-3,e.y-13,3,2,'rgba(255,255,255,.9)',-0.5,false);}
  else if(e.type==='ball'){if(e.kind==='fire'){E(c,e.x,e.y-6,7,7,'#ff6a1a',0,false);E(c,e.x,e.y-6,4,4,'#ffe066',0,false);}else E(c,e.x,e.y-6,6,6,'#fff');}
  else if(e.boss)drawBoss(e);
  else if(e.enemy)drawEnemy(e);}
 for(const pl of PL){if(pl.inv>0&&F%6<3)continue;
  const aura=pl.star>0?`hsla(${F*10%360},95%,60%,.55)`:pl.power?POW[pl.power].aura:null,sz=(pl.small?SMALL:1)*gearSize();
  if(aura){c.fillStyle=aura;c.beginPath();c.arc(pl.x,pl.y-16*sz,23*sz,0,7);c.fill();}
  if(pl.power==='cloud'&&!pl.dead)drawPow(c,'cloud',pl.x,pl.y+2,0.7*sz,true);
  c.save();if(pl.dead){c.translate(pl.x,pl.y-15);c.rotate(pl.dead*0.2);c.translate(-pl.x,-(pl.y-15));}
  else if(pl.slide){c.translate(pl.x,pl.y-6);c.rotate(pl.face*1.35);c.translate(-pl.x,-(pl.y-6));}
  drawChar(c,charOf(pl.slot),pl.x,pl.y,F,{face:pl.face,walk:pl.onGround&&Math.abs(pl.vx)>0.4,s:0.95*sz});c.restore();
  if(pl.power==='prop'&&!pl.dead&&!pl.slide)drawProp(c,pl.x,pl.y-58*sz,0.8*sz,pl.spin>0?0.9:pl.propUsed&&!pl.onGround?0.5:0.15);
  if(PL.length>1&&!pl.dead){const tag='P'+(pl.slot+1),ty=pl.y-72*sz;c.fillStyle=PCOL[pl.slot];RR(c,pl.x-13,ty-9,26,16,8);c.fill();c.beginPath();c.moveTo(pl.x-5,ty+7);c.lineTo(pl.x+5,ty+7);c.lineTo(pl.x,ty+13);c.fill();
   c.fillStyle='#fff';c.font='bold 11px "Trebuchet MS"';c.textAlign='center';c.textBaseline='middle';c.fillText(tag,pl.x,ty);}}
 for(const p of parts){if(p.fish)drawFish(c,p.x,p.y,0.9);else{c.fillStyle=p.col;c.fillRect(p.x-p.sz/2,p.y-p.sz/2,p.sz,p.sz);}}
 c.restore();
 if(th.dark){const ld=leader(),g=c.createRadialGradient(ld.x-cam,ld.y-20,60,ld.x-cam,ld.y-20,330+(PL.length-1)*60);g.addColorStop(0,'rgba(40,30,20,0)');g.addColorStop(1,'rgba(40,30,20,.72)');c.fillStyle=g;c.fillRect(0,0,VW,VH);}
 if(th.swim){c.fillStyle='rgba(60,160,230,.12)';c.fillRect(0,0,VW,VH);}
 // fish and power-ups on top, so they are always easy to see
 c.save();c.translate(-Math.round(cam),0);c.globalAlpha=1;
 for(const e of L.ents){if(!e.alive||Math.abs(e.x-cam-VW/2)>VW)continue;
  if(e.type==='fish')drawFish(c,e.x,e.y+Math.sin(F*0.08+e.x)*2,1);
  else if(e.type==='pow')drawPow(c,e.kind,e.x,e.y-12,1);}
 c.restore();
 hud();c.restore();
 if(L.paused)panel('Paused',['Esc / P / + : continue','Q : back to the world map']);
 if(L.clear&&L.clearT>40){const LV=LEVELS[L.i],names=L.th.cap.map(id=>byId(id).n).join(', ');
  panel(L.th.final?'Koeguy is beaten!':L.th.boss?'Castle cleared!':'Level clear!',['Rescued: '+names,'They can now be played on the world map.',L.th.boss&&!L.th.final?`Koeguy ran away to World ${LV.w+2}: ${WORLDS[LV.w+1].name}!`:`🐟 ${L.fishL} fish in this level`,'Space / A : continue']);}
 if(L.gameOver)panel('Game over',['Koeguy got you this time... back to the map!']);
}
function powLabel(pl){return pl?(pl.small?'small ':'')+(pl.star>0?'⭐ star':'')+(pl.power?' '+POW[pl.power].n:''):'';}
function hud(){const ch=me(),p1=PL.find(p=>p.slot===0)||P;c.fillStyle='rgba(255,255,255,.9)';RR(c,10,10,250,46,14);c.fill();drawChar(c,ch,34,50,F,{s:0.7,noShadow:1});
 c.fillStyle='#24304a';c.font='bold 14px "Trebuchet MS"';c.textAlign='left';c.textBaseline='middle';c.fillText((PL.length>1?'P1 ':'')+(ch.short||ch.n),58,24,195);
 c.font='13px "Trebuchet MS"';c.fillText(`❤️ ×${lives}   🐟 ${save.fish}  ${powLabel(p1)}`,58,43,195);
 PL.filter(p=>p.slot>0).forEach((pl,k)=>{const x=268+k*74,o=charOf(pl.slot);c.fillStyle='rgba(255,255,255,.9)';RR(c,x,10,68,46,14);c.fill();c.strokeStyle=PCOL[pl.slot];c.lineWidth=3;c.stroke();
  drawChar(c,o,x+22,50,F,{s:0.6,noShadow:1});c.fillStyle=PCOL[pl.slot];c.font='bold 13px "Trebuchet MS"';c.textAlign='left';c.fillText('P'+(pl.slot+1),x+40,24);if(pl.power||pl.star>0)drawPow(c,pl.star>0?'star':pl.power,x+52,44,0.5);});
 c.textAlign='right';c.fillStyle='rgba(255,255,255,.9)';const nm=`${LEVELS[L.i].code}  ${L.th.name}`;c.font='bold 14px "Trebuchet MS"';const w=c.measureText(nm).width+28;RR(c,VW-10-w,10,w,28,14);c.fill();c.fillStyle='#24304a';c.fillText(nm,VW-24,25);
 if(bannerT>0){bannerT--;c.globalAlpha=Math.min(1,bannerT/20);c.fillStyle='#24304a';c.font='bold 22px Georgia';c.textAlign='center';c.fillText(bannerTxt,VW/2,90);c.globalAlpha=1;}}
function panel(title,lines){c.fillStyle='rgba(20,30,50,.45)';c.fillRect(0,0,VW,VH);const w=560,h=90+lines.length*26;c.fillStyle='#fffdf6';RR(c,VW/2-w/2,VH/2-h/2,w,h,18);c.fill();c.strokeStyle='#24304a';c.lineWidth=3;c.stroke();
 c.fillStyle='#24304a';c.textAlign='center';c.textBaseline='middle';c.font='bold 30px Georgia';c.fillText(title,VW/2,VH/2-h/2+38);c.font='15px "Trebuchet MS"';lines.forEach((l,i)=>c.fillText(l,VW/2,VH/2-h/2+78+i*26));}

// ---------- fish & power-up drawings (no emoji, so they always show up clearly) ----------
function drawFish(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=1;
 c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(0,0,15,11,0,0,7);c.fill();
 c.fillStyle='#2e8fe0';c.strokeStyle='#14446e';c.lineWidth=1.4;c.lineJoin='round';
 c.beginPath();c.moveTo(5,0);c.lineTo(13,-6);c.lineTo(13,6);c.closePath();c.fill();c.stroke();
 c.beginPath();c.ellipse(-2,0,9,6,0,0,7);c.fill();c.stroke();
 c.fillStyle='#9fd8ff';c.beginPath();c.ellipse(-3,2,5,2.4,0,0,7);c.fill();
 c.fillStyle='#fff';c.beginPath();c.arc(-6,-1.5,2.1,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.arc(-6.5,-1.5,1.1,0,7);c.fill();
 c.restore();}
function drawProp(c,x,y,s,spd){c.save();c.translate(x,y);c.scale(s,s);c.lineWidth=1.4;c.strokeStyle='#24304a';
 c.fillStyle='#2fa84f';c.beginPath();c.arc(0,0,9,Math.PI,0);c.closePath();c.fill();c.stroke();c.fillStyle='#ffd23f';c.fillRect(-9,-2,18,3);
 c.fillStyle='#555';c.fillRect(-1,-15,2,7);const w=Math.cos(F*spd)*16;
 c.fillStyle='#e8453c';c.beginPath();c.ellipse(w/2,-15,Math.abs(w)/2+1,2.6,0,0,7);c.fill();c.fillStyle='#2e7fd6';c.beginPath();c.ellipse(-w/2,-15,Math.abs(w)/2+1,2.6,0,0,7);c.fill();
 c.restore();}
function powEyes(c,y){c.fillStyle='#24304a';[-3.5,3.5].forEach(dx=>{c.beginPath();c.ellipse(dx,y,1.6,2.4,0,0,7);c.fill();});}
function drawPow(c,k,x,y,s=1,noGlow){c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=1;
 if(!noGlow){const gl=c.createRadialGradient(0,0,4,0,0,24);gl.addColorStop(0,'rgba(255,255,255,.95)');gl.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gl;c.beginPath();c.arc(0,0,24,0,7);c.fill();}
 c.lineJoin='round';c.lineCap='round';c.strokeStyle='#24304a';c.lineWidth=1.6;
 if(k==='snow'){c.fillStyle='#e0a86a';c.beginPath();c.moveTo(-9,1);c.lineTo(9,1);c.lineTo(0,16);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(120,70,30,.6)';c.lineWidth=1;c.beginPath();c.moveTo(-5,3);c.lineTo(2,11);c.moveTo(5,3);c.lineTo(-2,11);c.stroke();
  c.strokeStyle='#24304a';c.lineWidth=1.6;c.fillStyle='#fff';c.beginPath();c.arc(0,-4,10,0,7);c.fill();c.stroke();
  c.fillStyle='#4fb3ff';c.beginPath();c.arc(-3,-9,4,0,7);c.fill();c.beginPath();c.arc(3,-10,3,0,7);c.fill();powEyes(c,-2);}
 else if(k==='fire'){c.fillStyle='#e8321e';c.beginPath();c.moveTo(0,-16);c.bezierCurveTo(11,-6,13,7,0,15);c.bezierCurveTo(-13,7,-11,-6,0,-16);c.fill();c.stroke();
  c.fillStyle='#ffb000';c.beginPath();c.moveTo(0,-6+Math.sin(F*0.3)*2);c.bezierCurveTo(6,0,7,8,0,12);c.bezierCurveTo(-7,8,-6,0,0,-6+Math.sin(F*0.3)*2);c.fill();
  c.fillStyle='#3a9a3a';c.fillRect(-2,-20,4,6);powEyes(c,3);}
 else if(k==='cloud'){c.fillStyle='#ffffff';c.strokeStyle='#8fb0cf';[[-8,2,8],[0,-4,10],[8,2,8]].forEach(([a,b,r])=>{c.beginPath();c.arc(a,b,r,0,7);c.fill();c.stroke();});
  c.beginPath();c.ellipse(0,5,15,6,0,0,7);c.fill();[[-8,2,7],[0,-4,9],[8,2,7]].forEach(([a,b,r])=>{c.beginPath();c.arc(a,b,r,0,7);c.fill();});powEyes(c,1);}
 else if(k==='star'){c.fillStyle=`hsl(${48+Math.sin(F*0.2)*10},100%,55%)`;c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?7:16;c.lineTo(Math.cos(a)*r,Math.sin(a)*r+1);}c.closePath();c.fill();c.stroke();powEyes(c,1);}
 else if(k==='boom'){c.fillStyle='#f4a020';c.beginPath();c.moveTo(-15,8);c.quadraticCurveTo(0,-20,15,8);c.lineTo(9,11);c.quadraticCurveTo(0,-7,-9,11);c.closePath();c.fill();c.stroke();
  c.fillStyle='#e8453c';c.beginPath();c.arc(-12,9,2.5,0,7);c.arc(12,9,2.5,0,7);c.fill();}
 else if(k==='bubble'){c.fillStyle='rgba(140,210,255,.6)';c.strokeStyle='#4fa6e0';c.beginPath();c.arc(0,0,13,0,7);c.fill();c.stroke();
  c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.ellipse(-5,-6,4,2.5,-0.6,0,7);c.fill();powEyes(c,2);}
 else if(k==='prop'){drawProp(c,0,8,1.2,0.2);}
 else if(k==='magnet'){c.lineCap='butt';c.strokeStyle='#24304a';c.lineWidth=10;c.beginPath();c.moveTo(-9,-12);c.lineTo(-9,0);c.arc(0,0,9,Math.PI,0,true);c.lineTo(9,-12);c.stroke();
  c.strokeStyle='#e8453c';c.lineWidth=7;c.stroke();c.fillStyle='#d8dde3';c.fillRect(-12.5,-15,7,5);c.fillRect(5.5,-15,7,5);}
 else if(k==='peng'){c.fillStyle='#f28c28';c.beginPath();c.ellipse(-5,14,5,2.5,0,0,7);c.ellipse(5,14,5,2.5,0,0,7);c.fill();
  c.fillStyle='#1c2030';c.beginPath();c.ellipse(0,0,12,15,0,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.ellipse(1,4,7.5,9.5,0,0,7);c.fill();
  c.beginPath();c.arc(-3,-7,2.4,0,7);c.arc(4,-7,2.4,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.arc(-3,-7,1.2,0,7);c.arc(4,-7,1.2,0,7);c.fill();
  c.fillStyle='#f28c28';c.beginPath();c.moveTo(-2,-4);c.lineTo(3,-4);c.lineTo(0.5,-1);c.fill();}
 else if(k==='life'){c.fillStyle='#ff4f7b';c.beginPath();c.moveTo(0,14);c.bezierCurveTo(-18,2,-12,-16,0,-6);c.bezierCurveTo(12,-16,18,2,0,14);c.fill();c.stroke();
  c.fillStyle='#fff';c.font='bold 10px "Trebuchet MS"';c.textAlign='center';c.textBaseline='middle';c.fillText('+3',0,1);}
 c.restore();}

// ---------- world map ----------
const STRIP=(VW-48)/(ROSTER.length-1);
const lvDone=i=>!!save.done[i];
const worldOpen=w=>w===0||lvDone(WORLDS[w-1].last);
function nodeOpen(w,j){if(!worldOpen(w))return false;const p=WORLDS[w].path;for(let k=j-1;k>=0;k--)if(p[k].lv!==undefined)return lvDone(p[k].lv);return true;}
function nodePos(w,j){const n=WORLDS[w].path.length;return MAPPOS[Math.round(j*(MAPPOS.length-1)/(n-1))];}
function nodeOfLevel(i){const LV=LEVELS[i];return {w:LV.w,j:WORLDS[LV.w].path.findIndex(p=>p.lv===i)};}
function say(t){mapMsg=t;mapMsgT=130;}
function goMapAt(i,after){mode='map';menu=-1;const LV=LEVELS[i];
 if(after&&LV.castle&&!LV.final&&lvDone(i)){curW=LV.w+1;node=0;say(`Welcome to World ${curW+1}: ${WORLDS[curW].name}!`);return;}
 const p=nodeOfLevel(i);curW=p.w;node=p.j;}
function goMap(){mode='map';menu=-1;let k=0;while(k<LEVELS.length-1&&lvDone(k))k++;const p=nodeOfLevel(k);curW=p.w;node=p.j;}
function updMap(){
 if(menu>=0){updMenu();return;}
 const path=WORLDS[curW].path;
 if(P_('r')||P_('u')){if(node<path.length-1){if(nodeOpen(curW,node+1))node++;else say('Clear this level first!');}
  else if(curW<WORLDS.length-1){if(worldOpen(curW+1)){curW++;node=0;}else say('Beat Koeguy in the castle to open the next world!');}}
 if(P_('l')||P_('d')){if(node>0)node--;else if(curW>0){curW--;node=WORLDS[curW].path.length-1;}}
 SLOTS.forEach(s=>{if(s.on){const o=IN[s.i];if(o.now.cyc&&!o.prev.cyc)cycle(1,s.i);}});
 if(P_('item')){if(save.items.length)menu=0;else say('No items yet. Visit an Iglo House!');}
 else if(P_('ok'))enterNode();
}
function enterNode(){const nd=WORLDS[curW].path[node];if(!nodeOpen(curW,node))return;
 if(nd.house!==undefined){if(save.houseUsed[curW]){say('The Iglo House opens again after your next level.');return;}openHouse();return;}
 startLevel(nd.lv);}
function updMenu(){const n=save.items.length;if(!n){menu=-1;return;}
 if(P_('r'))menu=(menu+1)%n;if(P_('l'))menu=(menu-1+n)%n;
 if(P_('ok')){const k=save.items.splice(menu,1)[0];
  if(k==='life'){lives+=3;say('+3 lives!');}else if(k==='star'){if(save.pending)save.items.push(save.pending);save.pending=k;say('Your next level starts with Star Power!');}else{SLOTS.forEach(s=>{if(s.on){const st=PS(s.i);st.power=k;st.small=false;}});say(`Everyone now has ${POW[k].n} until they get hit!`);}
  persist();S.power();menu=-1;return;}
 if(P_('item')||P_('start'))menu=-1;}
function cycle(d,slot=0){const list=ROSTER.filter(r=>save.rescued.includes(r.id));const cur=charOf(slot).id;let i=list.findIndex(r=>r.id===cur);const nid=list[(i+d+list.length)%list.length].id;if(slot===0)save.cur=nid;else save.curs[slot]=nid;persist();snd(660+slot*60,0.06);}
function drawIglo(x,y,used){c.fillStyle=used?'#c9d3dc':'#ffffff';c.strokeStyle='#5a86ad';c.lineWidth=2;c.beginPath();c.arc(x,y+4,22,Math.PI,0);c.closePath();c.fill();c.stroke();
 c.strokeStyle='rgba(90,134,173,.5)';c.lineWidth=1;[-8,0].forEach(dy=>{c.beginPath();c.moveTo(x-20,y+dy);c.lineTo(x+20,y+dy);c.stroke();});
 c.fillStyle='#2e5f9e';c.beginPath();c.arc(x,y+4,8,Math.PI,0);c.fill();
 c.strokeStyle='#5a5f66';c.lineWidth=2;c.beginPath();c.moveTo(x+12,y-14);c.lineTo(x+12,y-30);c.stroke();c.fillStyle=used?'#9aa3ad':'#e8453c';c.beginPath();c.moveTo(x+12,y-30);c.lineTo(x+26,y-25);c.lineTo(x+12,y-20);c.fill();}
function drawMap(){const W=WORLDS[curW],path=W.path,g=c.createLinearGradient(0,0,0,VH);g.addColorStop(0,W.map[0]);g.addColorStop(1,W.map[1]);c.fillStyle=g;c.fillRect(0,0,VW,VH);
 const R=rng(curW*99+7),pts=path.map((p,j)=>nodePos(curW,j));
 for(let i=0;i<60;i++){const x=R()*VW,y=95+R()*410;if(pts.some(([a,b])=>Math.hypot(a-x,b-y)<44)||(x>550&&y>400))continue;
  if(curW===1){c.fillStyle='#5f8fae';c.beginPath();c.moveTo(x,y-22);c.lineTo(x-11,y);c.lineTo(x+11,y);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(x,y-22);c.lineTo(x-5,y-12);c.lineTo(x+5,y-12);c.fill();}
  else if(curW===3){c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.beginPath();c.arc(x,y,8,Math.PI*1.1,Math.PI*1.9);c.stroke();}
  else if(curW===2||curW===5){E(c,x,y,10,7,W.tree,0,false);E(c,x-3,y-3,4,3,'rgba(255,255,255,.25)',0,false);}
  else{E(c,x,y,9,9,W.tree,0,false);E(c,x+5,y-4,6,6,'rgba(255,255,255,.2)',0,false);}}
 if(curW===0){c.fillStyle='#8d949c';c.fillRect(20,446,50,40);c.fillStyle='#5b636d';c.beginPath();c.moveTo(15,448);c.lineTo(45,424);c.lineTo(75,448);c.fill();c.fillStyle='#2e7fd6';[[26,456],[52,456]].forEach(([a,b])=>c.fillRect(a,b,10,10));}
 c.setLineDash([8,8]);c.strokeStyle='#fff8e0';c.lineWidth=6;c.lineCap='round';c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.setLineDash([]);
 path.forEach((nd,j)=>{const [x,y]=pts[j],open=nodeOpen(curW,j);
  if(nd.house!==undefined){drawIglo(x,y,!!save.houseUsed[curW]||!open);return;}
  const LV=LEVELS[nd.lv],done=lvDone(nd.lv);
  if(LV.castle){c.fillStyle=open?'#7a2e26':'#888';c.fillRect(x-30,y-40,60,40);for(let k=0;k<4;k++)c.fillRect(x-30+k*17,y-50,10,12);c.fillStyle='#2a1512';c.beginPath();c.arc(x,y-4,9,Math.PI,0);c.fill();c.fillRect(x-9,y-4,18,4);EMO(c,done?'🏳️':'🐮',x,y-24,18);}
  else{E(c,x,y,18,12,done?'#f5c518':open?'#fff':'#9aa3ad');c.fillStyle='#24304a';c.font='bold 13px "Trebuchet MS"';c.textAlign='center';c.textBaseline='middle';c.fillText(open?(done?'★':LV.k+1):'🔒',x,y+1);}});
 const [nx,ny]=pts[node],onS=SLOTS.filter(s=>s.on);
 onS.forEach((s,k)=>{const ox=(k-(onS.length-1)/2)*26;drawChar(c,charOf(s.i),nx+ox,ny-10-Math.abs(Math.sin(F*0.1+k))*5,F,{s:(onS.length>1?0.8:1)*(PS(s.i).small?SMALL:1)});
  const pw=PS(s.i).power;if(pw)drawPow(c,pw,nx+ox+12,ny-42,0.45,true);
  if(onS.length>1){c.fillStyle=PCOL[s.i];c.font='bold 10px "Trebuchet MS"';c.textAlign='center';c.textBaseline='middle';c.fillText('P'+(s.i+1),nx+ox,ny+12);}});
 // roster strip
 c.fillStyle='rgba(255,255,255,.85)';RR(c,8,6,VW-16,58,12);c.fill();
 ROSTER.forEach((r,i)=>{const x=24+i*STRIP,ok=save.rescued.includes(r.id);
  const who=onS.filter(s=>charOf(s.i).id===r.id);who.forEach((s,k)=>{c.fillStyle=PCOL[s.i];RR(c,x-10,10+k*4,20,50-k*4,6);c.fill();});
  if(ok)drawChar(c,r,x,48,0,{s:0.52,noShadow:1,noBuddy:1});else{c.fillStyle='#c5ccd4';c.beginPath();c.arc(x,36,8,0,7);c.fill();c.fillStyle='#fff';c.font='bold 10px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('?',x,37);}});
 c.fillStyle='#24304a';c.font='11px "Trebuchet MS"';c.textAlign='left';c.textBaseline='middle';c.fillText(`Rescued ${save.rescued.length}/${ROSTER.length}  ·  C / E or X / L / R: change your MPC'er  ·  I or Y: use an item  ·  click a face to pick for P1`,16,74);
 // world banner
 const wd=path.filter(p=>p.lv!==undefined&&lvDone(p.lv)).length,wt=`${curW>0?'◀  ':''}World ${curW+1}: ${W.name}  (${wd}/${W.n})${curW<WORLDS.length-1&&worldOpen(curW+1)?'  ▶':''}`;
 c.font='bold 17px Georgia';const ww=c.measureText(wt).width+36;c.fillStyle='rgba(36,48,74,.85)';RR(c,VW/2-ww/2,86,ww,30,15);c.fill();c.fillStyle='#fff';c.textAlign='center';c.fillText(wt,VW/2,102);
 // info panel
 const nd=path[node],open=nodeOpen(curW,node);c.fillStyle='rgba(255,253,246,.95)';RR(c,560,410,390,92,14);c.fill();c.strokeStyle='#24304a';c.lineWidth=2;c.stroke();
 c.fillStyle='#24304a';c.textAlign='left';
 if(nd.house!==undefined){c.font='bold 16px Georgia';c.fillText('Iglo House',576,430);c.font='12px "Trebuchet MS"';c.fillText('Open one of three chests and take the item home!',576,452);
  c.fillText('10 kinds of powers, or 3 extra lives!',576,470);drawPow(c,'fire',900,452,0.9);
  c.fillStyle='#2e7fd6';c.font='bold 13px "Trebuchet MS"';c.fillText(!open?'🔒 Clear the level before':save.houseUsed[curW]?'Come back after your next level':'Space / A : go inside',576,490);}
 else{const LV=LEVELS[nd.lv],th=LV.th;c.font='bold 16px Georgia';c.fillText(`${LV.code}  ${th.name}`,576,430,360);
  c.font='12px "Trebuchet MS"';c.fillText(th.boss?'Beat Koeguy to free:':'Captured here:',576,452);
  const id=th.cap[0],r=byId(id),x=740;drawChar(c,r,x,494,F,{s:0.7,noBuddy:1});c.fillStyle='#24304a';c.fillText(r.n,x+30,470);
  if(!save.rescued.includes(id)){c.strokeStyle='#5a5f66';c.lineWidth=2;for(let k=0;k<5;k++){c.beginPath();c.moveTo(x-18+k*9,452);c.lineTo(x-18+k*9,496);c.stroke();}}
  c.fillStyle='#2e7fd6';c.font='bold 13px "Trebuchet MS"';c.fillText(open?'Space / A : play':'🔒 Clear the level before',576,490);}
 // bottom line
 c.fillStyle='#24304a';c.font='bold 13px "Trebuchet MS"';c.textAlign='left';
 c.fillText((onS.length>1?onS.map(s=>`P${s.i+1}: ${charOf(s.i).short||charOf(s.i).n}`).join('  ·  '):`Playing as ${me().short||me().n}`)+`  ·  ❤️ ×${lives}  ·  🐟 ${save.fish}`,16,VH-14,530);
 if(save.items.length||save.pending){c.fillStyle='rgba(255,255,255,.85)';RR(c,12,VH-62,Math.max(150,save.items.length*30+90),30,12);c.fill();c.fillStyle='#24304a';c.font='bold 12px "Trebuchet MS"';c.fillText('Items:',22,VH-47);
  save.items.forEach((k,i)=>drawPow(c,k,80+i*30,VH-47,0.6,true));
  if(save.pending){c.fillText(`Next level starts with ${POW[save.pending].n}`,16,VH-74);}}
 if(mapMsgT>0){mapMsgT--;c.globalAlpha=Math.min(1,mapMsgT/20);c.font='bold 16px "Trebuchet MS"';const mw=c.measureText(mapMsg).width+30;c.fillStyle='#24304a';RR(c,VW/2-mw/2,128,mw,30,15);c.fill();c.fillStyle='#fff';c.textAlign='center';c.fillText(mapMsg,VW/2,144);c.globalAlpha=1;}
 if(menu>=0)drawMenu();
}
function drawMenu(){const n=save.items.length,w=Math.max(360,n*70+60),h=190;c.fillStyle='rgba(20,30,50,.45)';c.fillRect(0,0,VW,VH);
 c.fillStyle='#fffdf6';RR(c,VW/2-w/2,VH/2-h/2,w,h,18);c.fill();c.strokeStyle='#24304a';c.lineWidth=3;c.stroke();
 c.fillStyle='#24304a';c.textAlign='center';c.textBaseline='middle';c.font='bold 24px Georgia';c.fillText('Your items',VW/2,VH/2-h/2+30);
 save.items.forEach((k,i)=>{const x=VW/2-(n-1)*35+i*70,y=VH/2;if(i===menu){c.fillStyle='#ffd23f';RR(c,x-30,y-30,60,60,12);c.fill();}drawPow(c,k,x,y+(i===menu?Math.sin(F*0.2)*3:0),1.3,true);});
 c.fillStyle='#24304a';c.font='bold 14px "Trebuchet MS"';c.fillText(POW[save.items[menu]].n,VW/2,VH/2+48);
 c.font='13px "Trebuchet MS"';c.fillText('← → choose  ·  Space / A use  ·  I / Y close',VW/2,VH/2+72);}

// ---------- Iglo House (pick a chest, get an item) ----------
function openHouse(){const R=rng(F*13+curW*7+save.fish);H={w:curW,pick:1,chosen:-1,t:0,ct:0,items:[0,1,2].map(()=>{const r=R();return r<0.12?'life':pickPow((r-0.12)/0.88);})};mode='house';S.flag();}
function updHouse(){H.t++;
 if(H.chosen<0){if(P_('l'))H.pick=(H.pick+2)%3,snd(600,0.05);if(P_('r'))H.pick=(H.pick+1)%3,snd(600,0.05);
  if(P_('ok')&&H.t>15){H.chosen=H.pick;const k=H.items[H.pick];if(save.items.length<10)save.items.push(k);save.houseUsed[H.w]=true;persist();S.clear();}
  else if(P_('start')||P_('quit'))mode='map';}
 else{H.ct++;if(H.ct>50&&(P_('ok')||P_('start')))mode='map';}}
function drawHouse(){const g=c.createLinearGradient(0,0,0,VH);g.addColorStop(0,'#e6f6ff');g.addColorStop(1,'#a9d6f0');c.fillStyle=g;c.fillRect(0,0,VW,VH);
 c.strokeStyle='rgba(110,160,200,.45)';c.lineWidth=2;for(let r=0;r<7;r++){const y=40+r*56;c.beginPath();c.moveTo(0,y);c.lineTo(VW,y);c.stroke();for(let k=0;k<12;k++){const x=k*90+(r%2)*45;c.beginPath();c.moveTo(x,y-56);c.lineTo(x,y);c.stroke();}}
 c.fillStyle='#b88a5a';c.fillRect(0,420,VW,92);c.fillStyle='rgba(0,0,0,.12)';for(let k=0;k<12;k++)c.fillRect(k*90,420,4,92);
 c.fillStyle='#24304a';c.textAlign='center';c.textBaseline='middle';c.font='bold 40px Georgia';c.fillText('Iglo House',VW/2,50);
 drawChar(c,byId('nono'),130,420,F,{s:1.7});
 c.fillStyle='#fff';RR(c,180,150,330,62,14);c.fill();c.strokeStyle='#24304a';c.lineWidth=2;c.stroke();c.beginPath();c.moveTo(196,212);c.lineTo(180,236);c.lineTo(214,212);c.fillStyle='#fff';c.fill();
 c.fillStyle='#24304a';c.font='15px "Trebuchet MS"';c.fillText(H.chosen<0?'Welcome! Pick one chest,':'Good choice! Use it on the map',345,172);c.fillText(H.chosen<0?'whatever is inside is yours!':'before a level with I / Y.',345,194);
 [440,620,800].forEach((x,i)=>{const y=420,sel=i===H.pick,open=H.chosen===i,bob=sel&&H.chosen<0?Math.sin(F*0.2)*4:0;
  c.save();if(H.chosen>=0&&!open)c.globalAlpha=0.45;
  c.fillStyle='#9a5b2e';RR(c,x-50,y-64+bob,100,64,8);c.fill();c.strokeStyle='#4a2a12';c.lineWidth=2.5;c.stroke();
  c.fillStyle='#f5c518';c.fillRect(x-50,y-40+bob,100,7);c.fillRect(x-6,y-64+bob,12,64);
  if(open){c.save();c.translate(x-50,y-64);c.rotate(-0.9);c.fillStyle='#b06a35';RR(c,0,-26,100,26,8);c.fill();c.stroke();c.restore();
   drawPow(c,H.items[i],x,y-90-Math.min(46,H.ct*1.5),1.6);}
  else{c.fillStyle='#b06a35';RR(c,x-52,y-86+bob,104,26,8);c.fill();c.stroke();c.fillStyle='#f5c518';c.fillRect(x-6,y-86+bob,12,26);E(c,x,y-60+bob,5,6,'#d4a017');}
  c.restore();
  if(sel&&H.chosen<0){c.fillStyle='#e8453c';c.beginPath();c.moveTo(x-12,y-122+bob);c.lineTo(x+12,y-122+bob);c.lineTo(x,y-104+bob);c.fill();}});
 c.fillStyle='#24304a';c.font='bold 16px "Trebuchet MS"';
 if(H.chosen<0)c.fillText('← → choose a chest  ·  Space / A open it  ·  Esc leave',VW/2,470);
 else{const k=H.items[H.chosen];c.fillText(`You got ${POW[k].n}!${save.items.length>=10?' (your bag is full)':''}`,VW/2,462);if(H.ct>50)c.fillText('Space / A : back to the map',VW/2,488);}}

cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*VW/r.width,y=(e.clientY-r.top)*VH/r.height;
 if(mode==='title'){goMap();return;}if(mode==='end'){goMap();return;}
 if(mode==='house'){[440,620,800].forEach((cx,i)=>{if(Math.abs(cx-x)<55&&y>320&&y<425&&H.chosen<0)H.pick=i;});return;}
 if(mode!=='map'||menu>=0)return;
 if(y<64){const i=Math.round((x-24)/STRIP),ro=ROSTER[i];if(ro&&save.rescued.includes(ro.id)){save.cur=ro.id;persist();}return;}
 WORLDS[curW].path.forEach((nd,j)=>{const [nx,ny]=nodePos(curW,j);if(Math.hypot(nx-x,ny-y)<26&&nodeOpen(curW,j)){if(node===j)enterNode();else node=j;}});});

// ---------- title & ending ----------
// ---------- title & ending ----------
function drawTitle(){const g=c.createLinearGradient(0,0,0,VH);g.addColorStop(0,'#9fd8ff');g.addColorStop(1,'#eaf6ff');c.fillStyle=g;c.fillRect(0,0,VW,VH);
 c.fillStyle='#8d949c';c.fillRect(600,180,300,240);c.fillStyle='#5b636d';c.beginPath();c.moveTo(585,185);c.lineTo(750,95);c.lineTo(915,185);c.fill();
 c.fillStyle='#2e7fd6';[[620,210],[690,210],[790,210],[850,210],[620,300],[850,300]].forEach(([a,b])=>{c.fillStyle='#fff';c.fillRect(a-3,b-3,40,36);c.fillStyle='#2e7fd6';c.fillRect(a,b,34,30);});
 c.fillStyle='#2e5f9e';c.fillRect(730,320,42,100);c.fillStyle='#5cbf4a';c.fillRect(0,420,VW,92);
 drawChar(c,KOEGUY,820,420,F,{s:1.6,face:-1});
 c.fillStyle='#24304a';c.textAlign='left';c.textBaseline='alphabetic';c.font='bold 64px Georgia';c.fillText('MPC World',50,110);
 c.font='bold 18px "Trebuchet MS"';c.fillStyle='#2e7fd6';c.fillText('Maastrichtse Penguin Club',54,140);
 c.fillStyle='#24304a';c.font='16px "Trebuchet MS"';['Koeguy has captured the MPC\'ers and locked them','in cages all over Maastricht! Clear the levels,','stomp his calves and bring everyone home.'].forEach((l,i)=>c.fillText(l,54,190+i*24));
 ['nono','mickey','minnie','sheppard','seahorse'].forEach((id,i)=>drawChar(c,byId(id),90+i*90,410,F,{s:1.5,walk:true}));
 c.font='bold 20px "Trebuchet MS"';c.fillStyle=F%60<40?'#d63a3a':'#24304a';c.fillText(save.done.some(Boolean)?'Press Space / A to continue':'Press Space / A to start',54,300);
 c.font='13px "Trebuchet MS"';c.fillStyle='#24304a';c.fillText(newConfirm?'Press N again to erase your progress':'N: new game  ·  M: sound on/off',54,326);
}
let endT=0;function drawEnd(){endT++;drawTitle();c.fillStyle='rgba(255,255,255,.7)';c.fillRect(0,0,VW,VH);
 ROSTER.forEach((r,i)=>drawChar(c,r,40+(i%17)*55,[300,395,490][(i/17)|0],F+i*5,{s:0.8,walk:true}));
 c.fillStyle='#24304a';c.textAlign='center';c.font='bold 46px Georgia';c.fillText('The MPC is free!',VW/2,110);c.font='18px "Trebuchet MS"';
 c.fillText('Everyone is back in the clubhouse. Koeguy ran home to Koefort... for now.',VW/2,150);c.fillText('Thanks for playing! Space: back to the map',VW/2,180);
 if(endT%5===0)parts.push({x:Math.random()*VW,y:-10,vx:0,vy:2,life:280,col:`hsl(${Math.random()*360},90%,60%)`,sz:6});for(const p of parts){p.y+=p.vy;p.life--;c.fillStyle=p.col;c.fillRect(p.x,p.y,6,6);}parts=parts.filter(p=>p.life>0);}

// ---------- loop ----------
function loop(){F++;readInput();
 if(mode==='title'){if(P_('n')){if(newConfirm){save=freshSave();persist();newConfirm=0;}else newConfirm=1;}if(P_('ok'))goMap();drawTitle();
  if(titleMsg){c.font='bold 16px "Trebuchet MS"';c.textAlign='center';c.textBaseline='middle';const w=c.measureText(titleMsg).width+34;c.fillStyle='#e8453c';RR(c,VW/2-w/2,VH-66,w,32,16);c.fill();c.fillStyle='#fff';c.fillText(titleMsg,VW/2,VH-50);}}
 else if(mode==='map'){if(!clubMapInput())updMap();if(mode==='map'){drawMap();drawMapExtra();}else if(mode==='club')drawClub();}
 else if(mode==='club'){updClub();if(mode==='club')drawClub();else drawMap();}
 else if(mode==='house'){updHouse();if(mode==='house')drawHouse();else drawMap();}
 else if(mode==='level'){updLevel();if(mode==='level')drawLevel();else if(mode==='map')drawMap();}
 else if(mode==='end'){if(P_('ok')&&endT>60)goMap();drawEnd();}
 requestAnimationFrame(loop);}
loop();
