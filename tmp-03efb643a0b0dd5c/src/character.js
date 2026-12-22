import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

function rim(mat, color='#9eb4c4', power=2.2){
 const tint=new T.Color(color);
 mat.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <dithering_fragment>',`
   float rim=pow(1.-max(dot(normalize(normal), normalize(vViewPosition)),0.),${power.toFixed(1)});
   gl_FragColor.rgb+=rim*vec3(${tint.r.toFixed(3)},${tint.g.toFixed(3)},${tint.b.toFixed(3)})*.46;
   #include <dithering_fragment>`);
 };
 mat.customProgramCacheKey=()=>`rim-${color}`;
 return mat;
}

export function createTraveler(scene){
 const player=new T.Group(), body=new T.Group();
 scene.add(player); player.add(body);

 const coat=rim(new T.MeshStandardMaterial({color:'#6d7358',roughness:.86}));
 const coatDark=rim(new T.MeshStandardMaterial({color:'#4e5644',roughness:.9}));
 const coatEdge=rim(new T.MeshStandardMaterial({color:'#7d8466',roughness:.82}));
 const pants=new T.MeshStandardMaterial({color:'#3a403c',roughness:.9});
 const boot=new T.MeshStandardMaterial({color:'#4a3426',roughness:.55});
 const sole=new T.MeshStandardMaterial({color:'#0e0d0c',roughness:.7});
 const skin=new T.MeshStandardMaterial({color:'#c2a07e',roughness:.78});
 const scarfMat=rim(new T.MeshStandardMaterial({color:'#8d4630',roughness:.9}),'#e0a078',2.5);
 const pack=rim(new T.MeshStandardMaterial({color:'#5a4634',roughness:.88}),'#d2b48a',2.6);
 const strap=new T.MeshStandardMaterial({color:'#2e2822',roughness:.8});
 const glove=new T.MeshStandardMaterial({color:'#2a2622',roughness:.76});
 const radioMat=new T.MeshStandardMaterial({color:'#243f3c',roughness:.42,metalness:.34});
 const brass=new T.MeshStandardMaterial({color:'#c4a066',roughness:.34,metalness:.48});
 const metal=new T.MeshStandardMaterial({color:'#d5d2c8',roughness:.22,metalness:.72});
 const phosphor=new T.MeshBasicMaterial({color:'#66f0a5',toneMapped:false});
 const lampGlass=new T.MeshBasicMaterial({color:'#ffe2a8',toneMapped:false});
 const knit=rim(new T.MeshStandardMaterial({color:'#3a342e',roughness:.95}));
 const fur=new T.MeshStandardMaterial({color:'#6a5a48',roughness:.96});

 const mesh=(g,mat,x,y,z,parent=body)=>{const q=new T.Mesh(g,mat);q.position.set(x,y,z);q.castShadow=true;q.receiveShadow=true;parent.add(q);return q};
 const box=(x,y,z,w,h,d,mat,p=body)=>mesh(new RoundedBoxGeometry(w,h,d,1,Math.min(w,h,d)*.21),mat,x,y,z,p);
 const group=(x,y,z,p)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};

 const hips=group(0,.93,0,body);
 mesh(new T.SphereGeometry(.15,12,10),pants,0,.02,0,hips).scale.set(1.25,.72,.9);
 box(0,.02,.01,.30,.16,.20,pants,hips);

 const torso=group(0,.16,0,hips);
 mesh(new T.CapsuleGeometry(.19,.36,6,12),coat,0,.30,0,torso).scale.set(1.28,1,.82);
 box(0,.08,.02,.48,.44,.30,coat,torso);
 box(0,.30,-.02,.36,.28,.24,coatEdge,torso);
 box(0,.50,.01,.40,.12,.30,coatDark,torso);
 mesh(new T.TorusGeometry(.13,.038,8,18),coatDark,0,.52,.02,torso).rotation.x=Math.PI/2.15;
 box(0,.46,-.12,.22,.16,.08,coatDark,torso);

 const hem=group(0,-.02,.02,torso);

 // Tailored canvas hem. A pair of independently animated vents clears the thighs.
 const shell=new T.CylinderGeometry(.224,.275,.37,32,5,true);
 const v=shell.attributes.position;
 for(let i=0;i<v.count;i++){
  const u=Math.atan2(v.getX(i),v.getZ(i)), t=.5-v.getY(i)/.37;
  const pleat=1+(.011+.045*t)*Math.sin(11*u+1.4*t)+.028*Math.cos(23*u-t);
  v.setXYZ(i,v.getX(i)*pleat,v.getY(i)+.016*t*Math.cos(u*5),v.getZ(i)*.71*pleat);
 }
 shell.computeVertexNormals();
 mesh(shell,coat,0,-.157,0,hem);
 mesh(new T.CylinderGeometry(.24,.244,.065,24),strap,0,-.047,0,hem).scale.z=.76;
 const tailL=box(-.113,-.256,.151,.208,.20,.04,coatDark,hem);
 const tailR=box(.113,-.256,.151,.208,.20,.04,coat,hem);
 for(const side of [-1,1]){
  const pocket=group(side*.232,-.179,.035,hem);
  pocket.rotation.y=side*1.14;
  box(0,0,0,.137,.151,.047,coatDark,pocket);
  box(0,.054,.03,.145,.05,.024,coatEdge,pocket);
  box(0,.049,.048,.018,.018,.009,brass,pocket);
 }
 const head=group(0,.615,-.02,torso);
 mesh(new T.SphereGeometry(.112,16,14),skin,0,.02,-.02,head).scale.set(.90,1.06,.88);
 mesh(new T.SphereGeometry(.028,8,6),skin,0,.01,-.12,head).scale.set(.7,.8,1.1);
 box(0,.055,-.10,.09,.018,.02,coatDark,head);
 mesh(new T.SphereGeometry(.162,16,12),knit,0,.08,.02,head).scale.set(1.16,.82,1.1);
 mesh(new T.SphereGeometry(.178,14,12,0,Math.PI*2,0,Math.PI*.62),knit,0,.036,.065,head).scale.set(.93,.8,.9);
 const flapL=mesh(new T.CapsuleGeometry(.048,.16,4,8),fur,-.18,-.04,.02,head);
 const flapR=mesh(new T.CapsuleGeometry(.048,.16,4,8),fur,.18,-.04,.02,head);
 flapL.rotation.z=.12; flapR.rotation.z=-.12;
 head.scale.setScalar(.9);
 mesh(new T.CylinderGeometry(.181,.183,.068,20),fur,0,.023,.02,head);
 mesh(new T.TorusGeometry(.164,.057,8,24),scarfMat,0,-.104,.022,head).rotation.x=1.42;
 for(let i=0;i<5;i++){
  const a=i*.23-.46;
  box(.18*Math.sin(a),.024,.02+.184*Math.cos(a),.018,.014,.008,i===2?brass:strap,head);
 }
 box(0,.02,-.13,.16,.05,.06,fur,head);

 const scarf=group(0,.50,.05,torso);
 mesh(new T.TorusGeometry(.125,.04,8,18),scarfMat,0,0,0,scarf).rotation.x=Math.PI/2.15;
 const scarfTail=mesh(new T.BoxGeometry(.11,.46,.04),scarfMat,.20,-.34,.16,scarf);
 scarfTail.rotation.z=.12;
 const scarfTail2=mesh(new T.BoxGeometry(.09,.58,.036),scarfMat,-.18,-.28,.15,scarf);
 scarfTail2.rotation.z=-.14;

 const packRoot=group(0,.214,.256,torso);
 box(0,.02,0,.34,.44,.20,pack,packRoot);
 box(0,-.105,.12,.32,.137,.094,pack,packRoot);
 box(0,-.058,.169,.31,.05,.024,strap,packRoot);
 box(0,.159,.108,.352,.125,.043,pack,packRoot);
 box(0,.092,.132,.308,.011,.014,brass,packRoot);
 mesh(new T.CylinderGeometry(.07,.07,.36,12),new T.MeshStandardMaterial({color:'#7d6c4e',roughness:.92}),.0,.286,.02,packRoot).rotation.z=Math.PI/2;
 box(0,.28,.02,.38,.04,.16,strap,packRoot);
 box(-.16,.06,.13,.10,.16,.07,radioMat,packRoot);
 box(-.16,.12,.17,.06,.03,.02,brass,packRoot);
 const radioLamp=mesh(new T.SphereGeometry(.018,10,8),phosphor,-.16,.02,.17,packRoot);
 const antenna=mesh(new T.CylinderGeometry(.006,.008,.61,6),brass,-.176,.409,.105,packRoot);
 antenna.rotation.z=-.08;
 box(-.16,.22,-.04,.055,.40,.045,strap,torso);
 box(.16,.22,-.04,.055,.40,.045,strap,torso);
 box(0,.40,-.16,.34,.04,.04,strap,torso);

 for(const side of [-1,1]){
  box(.116*side,.02,.157,.025,.42,.019,strap,packRoot);
  box(.116*side,-.036,.172,.042,.054,.013,brass,packRoot);
  box(.116*side,-.036,.18,.025,.033,.01,strap,packRoot);
  mesh(new T.TorusGeometry(.074,.011,5,16),strap,.12*side,.28,.02,packRoot).rotation.y=Math.PI/2;
 }
 const cv=document.createElement('canvas');cv.width=128;cv.height=96;
 const ctx=cv.getContext('2d');ctx.fillStyle='#ffe0a2';ctx.textAlign='center';ctx.font='bold 80px monospace';ctx.fillText('54',64,76);
 const stencil=new T.CanvasTexture(cv);stencil.colorSpace=T.SRGBColorSpace;
 const label=mesh(new T.PlaneGeometry(.121,.088),new T.MeshBasicMaterial({map:stencil,transparent:true}),0,.036,.151,packRoot);
 label.userData.skipSoftware=true;
 const flash=new T.Group();
 const beam=new T.SpotLight('#ffe2b0',0,26,.34,.72,1.2);
 beam.castShadow=typeof innerWidth==='number'&&innerWidth>=700;
 beam.shadow.mapSize.set(512,512);
 beam.shadow.bias=-.0003;
 const beamTarget=new T.Object3D();
 const cone=new T.Mesh(new T.ConeGeometry(.42,4.6,16,1,true),new T.MeshBasicMaterial({visible:false}));
 cone.visible=false;
 cone.userData.skipSoftware=true;

 const limbs=[];
 for(const a of [-1,1]){
  const shoulder=group(.25*a,.46,0,torso);
  mesh(new T.SphereGeometry(.07,10,8),coat,.01*a,0,0,shoulder);
  mesh(new T.CapsuleGeometry(.079,.24,5,8),coat,.015*a,-.15,0,shoulder);
  if(a===-1)for(const y of [-.115,-.169])mesh(new T.CylinderGeometry(.065,.065,.028,12),brass,-.015,y,0,shoulder);
  const elbow=group(0,-.32,0,shoulder);
  mesh(new T.CapsuleGeometry(.066,.20,5,8),coat,0,-.12,0,elbow);
  mesh(new T.CylinderGeometry(.052,.048,.05,8),coatDark,0,-.24,0,elbow);
  const hand=mesh(new T.SphereGeometry(.042,10,8),glove,0,-.30,-.01,elbow);
  hand.scale.set(.9,1.15,.8);
  shoulder.rotation.z=-a*(a>0?.22:.10);
  const limb={a,shoulder,elbow,hand};
  limbs.push(limb);
  if(a>0){
   flash.position.set(.12,-.28,-.10);
   flash.rotation.z=-.55;
   flash.rotation.x=.2;
   elbow.add(flash);
   mesh(new T.CylinderGeometry(.032,.038,.22,12),metal,0,0,-.02,flash).rotation.x=Math.PI/2;
   mesh(new T.CylinderGeometry(.042,.046,.034,12),lampGlass,0,0,-.15,flash).rotation.x=Math.PI/2;
   mesh(new T.TorusGeometry(.03,.006,6,12),brass,0,0,-.11,flash);
   beam.position.set(0,0,-.14);
   beamTarget.position.set(0,-.08,-7.2);
   flash.add(beam,beamTarget,cone);
   beam.target=beamTarget;
  }

  const thigh=group(.115*a,-.02,0,hips);
  mesh(new T.CapsuleGeometry(.078,.30,5,8),pants,0,-.18,0,thigh);
  const shin=group(0,-.40,0,thigh);
  mesh(new T.CapsuleGeometry(.074,.26,5,8),pants,0,-.15,0,shin);
  mesh(new T.CylinderGeometry(.082,.074,.19,10),boot,0,-.25,0,shin);
  mesh(new T.CylinderGeometry(.086,.086,.036,10),strap,0,-.172,0,shin);
  box(.064*a,-.218,.014,.054,.036,.064,brass,shin);
  const foot=box(0,-.38,-.07,.14,.10,.26,boot,shin);
  box(0,-.435,-.07,.15,.035,.28,sole,shin);
  foot.rotation.x=.04;
  limb.thigh=thigh;
  limb.shin=shin;
 }

 const shadow=new T.Mesh(new T.CircleGeometry(.46,22).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#0b0f14',transparent:true,opacity:.34,depthWrite:false}));
 shadow.userData.skipSoftware=true;
 scene.add(shadow);

 let flashlight=true;
 const state={player,body,shadow,flash,beam,cone,radioLamp,limbs,flashlight:()=>flashlight};

 state.setFlashlight=on=>{
  flashlight=on;
  beam.intensity=on?26:0;
  cone.visible=false;
  lampGlass.color.set(on?'#ffe2a8':'#6a6254');
 };
 state.setFlashlight(true);

 state.update=({dt,elapsed,moving,running,heading,x,y,z,using})=>{
  player.position.set(x,y,z);
  const turn=Math.atan2(Math.sin(heading-player.rotation.y),Math.cos(heading-player.rotation.y));
  player.rotation.y=heading;
  const swing=moving?1:0;
  state._step=(state._step||0)+dt*(running?13.6:9.2)*swing;
  const step=state._step;
  for(const limb of limbs){
   const {a,shoulder,elbow,thigh,shin}=limb;
   const phase=Math.sin(step)*a;
   thigh.rotation.x=-phase*.78*swing*(running?1.18:1);
   shin.rotation.x=Math.max(0,phase)*.95*swing+(moving?.16:Math.sin(elapsed*1.6)*.02);
   shoulder.rotation.x=phase*.70*swing+(using&&a>0?-1.05:0)+(running?.12:0);
   elbow.rotation.x=-(.22+Math.max(0,-phase)*.55*swing)+(using&&a>0?-.55:0);
   shoulder.rotation.z=-a*((a>0?.24:.10)+Math.sin(elapsed*1.4)*.015);
   shoulder.rotation.y=using&&a>0?.18:0;
  }
  const breath=Math.sin(elapsed*(moving?3.2:1.7))*.016;
  body.position.y=(moving?Math.abs(Math.sin(step))*.05:0)+breath;
  hips.rotation.x=moving?(running?.12:.04):0;
  hips.rotation.z=moving?Math.sin(step)*.04:0;
  torso.rotation.z=T.MathUtils.clamp(-turn*1.6,-.16,.16);
  torso.rotation.x=running&&moving?.08:0;
  torso.rotation.y=Math.sin(elapsed*.65)*.05*(moving?0:1);
  head.rotation.y=Math.sin(elapsed*.5)*.16*(moving?.2:1)+(using?.22:0);
  head.rotation.x=using?.16:Math.sin(elapsed*1.6)*.025;
  hem.rotation.z=Math.sin(elapsed*2.2+step)*.05;
  hem.rotation.x=Math.sin(step)*.08*swing+Math.sin(elapsed*1.7)*.03+(running?.05:0);
  tailL.rotation.x=.08+Math.sin(step)*.12*swing+Math.sin(elapsed*2.4)*.04;
  tailR.rotation.x=.08-Math.sin(step)*.12*swing+Math.sin(elapsed*2.2)*.04;
  tailL.rotation.z=.06+Math.sin(elapsed*2.6)*.04;
  tailR.rotation.z=-.06-Math.sin(elapsed*2.5)*.04;
  scarf.rotation.z=Math.sin(elapsed*2.6)*.09;
  scarfTail.rotation.x=Math.sin(elapsed*3.0)*.22+swing*.12+(running?.1:0);
  scarfTail.rotation.z=.18+Math.sin(elapsed*2.1)*.12;
  scarfTail2.rotation.x=Math.sin(elapsed*2.6+.7)*.18;
  scarfTail2.rotation.z=-.2+Math.sin(elapsed*2.3)*.1;
  packRoot.rotation.x=Math.sin(step*1.02)*.04*swing;
  packRoot.position.y=.28+Math.abs(Math.sin(step))*.012*swing;
  antenna.rotation.z=-.08+Math.sin(elapsed*3.6)*.16;
  antenna.rotation.x=Math.sin(elapsed*2.8)*.10;
  radioLamp.scale.setScalar(1+Math.sin(elapsed*5.2)*.18);
  flash.rotation.x=using?-.35:moving?Math.sin(step)*.06:Math.sin(elapsed*1.3)*.02;
  shadow.position.set(x,y+.03,z);
 };

 return state;
}

export function addLampGlow(scene,x,y,z,scale=1){
 const glow=new T.Mesh(
  new T.SphereGeometry(.16*scale,10,8),
  new T.MeshBasicMaterial({color:'#ffd7a0',transparent:true,opacity:.2,depthWrite:false,toneMapped:false})
 );
 glow.position.set(x,y,z);
 glow.userData.skipSoftware=true;
 glow.userData.lampGlow=true;
 scene.add(glow);
 return glow;
}
