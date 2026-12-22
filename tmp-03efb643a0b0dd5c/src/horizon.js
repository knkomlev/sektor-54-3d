import * as T from 'three';

export function addHorizon(scene){
 const group=new T.Group();
 group.userData.horizon=true;
 const hill=new T.MeshBasicMaterial({color:'#1a2422',fog:false});
 const wood=new T.MeshBasicMaterial({color:'#121a18',fog:false});
 const blockMat=new T.MeshBasicMaterial({color:'#1c2428',fog:false});
 const soot=new T.MeshBasicMaterial({color:'#161c1e',fog:false});
 const winWarm=new T.MeshBasicMaterial({color:'#c9a066',fog:false,toneMapped:false});
 const winDim=new T.MeshBasicMaterial({color:'#6d7c78',fog:false,toneMapped:false});

 // Skyline sits beyond the station, in the direction the platform camera looks.
 for(let i=0;i<9;i++){
  const mound=new T.Mesh(new T.SphereGeometry(16+i*1.6,12,8),hill);
  mound.scale.set(1.7,.38+(i%3)*.06,1.05);
  mound.position.set(-62+i*15,2.4,-18-(i%2)*5);
  group.add(mound);
 }
 for(let i=0;i<22;i++){
  const tree=new T.Mesh(new T.ConeGeometry(1.6+(i%3)*.3,5.2+(i%4),6),wood);
  tree.position.set(-58+i*5.4,4.2,-8-(i%3)*2);
  group.add(tree);
 }
 for(let i=0;i<14;i++){
  const h=7+((i*13)%11);
  const block=new T.Mesh(new T.BoxGeometry(3.4+(i%3)*.6,h,3.2),blockMat);
  block.position.set(-40+i*6.1,h/2+2.2,-28);
  group.add(block);
  if(i%2===0){
   const win=new T.Mesh(new T.BoxGeometry(.42,.32,.08),i%4?winWarm:winDim);
   win.position.set(block.position.x,h*.55+2.2,-26.3);
   group.add(win);
  }
 }
 const stacks=[];
 for(const [x,h] of [[-28,22],[-12,26],[6,20],[22,24],[36,18]]){
  const stack=new T.Mesh(new T.CylinderGeometry(.9,1.35,h,8),soot);
  stack.position.set(x,h/2+6.2,-22);
  group.add(stack);
  const lamp=new T.Mesh(new T.SphereGeometry(.34,8,6),new T.MeshBasicMaterial({color:'#ff4a38',fog:false,toneMapped:false}));
  lamp.position.set(x,h+6.6,-22);
  group.add(lamp);
  stacks.push(lamp);
 }
 for(const [x,z,h] of [[-46,-12,16],[42,-10,14],[-8,-40,12]]){
  const mast=new T.Mesh(new T.BoxGeometry(.18,h,.18),soot);
  mast.position.set(x,h/2+2,z);
  group.add(mast);
  const tip=new T.Mesh(new T.SphereGeometry(.12,6,5),new T.MeshBasicMaterial({color:'#ff6a4a',fog:false,toneMapped:false}));
  tip.position.set(x,h+2.1,z);
  group.add(tip);
  stacks.push(tip);
 }
 scene.add(group);
 return {
  update(elapsed){
   for(let i=0;i<stacks.length;i++){
    const on=Math.sin(elapsed*(1.5+i*.28)+i)>.15;
    stacks[i].material.color.set(on?'#ff4a38':'#4a1814');
   }
  }
 };
}
