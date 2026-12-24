// ===== MPC World: the Clubhouse you can walk around in, with pop-up gear stores =====
const GEAR={
 sneakers:{n:'Speed Sneakers',d:'Faster: you run quicker',p:60,col:'#e8453c'},
 spring:{n:'Spring Flippers',d:'You jump higher',p:80,col:'#2e7fd6'},
 cape:{n:'Glide Cape',d:'Hold jump to float down slowly',p:110,col:'#a64ee0'},
 tiny:{n:'Tiny Hat',d:'Tinier: you are smaller and slip past enemies',p:40,col:'#6b4fd6'},
 giant:{n:'Giant Scarf',d:'Bigger: your stomps knock out enemies nearby',p:120,col:'#f5b81c'},
 gloves:{n:'Power Gloves',d:'Stronger: you can stomp spiky enemies too',p:100,col:'#d62828'},
 helmet:{n:'Iglo Helmet',d:'Blocks 1 hit in every level',p:90,col:'#9fd0ea'},
 lucky:{n:'Lucky Clover',d:'Every fish counts double',p:70,col:'#2fa84f'},
};
const GEAR_MAX=3;
function gearInit(){if(!Array.isArray(save.gear))save.gear=[];if(!Array.isArray(save.equip))save.equip=[];save.equip=save.equip.filter(k=>GEAR[k]&&save.gear.includes(k));}
function gearHas(k){return !!(save&&Array.isArray(save.equip)&&save.equip.includes(k));}
const gearSpd=()=>gearHas('sneakers')?0.9:0,gearJump=()=>gearHas('spring')?1.15:1,gearSize=()=>gearHas('tiny')?0.75:gearHas('giant')?1.3:1;

// ---------- the clubhouse layout ----------
const CW=4500,FL=440;
const ROOMS=[
 {x0:0,x1:220,n:'Entrance',wall:'#a9b0b8'},
 {x0:220,x1:1100,n:'Pop-up Market',wall:'#c3c9d0',market:1},
 {x0:1100,x1:1520,n:'Cantine',wall:'#efdcb8'},
 {x0:3020,x1:3360,n:'Checkroom',wall:'#b9a58a'},
 {x0:3360,x1:3880,n:'Performance Stage',wall:'#3a2f4a',dark:1},
 {x0:3880,x1:4500,n:'Underground Iglo Club',wall:'#1b1d38',dark:1,iglo:1},
];
for(let k=0;k<5;k++)ROOMS.splice(3+k,0,{x0:1520+k*300,x1:1820+k*300,n:'Bedroom '+(k+1),wall:k%2?'#d9cfee':'#cfe0f0',bed:k});
const STALLS=[{n:'Waddle Wear',keeper:'minnie',x:400,col:'#e8453c'},{n:'Flipper Fashion',keeper:'mickey',x:660,col:'#2e7fd6'},{n:'Iglo Outfitters',keeper:'sheppard',x:920,col:'#2fa84f'}];
const LOCKER_X=3190,DUO_X=3620;
const levelsDone=()=>(save.done||[]).filter(Boolean).length;
// each pop-up store gets new gear after every level you clear
function stock(si){const R=rng(levelsDone()*131+si*17+5),ks=Object.keys(GEAR);for(let i=ks.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[ks[i],ks[j]]=[ks[j],ks[i]];}return ks.slice(0,3);}
const shopList=()=>CLUB.shop===3?save.gear.slice():stock(CLUB.shop);
function hstr(s){let h=9;for(let i=0;i<s.length;i++)h=(h*33+s.charCodeAt(i))>>>0;return h;}

const CLUB={cam:0,pl:[],npc:[],bub:null,shop:-1,sel:0,msg:'',msgT:0,isNew:false,prevH:false,prevEsc:false};
const npcX=n=>n.x+(n.kind==='eat'?0:Math.sin(F*0.01+n.h)*24);

function enterClub(){gearInit();const on=SLOTS.filter(s=>s.on);
 CLUB.pl=on.map((s,k)=>({slot:s.i,x:120+k*34,face:1,walk:false}));CLUB.cam=0;CLUB.bub=null;CLUB.shop=-1;CLUB.msgT=0;
 const done=levelsDone();CLUB.isNew=save.shopSeen!==undefined&&save.shopSeen!==done;save.shopSeen=done;persist();
 // rescued MPC'ers hang out in their bedroom, the cantine or the Iglo Club (they move around every minute)
 const slotT=Math.floor(Date.now()/60000),playing=on.map(s=>charOf(s.i).id);CLUB.npc=[];
 ROSTER.forEach((r,idx)=>{if(!save.rescued.includes(r.id)||playing.includes(r.id)||r.id==='fonjum')return;
  const h=hstr(r.id+slotT),room=h%4;let x,kind;
  if(room<2){const b=ROOMS.find(o=>o.bed===Math.floor(idx/10));x=b.x0+40+((idx%10)>>1)*54+(h%20);kind='bed';}
  else if(room===2){x=1150+(h%340);kind='eat';}else{x=3990+(h%470);kind='dance';}
  CLUB.npc.push({id:r.id,x,kind,h});});
 mode='club';S.flag();}
