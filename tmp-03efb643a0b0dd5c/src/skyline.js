import * as T from 'three';
import {seeded,height,pathDist,road,branch} from './land.js';
import {gates} from './rail.js';

export function sunrise(scene){
 const panorama=new T.TextureLoader().load('./assets/art/aurora.webp');
 panorama.colorSpace=T.SRGBColorSpace;
 const sky=new T.Mesh(new T.SphereGeometry(189,48,28),new T.ShaderMaterial({
  uniforms:{pano:{value:panorama},time:{value:0}},side:T.BackSide,depthWrite:false,
  vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 dir;uniform sampler2D pano;uniform float time;
  void main(){
   vec3 d=normalize(dir);
   float u=atan(d.x,-d.z)/3.14159265;
   float v=clamp(.19+asin(d.y)*1.34,.0,1.);
   float shift=.003*sin(5.*u+time*.15)*smoothstep(.3,.75,v);
   vec3 c=texture2D(pano,vec2(abs(fract(.26+u*.5)*2.-1.),v+shift)).rgb;
   c=mix(vec3(.067,.125,.202),c*1.35,smoothstep(.02,.23,v));
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`
 }));
 sky.renderOrder=-999;scene.add(sky);return sky
}

// Budget point lights per frame, keeping the count constant to avoid shader recompiles.
export function lightPool(scene,n){
 const lamps=scene.children.filter(o=>o.isPointLight);
 for(const l of lamps)scene.remove(l);
 const slots=lamps.slice(0,n).map(()=>{const l=new T.PointLight();scene.add(l);return l});
 return (x,z)=>{
  for(const l of lamps)l.userData.dist=(l.position.x-x)**2+(l.position.z-z)**2;
  lamps.sort((a,b)=>a.userData.dist-b.userData.dist);
  slots.forEach((s,i)=>{const l=lamps[i];s.position.copy(l.position);s.color.copy(l.color);s.intensity=l.intensity;s.distance=l.distance;});
 };
}
export function timeGates(scene,software){
 const r=seeded(407);
 const colors=['#ffc36d','#59fff4','#69cfff','#ffae62'];
 const bodies=gates.map(({x,z},i)=>{
  const group=new T.Group();scene.add(group);group.position.set(x,height(x,z)+1.62,z);
  const c=colors[i],mat=new T.MeshBasicMaterial({color:c,toneMapped:false,transparent:true,opacity:.94});
  const ring=(radius,thick,parent)=>{
   const q=new T.Mesh(new T.TorusGeometry(radius,thick,5,60),mat);parent.add(q);return q;
  };
  const arc=ring(.93,.018,group);ring(.85,.009,group);
  const floor=ring(1.11,.021,group);floor.rotation.x=Math.PI/2;floor.position.y=-1.52;
  for(let j=0;j<36;j++){
   const tick=new T.Mesh(new T.BoxGeometry(.016,j%3===0?.146:.06,.021),mat);
   tick.rotation.z=j*Math.PI/18;tick.position.set(-Math.sin(tick.rotation.z)*.98,Math.cos(tick.rotation.z)*.98,0);arc.add(tick)
  }
  const heart=new T.Mesh(new T.OctahedronGeometry(.167),mat);heart.scale.y=1.77;group.add(heart);
  if(!software){
   const aura=new T.Mesh(new T.PlaneGeometry(3,3),new T.ShaderMaterial({
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    uniforms:{uColor:{value:new T.Color(c)},t:{value:0}},
    vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 v;uniform vec3 uColor;uniform float t;
    void main(){vec2 p=(v-.5)*3.;float d=length(p);float e=abs(d-.916);
    float waves=.5+.5*sin(23.*d-3.*t+sin(atan(p.y,p.x)*6.+t)*2.);
    gl_FragColor=vec4(uColor,.48*exp(-e*13.)+.28*exp(-e*5.)+.25*exp(-d*4.)+.18*waves*max(.0,1.-d));}`
   }));group.add(aura);group.userData.aura=aura;
  }
  const light=new T.PointLight(c,16,5);light.position.copy(group.position);scene.add(light);
  return {group,arc,heart};
 });
 if(!software){
  const pos=[],rgb=[];
  for(let i=0;i<2000;i++){
   const x=r()*96-45,z=r()*123-77;
   pos.push(x,height(x,z)+r()*3,z);rgb.push(...new T.Color(i%3?'#ffc654':'#4cfbff').toArray())
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  const spores=new T.Points(geo,new T.PointsMaterial({vertexColors:true,size:.056,transparent:true,opacity:.83,depthWrite:false,blending:T.AdditiveBlending}));scene.add(spores);
  bodies.spores=spores;
 }
 return (t,yaw)=>{
  for(const {group,arc,heart} of bodies){
   group.rotation.y=yaw;arc.rotation.z=t*.31;heart.rotation.y=t;heart.position.y=.12*Math.sin(t*2);
   if(group.userData.aura)group.userData.aura.material.uniforms.t.value=t;
  }
  if(bodies.spores){bodies.spores.position.y=.26*Math.sin(t);bodies.spores.position.x=Math.sin(.4*t)*.73}
 }
}

export function verge(m){
 const rand=seeded(998);
 for(let i=0;i<9300;i++){
  const x=rand()*69-31,z=rand()*96-64;
  if(Math.abs(x-15)<2.1||height(x,z)<-.4||Math.min(pathDist(x,z,road),pathDist(x,z,branch))<1.78||z>15&&x<18&&x>-22)continue;
  const h=.2+rand()*.55;
  m.add('tuft','grass',x,height(x,z)-.06,z,.91,h,1.1,Math.sin(.19*x+z*.44)+rand()>.79?'#ffc458':rand()>.38?'#69b69d':'#94c9ef',rand()*6.28);
 }
}
