import * as T from 'three';
import {height,road,branch,eastRoad,pathDist,riverX,rnd,smooth,clamp} from './land.js';
import {postMarkers} from './post.js';
export const places=[
 {id:'battery',x:-6,z:27,name:'Чемодан',map:'Станция',kind:'СТАНЦИЯ · ПЕРОН'},
 {id:'signal',x:10.70,z:32.53,name:'Записка сигнальщика',map:'Семафор',kind:'СТАНЦИЯ · СЕМАФОР'},
 {id:'ferry',x:42.12,z:-31.52,name:'Ключ от парома',map:'Причал',kind:'ТОМЬ · СТАРЫЙ ПРИЧАЛ'},
 {id:'log',x:-14,z:7,name:'Журнал смены',map:'Пакгауз',kind:'ЗАПАСНАЯ ПЛАТФОРМА'},
 {id:'look',x:49,z:-27,name:'Осмотреть долину',map:'Мост',kind:'ТОМЬ · СМОТРОВАЯ'},
 {id:'radio',x:-3.7,z:-64.3,name:'Пульт связи',map:'Ретранслятор',kind:'ЛЕСНАЯ РЕТРАНСЛЯЦИЯ'},
 ...postMarkers
];
export const floor=(x,z)=>Math.abs(z+20)<2.06&&Math.abs(x-riverX(-20))<9.5?Math.max(.74,height(x,z)):height(x,z);
export function isWalkable(x,z,solids){
 if(x < -54 || x>55||z < -79||z>55)return false;
 if(height(x,z)<-.62&&floor(x,z)<.69)return false;
 return !solids.some(([a,b,w,d])=>Math.abs(x-a)<w+.30&&Math.abs(z-b)<d+.30);
}
export function createPlaces(scene,M){
 const {group,add,box,groundbox,barrier,pole,roof,beam,bench,birch,pine}=M;
 const concrete='#aeaba0',char='#2c756f',ivory='#53b3a5',rust='#795e49';
 // Station house: layered brick facade, metal gutters, deep frames, sodium windows.
 const x=-12,z=23,y=height(x,z),front=z+3;
 box(x,y+.31,z,13.4,.62,6.6,concrete,'conc');
 box(x,y+2.35,z,12.6,3.8,5.9,'#b68068','brk');barrier(x,z,12.8,6.05);
 box(x,y+4.23,front,13,.24,.25,'#4e5853','metal');
 box(x,y+.72,front,13,.46,.39,'#9b9d8b','conc');
 roof(x,y+4.31,z,14,6.9,1.3,'#3b5f6e');
 for(let i=0;i<5;i++){
  const a=x-5+i*2.52;
  box(a,y+2.38,front+.02,1.52,1.80,.28,'#1d3334');
  box(a,y+2.41,front+.16,1.18,1.50,.05,i===2?'#433f33':'#ffb85c','glow');
  box(a,y+2.42,front+.24,1.28,.07,.07,ivory,'enamel');
  box(a,y+2.42,front+.24,.07,1.58,.07,ivory,'enamel');
  box(a,y+2.42,front+.25,.04,1.50,.04,'#d7c39a','enamel');
  box(a,y+2.42,front+.25,1.16,.04,.04,'#d7c39a','enamel');
  box(a,y+1.57,front+.23,1.60,.14,.56,concrete,'conc');
  box(a,y+3.33,front+.21,1.67,.17,.46,concrete,'conc');
  if(i!==2){
   const spill=new T.PointLight('#ffb066',12,4.6,2);
   spill.position.set(a,y+1.55,front+1.15);
   scene.add(spill);
  }
 }
 for(const a of [x-6.15,x+6.15]){box(a,y+2.42,front+.08,.40,3.43,.34,'#a5a18e','conc');box(a,y+3.91,front+.14,.51,.22,.46,ivory,'conc')}
 box(x,y+3.76,front+.28,3.4,.5,.13,'#504e3e','metal');
 const sign=document.createElement('canvas');sign.width=512;sign.height=92;const sc=sign.getContext('2d');sc.fillStyle='#1b5253';sc.fillRect(0,0,512,92);sc.fillStyle='#e7dacc';sc.font='bold 45px sans-serif';sc.textAlign='center';sc.fillText('НОВОКУЗНЕЦК',256,62);
 const plate=new T.CanvasTexture(sign);plate.colorSpace=T.SRGBColorSpace;const sp=new T.Mesh(new T.PlaneGeometry(3.2,.53),new T.MeshStandardMaterial({map:plate,roughness:.8}));sp.position.set(x,y+3.77,front+.37);sp.userData.signText='НОВОКУЗНЕЦК';scene.add(sp);
 const clockX=x-5.3,cy=y+4.5;
 add('cyl','matte',clockX,cy,front+.22,.78,.12,.78,'#d8ccb0',0,Math.PI/2);
 const hourA=(4+17/60)/12*Math.PI*2, minuteA=17/60*Math.PI*2;
 beam([clockX,cy,front+.34],[clockX+Math.sin(hourA)*.20,cy+Math.cos(hourA)*.20,front+.34],.035,'#24302c','matte');
 beam([clockX,cy,front+.35],[clockX+Math.sin(minuteA)*.30,cy+Math.cos(minuteA)*.30,front+.35],.028,'#24302c','matte');
 // Station walkway and overhang.
 for(let i=0;i<18;i++)box(-4+i*.99,.06,28.5,.96,.20,4.0, i%3?'#607879':'#435966','wet');
 for(let i=0;i<16;i++)box(-4+i*1.04,.181,30.23,.9,.026,.13,'#dbad65');
 for(const a of [-4,3.5,10.7]){
  box(a,1.34,26.83,.18,2.7,.18,char,'enamel');
  box(a,2.78,26.73,.24,.23,3.3,char,'enamel');
 }
 box(3.4,2.96,26.8,15.2,.12,3.15,'#426b74','enamel');
 for(let i=0;i<25;i++)box(-4.05+i*.61,3.04,26.8,.064,.045,3.22,'#a2a292','metal');
 bench(1.7,27.28,.13);bench(6.6,27.28,.13);pole(-.9,36);pole(8.7,19);pole(-7,12,4.1);
 // Baggage and the battery.
 box(-6,.36,27,.76,.53,.44,'#866848','matte',.23);
 box(-6,.62,27,.76,.08,.42,'#4d5140','metal',.23);
 box(-6,.73,27.08,.22,.13,.09,'#f1bd61','glow');
 for(const [a,b] of [[-8.3,28],[-7.5,28.5],[-5.7,29.3]])groundbox(a,b,.77,.62,.72,'#775f44');
 // Rails and a stationary freight wagon, alongside telegraph poles.
 for(let d=-35;d<51;d+=.83){
  box(14.98,height(15,d)+.035,d,2.78,.14,.28,d%3?'#6d5b45':'#5c4c3a','matte');
  for(const spike of [-.92,.92])box(15+spike,height(15,d)+.12,d,.05,.08,.08,'#8a8174','metal');
  for(const off of [-.74,.74])box(15+off,height(15,d)+.20,d,.09,.09,.90,'#e7eeea','metal')
 }
 for(const d of [14.5,22.3]){
  const yy=height(15,d);box(15,yy+1.65,d,2.86,1.8,7.23,d>15?'#a25341':'#8b4c42','enamel');box(15,yy+.56,d,2.87,.37,7.57,'#393e34','metal');barrier(15,d,2.94,7.5);
  for(let j=0;j<13;j++){const v=d-3.52+j*.59;for(const o of [-1,1])box(15+o*1.46,yy+1.65,v,.085,1.83,.095,d>15?'#b66f55':'#bc7a56','enamel')}
  for(const v of [-2.75,2.75])for(const u of [-1.05,1.05])add('cyl','metal',15+u,yy+.46,d+v,.62,.21,.62,'#393e36',0,0,Math.PI/2);
  box(15,yy+2.64,d,2.99,.23,7.36,'#686d5e','metal');
 }
 for(let d=-39;d<=51;d+=18){
  const yh=height(19,d);box(19,yh+2.9,d,.19,5.8,.19,'#696351');box(19,yh+5.25,d,1.46,.17,.23,'#79715b');
  for(const off of [-.55,.55]){add('cyl','conc',19+off,yh+5.52,d,.19,.28,.19,'#8e9b86');if(d<43)beam([19+off,yh+5.61,d],[19+off,height(19,d+18)+5.61,d+18],.027,'#575852')}
 }
 // Freight shed, journal under the awning and forest detour.
 const f=-20,g=5,fy=height(f,g);
 box(f,fy+1.52,g,7.2,3.05,6.5,'#cac4a0','brk');barrier(f,g,7.2,6.5);roof(f,fy+3.08,g,8.35,7,.94,'#575e4f');
 box(f+3.64,fy+1.46,g,.23,2.36,2.65,'#605a44','metal');
 for(let i=0;i<9;i++)box(f+3.78,fy+1.47,g-1.18+i*.28,.05,2.29,.033,'#827760','metal');
 for(const d of [2.4,7.6])box(-15.8,fy+1.31,d,.17,2.7,.17,'#7b765c');
 box(-15.55,fy+2.74,5,2.32,.16,5.72,'#6a7160','metal',0,0,-.17);
 bench(-14.6,7.1,fy);
 box(-14.25,fy+.64,7.02,.37,.075,.29,'#d7c091','matte',.33);
 pole(-15.4,3.6,3.8);
 // River bridge and overlook. The deck is a traversable surface.
 const rx=riverX(-20);
 for(let i=0;i<39;i++)box(rx-9.45+i*.493,.69,-20,.464,.16,4.05,i%3?'#8f7761':'#a99470');
 for(const zz of [-21.92,-18.08]){
  for(let i=-9;i<=9;i+=2.25)box(rx+i,1.29,zz,.17,1.13,.19,'#766853');
  for(const hh of [1.71,1.17])box(rx,hh,zz,19.1,.145,.12,'#8b7b63')
 }
 for(const a of [-6.4,6.4])for(const zz of [-21.3,-18.7])box(rx+a,-.31,zz,.63,2.12,.59,concrete,'conc');
 for(let d=0;d<8;d++)box(46+d*.7,height(49,-27)+.05,-28.6,.59,.22,2.7,'#8f8975','conc');
 bench(48.9,-28.8,height(49,-27));pole(48,-23,3.9);
 for(let i=0;i<5;i++)box(46.35+i*1.4,height(49,-27)+.47,-30.02,.145,.88,.17,'#6f685c','metal');
 box(49.15,height(49,-27)+.93,-30,6.2,.12,.14,'#9e9277','metal');
 // Relay cabin. Approachable inside through a physical doorway.
 const a=-4,b=-65,h=height(a,b),w=7.5,d=6.9;
 box(a,h+.10,b,w,.21,d,'#9a967e','conc');
 box(a,h+1.6,b-d/2,w,3.1,.26,'#ada58c','brk');
 box(a-w/2,h+1.6,b,.26,3.1,d,'#c1b399','brk');
 box(a+w/2,h+1.6,b,.26,3.1,d,'#c1b399','brk');
 for(const dx of [-2.43,2.43])box(a+dx,h+1.58,b+d/2,2.63,3.13,.29,'#c5b899','brk');
 box(a,h+2.75,b+d/2,2.25,.78,.28,'#a9a385','brk');
 for(const dx of [-1.13,1.13])box(a+dx,h+1.2,b+d/2,.12,2.45,.36,'#4a584b','metal');
 box(a,h+2.40,b+d/2,2.33,.16,.34,'#4a584b','metal');group('relay-roof',()=>roof(a,h+3.13,b,8.55,7.91,.89,'#626b54'));
 barrier(a,b-d/2,w,.32);barrier(a-w/2,b,.29,d);barrier(a+w/2,b,.29,d);
 for(const dx of [-2.43,2.43])barrier(a+dx,b+d/2,2.64,.33);
 pole(a+4.5,b+4.7,3.7);
 box(a,h+.47,b-1.22,2.1,.78,.82,'#776653','matte');box(a,h+1.04,b-1.19,1.34,.34,.58,'#6e7860','metal');
 box(a,h+1.23,b-1.18,1.32,.035,.54,'#465245','metal');
 for(let i=0;i<4;i++)box(a-.46+i*.29,h+1.258,b-1.16,.11,.029,.12,i===2?'#f8a365':'#accda0','glow');
 barrier(a,b-1.22,2.12,.86);box(a,h+2.68,b,.42,.13,.39,'#ffd08d','glow');
 const lamp=new T.PointLight('#ffbb78',78,14,2);lamp.position.set(a,h+2.35,b+.47);scene.add(lamp);
 // Lattice radio tower, tip lamps and hanging wire.
 const tx=5.1,tz=-68,th=height(tx,tz);
 for(const sx of [-1,1])for(const sz of [-1,1])beam([tx+sx*1.33,th,tz+sz*1.33],[tx+sx*.34,th+14,tz+sz*.34],.15,'#859286');
 for(let j=0;j<7;j++){
  const y0=th+j*2,y1=y0+2,q=1.33-j*.141,r=q-.141;
  for(const side of [-1,1]){
   beam([tx-q,y0,tz+side*q],[tx+r,y1,tz+side*r],.075,j%2?'#827975':'#687f72');
   beam([tx+side*q,y0,tz-q],[tx+side*r,y1,tz+r],.075,'#677f73');
   beam([tx-q,y0,tz+side*q],[tx+q,y0,tz+side*q],.083,'#a0a494')
  }
 }
 box(tx,th+14.76,tz,.077,1.64,.077,'#849082','metal');
 const beacon=new T.Mesh(new T.SphereGeometry(.15,14,12),new T.MeshBasicMaterial({color:'#ff4a38',toneMapped:false}));
 beacon.position.set(tx,th+15.62,tz);beacon.userData.beacon=true;scene.add(beacon);
 const beaconLight=new T.PointLight('#ff3a2a',16,9,2);beaconLight.position.copy(beacon.position);beaconLight.userData.beaconLight=true;scene.add(beaconLight);
 barrier(tx,tz,2.65,2.65);
 // Environment scatter: groves with transitions, rock clusters, reeds and dry grass.
 for(let i=0;i<730;i++){
  const px=(rnd()-.5)*176,pz=rnd()*191-104;
  if((px>43&&px<55&&pz<-39&&pz>-60)||pathDist(px,pz,eastRoad)<3.15||Math.abs(px-riverX(pz))<7.7||pathDist(px,pz,road)<5.4||pathDist(px,pz,branch)<4.4||pathDist(px,pz,[[-2,5],[-10,9],[-18,6]])<3.3)continue;
  if((Math.abs(px+2)<23&&pz>-1&&pz<49)||(px>10.9&&px<20.7&&pz>-45&&pz<53)||(Math.abs(px)<12&&Math.abs(pz+66)<11)||Math.hypot(px-49,pz+25)<9||Math.hypot(px-43,pz+31.8)<5)continue;
  const s=2.2+rnd()*5.9;
  if(rnd()<.16)birch(px,pz,s*.82);else pine(px,pz,s,rnd()<.35?1:0);
  if(s>4&&px>-52&&px<55&&pz>-84&&pz<58)barrier(px,pz,.70,.70);
 }
 const grassCount=typeof innerWidth==='number'&&innerWidth<700?1600:3600;
 for(let i=0;i<grassCount;i++){
  const px=(rnd()-.46)*125,pz=rnd()*149-88,yh=height(px,pz),d0=pathDist(px,pz,road),d1=pathDist(px,pz,branch);
  if((px>43&&px<54&&pz<-48&&pz>-60)||yh<-.70||Math.min(d0,d1)<1.9||(px>-19&&px<18&&pz>13&&pz<46)||(Math.abs(px+4)<4.2&&Math.abs(pz+65)<4.4)||Math.abs(px-15)<1.94&&pz>-41)continue;
  const s=.24+rnd()*.7;
  add('tuft','grass',px,yh,pz,s*1.05,s*1.18,s*1.05,i%3===0?'#8a8a52':i%3===1?'#5d734c':'#6f8358',rnd()*6.28);
 }
 for(let i=0;i<263;i++){
  const px=(rnd()-.48)*154,pz=rnd()*172-97,yh=height(px,pz);if((px>43&&px<55&&pz<-39&&pz>-60)||Math.min(pathDist(px,pz,road),pathDist(px,pz,branch),pathDist(px,pz,eastRoad))<3||yh<-.6)continue;
  if(px>-18&&px<13&&pz>24&&pz<47)continue;
  const s=.2+rnd()*1.8;add('stone','conc',px,yh+s*.19,pz,s,s*.71,s*.89,i%3?'#7b877c':'#a8a99a',rnd()*6.28,.22);
  if(s>1.35&&!(px>-22&&px<21&&pz>3&&pz<50)&&Math.hypot(px+4,pz+65)>8&&Math.hypot(px-49,pz+27)>5)barrier(px,pz,s*.68,s*.61)
 }
 // Distant steelworks silhouettes.
 for(let i=0;i<9;i++){const px=-47-i*3.6,pz=20+i*4.2,hh=5+rnd()*6,yy=height(px,pz);box(px,yy+2.3,pz,5.6,4.6,7.3,'#52645f','conc');add('cyl','brk',px+2,yy+hh*.53,pz-2,1.24,hh,1.24,'#aaa59a');add('cyl','metal',px+2,yy+hh*1.03,pz-2,1.45,.47,1.45,'#8d8879')}
 // Low amber trail lamps visually guide the forest road.
 for(const [px,pz] of [[1,-7],[9,-24],[-.7,-44],[-1.8,-53],[21,-21]]){
   const yy=height(px,pz);box(px,yy+.49,pz,.16,.98,.18,'#5d6558','metal');box(px,yy+.96,pz,.20,.15,.20,'#ffc980','glow');
 }
}
