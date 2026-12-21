// ===== MPC World: worlds & level generator =====
const TS=32, LH=16;
// level looks (backgrounds, ground colours, enemies)
const THEMES=[
 {name:'Clubhouse Garden',bg:'hills',sky:['#8fd3ff','#e6f7ff'],top:'#5cbf4a',fill:'#9a6b3f',brick:'#c8693a',en:'calf'},                       //0
 {name:'Vrijthof Christmas Market',bg:'city',sky:['#a9c6e8','#eef4fb'],top:'#f4f8fc',fill:'#8a8f98',brick:'#b5523b',en:'calf',snow:1},        //1
 {name:'Sint Servaasbrug',bg:'bridge',sky:['#ffcf9e','#fff1df'],top:'#c9b38a',fill:'#8c7a5b',brick:'#a0522d',en:'calf',fly:'gull'},          //2
 {name:'Mergelgrotten Caves',bg:'cave',sky:['#c9b68f','#e9dcc0'],top:'#e6d8b0',fill:'#bfa97a',brick:'#a48a5c',en:'calf',fly:'bat',dark:1},  //3
 {name:'Seahorse Reef',bg:'reef',sky:['#4fb3e8','#bfeaff'],top:'#f2dfa6',fill:'#d1b97c',brick:'#ff8f7a',en:'crab',fly:'jelly',swim:1},      //4
 {name:'Street Food Market',bg:'market',sky:['#ffb27a','#ffe6c7'],top:'#9aa3ad',fill:'#6b7280',brick:'#d9534f',en:'calf',fly:'gull'},        //5
 {name:'MPC Iceberg',bg:'ice',sky:['#9ad0f5','#f0fbff'],top:'#ffffff',fill:'#a7d8f0',brick:'#7fc4e8',en:'calf',ice:1,fly:'gull'},            //6
 {name:'Cherry Heights',bg:'cherry',sky:['#ffc4dc','#fff0f6'],top:'#7cc36a',fill:'#8d6748',brick:'#c0392b',en:'calf',fly:'gull'},           //7
 {name:'Underground Iglo Club',bg:'neon',sky:['#b9a7ff','#f3d9ff'],top:'#dff4ff',fill:'#9fd0ea',brick:'#e86bb1',en:'calf',fly:'bat'},       //8
 {name:'Sky over Maastricht',bg:'sky',sky:['#6fb7ff','#d9eeff'],top:'#ffffff',fill:'#dde8f5',brick:'#f2c94c',en:'calf',fly:'gull',clouds:1},//9
 {name:'Cantine Kitchen',bg:'kitchen',sky:['#ffe9b8','#fff8e6'],top:'#e8e0d0',fill:'#b89c7a',brick:'#d4a373',en:'calf',fly:'fly'},         //10
 {name:'Lava Road',bg:'lava',sky:['#ff9a6b','#ffd8b0'],top:'#5a4a42',fill:'#3d322d',brick:'#7a3b2e',en:'calf',fly:'bat',lava:1},            //11
];
const CASTLE={name:'Koeguy\'s Castle',bg:'fort',sky:['#ff7a5c','#ffc9a8'],top:'#5a4a42',fill:'#3d322d',brick:'#7a3b2e',en:'calf',lava:1};

// 6 worlds, 7-8 levels each. The last level of every world is a castle with Koeguy.
const WORLDS=[
 {name:'Clubhouse Land',themes:[0,7,2],n:7,map:['#c8ecb0','#8fcf7a'],tree:'#5aa64a'},
 {name:'Winter Maastricht',themes:[1,6],n:7,map:['#f4f9ff','#cfe6f7'],tree:'#7fa8c8'},
 {name:'Under the City',themes:[3,8],n:7,map:['#e3d3ad','#b89f74'],tree:'#8a7350'},
 {name:'Sea & Sky',themes:[4,9],n:7,map:['#c9efff','#7fc6ea'],tree:'#3e9ac8'},
 {name:'Food Town',themes:[5,10],n:8,map:['#ffe8c8','#f5c08f'],tree:'#c98a4a'},
 {name:'Koefort Lands',themes:[11,11],n:8,map:['#f0b39a','#b8634a'],tree:'#7a3b2e'},
];
// every captured MPC'er gets their own level, one at a time. Fonjum & Adelie are freed last.
const CAPTURED=ROSTER.filter(r=>!r.start&&r.id!=='fonjum').map(r=>r.id).concat(['fonjum']);
const LEVELS=[];
WORLDS.forEach((W,w)=>{W.first=LEVELS.length;const used={};
 for(let k=0;k<W.n;k++){const castle=k===W.n-1,final=castle&&w===WORLDS.length-1;
  const base=castle?CASTLE:THEMES[W.themes[k%W.themes.length]];
  used[base.name]=(used[base.name]||0)+1;
  const nm=final?'Koefort: Koeguy\'s Base':base.name+(used[base.name]>1?' '+['','','II','III','IV'][used[base.name]]:'');
  const i=LEVELS.length;
  LEVELS.push({i,w,k,code:`${w+1}-${castle?'🏰':k+1}`,castle,final,
   th:Object.assign({},base,{name:nm,cap:[CAPTURED[i]],boss:castle?1:0,final:final?1:0})});}
 W.last=LEVELS.length-1;
 // the map path: levels, with an Iglo House after the 3rd level
 W.path=[];for(let k=0;k<W.n;k++){W.path.push({lv:W.first+k});if(k===2)W.path.push({house:w});}
});
const MAPPOS=[[80,430],[170,350],[110,262],[215,178],[345,205],[430,300],[540,370],[650,285],[790,215]];

