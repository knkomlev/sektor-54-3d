import * as T from 'three';

export function createTraveler(scene){
 const player=new T.Group(), body=new T.Group();
 scene.add(player); player.add(body);

 const cloth=new T.MeshStandardMaterial({color:'#2c3d36',roughness:.9});
 const coat=new T.MeshStandardMaterial({color:'#4d5c50',roughness:.86});
 const dark=new T.MeshStandardMaterial({color:'#24302c',roughness:.9});
 const boot=new T.MeshStandardMaterial({color:'#1c2022',roughness:.78});
 const belt=new T.MeshStandardMaterial({color:'#6a5340',roughness:.92});
 const face=new T.MeshStandardMaterial({color:'#c4a484',roughness:.88});
 const brass=new T.MeshStandardMaterial({color:'#c19559',roughness:.42,metalness:.35});
 const pack=new T.MeshStandardMaterial({color:'#6a5340',roughness:.9});
 const radioMat=new T.MeshStandardMaterial({color:'#2a4a46',roughness:.55,metalness:.2});
 const phosphor=new T.MeshBasicMaterial({color:'#66f0a5',toneMapped:false});
 const lampGlass=new T.MeshBasicMaterial({color:'#ffe2a8',toneMapped:false});

 const mesh=(g,mat,x,y,z,parent=body)=>{const q=new T.Mesh(g,mat);q.position.set(x,y,z);q.castShadow=true;q.receiveShadow=true;parent.add(q);return q};
 const box=(x,y,z,w,h,d,mat,p)=>mesh(new T.BoxGeometry(w,h,d),mat,x,y,z,p);
 const limb=(x,y,z,p)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};

 mesh(new T.CapsuleGeometry(.27,.46,6,12),coat,0,1.12,0).scale.set(1.02,.86,.62);
 mesh(new T.SphereGeometry(.162,14,12),face,0,1.72,-.02).scale.y=1.12;
 mesh(new T.SphereGeometry(.19,14,10,0,Math.PI*2,0,Math.PI*.78),cloth,0,1.78,.01).scale.set(1.02,1.16,1.08);
 box(0,1.78,-.12,.34,.08,.18,cloth);
 box(0,1.18,.17,.40,.50,.18,belt);
 box(0,1.39,.24,.42,.08,.16,belt);
 box(0,1.18,.28,.05,.30,.02,brass);
 box(0,.86,.02,.52,.08,.30,belt);

 const packMesh=box(0,1.22,.28,.34,.46,.20,pack);
 box(0,1.46,.30,.30,.10,.16,pack);
 box(.12,1.18,.40,.08,.22,.04,radioMat);
 const radioLamp=mesh(new T.SphereGeometry(.025,8,6),phosphor,.12,1.28,.43);
 box(-.16,1.34,.22,.10,.16,.07,radioMat);
 mesh(new T.CylinderGeometry(.012,.012,.22,6),brass,-.16,1.52,.22);

 const flash=new T.Group();
 flash.position.set(.22,1.18,-.18);
 body.add(flash);
 box(0,0,0,.07,.07,.18,new T.MeshStandardMaterial({color:'#3a3f38',metalness:.4,roughness:.4}),flash);
 mesh(new T.CylinderGeometry(.045,.05,.04,10),lampGlass,0,0,-.11,flash).rotation.x=Math.PI/2;
 const beam=new T.SpotLight('#ffe2b0',0,26,.38,.55,1.15);
 beam.position.set(0,0,-.12);
 beam.castShadow=true;
 beam.shadow.mapSize.set(512,512);
 beam.shadow.bias=-.0004;
 const beamTarget=new T.Object3D();
 beamTarget.position.set(0,-.15,-8);
 flash.add(beam,beamTarget);
 beam.target=beamTarget;
 const cone=new T.Mesh(new T.ConeGeometry(.18,5.2,12,1,true),new T.MeshBasicMaterial({color:'#f0d2a0',transparent:true,opacity:.025,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}));
 cone.rotation.x=-Math.PI/2;
 cone.position.set(0,0,-2.7);
 cone.userData.skipSoftware=true;
 flash.add(cone);

 const limbs=[];
 for(const a of [-1,1]){
  const arm=limb(.26*a,1.40,0,body), leg=limb(.13*a,.86,0,body);
  arm.rotation.z=-a*.12;
  mesh(new T.CapsuleGeometry(.078,.30,4,8),coat,.01*a,-.24,0,arm);
  mesh(new T.SphereGeometry(.064,10,8),face,.02*a,-.45,-.02,arm);
  mesh(new T.CapsuleGeometry(.09,.40,4,8),dark,0,-.32,0,leg);
  box(0,-.71,-.05,.18,.16,.30,boot,leg);
  limbs.push({arm,leg,a});
 }

 const shadow=new T.Mesh(new T.CircleGeometry(.62,20).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#0b0f14',transparent:true,opacity:.38,depthWrite:false}));
 shadow.userData.skipSoftware=true;
 scene.add(shadow);

 let flashlight=true;
 const state={player,body,shadow,flash,beam,cone,radioLamp,packMesh,limbs,flashlight:()=>flashlight};

 state.setFlashlight=on=>{
  flashlight=on;
  beam.intensity=on?28:0;
  cone.visible=on;
  lampGlass.color.set(on?'#ffe2a8':'#6a6254');
 };
 state.setFlashlight(true);

 state.update=({dt,elapsed,moving,running,heading,x,y,z,using})=>{
  player.position.set(x,y,z);
  player.rotation.y=heading;
  const pace=running?1.35:1;
  const swing=moving?1:0;
  state._step=(state._step||0)+dt*(running?16:11)*swing;
  const step=state._step;
  for(const {a,arm,leg} of limbs){
   arm.rotation.x=Math.sin(step)*a*.62*swing+(using?.35:0);
   leg.rotation.x=-Math.sin(step)*a*.74*swing*pace;
   arm.rotation.z=-a*(.12+Math.sin(elapsed*1.7)*.02);
  }
  const breath=Math.sin(elapsed*(moving?3.4:2.2))*.018;
  body.position.y=(moving?Math.abs(Math.sin(step))*.07:0)+breath;
  body.rotation.x=moving?(running?.08:.03):0;
  packMesh.rotation.x=Math.sin(step*1.1)*.04*swing;
  radioLamp.material=phosphor;
  radioLamp.scale.setScalar(1+Math.sin(elapsed*6)*.08);
  flash.rotation.x=using?-.35:moving?Math.sin(step)*.08:-.04;
  shadow.position.set(x,y+.03,z);
  shadow.scale.setScalar(moving?1.02:1);
 };

 return state;
}
