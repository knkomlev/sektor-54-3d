import * as T from 'three';
import {height, seeded} from './land.js';

function clockTexture(){
 const face=document.createElement('canvas');
 face.width=face.height=256;
 const ctx=face.getContext('2d');
 ctx.fillStyle='#efe4c8';ctx.beginPath();ctx.arc(128,128,118,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle='#24302c';ctx.lineWidth=10;ctx.stroke();
 ctx.fillStyle='#24302c';
 for(let i=0;i<12;i++){
  const a=i/12*Math.PI*2-Math.PI/2;
  ctx.fillRect(128+Math.cos(a)*96-3,128+Math.sin(a)*96-3,6,6);
 }
 const hour=(4+17/60)/12*Math.PI*2-Math.PI/2;
 const minute=17/60*Math.PI*2-Math.PI/2;
 ctx.strokeStyle='#1c2422';ctx.lineCap='round';
 ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(128,128);ctx.lineTo(128+Math.cos(hour)*56,128+Math.sin(hour)*56);ctx.stroke();
 ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(128,128);ctx.lineTo(128+Math.cos(minute)*84,128+Math.sin(minute)*84);ctx.stroke();
 ctx.fillStyle='#8a4030';ctx.beginPath();ctx.arc(128,128,5,0,Math.PI*2);ctx.fill();
 const tex=new T.CanvasTexture(face);tex.colorSpace=T.SRGBColorSpace;
 return tex;
}

export function dressStation(scene,m){
 const {box,add,beam,bench,barrier,pole}=m;
 const r=seeded(54017);

 // Ballast bed and bright rail heads along the platform track.
 for(let d=-30;d<50;d+=.7){
  const y=height(15,d);
  box(15,y+.02,d,3.6,.08, .62,'#4a453c','conc');
  if(Math.floor(d*2)%2===0)box(15,y+.07,d,2.9,.08,.22,d%2?'#6a5640':'#5a4836','matte');
 }
 for(const off of [-.74,.74]){
  for(let d=-30;d<50;d+=1.6){
   const y=height(15,d);
   box(15+off,y+.20,d,.08,.07,1.62,'#d5ddd8','metal');
   box(15+off,y+.16,d,.16,.04,1.62,'#8d9690','metal');
  }
 }

 // Passenger coach on the siding, visible from the spawn apron.
 const cx=14.9, cz=33.4, cy=height(cx,cz);
 box(cx,cy+1.78,cz,2.85,2.05,9.2,'#6a4538','enamel');
 box(cx,cy+.62,cz,2.95,.38,9.4,'#2c302e','metal');
 box(cx,cy+2.92,cz,3.02,.22,9.3,'#3e4744','metal');
 box(cx,cy+2.55,cz,2.7,.28,8.8,'#5a3c32','enamel');
 for(let i=0;i<7;i++){
  const z=cz-3.4+i*1.12;
  box(cx-1.46,cy+1.86,z,.05,.78,.68,'#e0c898','glow');
  box(cx+1.46,cy+1.86,z,.05,.78,.68,i===3?'#2c2824':'#d2bc90',i===3?'matte':'glow');
 }
 for(let i=0;i<8;i++){
  box(cx+(i%2?.2:-.3),cy+1.2+(i%3)*.28,cz-3.6+i*1.05,.04,.18+r()*.3,.5,i%2?'#8a5340':'#a56a4c','enamel');
 }
 box(cx+1.52,cy+1.42,cz+1.3,.08,1.85,1.05,'#3a2a24','metal',.7);
 box(cx+2.05,cy+1.42,cz+1.85,.95,.08,.08,'#8a8174','metal');
 box(cx+1.7,cy+.55,cz+1.3,.7,.08,.9,'#4a4038','metal');
 for(const v of [-3.3,3.3])for(const u of [-1.02,1.02]){
  add('cyl','metal',cx+u,cy+.46,cz+v,.62,.22,.62,'#2a2c2a',0,0,Math.PI/2);
  add('cyl','metal',cx+u,cy+.46,cz+v,.28,.26,.28,'#8a8478',0,0,Math.PI/2);
 }
 box(cx,cy+1.1,cz-4.75,.4,.4,.3,'#3a403c','metal');
 barrier(cx,cz,3.1,9.4);

 // Cracked yard slabs and kerbs from the platform out to the spawn apron.
 for(let ix=0;ix<9;ix++)for(let iz=0;iz<6;iz++){
  const x=-14.4+ix*2.55+(iz%2)*.35, z=32.4+iz*2.15;
  if(x>11.4&&x<18.8)continue;
  const y=height(x,z);
  const w=2.15+(ix%3)*.18, d=1.85+(iz%2)*.2;
  box(x,y+.04,z,w,.065,d,(ix+iz)%2?'#5c6561':'#4a5452','conc',(ix%2?.04:-.03));
  if((ix+iz)%2===0)box(x+.2,y+.078,z-.15,w*.45,.012,.03,'#2a3230','matte',.4);
  if((ix+iz)%3===0)box(x-.25,y+.08,z+.18,.03,.012,d*.42,'#313836','matte',-.2);
 }
 for(let i=0;i<18;i++){
  const x=-16+i*1.7, z=31.4;
  box(x,height(x,z)+.08,z,1.55,.12,.22,'#6a716c','conc');
 }

 // Birch leaves, crates, sign, benches, road marker.
 for(let i=0;i<110;i++){
  const x=-14+r()*28, z=31+r()*14;
  if(x>12.4&&x<18)continue;
  add('stone','leaf',x,height(x,z)+.09,z,.18+r()*.14,.025,.11+r()*.08,i%3?'#c4a15a':i%2?'#d2b56a':'#a7843e',r()*6.28);
 }
 for(const [x,z,s] of [[-9.6,33.4,1],[-8.7,33.9,.86],[11.2,32.2,.9],[-4.2,36.8,.8]]){
  box(x,height(x,z)+.28*s,z,.64*s,.52*s,.52*s,'#6d543c','matte',r()*.5);
  box(x,height(x,z)+.56*s,z,.66*s,.05,.54*s,'#4a3c30','matte',r()*.5);
 }
 bench(-2.4,34.6,height(-2.4,34.6));
 bench(6.2,35.2,height(6.2,35.2));

 const signX=-7.4, signZ=37.6, sy=height(signX,signZ);
 box(signX,sy+1.15,signZ,.08,2.2,.08,'#4a5550','metal');
 box(signX,sy+2.15,signZ+.04,1.55,.72,.06,'#1e4a52','enamel');
 box(signX,sy+2.15,signZ+.08,1.35,.08,.02,'#e7dcc0','matte');
 box(signX,sy+1.98,signZ+.08,.9,.06,.02,'#e7dcc0','matte');

 const markX=8.6, markZ=39.4, my=height(markX,markZ);
 box(markX,my+1.05,markZ,.07,2.0,.07,'#5a564c','metal');
 box(markX,my+1.85,markZ,.62,.42,.05,'#c9b48a','enamel');
 box(markX,my+1.85,markZ+.03,.42,.08,.02,'#2a3330','matte');

 // Extra lamp poles and sagging wires across the yard.
 pole(4.4,38.6,4.6);
 pole(-11.2,37.2,4.4);
 const poles=[[-.9,36],[4.4,38.6],[8.7,19],[-11.2,37.2],[-7,12],[4.2,38]];
 for(let i=0;i<poles.length-1;i++){
  const [x1,z1]=poles[i],[x2,z2]=poles[i+1];
  const y1=height(x1,z1)+4.35, y2=height(x2,z2)+4.35;
  const midY=Math.min(y1,y2)-.7;
  beam([x1,y1,z1],[(x1+x2)/2,midY,(z1+z2)/2],.022,'#242826');
  beam([(x1+x2)/2,midY,(z1+z2)/2],[x2,y2,z2],.022,'#242826');
 }

 // Readable station clock frozen at 04:17, just in front of the facade dial.
 const clock=new T.Mesh(new T.CircleGeometry(.40,28),new T.MeshStandardMaterial({map:clockTexture(),roughness:.62}));
 const faceY=height(-12,23)+4.5;
 clock.position.set(-17.3,faceY,26.42);
 scene.add(clock);
}
