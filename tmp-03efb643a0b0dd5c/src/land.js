import * as T from 'three';
import {makeSurfaceMaps, applyMaps} from './textures.js';
export const lerp=(a,b,t)=>a+(b-a)*t, clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
export const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
export function seeded(seed){return ()=>{seed=Math.imul(seed,1664525)+1013904223>>>0;return seed/4294967296}}
export const rnd=seeded(41754);
export const road=[[0,59],[1,38],[-3,21],[-2,5],[2,-9],[6,-24],[2,-43],[-4,-53],[-4,-72]];
export const branch=[[3,-14],[17,-19],[26,-20],[45,-20],[49,-30]];
export const eastRoad=[[49,-28],[49,-35],[48,-43],[48,-49],[49,-54],[49,-62],[51,-72]];
export const dockTrail=[[-2,5],[-10,9],[-18,6]];
export function pathDist(x,z,pp){let best=1e6;for(let i=1;i<pp.length;i++){const [a,b]=pp[i-1],[c,d]=pp[i];const u=c-a,v=d-b,t=clamp(((x-a)*u+(z-b)*v)/(u*u+v*v),0,1);best=Math.min(best,Math.hypot(x-a-u*t,z-b-v*t))}return best}
export function riverX(z){return 34+3.8*Math.sin(z*.049)+2.4*Math.cos(z*.051+.55)}
export function height(x,z){
 const r=Math.abs(x-riverX(z)),base=.56*Math.sin(x*.115+z*.035)+.49*Math.cos(z*.101-x*.024)+.34*Math.sin(z*.231+x*.213);
 const developed=Math.max(1-smooth(1.7,9,pathDist(x,z,road)),1-smooth(2,8,pathDist(x,z,branch)),1-smooth(19,31,Math.hypot((x+1)*.84,z-22)),1-smooth(8,19,Math.hypot(x+4,z+65)));
 const eastern=1-smooth(2,7,pathDist(x,z,eastRoad));
 let h=base*(1-Math.max(developed,eastern))+.055*Math.sin(x*.8+z*.31);
 h+=smooth(29,66,-x)*(5+4*Math.sin(z*.039))+smooth(47,73,x)*(5+3*Math.cos(z*.038));
 if(x>17&&x<50)h=lerp(-1.32,h,smooth(4.1,10,r));
 return h;
}
function color(s){return new T.Color(s)}
function texture(kind){
 return makeSurfaceMaps(kind);
}
function mapOf(tex){return tex?.map??tex??null}
export function landscape(scene){
 const groundMaps=texture('ground');
 const matGround=new T.MeshStandardMaterial({vertexColors:true,map:groundMaps.map,roughness:.86,roughnessMap:groundMaps.roughnessMap,bumpMap:groundMaps.bumpMap,bumpScale:.04});
 if(groundMaps.normalMap)matGround.normalMap=groundMaps.normalMap;
 groundMaps.map.repeat.set(28,28);groundMaps.roughnessMap.repeat.set(28,28);groundMaps.bumpMap.repeat.set(28,28);if(groundMaps.normalMap)groundMaps.normalMap.repeat.set(28,28);
 const segs=typeof innerWidth==='number'&&(innerWidth<700||(typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches))?80:128;
 const g=new T.PlaneGeometry(230,235,segs,segs).rotateX(-Math.PI/2).translate(0,0,-13),p=g.attributes.position,uv=g.attributes.uv,C=[];
 const greens=[color('#2a3c34'),color('#1c2c2a'),color('#3a4634')], sand=color('#6d6754'), wet=color('#152226'), gravel=color('#3c4442');
 const gold=color('#6a5330');
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i),h=height(x,z);p.setY(i,h);uv.setXY(i,x/4,z/4);
  const a=.5+.24*Math.sin(z*.11+x*.15)+.25*Math.sin(x*.32-z*.27),b=rnd();
  const c=greens[0].clone().lerp(greens[1],a).lerp(greens[2],.32*b);
  const d=Math.min(pathDist(x,z,road),pathDist(x,z,branch),pathDist(x,z,dockTrail),pathDist(x,z,eastRoad));
  const station=Math.max(1-smooth(14,22,Math.hypot((x+1)*.85,z-24)),1-smooth(2,4,Math.abs(x-15))*(1-smooth(41,59,Math.abs(z-17))));
  const forest=smooth(8,-18,z)*smooth(-52,-28,z);
  c.lerp(gold,forest*.28).lerp(gravel,.72*station).lerp(sand,(1-smooth(1.15,3.8,d))*(.63+b*.24)).lerp(wet,1-smooth(-.8,-.34,h));
  c.multiplyScalar(.62+b*.28);C.push(c.r,c.g,c.b)
 }
 g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals();
 const earth=new T.Mesh(g,matGround);earth.receiveShadow=true;scene.add(earth);
 const water=new T.PlaneGeometry(32,232,16,130).rotateX(-Math.PI/2);
 const wp=water.attributes.position; for(let i=0;i<wp.count;i++){const z=wp.getZ(i)-12;wp.setXYZ(i,riverX(z)+wp.getX(i)*.27,-.63,z)}water.computeVertexNormals();
 const waterMat=new T.ShaderMaterial({
  transparent:true,toneMapped:false,
  uniforms:{time:{value:0},fogColor:{value:new T.Color('#1a2830')},fogDensity:{value:0.018}},
  vertexShader:`
  varying vec3 w; varying float depth; varying vec3 vView;
  void main(){w=position;vec4 v=modelViewMatrix*vec4(position,1.);depth=-v.z;vView=v.xyz;gl_Position=projectionMatrix*v;}
 `,fragmentShader:`precision highp float; varying vec3 w; varying float depth; varying vec3 vView; uniform float time; uniform vec3 fogColor; uniform float fogDensity;
  void main(){
   float center=34.+3.8*sin(w.z*.049)+2.4*cos(w.z*.051+.55);
   float b=abs(w.x-center);
   float ripple=sin(w.z*5.+sin(w.x*2.7-time*.7)*1.6-time*2.);
   float run=sin(w.z*11.+w.x*1.1-time*3.1);
   float spark=pow(.5+.5*sin(w.x*18.+w.z*9.-time*4.2),18.);
   float wave=pow(.5+.5*ripple,7.)*.08+pow(.5+.5*run,10.)*.03+spark*.16;
   vec3 c=mix(vec3(.012,.03,.05),vec3(.03,.08,.11),smoothstep(2.9,7.5,b)*.72);
   c=mix(c,vec3(.16,.30,.34),wave+pow(max(0.,1.-depth*.017),2.)*.10);
   float amber=exp(-pow((b-6.1)*.92,2.)-pow((w.z+19.2)*.34,2.))*pow(.5+.5*ripple,7.)*.55;
   float lamp=exp(-pow((b-5.4)*.7,2.)-pow((w.z+20.0)*.22,2.))*spark*.35;
   c=mix(c,vec3(.86,.58,.24),amber+lamp);
   float fres=pow(1.-clamp(normalize(-vView).y,0.,1.),2.4);
   c=mix(c,vec3(.08,.14,.18),fres*.28);
   float edge=smoothstep(3.2,4.5,b);
   c=mix(c,fogColor,edge*.7);
   float f=1.-exp(-pow(depth*fogDensity*1.55,2.));
   float alpha=1.-smoothstep(4.15,4.55,b);
   gl_FragColor=vec4(mix(c,fogColor,clamp(f,0.,.96)),alpha);
  }`});
 scene.add(new T.Mesh(water,waterMat));
 return {waterMat,brick:texture('brick'),concrete:texture('concrete'),enamel:texture('enamel'),wet:texture('wet'),wood:texture('wood')};
}
export function models(scene,tex){
 const solids=[], pools=new Map(), dummy=new T.Object3D();let layer='';
 function group(label,fn){const saved=layer;layer=label;try{fn()}finally{layer=saved}}
 const geos={box:new T.BoxGeometry(1,1,1),cyl:new T.CylinderGeometry(.5,.5,1,12),fir:new T.ConeGeometry(.5,1,10),stone:new T.DodecahedronGeometry(.54,0),ball:new T.IcosahedronGeometry(.52,2),roof:new T.CylinderGeometry(1,1,1,3,1,false,Math.PI)};
 const mats={
  enamel:applyMaps(new T.MeshStandardMaterial({color:0xffffff,roughness:.36,metalness:.24}),tex.enamel?.map?tex.enamel:null,2),
  wet:applyMaps(new T.MeshStandardMaterial({color:0xffffff,roughness:.22,metalness:.28}),tex.wet?.map?tex.wet:null,3),
  sheen:new T.MeshBasicMaterial({color:0xffffff,vertexColors:true,transparent:true,opacity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,blending:T.AdditiveBlending}),
  metal:new T.MeshStandardMaterial({color:0xffffff,roughness:.52,metalness:.38}), matte:applyMaps(new T.MeshStandardMaterial({color:0xffffff,roughness:.9}),tex.wood?.map?tex.wood:null,2),
  brk:applyMaps(new T.MeshStandardMaterial({color:0xffffff,roughness:.88}),tex.brick?.map?tex.brick:null,3), conc:applyMaps(new T.MeshStandardMaterial({color:0xffffff,roughness:.82}),tex.concrete?.map?tex.concrete:null,2),
  leaf:new T.MeshStandardMaterial({color:0xffffff,roughness:.9}), glow:new T.MeshBasicMaterial({color:0xffffff,toneMapped:false}), grass:new T.MeshStandardMaterial({color:0xffffff,roughness:.92,side:T.DoubleSide})
 };
 if(!tex.brick?.map&&tex.brick){mats.brk.map=mapOf(tex.brick)}
 if(!tex.concrete?.map&&tex.concrete){mats.conc.map=mapOf(tex.concrete)}
 const windTime={value:0};
 function sway(mat,amp,freq){
  mat.userData.wind=windTime;
  mat.onBeforeCompile=shader=>{
   shader.uniforms.uTime=windTime;
   shader.vertexShader='uniform float uTime;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    #ifdef USE_INSTANCING
      float phase=instanceMatrix[3].x*.37+instanceMatrix[3].z*.29;
    #else
      float phase=0.;
    #endif
    float h=max(transformed.y,0.);
    transformed.x+=sin(uTime*${freq.toFixed(2)}+phase)*${amp.toFixed(3)}*h;
    transformed.z+=cos(uTime*${(freq*.81).toFixed(2)}+phase*1.27)*${(amp*.58).toFixed(3)}*h;`);
  };
  mat.customProgramCacheKey=()=>`sway-${amp}-${freq}`;
 }
 sway(mats.grass,.11,1.35);
 sway(mats.leaf,.045,.92);
 const tuft=new T.BufferGeometry();
 const blades=[];
 for(let i=0;i<7;i++){
  const a=i/7*Math.PI*2, lean=.08+(i%3)*.03, h=.55+(i%4)*.12;
  const x=Math.cos(a)*.16, z=Math.sin(a)*.16;
  blades.push(x-.03,0,z, x+.03,0,z, x+Math.cos(a)*lean,h,z+Math.sin(a)*lean);
 }
 tuft.setAttribute('position',new T.Float32BufferAttribute(blades,3));tuft.computeVertexNormals();geos.tuft=tuft;
 const sheen=new T.BufferGeometry(),pts=[],shade=[];const N=16;
 function peak(i,r,level){const a=i/N*Math.PI*2;return [Math.cos(a)*r*(.94+.08*Math.sin(i*7)),0,Math.sin(a)*r,level]}
 function tri(a,b,c){for(const p of [a,b,c]){pts.push(p[0],p[1],p[2]);shade.push(p[3],p[3],p[3])}}
 for(let i=0;i<N;i++){const c1=peak(i,.54,.48),c2=peak(i+1,.54,.48),e1=peak(i,1,0),e2=peak(i+1,1,0);
  tri([0,0,0,1],c2,c1);tri(c1,c2,e1);tri(c2,e2,e1);
 }
 sheen.setAttribute('position',new T.Float32BufferAttribute(pts,3));sheen.setAttribute('color',new T.Float32BufferAttribute(shade,3));sheen.computeVertexNormals();geos.sheen=sheen;
 function add(geo,mat,x,y,z,w,h,d,c,ry=0,rx=0,rz=0){
  const key=geo+':'+mat+':'+layer; if(!pools.has(key))pools.set(key,{geo,mat,layer,list:[]});
  pools.get(key).list.push([x,y,z,w,h,d,c,rx,ry,rz]);
 }
 function box(x,y,z,w,h,d,c,mat='matte',ry=0,rx=0,rz=0){add('box',mat,x,y,z,w,h,d,c,ry,rx,rz)}
 function groundbox(x,z,w,h,d,c,mat='matte',lift=0){box(x,height(x,z)+h/2+lift,z,w,h,d,c,mat)}
 function barrier(x,z,w,d){solids.push([x,z,w/2,d/2])}
 function pole(x,z,h=4.8,c='#434f47'){
  const y=height(x,z);add('cyl','metal',x,y+h/2,z,.17,h,.17,c);
  box(x+.43,y+h,z,.94,.13,.19,c,'metal');
  box(x+.83,y+h-.08,z,.51,.21,.33,'#887771','metal');
  box(x+.83,y+h-.205,z,.39,.04,.24,'#ffd289','glow');
  add('cyl','metal',x+.83,y+h-.28,z,.22,.10,.22,'#3a403c');
  const light=new T.PointLight('#ffc480',38,14,2);light.position.set(x+.83,y+h-.34,z);scene.add(light)
 }
 function roof(x,y,z,w,d,pitch,c){
  const r=Math.atan2(pitch,w/2);
  box(x-w/4,y+pitch/2,z,Math.hypot(w/2,pitch)+.12,.19,d,c,'metal',0,0,r);
  box(x+w/4,y+pitch/2,z,Math.hypot(w/2,pitch)+.12,.19,d,c,'metal',0,0,-r);
  box(x,y+pitch+.04,z,.16,.18,d+.14,'#56605a','metal');
  for(let i=-d/2+.24;i<d/2;i+=.57){
   box(x-w/4,y+pitch/2+.13,z+i,Math.hypot(w/2,pitch),.045,.074,'#68706a','metal',0,0,r);
   box(x+w/4,y+pitch/2+.13,z+i,Math.hypot(w/2,pitch),.045,.074,'#68706a','metal',0,0,-r)
  }
 }
 function beam(a,b,w,c,mat='metal'){
  const start=new T.Vector3(...a),end=new T.Vector3(...b),delta=end.clone().sub(start),mid=start.clone().lerp(end,.5);
  const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),delta.clone().normalize()),e=new T.Euler().setFromQuaternion(q);
  box(mid.x,mid.y,mid.z,w,delta.length(),w,c,mat,e.y,e.x,e.z);
 }
 function bench(x,z,y=height(x,z)){
  for(let j=0;j<3;j++)box(x,y+.51,z+(j-1)*.14,1.78,.09,.13,j===1?'#8a7858':'#6e634e');
  for(const k of [-.68,.68]){box(x+k,y+.26,z,.085,.52,.49,'#303f3c','metal');box(x+k,y+.73,z-.29,.1,.76,.09,'#46554a','metal')}
  for(let j=0;j<2;j++)box(x,y+.87+j*.14,z-.312,1.79,.11,.09,'#887558');
 }
 function pine(x,z,s,kind=0){
  const y=height(x,z),twist=rnd()*Math.PI,greens=kind?['#394e43','#53644a','#617257']:['#274841','#3c5a4d','#56725a'];
  add('cyl','matte',x,y+s*.42,z,s*.077,s*.84,s*.08,'#594e41',twist,0,.05);
  for(let i=0;i<7;i++){
   let c=greens[i<2?0:i<5?1:2], width=s*(.62-i*.07);
   add('fir','leaf',x+(i%2?.08:-.07)*s*.18,y+s*(.36+i*.11),z+.08*i,width,s*(.34-i*.028),width*(.88+rnd()*.18),c,twist+i*.7,0,.03*(i%2?1:-1));
   add('ball','leaf',x+Math.cos(twist+i)*s*.12,y+s*(.48+i*.09),z+Math.sin(twist+i)*s*.12,width*.42,width*.28,width*.4,c,twist);
  }
 }
 function birch(x,z,s){
  const y=height(x,z);add('cyl','matte',x,y+s*.39,z,.14,s*.78,.14,'#afa992');
  for(let j=0;j<6;j++){const h=y+s*(.33+j*.091),t=j*2.39;beam([x,h,z],[x+Math.cos(t)*s*.21,h+s*.22,z+Math.sin(t)*s*.21],.071,'#787f68','matte');box(x+.013,h-.25,z,.15,.046,.15,'#505044')}
  for(let j=0;j<8;j++){
   const t=j*2.15, c=j%2?'#c4a15a':'#8d8a52';
   add('ball','leaf',x+Math.cos(t)*s*.22,y+s*(.68+j*.04),z+Math.sin(t)*s*.22,s*.34,s*.28,s*.32,c,t);
   add('ball','leaf',x+Math.cos(t+.6)*s*.30,y+s*(.78+j*.03),z+Math.sin(t+.6)*s*.28,s*.22,s*.18,s*.2,j%2?'#d2b56a':'#9a9458',t+.4);
  }
 }
 function flush(){
  for(const {geo,mat,list,layer} of pools.values()){
   const mesh=new T.InstancedMesh(geos[geo],mats[mat],list.length);
   for(let i=0;i<list.length;i++){const [x,y,z,w,h,d,c,rx,ry,rz]=list[i];dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(rx,ry,rz);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);mesh.setColorAt(i,color(c))}
   mesh.userData.part=layer;mesh.castShadow=!['grass','glow','sheen'].includes(mat);mesh.receiveShadow=!['glow','sheen'].includes(mat);if(mat==='sheen')mesh.renderOrder=7;scene.add(mesh)
  }
 }
 return {solids,group,add,box,groundbox,barrier,pole,roof,beam,bench,pine,birch,flush,geos,mats,windTime}
}