function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}

function genLevel(i){
 const LV=LEVELS[i],th=LV.th,R=rng(i*7919+13),ents=[];
 if(LV.castle)return bossLevel(LV);
 // difficulty: 0 at the very start, 1 at the end. Grows with every world AND within a world.
 const d=Math.min(1,(LV.w+LV.k/WORLDS[LV.w].n)/WORLDS.length);
 const W=200+Math.round(d*170)+LV.k*10,G=[...Array(LH)].map(()=>Array(W).fill('.'));
 const gh=Array(W).fill(12);let cur=12,x=0,cps=0;
 const put=(tx,ty,ch)=>{if(tx>=0&&tx<W&&ty>=0&&ty<LH)G[ty][tx]=ch;};
 const fishLine=(x0,n,row)=>{for(let k=0;k<n;k++)ents.push({type:'fish',x:(x0+k)*TS+16,y:row*TS+16});};
 const enemy=(tx,type)=>ents.push({type,x:tx*TS+16,y:(gh[tx]>0?gh[tx]:cur)*TS,dir:-1});
 const flat=n=>{for(let k=0;k<n;k++)gh[x+k]=cur;x+=n;};
 const gap=n=>{for(let k=0;k<n;k++)gh[x+k]=-1;x+=n;};
 flat(12);
 // a ? block near the start so there's always a chance at a power
 put(7,8,'?');
 // the deeper you are, the more dangerous pieces get mixed in
 const segs=['flat','flat','gap','step','blocks','plat','pillar','spikes','stairs','flyer','blocks','bricks'];
 if(d>0.08)segs.push('mplat','spiky','gap');
 if(d>0.2)segs.push('vplat','firebar','mplat');
 if(d>0.35)segs.push('firebar','gauntlet','spikes','mplat','vplat');
 if(d>0.55)segs.push('firebar','gauntlet','gap','spiky','mplat','firebar');
 if(d>0.75)segs.push('firebar','vplat','gauntlet','spikes','mplat');
 const nCP=W>300?2:1;
 while(x<W-26){
  if(cps<nCP&&x>W*(cps+1)/(nCP+1)){cps++;flat(3);ents.push({type:'flag',x:(x-2)*TS+16,y:cur*TS});continue;}
  let s=segs[Math.floor(R()*segs.length)];
  if(s==='flyer'&&!th.fly)s='flat';
  const msp=0.018+d*0.022;
  if(s==='flat'){const n=4+Math.floor(R()*5),x0=x;flat(n);if(R()<0.45+d*0.45)enemy(x0+(n>>1),th.en);if(d>0.5&&R()<d-0.3)enemy(x0+1,th.en);if(R()<0.4)fishLine(x0+1,n-2,cur-3);}
  else if(s==='gap'){const n=2+Math.floor(R()*(1+d*3.5));gap(n);
   for(let k=0;k<n+2;k++)ents.push({type:'fish',x:(x-n-1+k)*TS+16,y:(cur-3-Math.round(Math.sin((k/(n+1))*Math.PI)*2))*TS+16});flat(3);}
  else if(s==='step'){cur=Math.max(7,Math.min(12,cur+[-2,-1,1,2][Math.floor(R()*4)]));flat(3+Math.floor(R()*3));}
  else if(s==='blocks'){const x0=x;flat(8);const row=cur-4;'b?b?b'.split('').forEach((ch,k)=>put(x0+2+k,row,ch));if(R()<0.5)put(x0+4,row-4,'?');if(R()<0.6+d*0.3)enemy(x0+6,th.en);}
  else if(s==='bricks'){const x0=x;flat(9);const row=cur-4;for(let k=0;k<6;k++)put(x0+2+k,row,k===3?'?':'b');fishLine(x0+2,6,row-1);if(R()<0.5+d*0.4)enemy(x0+5,th.en);}
  else if(s==='plat'){const n=7+Math.floor(R()*4);for(let k=0;k<n;k++)gh[x+k]=-1;
   for(let k=1;k<n-1;k+=4){const row=cur-2-Math.floor(R()*2);for(let j=0;j<3&&k+j<n;j++)put(x+k+j,row,'=');fishLine(x+k,3,row-2);}
   if(th.fly&&R()<0.4+d*0.5)ents.push({type:'flyer',x:(x+n/2)*TS,y:(cur-5)*TS,base:(cur-5)*TS,kind:th.fly});x+=n;flat(3);}
  else if(s==='mplat'){ // a platform that slides back and forth over a wide gap
   const n=7+Math.floor(R()*(3+d*5)),pw=d>0.6?2:3,x0=x;gap(n);
   ents.push({type:'mover',ax:'h',bx:(x0+n/2)*TS,by:cur*TS,x:(x0+n/2)*TS,y:cur*TS,w:pw*TS,rg:(n-pw)*TS/2-4,sp:msp,ph:R()*6});
   fishLine(x0+2,n-4,cur-3);if(th.fly&&d>0.4&&R()<d)ents.push({type:'flyer',x:(x0+n/2)*TS,y:(cur-5)*TS,base:(cur-5)*TS,kind:th.fly});flat(3);}
  else if(s==='vplat'){ // a lift going up and down to a higher ledge
   const up=3+Math.floor(R()*2),old=cur,nw=Math.max(5,cur-up),x0=x;gap(4);
   ents.push({type:'mover',ax:'v',bx:(x0+2)*TS,by:(old+nw)/2*TS,x:(x0+2)*TS,y:old*TS,w:3*TS,rg:(old-nw)/2*TS+18,sp:msp*0.9,ph:R()*6});
   cur=nw;flat(4);fishLine(x-3,2,cur-2);if(R()<0.5)enemy(x-2,th.en);}
  else if(s==='firebar'){ // a spinning bar of fireballs around a block
   const x0=x;flat(9);const row=cur-3;put(x0+4,row,'u');
   ents.push({type:'firebar',x:(x0+4)*TS+16,y:row*TS+16,n:3+Math.round(d*3),a:R()*6,sp:(0.025+d*0.03)*(R()<0.5?1:-1)});
   fishLine(x0+1,2,cur-1);fishLine(x0+7,2,cur-1);}
  else if(s==='gauntlet'){const x0=x,n=10;flat(n);for(let k=0;k<2+Math.floor(d*2);k++)enemy(x0+2+k*2,R()<0.3+d*0.3?'spiky':th.en);put(x0+5,cur-4,'?');}
  else if(s==='pillar'){const x0=x;flat(7);const hgt=2+Math.floor(R()*2);for(let k=1;k<=hgt;k++){put(x0+3,cur-k,'p');put(x0+4,cur-k,'p');}if(R()<0.6+d*0.3)enemy(x0+1,th.en);fishLine(x0+3,2,cur-hgt-2);}
  else if(s==='spikes'){const x0=x;flat(8);const n=2+Math.round(d*2);for(let k=0;k<n;k++)put(x0+3+k,cur-1,'^');fishLine(x0+3,n,cur-4);}
  else if(s==='stairs'){const base=cur;for(let k=1;k<=4;k++){cur=Math.max(5,base-k);flat(1);}flat(2);fishLine(x-2,2,cur-2);for(let k=3;k>=0;k--){cur=base-k;flat(1);}cur=base;flat(1);}
  else if(s==='flyer'){const x0=x;flat(6);ents.push({type:'flyer',x:(x0+3)*TS,y:(cur-4)*TS,base:(cur-4)*TS,kind:th.fly});}
  else if(s==='spiky'){const x0=x;flat(6);enemy(x0+3,'spiky');}
 }
 while(x<W){gh[x]=cur;x++;}
 for(let tx=0;tx<W;tx++){if(gh[tx]<0){if(th.lava)put(tx,LH-1,'~');continue;}put(tx,gh[tx],'g');for(let y=gh[tx]+1;y<LH;y++)put(tx,y,'#');}
 for(let y=0;y<LH;y++)put(W-1,y,'#');
 ents.push({type:'cage',x:(W-9)*TS,y:cur*TS,caps:th.cap});
 return{G,W,ents,start:[2*TS,12*TS],th,i};
}
function bossLevel(LV){const W=34,G=[...Array(LH)].map(()=>Array(W).fill('.'));
 for(let x=0;x<W;x++){G[12][x]='g';for(let y=13;y<LH;y++)G[y][x]='#';}
 for(let y=0;y<LH;y++){G[y][0]='#';G[y][W-1]='#';}
 for(let x=5;x<=9;x++)G[8][x]='=';for(let x=24;x<=28;x++)G[8][x]='=';for(let x=14;x<=19;x++)G[5][x]='=';
 G[5][16]='?';G[5][17]='?';
 const hp=LV.final?5:LV.w<2?2:3,ents=[{type:'boss',x:26*TS,y:12*TS,hp}];
 // later castles get spinning fire bars and moving platforms
 if(LV.w>=2){G[3][16]='u';ents.push({type:'firebar',x:16*TS+16,y:3*TS+16,n:3+Math.min(3,LV.w-2),a:0,sp:0.03+LV.w*0.004});}
 if(LV.w>=4){for(let x=5;x<=9;x++)G[8][x]='.';ents.push({type:'mover',ax:'v',bx:7*TS,by:9*TS,x:7*TS,y:9*TS,w:3*TS,rg:2*TS,sp:0.03,ph:0});}
 return{G,W,ents,start:[3*TS,12*TS],th:LV.th,i:LV.i};}
