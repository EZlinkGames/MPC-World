// ===== MPC World: the MPC'ers =====
// Every MPC'er is drawn with the exact drawing code from MPC Smash (smash1-11.js).
// d = name of the Smash drawing function. ab = ability: dbl (double jump), glide (hold jump to float), fast
const ROSTER = [
 // ---- starters ----
 {id:'nono',n:'Nono',d:'drawNono',ab:'',start:1},
 {id:'mickey',n:'Mickey',d:'drawMickey',ab:'dbl',start:1},
 {id:'minnie',n:'Minnie',d:'drawMinnie',ab:'fast',start:1},
 {id:'sheppard',n:'Sheppard',d:'drawSheppardFixed',ab:'dbl',start:1},
 {id:'seahorse',n:'Seahorse',d:'drawSeahorse',ab:'glide',start:1},
 // ---- captured by Koeguy ----
 {id:'gale',n:'Gale',d:'drawGale'},
 {id:'owen',n:'Owen',d:'drawOwen',ab:'glide'},
 {id:'travelpen',n:'TravelPen',d:'drawTravelPen'},
 {id:'cocodun',n:'CocoDun',d:'drawCocoDun'},
 {id:'griella',n:'Griella',d:'drawGriella'},
 {id:'holliedee',n:'HollieDee',d:'drawHollieDee'},
 {id:'owa',n:'OWA',d:'drawOwa',ab:'dbl'},
 {id:'waddles',n:'Waddles',d:'drawWaddles'},
 {id:'pato',n:'Pato',d:'drawPato',ab:'dbl'},
 {id:'verano',n:'Verano',d:'drawVerano',ab:'dbl'},
 {id:'rosa',n:'Rosa',d:'drawRosa',ab:'dbl'},
 {id:'platana',n:'Platana',d:'drawPlatana',ab:'dbl'},
 {id:'mi',n:'Mi',d:'drawMi',ab:'dbl'},
 {id:'peanut',n:'Peanut',d:'drawPeanut',ab:'fast'},
 {id:'ebidun',n:'EbiDun',d:'drawEbiDun'},
 {id:'sam',n:'Sam',d:'drawSamBammerHam'},
 {id:'pumpkindun',n:'PumpkinDun',d:'drawPumpkinDun'},
 {id:'pisangdun',n:'PisangDun',d:'drawPisangDun'},
 {id:'happyping',n:'HappyPing & Chabwick',short:'HappyPing',d:'drawHappyPing'},
 {id:'xping',n:'X-Ping',d:'drawXPing'},
 {id:'brocodun',n:'BrocoDun',d:'drawBrocoDun'},
 {id:'trexie',n:'T-Rexie',d:'drawTRexie'},
 {id:'plattetys',n:'Platte Tys',d:'drawPlatteTys'},
 {id:'heyman',n:'Hey man!',d:'drawHeyMan'},
 {id:'artis',n:'Artis',d:'drawArtisHost'},
 {id:'cptdodo',n:'Cpt Dodo',d:'drawCptDodo',ab:'glide'},
 {id:'simo',n:'Simo',d:'drawSimo',ab:'fast'},
 {id:'hope',n:'Hope',d:'drawHope'},
 {id:'pongo',n:'Pongo',d:'drawPongo'},
 {id:'celeste',n:'Celeste',d:'drawCeleste',ab:'glide'},
 {id:'leon',n:'Leon',d:'drawLeon'},
 {id:'mac',n:'Mac',d:'drawMac'},
 {id:'ben',n:'Ben',d:'drawBen'},
 {id:'slalie',n:'Slalie',d:'drawSlalie',fix:'slalie'},
 {id:'eierwarmio',n:'Eierwarmio',d:'drawEierwarmio',ab:'glide'},
 {id:'bagheera',n:'Bagheera',d:'drawBagheera',ab:'fast'},
 {id:'pierre',n:'Pierre',d:'drawPierre'},
 {id:'stitch',n:'Stitch',d:'drawStitch',ab:'dbl'},
 {id:'pitaya',n:'Pitaya',d:'drawPitaya'},
 {id:'vogelbekdier',n:'Vogelbekdier',d:'drawVogelbekdier',ab:'fast'},
 {id:'pinkwin',n:'Pinkwin',d:'drawPinkwin'},
 {id:'roy',n:'Roy',d:'drawRoy'},
 {id:'goose',n:'Goose',d:'drawGoose',ab:'glide'},
 {id:'fonjum',n:'Fonjum & Adelie',short:'Fonjum & Adelie',d:'drawDuoHair',ab:'glide'},
];
const KOEGUY={id:'koeguy',n:'Koeguy',d:'drawKoeguy',villain:1};
const byId=id=>ROSTER.find(r=>r.id===id);