function leaveClub(){CLUB.shop=-1;mode='map';say('Back on the world map!');}

const LINES=['Thanks for saving me from Koeguy!','The pop-up stores get new gear after every level!','Koeguy smells like old milk. 🐮','If Koeguy attacks, we all hide in the checkroom!','Have you seen Fonjum & Adelie on stage?','250 plushies fit in this clubhouse!','Try the Gear Locker in the checkroom!','The Power Bar in the cantine sells power-ups for your backpack!'];
function talkLine(n){const r=byId(n.id),nm=r.short||r.n;
 const own=n.kind==='eat'?['The cantine fish soup is the best!','Second helping of herring, please!']:n.kind==='dance'?['🎶 Dance with me in the Iglo Club!','The DJ only plays penguin songs!']:[`I sleep in Bedroom ${Math.floor(ROSTER.indexOf(r)/10)+1}.`,'Shhh... my bunkmate is sleeping.'];
 const all=own.concat(LINES);return nm+': '+all[Math.floor(Math.random()*all.length)];}

function target(p){let best=null,bd=1e9;const add=(t,x,r)=>{const d=Math.abs(p.x-x);if(d<r&&d<bd){bd=d;best=Object.assign(t,{x});}};
 add({type:'door',lab:'exit'},60,50);STALLS.forEach((s,i)=>add({type:'stall',i,lab:'shop'},s.x,80));add({type:'locker',lab:'gear locker'},LOCKER_X,55);add({type:'powshop',lab:'buy power-ups'},POWBAR_X,85);
 for(const n of CLUB.npc)add({type:'npc',n,lab:'talk'},npcX(n),34);
 if(save.rescued.includes('fonjum'))add({type:'duo',lab:'talk'},DUO_X,90);
 return best;}
function interact(p){const t=target(p);if(!t)return;
 if(t.type==='door'){leaveClub();return;}
 if(t.type==='powshop'){CLUB.shop=4;CLUB.sel=0;CLUB.msgT=0;snd(700,0.06);return;}
 if(t.type==='stall'||t.type==='locker'){CLUB.shop=t.type==='locker'?3:t.i;CLUB.sel=0;CLUB.msgT=0;snd(700,0.06);return;}
 if(t.type==='npc'){CLUB.bub={x:npcX(t.n),y:FL-78,text:talkLine(t.n),t:220};snd(800+Math.random()*200,0.05);return;}
 if(t.type==='duo'){CLUB.bub={x:DUO_X,y:FL-150,text:'Fonjum & Adelie: Thanks for saving us! This song is for you! 🎸🎤',t:220};snd(523,0.1);snd(659,0.1,'square',0.03,0.12);snd(784,0.15,'square',0.03,0.24);}}

function clubMapInput(){const h=!!keys.KeyH,ph=CLUB.prevH;CLUB.prevH=h;if(menu>=0)return false;if((h&&!ph)||P_('quit')){enterClub();return true;}return false;}
function updClub(){const escNow=!!keys.Escape,esc=escNow&&!CLUB.prevEsc;CLUB.prevEsc=escNow;
 if(CLUB.msgT>0)CLUB.msgT--;if(CLUB.bub&&--CLUB.bub.t<=0)CLUB.bub=null;
 if(CLUB.shop>=0){updShop(esc);return;}
 if(P_('quit')||esc){leaveClub();return;}
 SLOTS.forEach(s=>{if(s.on&&!CLUB.pl.some(p=>p.slot===s.i))CLUB.pl.push({slot:s.i,x:(CLUB.pl[0]?CLUB.pl[0].x:120)+24,face:1,walk:false});});
 CLUB.pl=CLUB.pl.filter(p=>SLOTS[p.slot].on);
 for(const p of CLUB.pl){const o=IN[p.slot],dir=(o.now.r?1:0)-(o.now.l?1:0);p.walk=!!dir;
  if(dir){p.face=dir;p.x=Math.max(30,Math.min(CW-30,p.x+dir*(o.now.run?5.5:3.2)));}
  if((o.now.u&&!o.prev.u)||(o.now.ok&&!o.prev.ok)){interact(p);if(mode!=='club'||CLUB.shop>=0)return;}}
 const xs=CLUB.pl.map(p=>p.x),want=(Math.min(...xs)+Math.max(...xs))/2-VW/2;
 CLUB.cam+=(Math.max(0,Math.min(CW-VW,want))-CLUB.cam)*0.15;
 if(CLUB.pl.length>1)for(const p of CLUB.pl)p.x=Math.max(CLUB.cam+20,Math.min(CLUB.cam+VW-20,p.x));}

