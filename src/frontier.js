import * as T from 'three';
import {height, seeded, riverX, pathDist, road, branch} from './land.js';

export const views={
 platform:{x:-2.3,z:35.8,yaw:.67,button:'Осмотреть перрон'},
 forest:{x:4.7,z:-3.8,yaw:.06,button:'Осмотреть берёзовый лес'},
 river:{x:24,z:-20,yaw:-Math.PI/2,button:'Осмотреть мост через Томь'},
 post:{x:48,z:-40.7,yaw:0,button:'Начать у дорожного поста',flags:{battery:true,tuned:true,choice:'record'}}
};

export function frontier(scene,m){
 const {add,box,beam,barrier,group}=m,r=seeded(54931);
 const hues=['#dc9c49','#bf762e','#dcb45b','#a15e39','#f1c96d','#b98b49'];
 const mulch=['#aa663d','#986742','#bf8c50','#c59b57','#805649'];
 const lamp=(x,z)=>{const a=new T.PointLight('#ffc490',22,7,2);a.position.set(x,height(x,z)+1.15,z);scene.add(a)};
 // Hand-placed birches leave the old trail and the bridge spur open.
 const grove=[[-4,-11,5.9],[-5.7,-15.8,6.6],[-7.6,-21,5.1],[-3.4,-25.8,6.2],
   [9.5,-8.7,5.6],[11.3,-13.1,4.7],[12.9,-28,6.1],[12.6,-33,6.0],
   [-5.7,-35,7.5],[-7.8,-39,6.8],[8.8,-42,6.4],[13.2,-46,5.4]];
 group('gold-grove',()=>{
  for(const [x,z,s] of grove){
   const y=height(x,z),dx=(r()-.5)*.8,dz=(r()-.5)*.6;
   beam([x,y,z],[x+dx,y+s*.91,z+dz],.21,'#c7c2ac');
   barrier(x,z,.49,.49);
   for(let j=0;j<8;j++){
    const a=r()*6.28, l=.72+r()*.94, ht=.48+j*.051, bx=x+dx*ht,bz=z+dz*ht;
    const u=bx+Math.cos(a)*l,v=bz+Math.sin(a)*l;
    beam([bx,y+s*ht,bz],[u,y+s*ht+.86,v],.075,'#9b9686');
    box(bx,y+s*ht-.33,bz+.105,.215,.044+r()*.10,.012,j%2?'#544443':'#817c68','matte',0,0,(r()-.5)*.59);
    const c=hues[Math.floor(r()*hues.length)],sz=1.48+r()*1.23;
    add('ball','leaf',u,y+s*ht+1.12,v,sz,sz*.79,sz*.88,c,a,.12,.17);
    add('ball','leaf',u+Math.cos(a)*.37,y+s*ht+1.52,v+Math.sin(a)*.34,sz*.58,sz*.63,sz*.65,hues[(j+2)%hues.length],a+.69);
    add('ball','leaf',u+Math.cos(a+.8)*sz*.28,y+s*ht+1.34,v+Math.sin(a+.8)*sz*.24,sz*.36,sz*.30,sz*.34,hues[(j+4)%hues.length],a+1.1);
   }
  }
  for(let j=0;j<250;j++){
   const x=-9+r()*25,z=-50+r()*48, d=pathDist(x,z,road);
   if(d<1.6||d>6.1||pathDist(x,z,branch)<1.9)continue;
   const h=height(x,z)+.034,size=.13+r()*.23;
   add('stone','matte',x,h,z,size,.05,size*.52,mulch[j%mulch.length],r()*6.28);
  }
  for(const [x,z] of [[-2,-10],[6.4,-18.9],[1.3,-32],[-1.2,-42.9]]){
   const y=height(x,z);
   box(x,y+.51,z,.16,1.02,.16,'#3f5b5e','enamel');box(x,y+1.03,z,.19,.12,.21,'#fab475','glow');lamp(x,z);
  }
 });
 // Wet stones and reeds read as a bank, not a sharp blue edge.
 group('waterline',()=>{
  for(let i=0;i<120;i++){
   const z=-57+r()*75, side=i%2?1:-1, x=riverX(z)+side*(5.6+r()*3);
   if(Math.abs(z+20)<3.05||Math.hypot(x-43,z+31.8)<3.3)continue;
   const y=height(x,z); if(y<-.78)continue;
   const a=.21+r()*.67;
   add('stone','wet',x,y+a*.13,z,a,a*.52,a*.82,i%3?'#667d87':'#81939a',r()*6.28);
   for(let k=0;k<2;k++)add('tuft','grass',x+(r()-.5)*.7,y-.025,z+(r()-.5)*.8,.53,.44+r()*.69,.51,i%3?'#ad8d58':'#6e836f',r()*6.28,.18);
  }
  // Short cyan strokes follow the river's course; sparse by design.
  for(let i=0;i<112;i++){
   const z=-65+r()*88,x=riverX(z)+(r()-.5)*11.3;
   if(height(x,z)>-.69||Math.abs(z+20)<1)continue;
   box(x,-.594,z,.16+r()*.56,.009,.038+r()*.07,i%3?'#508597':'#8cb4b8','enamel',.08*(r()-.5));
  }
 });
 // Enamel marker posts at both ends, copper hardware and a small amber lamp.
 group('bridge-details',()=>{
  const center=riverX(-20);
  for(const u of [-8.7,8.7])for(const v of [-21.92,-18.08]){
   box(center+u,.95,v,.34,.43,.33,'#485d63','enamel');
   box(center+u,1.45,v,.21,.23,.22,'#47646b','enamel');
   box(center+u,1.57,v,.22,.05,.22,'#adc7c1','metal');
   box(center+u,1.45,v+.119,.15,.075,.023,'#e5af70','glow');
  }
  for(const u of [-6.0,0,6.0])for(const v of [-21.90,-18.10]){
   box(center+u,1.69,v,.25,.124,.23,'#647781','metal');
   for(const a of [-.076,.076])add('cyl','metal',center+u+a,1.763,v,.046,.039,.049,'#ac8c68');
  }
  lightBridge(scene,center-8.7,-18.08); lightBridge(scene,center+8.7,-18.08);
 });
}
function lightBridge(scene,x,z){
 const a=new T.PointLight('#ffb461',32,8,2);a.position.set(x,1.55,z+.20);scene.add(a);
}