// ---------- small helpers used by the levels, map and enemies ----------
const OL='rgba(0,0,0,.32)';
function E(c,x,y,rx,ry,col,rot=0,line=true){c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),rot,0,Math.PI*2);c.fillStyle=col;c.fill();if(line){c.strokeStyle=OL;c.lineWidth=1.2;c.stroke();}}
function RR(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function EMO(c,e,x,y,s){c.fillStyle='#000';c.font=s+'px "Segoe UI Emoji","Apple Color Emoji",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(e,x,y);}
function eyeS(c,x,y,r,col='#111',shine=true){E(c,x,y,r,r*1.15,col,0,false);if(shine)E(c,x-r*.3,y-r*.4,r*.35,r*.35,'#fff',0,false);}
function lineP(c,pts,col,w){c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}

// gradient helpers used by the Smash drawings
function rg(c,x,y,r0,r1,stops){const g=c.createRadialGradient(x,y,r0,x,y,r1);stops.forEach(s=>g.addColorStop(s[0],s[1]));return g;}
function lg(c,x1,y1,x2,y2,stops){const g=c.createLinearGradient(x1,y1,x2,y2);stops.forEach(s=>g.addColorStop(s[0],s[1]));return g;}
if(typeof window.frame==='undefined')window.frame=0;

// ---------- drawing an MPC'er with its Smash drawing ----------
const SMASH_SCALE=0.55; // Smash fighters are ~60-110px tall; this fits them to the 32px tiles
const _drawCache={},_broken={};
function smashFn(ch){
 if(_drawCache[ch.id])return _drawCache[ch.id];
 let f=typeof window[ch.d]==='function'?window[ch.d]:null;
 if(f&&ch.fix==='slalie'&&typeof slalieFix==='function')f=slalieFix(f);
 return _drawCache[ch.id]=f;
}
function fallbackDraw(c){ell(c,0,-20,14,20,'#26304d');ell(c,3,-17,9,13,'#fff');ell(c,4,-30,2,2.4,'#111');poly(c,[[8,-27],[15,-25],[8,-23]],'#f6a21c');}
// Draw at feet (x,y). Faces right, flipped by o.face.
function drawChar(c,ch,x,y,t=0,o={}){
 const s=(o.s||1)*SMASH_SCALE,face=o.face||1;
 c.save();c.translate(x,y);
 if(!o.noShadow)E(c,0,0,16*s/SMASH_SCALE*0.85,4*s/SMASH_SCALE*0.85,'rgba(0,0,0,.18)',0,false);
 c.scale(face*s,s);
 const p={t:t,run:!!o.walk,air:!!o.air,atk:null,atkT:0,hurt:!!o.hurt,anim:null,actT:0,mirror:face<0};
 window.frame=t;
 const f=smashFn(ch);
 c.save();
 try{if(f&&!_broken[ch.id])f(c,p);else fallbackDraw(c);}
 catch(err){if(!_broken[ch.id]){_broken[ch.id]=1;console.warn('Drawing failed for',ch.id,err);}c.restore();c.save();fallbackDraw(c);}
 c.restore();
 c.restore();
}
