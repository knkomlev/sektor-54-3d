import * as T from 'three';

function rim(mat, color='#9eb4c4', power=2.4){
 const tint=new T.Color(color);
 mat.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <dithering_fragment>',`
   float rim=pow(1.-max(dot(normalize(normal), normalize(vViewPosition)),0.),${power.toFixed(1)});
   gl_FragColor.rgb+=rim*vec3(${tint.r.toFixed(3)},${tint.g.toFixed(3)},${tint.b.toFixed(3)})*.62;
   #include <dithering_fragment>`);
 };
 mat.customProgramCacheKey=()=>`rim-${color}`;
 return mat;
}

function volumeMaterial(color='#ffd7a0'){
 return new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,toneMapped:false,
  fog:false,
  uniforms:{time:{value:0},tint:{value:new T.Color(color)},opacity:{value:.34}},
  vertexShader:`varying vec3 vN; varying vec3 vV; varying vec2 vUv; varying float vD;
   void main(){
    vUv=uv; vN=normalize(normalMatrix*normal);
    vec4 mv=modelViewMatrix*vec4(position,1.);
    vV=normalize(-mv.xyz); vD=length(position);
    gl_Position=projectionMatrix*mv;
   }`,
  fragmentShader:`varying vec3 vN; varying vec3 vV; varying vec2 vUv; varying float vD;
   uniform float time; uniform vec3 tint; uniform float opacity;
   void main(){
    float facing=abs(dot(normalize(vN),normalize(vV)));
    float along=smoothstep(.02,.16,vUv.y)*(1.-smoothstep(.42,.98,vUv.y));
    float dust=.82+.18*sin(vUv.x*18.+time*1.8+vUv.y*6.);
    float a=opacity*along*dust*(.06+.38*pow(facing,1.15))*(1.-smoothstep(3.6,7.0,vD));
    if(a<.008)discard;
    gl_FragColor=vec4(tint,a);
   }`
 });
}