function shopMsg(t){CLUB.msg=t;CLUB.msgT=160;}
function equip(k,quiet){if(save.equip.length>=GEAR_MAX){shopMsg(`You can wear ${GEAR_MAX} gear at once. Take one off first (Gear Locker or here).`);return;}
 const other=k==='tiny'?'giant':k==='giant'?'tiny':null;if(other&&save.equip.includes(other)){save.equip=save.equip.filter(x=>x!==other);}
 save.equip.push(k);if(!quiet)shopMsg(`You're wearing the ${GEAR[k].n}!${other&&!save.equip.includes(other)&&save.gear.includes(other)?` (${GEAR[other].n} taken off)`:''}`);snd(800,0.06);}
// ---------- the Power Bar in the cantine: buy power-ups for your backpack ----------
const POWSHOP=[['snow',30],['fire',40],['cloud',35],['boom',40],['bubble',35],['prop',50],['magnet',30],['peng',35],['star',70],['life',60]];
const POWDESC={snow:'Throw snowballs at enemies',fire:'Throw fireballs (extra strong against Koeguy)',cloud:'Jump again in the air and float',boom:'A boomerang that flies out and comes back',bubble:'Bubbles that trap enemies',prop:'A big spin-jump in the air',magnet:'Fish fly to you all by themselves',peng:'Swim fast, no slipping, belly-slide',star:'Nothing can hurt you for a while',life:'Get 3 extra lives'};
const BAG_MAX=10,POWBAR_X=1205;
function updPowShop(esc){const n=POWSHOP.length;
 if(P_('l'))CLUB.sel=(CLUB.sel+n-1)%n,snd(600,0.04);if(P_('r'))CLUB.sel=(CLUB.sel+1)%n,snd(600,0.04);
 if(P_('u')&&CLUB.sel>=5)CLUB.sel-=5;if(P_('d')&&CLUB.sel<5)CLUB.sel+=5;
 if(P_('quit')||esc){CLUB.shop=-1;return;}
 if(!P_('ok'))return;const [k,p]=POWSHOP[CLUB.sel];
 if(save.items.length>=BAG_MAX){shopMsg(`Your backpack is full (${BAG_MAX} items). Use some on the map with I / Y!`);snd(200,0.15,'square',0.04);return;}
 if(save.fish<p){shopMsg(`Not enough fish! You need ${p-save.fish} more 🐟`);snd(200,0.15,'square',0.04);return;}
 save.fish-=p;save.items.push(k);persist();shopMsg(`${POW[k].n} is in your backpack! (${save.items.length}/${BAG_MAX})`);snd(660,0.08);snd(990,0.12,'square',0.04,0.08);}
function updShop(esc){if(CLUB.shop===4){updPowShop(esc);return;}const list=shopList(),n=list.length;
 if(n){if(P_('l'))CLUB.sel=(CLUB.sel+n-1)%n,snd(600,0.04);if(P_('r'))CLUB.sel=(CLUB.sel+1)%n,snd(600,0.04);CLUB.sel=Math.min(CLUB.sel,n-1);}
 if(P_('quit')||esc){CLUB.shop=-1;return;}
 if(!P_('ok')||!n)return;
 const k=list[CLUB.sel],g=GEAR[k];
 if(!save.gear.includes(k)){if(save.fish<g.p){shopMsg(`Not enough fish! You need ${g.p-save.fish} more 🐟`);snd(200,0.15,'square',0.04);return;}
  save.fish-=g.p;save.gear.push(k);shopMsg(`You bought the ${g.n}!`+(save.equip.length<GEAR_MAX?' You are wearing it now.':''));snd(660,0.08);snd(990,0.12,'square',0.04,0.08);
  if(save.equip.length<GEAR_MAX)equip(k,true);persist();return;}
 if(save.equip.includes(k)){save.equip=save.equip.filter(x=>x!==k);shopMsg(`You took off the ${g.n}.`);snd(500,0.05);persist();return;}
 equip(k);persist();}

document.getElementById('cv').addEventListener('pointerdown',e=>{if(mode!=='map'||menu>=0)return;const r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)*VW/r.width,y=(e.clientY-r.top)*VH/r.height;if(x>12&&x<182&&y>122&&y<180)enterClub();});
