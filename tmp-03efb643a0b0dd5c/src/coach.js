import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {models,seeded} from './land.js';
import {berths} from './rail.js';

const gold='#e6ac58',teal='#26767d',ink='#19242c',ivory='#ffdfae',oak='#915231',deep='#56291e';
function bulb(scene,x,y,z,c,p,r){
 const lamp=new T.PointLight(c,p,r,2);lamp.position.set(x,y,z);scene.add(lamp);return lamp
}
export function sign(scene,x,y,z,text,w,h,yaw=0){
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=144;
 const c=canvas.getContext('2d');c.fillStyle='#153338';c.fillRect(0,0,512,144);
 c.fillStyle=c.strokeStyle='#ffdc93';c.lineWidth=7;c.strokeRect(8,8,496,128);
 c.textAlign='center';c.textBaseline='middle';c.font='bold 86px Arial';c.fillText(text,256,76,458);
 const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
 const q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,toneMapped:false}));
 q.userData.signText=text;q.position.set(x,y,z);q.rotation.y=yaw;scene.add(q);return q;
}
export function trainOutside(scene,m){
 const {box:b,add,barrier}=m;
 const cyl=(x,y,z,w,h,d,c)=>add('cyl','metal',x,y,z,w,h,d,c,0,0,Math.PI/2);
 // Two connected sections, ridged shell, rounded eaves and handrails.
 for(const [z,len,cab] of [[32.85,13.3,false],[22.7,6.65,true]]){
  barrier(15,z,3.32,len);
  b(15,.8,z,3.32,.42,len,ink,'metal');b(15,2.25,z,3.17,2.66,len,teal,'enamel');
  for(let i=0;i<9;i++){
   const a=(i-4)*.21;
   b(15+1.94*Math.sin(a),2.28+1.94*Math.cos(a),z,.46,.14,len+.08,'#455565','metal',0,0,-a)
  }
  for(const k of [-1,1]){
   const x=15+k*1.61;
   for(const y of [1.14,1.82,3.22])b(x,y,z,.065,.07,len,gold,'metal');
   for(let j=0;j<4;j++)b(x,1.28+j*.12,z,.045,.045,len,'#428083','enamel');
   for(let i=0;i<(cab?3:7);i++){
    const v=z-len/2+1.08+i*1.46;
    b(x,2.55,v,.095,1.08,1.17,ink,'metal');
    const on=i===3||cab;
    b(x+k*.06,2.55,v,.036,.94,1.04,on?'#ffc068':'#38778d',on?'glow':'enamel');
    b(x+k*.09,2.79,v,.035,.038,1.06,gold,'metal');
    for(const j of [-1,1])b(x+k*.086,2.55,v+j*.445,.04,.94,.13,on?oak:'#254056');
   }
   for(const end of [-1,1])for(const offset of [-.54,.54]){
    const v=z+end*(len*.5-1.6)+offset;cyl(15+1.12*k,.52,v,.84,.24,.84,ink);cyl(15+1.12*k,.52,v,.39,.33,.39,'#976648');
   }
  }
 }
 b(15,2.1,26,2.7,2.65,.84,ink);
 for(let i=0;i<5;i++)b(12.32+i*.24,.12+i*.207,37.5,.32,.11,1.48,'#936d43','metal');
 b(13.23,2.22,37.5,.34,2.84,1.81,ink);
 b(13.04,2.19,37.5,.07,2.43,1.53,'#ffb74c','glow');
 b(12.99,2.1,37.5,.05,2.06,1.21,oak);b(12.94,2.48,37.5,.04,.91,.85,ivory,'glow');
 for(const k of [-1,1]){
  b(12.95,1.96,37.5+k*.91,.08,2.03,.08,gold,'metal');
  m.beam([12.95,1.94,37.5+k*.91],[12.15,1.16,37.5+k*.91],.075,gold);
  b(15+k*.85,2.1,39.54,.22,.22,.1,'#ff5e39','glow');
 }
 sign(scene,13.22,2.53,35.88,'№ 7',1.05,.44,-Math.PI/2);
 bulb(scene,11.86,2.44,37.5,'#ff9b35',33,6);
}
export function interior(tex={}){
 const scene=new T.Scene(),m=models(scene,tex),{box:b,add,beam}=m;
 m.mats.fabric=new T.MeshStandardMaterial({roughness:.98});
 m.geos.pillow=new RoundedBoxGeometry(1,1,1,3,.29);
 m.geos.petal=new T.SphereGeometry(.5,10,6);
 m.geos.handle=new T.TorusGeometry(.5,.086,6,18);
 const rand=seeded(417),cyl=(x,y,z,w,h,c,mat='metal',rx=0)=>add('cyl',mat,x,y,z,w,h,w,c,0,rx);
 scene.background=new T.Color('#425980');scene.fog=new T.FogExp2('#4d3832',.032);
 scene.add(new T.HemisphereLight('#ffe3bf','#8b7379',1.45));
 const panorama=new T.TextureLoader().load('./assets/art/aurora.webp');panorama.colorSpace=T.SRGBColorSpace;
 function glass(x,y,z,w,h,a){
  const q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:panorama,toneMapped:false}));
  q.position.set(x,y,z);q.rotation.y=a;scene.add(q);
 }
 // Continuous corridor, three full compartments and a driving cab.
 b(0,-.08,-1.15,4.4,.15,19.1,deep);b(0,2.91,-1.15,4.42,.15,19.1,'#d7c3a3');
 b(0,1.44,8.4,4.4,2.88,.16,teal);
 b(-1.22,1.24,8.29,1.39,2.49,.08,oak);
 b(-1.22,1.6,8.22,.96,.8,.05,'#78cfe4','glow');
 sign(scene,-1.22,2.45,8.2,'ВЫХОД',1.12,.29,Math.PI);
 b(1.81,1.15,7.25,.71,2.35,1.32,teal,'metal');
 for(let i=0;i<9;i++)b(1.44,1.78+i*.048,7.25,.024,.021,.84,ink);
 for(let i=0;i<24;i++)b(-2.06+i*.18,.002,-1.12,.17,.018,18.96,i%2?oak:'#815338');
 b(-1.29,.022,.94,1.19,.023,14.18,'#8e233a','fabric');
 for(const s of [-1,1]){
  b(-1.29+s*.48,.039,.94,.041,.008,14.18,gold);
  b(2.19*s,.46,-1.12,.13,.92,19.05,deep);
  b(2.19*s,2.61,-1.12,.13,.51,19.05,oak);
  for(const y of [.12,.87,2.36,2.75])b(2.1*s,y,-1.12,.11,.08,19.05,gold,'metal');
  for(let i=0;i<6;i++){
   const z=6.76-i*3.13;
   glass(s*2.235,1.61,z,3.18,1.61,-s*Math.PI/2);
   b(s*2.15,1.62,z+1.55,.18,2.05,.23,oak);
   for(let j=0;j<9;j++){
    const x=2.06*s+Math.sin(j*2.8)*.04;
    b(x,1.62,z+1.28-j*.057,.074,1.52,.066,j%2?'#b56526':'#e89735');
   }
   for(let j=0;j<32;j++)b(s*2.21,1.06+rand()*1.23,z-1.4+rand()*2.68,.012,.02+rand()*.12,.008,'#92c4d2','glow');
  }
  b(-1.28+s*.69,2.799,.9,.09,.13,14.3,deep);
 }
 cyl(-1.26,1.25,8.14,.056,.76,gold,'metal',Math.PI/2);
 b(-1.96,1.02,1.02,.049,.054,14.45,gold,'metal');
 for(let j=0;j<56;j++)b(-1.28,.042,7.7-j*.24,.12,.004,.12,'#d48653','matte',Math.PI/4);
 for(let j=0;j<7;j++){
  const z=7.1-j*2.45;
  cyl(-1.28,2.77,z,.52,.11,deep);cyl(-1.28,2.682,z,.39,.11,ivory,'glow');cyl(-1.28,2.61,z,.28,.039,gold);
  if(j%2===0)bulb(scene,-1.28,2.34,z,'#ffac51',8.4,4.8)
 }
 for(const z of berths){
  for(const s of [-1,1]){
   const a=z+s*1.35;
   b(.86,1.44,z+s*2,2.56,2.88,.09,oak);
   b(-.43,1.45,a,.12,2.88,1.32,oak);
   b(-.516,1.31,a,.05,2.26,1.14,deep);
   for(const y of [.7,1.84])b(-.551,y,a,.035,1,1.01,'#874526');
   b(-.62,1.15,a-s*.37,.07,.29,.04,gold,'metal');
   b(-.508,1.24,z+s*.66,.075,2.46,.06,gold,'metal');
   for(const y of [.41,1.87]){
    b(.9,y,a,2.34,.19,1,deep);
    b(.9,y+.146,a,2.32,.16,.99,'#822b39','fabric');
    b(.91,y+.202,a-s*.481,2.29,.03,.041,gold);
    add('pillow','fabric',1.77,y+.523,a,.26,.56,.792,'#f3e5cd',s*.06,s*.03,-.52);
    b(.24,y+.256,a,.54,.064,.96,'#cbd1c4','fabric');
    b(.24,y+.29,a,.05,.01,.95,'#9b3530');
   }
   b(.91,1.29,z+s*1.89,2.35,.76,.14,'#6d2c37','fabric');
  }
  b(-.43,2.59,z,.13,.51,1.45,deep);
  sign(scene,-.51,2.57,z,'КУПЕ  '+(7-z/4),1.08,.32,-Math.PI/2);
  b(1.73,.79,z,.92,.1,1.03,'#d79e59');cyl(1.72,.42,z,.1,.76,ink);
  cyl(1.89,.9,z-.29,.25,.1,gold);cyl(1.89,1.12,z-.29,.045,.48,gold);
  cyl(1.89,1.36,z-.29,.34,.19,'#ffcf74','glow');cyl(1.89,1.48,z-.29,.34,.04,gold);
  bulb(scene,1.65,1.37,z-.25,'#ffac4a',3.3,2.7);
  cyl(1.77,.964,z+.27,.14,.23,ivory);cyl(1.77,1.08,z+.27,.12,.012,deep);
  cyl(1.77,.865,z+.27,.21,.03,gold);
  for(const y of [.91,1,1.072])cyl(1.77,y,z+.27,.149,.012,gold);
  add('handle','metal',1.77,.966,z+.365,.11,.14,.12,gold,Math.PI/2);
  if(z===0){
   cyl(1.989,1.008,z+.419,.112,.235,teal,'enamel');
   for(let i=0;i<5;i++){
    const a=1.92+Math.cos(i*1.3)*.129,h=1.3+rand()*.22,d=z+.433+Math.sin(i*1.3)*.096;
    beam([1.989,1.08,z+.419],[a,h,d],.008,deep);
    for(let j=0;j<4;j++)add('ball','fabric',a+rand()*.065,h+rand()*.053,d+rand()*.06,.047,.051,.048,j?'#fb481f':'#ffc049');
    add('petal','fabric',a,h-.063,d,.046,.16,.063,'#ffc347',.4,.22,i%2?-.96:.96);
   }
  }
  b(1.45,.856,z,.26,.024,.37,ivory,'matte',.22);
  if(z===0){
   b(1.4,.895,z,.23,.05,.31,ink);b(1.4,.923,z,.18,.009,.27,'#f8ba67');
   for(const k of [-1,1])cyl(1.4,.931,z+k*.07,.049,.012,ink);
  }else if(z<0)cyl(1.45,.89,z,.17,.04,gold)
 }
 sign(scene,-1.3,2.42,-6,'КАБИНА',1.32,.31);
 b(-1.3,2.59,-6.04,1.63,.5,.07,teal);
 glass(0,1.77,-10.65,4.46,2.45,0);
 b(0,1.88,-10.57,.087,2.07,.08,ink);
 b(0,.62,-9.97,4.32,1.22,1.31,teal,'enamel');b(0,1.26,-9.97,4.3,.09,1.31,'#32616c','metal');
 b(0,1.48,-10.14,4.18,.53,.19,ink);
 b(1.26,.57,-8.58,.78,.26,.66,deep);b(1.26,.98,-8.29,.74,.91,.15,deep);cyl(1.26,.29,-8.58,.18,.58,ink);
 for(let i=0;i<8;i++){
  const x=-1.73+i*.49;
  cyl(x,1.48,-10.01,.38,.09,gold,'metal',Math.PI/2);cyl(x,1.48,-9.95,.31,.05,ivory,'glow',Math.PI/2);
  beam([x,1.48,-9.91],[x+.12*Math.sin(i),1.48+.12*Math.cos(i),-9.91],.024,ink);
  for(let j=0;j<3;j++)cyl(x+j*.097,1.33,-9.7,.062,.047,['#85ffc9','#ffb64f','#f74e45'][j],'glow')
 }
 beam([.65,1.3,-9.64],[.65,1.64,-9.37],.06,gold);add('ball','enamel',.65,1.65,-9.37,.17,.17,.17,'#ed3524');
 sign(scene,0,1.03,-9.29,'РС · 54',.96,.28);
 bulb(scene,0,2.25,-9,'#52dfff',13,5);
 const torch=new T.PointLight('#ffdfaa',1,3);scene.add(torch);
 m.flush();
 return {scene,torch};
}