export function createTraveler(scene){
 const player=new T.Group(), body=new T.Group();
 scene.add(player); player.add(body);

 const coat=rim(new T.MeshStandardMaterial({color:'#4d5c50',roughness:.84}));
 const hood=rim(new T.MeshStandardMaterial({color:'#3b4740',roughness:.88}));
 const pants=new T.MeshStandardMaterial({color:'#2a3330',roughness:.9});
 const boot=new T.MeshStandardMaterial({color:'#1a1d1f',roughness:.7});
 const skin=new T.MeshStandardMaterial({color:'#c6a888',roughness:.82});
 const pack=rim(new T.MeshStandardMaterial({color:'#6b5340',roughness:.86}),'#c4a882',2.8);
 const strap=new T.MeshStandardMaterial({color:'#3d342c',roughness:.8});
 const radioMat=new T.MeshStandardMaterial({color:'#2c4c48',roughness:.5,metalness:.25});
 const brass=new T.MeshStandardMaterial({color:'#c9a066',roughness:.38,metalness:.4});
 const phosphor=new T.MeshBasicMaterial({color:'#66f0a5',toneMapped:false});
 const lampGlass=new T.MeshBasicMaterial({color:'#ffe2a8',toneMapped:false});

 const mesh=(g,mat,x,y,z,parent=body)=>{const q=new T.Mesh(g,mat);q.position.set(x,y,z);q.castShadow=true;q.receiveShadow=true;parent.add(q);return q};
 const box=(x,y,z,w,h,d,mat,p=body)=>mesh(new T.BoxGeometry(w,h,d),mat,x,y,z,p);
 const limb=(x,y,z,p)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};

 mesh(new T.CapsuleGeometry(.23,.40,8,14),coat,0,1.16,0).scale.set(1.12,.92,.70);
 mesh(new T.SphereGeometry(.148,18,14),skin,0,1.68,-.01).scale.set(.96,1.04,.94);
 mesh(new T.SphereGeometry(.195,16,12,0,Math.PI*2,0,Math.PI*.74),hood,0,1.75,.03).scale.set(1.08,1.14,1.10);
 mesh(new T.TorusGeometry(.145,.042,8,18),hood,0,1.57,.03).rotation.x=Math.PI/2;
 box(0,1.46,.02,.44,.11,.30,coat);
 box(0,.90,.01,.46,.10,.28,strap);
 box(-.16,1.20,.08,.055,.42,.04,strap);
 box(.16,1.20,.08,.055,.42,.04,strap);

 const packMesh=mesh(new T.CapsuleGeometry(.155,.30,6,12),pack,0,1.22,.31);
 packMesh.scale.set(1.18,1,.72);
 box(0,1.47,.33,.28,.08,.14,pack);
 mesh(new T.CylinderGeometry(.011,.011,.36,6),brass,.10,1.60,.35);
 const radioLamp=mesh(new T.SphereGeometry(.028,10,8),phosphor,.10,1.41,.41);
 box(-.14,1.28,.35,.10,.14,.06,radioMat);

 const flash=new T.Group();
 flash.position.set(.26,1.16,-.18);
 body.add(flash);
 box(0,0,.02,.055,.055,.15,new T.MeshStandardMaterial({color:'#2e3330',metalness:.45,roughness:.35}),flash);
 mesh(new T.CylinderGeometry(.038,.044,.034,12),lampGlass,0,0,-.10,flash).rotation.x=Math.PI/2;
 const beam=new T.SpotLight('#ffe2b0',0,26,.32,.78,1.15);
 beam.position.set(0,0,-.12);
 beam.castShadow=true;
 beam.shadow.mapSize.set(1024,1024);
 beam.shadow.bias=-.0003;
 const beamTarget=new T.Object3D();
 beamTarget.position.set(0,-.18,-7.2);
 flash.add(beam,beamTarget);
 beam.target=beamTarget;
 const cone=new T.Mesh(new T.ConeGeometry(.62,6.2,36,1,true),volumeMaterial());
 cone.rotation.x=-Math.PI/2;
 cone.position.set(0,-.04,-3.22);
 cone.userData.skipSoftware=true;
 flash.add(cone);

 const limbs=[];
 for(const a of [-1,1]){
  const arm=limb(.28*a,1.40,0,body), leg=limb(.12*a,.88,0,body);
  arm.rotation.z=-a*.08;
  mesh(new T.CapsuleGeometry(.068,.30,5,10),coat,.01*a,-.22,0,arm);
  mesh(new T.SphereGeometry(.055,10,8),skin,.015*a,-.45,-.01,arm);
  mesh(new T.CapsuleGeometry(.082,.40,5,10),pants,0,-.30,0,leg);
  const shoe=mesh(new T.CapsuleGeometry(.068,.13,4,8),boot,0,-.71,-.04,leg);
  shoe.rotation.x=Math.PI/2;
  shoe.scale.set(1.08,.9,1.38);
  limbs.push({arm,leg,a});
 }

 const shadow=new T.Mesh(new T.CircleGeometry(.56,24).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#0b0f14',transparent:true,opacity:.34,depthWrite:false}));
 shadow.userData.skipSoftware=true;
 scene.add(shadow);

 let flashlight=true;
 const state={player,body,shadow,flash,beam,cone,radioLamp,packMesh,limbs,flashlight:()=>flashlight};

 state.setFlashlight=on=>{
  flashlight=on;
  beam.intensity=on?24:0;
  cone.visible=on;
  lampGlass.color.set(on?'#ffe2a8':'#6a6254');
 };
 state.setFlashlight(true);

 state.update=({dt,elapsed,moving,running,heading,x,y,z,using})=>{
  player.position.set(x,y,z);
  player.rotation.y=heading;
  const swing=moving?1:0;
  state._step=(state._step||0)+dt*(running?15:10.5)*swing;
  const step=state._step;
  for(const {a,arm,leg} of limbs){
   arm.rotation.x=Math.sin(step)*a*.55*swing+(using?.28:0);
   leg.rotation.x=-Math.sin(step)*a*.68*swing*(running?1.2:1);
   arm.rotation.z=-a*(.08+Math.sin(elapsed*1.6)*.015);
  }
  const breath=Math.sin(elapsed*(moving?3.2:2.1))*.016;
  body.position.y=(moving?Math.abs(Math.sin(step))*.055:0)+breath;
  body.rotation.x=moving?(running?.07:.025):0;
  packMesh.rotation.x=Math.sin(step*1.05)*.035*swing;
  radioLamp.scale.setScalar(1+Math.sin(elapsed*5.5)*.1);
  flash.rotation.x=using?-.28:moving?Math.sin(step)*.06:-.03;
  cone.material.uniforms.time.value=elapsed;
  shadow.position.set(x,y+.03,z);
 };

 return state;
}

export function addLampVolume(scene,x,y,z,scale=1){
 const cone=new T.Mesh(new T.ConeGeometry(.48*scale,2.3*scale,28,1,true),volumeMaterial('#ffc27a'));
 cone.position.set(x,y-1.05*scale,z);
 cone.material.uniforms.opacity.value=.09;
 cone.userData.skipSoftware=true;
 cone.userData.lampVolume=true;
 scene.add(cone);
 return cone;
}
