import * as T from 'three';
import {height, riverX, seeded} from './land.js';
import {makePlatformMaps, applyMaps} from './textures.js';

export const ZONES={
 platform:{fog:'#1a242c',density:.014,hemi:1.28,sun:.55,label:'НОВОКУЗНЕЦК · ОКРАИНА'},
 forest:{fog:'#1c2418',density:.018,hemi:1.12,sun:.42,label:'ЛЕСНОЙ ТРАКТ'},
 river:{fog:'#152028',density:.017,hemi:1.16,sun:.46,label:'ТОМЬ · МОСТ'},
 post:{fog:'#1a1c22',density:.015,hemi:1.14,sun:.44,label:'ВОСТОЧНЫЙ БЕРЕГ · ДОРОЖНЫЙ ПОСТ'},
};

export function zoneAt(x,z){
 if(x>42&&z<-39)return 'post';
 if(Math.abs(z+20)<8&&Math.abs(x-riverX(-20))<16)return 'river';
 if(x>32)return 'river';
 if(z<-3)return 'forest';
 if(z<14)return 'forest';
 return 'platform';
}

export function districtName(x,z){
 if(Math.abs(z+20)<2.06&&Math.abs(x-riverX(-20))<9.5)return 'ТОМЬ · МОСТ';
 if(x>42&&z<-39)return 'ВОСТОЧНЫЙ БЕРЕГ · ДОРОЖНЫЙ ПОСТ';
 if(x>37&&z<-26&&z>-38)return 'ТОМЬ · СТАРЫЙ ПРИЧАЛ';
 if(z<-49)return 'ЛЕСНАЯ ВЫШКА';
 if(x>35)return 'ТОМЬ · ДРУГОЙ БЕРЕГ';
 if(z<-3)return 'ЛЕСНОЙ ТРАКТ';
 if(z<14)return 'ЗАПАСНАЯ ПЛАТФОРМА';
 return 'НОВОКУЗНЕЦК · ОКРАИНА';
}

export function surfaceAt(x,z){
 if(Math.abs(z+20)<2.2&&Math.abs(x-riverX(-20))<9.6)return 'bridge';
 if(z>16&&z<34&&x>-20&&x<16)return 'platform';
 if(z<-3)return 'forest';
 return 'gravel';
}

export function createAtmosphere(scene){
 const rand=seeded(41717);
 const mist=[];
 const mistMat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,fog:false,
  uniforms:{time:{value:0},opacity:{value:.10},tint:{value:new T.Color('#9aafb4')}},
  vertexShader:`varying vec2 vUv; varying vec3 vW;
   void main(){vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`varying vec2 vUv; varying vec3 vW; uniform float time; uniform float opacity; uniform vec3 tint;
   float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float noise(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
   void main(){
    vec2 p=vUv*2.-1.;
    float d=dot(p,p);
    float n=noise(vUv*4.2+vec2(time*.025,time*.012))+.5*noise(vUv*9.-time*.02);
    float a=smoothstep(1.,.12,d)*opacity*(.45+.55*n);
    if(a<.012)discard;
    gl_FragColor=vec4(tint,a);
   }`
 });
 for(let i=0;i<9;i++){
  const plane=new T.Mesh(new T.PlaneGeometry(18+rand()*12,10+rand()*7),mistMat.clone());
  plane.rotation.x=-Math.PI/2;
  plane.position.set((rand()-.5)*30, .18+rand()*.22, 26-i*10);
  plane.userData.skipSoftware=true;
  plane.renderOrder=4;
  scene.add(plane);
  mist.push(plane);
 }

 const count=520;
 const pos=new Float32Array(count*3);
 const seed=new Float32Array(count);
 for(let i=0;i<count;i++){
  pos[i*3]=(rand()-.5)*90;
  pos[i*3+1]=rand()*8+.4;
  pos[i*3+2]=50-rand()*130;
  seed[i]=rand();
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.BufferAttribute(pos,3));
 geo.setAttribute('seed',new T.BufferAttribute(seed,1));
 const dust=new T.Points(geo,new T.ShaderMaterial({
  transparent:true,depthWrite:false,fog:false,
  uniforms:{time:{value:0},color:{value:new T.Color('#e8c48a')}},
  vertexShader:`attribute float seed; uniform float time; varying float vA;
   void main(){
    vec3 p=position;
    p.x+=sin(time*.17+seed*12.)*.8;
    p.y+=sin(time*.4+seed*8.)*.25;
    p.z+=cos(time*.13+seed*9.)*.6;
    vA=.25+.55*seed;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_PointSize=clamp(18./-mv.z,1.2,4.2);
    gl_Position=projectionMatrix*mv;
   }`,
  fragmentShader:`uniform vec3 color; varying float vA;
   void main(){
    float d=length(gl_PointCoord-.5);
    if(d>.5)discard;
    gl_FragColor=vec4(color,(1.-d*2.)*vA*.55);
   }`
 }));
 dust.userData.skipSoftware=true;
 scene.add(dust);

 const puddles=[];
 const maps=makePlatformMaps();
 const wet=applyMaps(new T.MeshStandardMaterial({color:'#9aafb2',roughness:.28,metalness:.34}),maps,1.4);
 wet.transparent=true;
 wet.opacity=.92;
 const deck=new T.Mesh(new T.PlaneGeometry(31.4,7.6,1,1).rotateX(-Math.PI/2),wet);
 deck.position.set(-3,Math.max(height(-3,29)+.048,.205),29.15);
 deck.receiveShadow=true;
 deck.userData.skipSoftware=true;
 scene.add(deck);
 puddles.push(deck);

 const ripple=new T.Mesh(new T.PlaneGeometry(31.4,7.6,24,10).rotateX(-Math.PI/2),new T.ShaderMaterial({
  transparent:true,depthWrite:false,toneMapped:false,
  uniforms:{time:{value:0}},
  vertexShader:`varying vec2 vUv; varying vec3 vW;
   uniform float time;
   void main(){
    vUv=uv; vec3 p=position;
    p.y+=sin(p.x*3.4+time*1.6)*sin(p.z*2.8-time*1.3)*.006;
    vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz;
    gl_Position=projectionMatrix*viewMatrix*w;
   }`,
  fragmentShader:`varying vec2 vUv; varying vec3 vW; uniform float time;
   void main(){
    float puddle=smoothstep(.42,.78,sin(vW.x*.55+1.7)*sin(vW.z*.62)+.35*sin(vW.x*1.3-vW.z*.9));
    float wave=pow(.5+.5*sin(vW.x*14.+vW.z*11.-time*3.4),16.);
    float a=puddle*(.05+wave*.16);
    if(a<.02)discard;
    gl_FragColor=vec4(vec3(.78,.86,.90),a);
   }`
 }));
 ripple.position.copy(deck.position);
 ripple.position.y+=.006;
 ripple.userData.skipSoftware=true;
 ripple.renderOrder=3;
 scene.add(ripple);
 puddles.push(ripple);

 const rainCount=typeof innerWidth==='number'&&innerWidth<700?260:640;
 const rainPos=new Float32Array(rainCount*6);
 for(let i=0;i<rainCount;i++){
  const x=(rand()-.5)*42, y=rand()*9+.4, z=(rand()-.5)*42;
  rainPos[i*6]=x; rainPos[i*6+1]=y; rainPos[i*6+2]=z;
  rainPos[i*6+3]=x+.03; rainPos[i*6+4]=y-.55; rainPos[i*6+5]=z+.02;
 }
 const rainGeo=new T.BufferGeometry();
 rainGeo.setAttribute('position',new T.BufferAttribute(rainPos,3));
 const rain=new T.LineSegments(rainGeo,new T.LineBasicMaterial({color:'#e7f0f2',transparent:true,opacity:.46,depthWrite:false,blending:T.AdditiveBlending}));
 rain.userData.skipSoftware=true;
 scene.add(rain);

 const rings=[];
 const ringMat=new T.MeshBasicMaterial({color:'#d5e4e6',transparent:true,opacity:.28,depthWrite:false,side:T.DoubleSide});
 for(let i=0;i<7;i++){
  const ring=new T.Mesh(new T.RingGeometry(.08,.12,18),ringMat.clone());
  ring.rotation.x=-Math.PI/2;
  ring.position.set(-8+rand()*16,Math.max(height(-3,34+rand()*8)+.09,.22),33+rand()*10);
  ring.userData.skipSoftware=true;
  ring.userData.phase=rand();
  scene.add(ring);
  rings.push(ring);
 }

 const fogNow={color:new T.Color(ZONES.platform.fog),density:ZONES.platform.density};
 const tmp=new T.Color();

 return {
  dust,mist,puddles,fogNow,rain,
  update(dt,elapsed,x,z,sceneFog,waterMat){
   const zone=ZONES[zoneAt(x,z)];
   tmp.set(zone.fog);
   fogNow.color.lerp(tmp,1-Math.exp(-1.6*dt));
   fogNow.density+=(zone.density-fogNow.density)*(1-Math.exp(-1.4*dt));
   if(sceneFog){
    sceneFog.color.copy(fogNow.color);
    sceneFog.density=fogNow.density;
   }
   if(waterMat?.uniforms?.fogColor){
    waterMat.uniforms.fogColor.value.copy(fogNow.color);
    waterMat.uniforms.fogDensity.value=fogNow.density;
    waterMat.uniforms.time.value=elapsed;
   }
   dust.material.uniforms.time.value=elapsed;
   dust.position.x=x*.08;
   dust.position.z=z*.04;
   ripple.material.uniforms.time.value=elapsed;
   rain.position.set(x,0,z);
   const rp=rain.geometry.attributes.position;
   for(let i=0;i<rainCount;i++){
    let y=rp.getY(i*2)-dt*8.2;
    if(y<.1)y=8.0+rand()*1.6;
    rp.setY(i*2,y);
    rp.setY(i*2+1,y-.55);
   }
   rp.needsUpdate=true;
   for(const ring of rings){
    const t=(elapsed*.7+ring.userData.phase)%1;
    const s=.4+t*2.4;
    ring.scale.set(s,s,s);
    ring.material.opacity=.32*(1-t);
   }
   for(let i=0;i<mist.length;i++){
    const m=mist[i];
    m.position.x=x+Math.sin(elapsed*.07+i)*4.2+(i%2?5:-6);
    m.position.z=z-10+i*6+Math.cos(elapsed*.05+i)*2;
    m.material.uniforms.time.value=elapsed;
    m.material.uniforms.opacity.value=.055+.025*Math.sin(elapsed*.3+i);
    m.rotation.z=elapsed*.012*(i%2?1:-1);
   }
   scene.traverse(o=>{
    if(o.userData.lampVolume&&o.material?.uniforms?.time)o.material.uniforms.time.value=elapsed;
   });
   return zone;
  }
 };
}

export function createEchoes(scene){
 const events=[
  {id:'semaphore',x:9.6,z:31.5,radius:11,once:true,title:'Эхо 04:17',text:'Семафор на мгновение вспыхивает зелёным, хотя состав так и не пришёл.'},
  {id:'horn',x:15,z:8,radius:14,once:true,title:'Эхо 04:17',text:'Далеко за путями звучит короткий гудок. Ответа нет.'},
  {id:'static',x:-4,z:-62,radius:12,once:true,title:'Эхо 04:17',text:'У вышки воздух щёлкает статикой. На секунду в тумане проступает чужой позывной.'},
  {id:'bridge',x:34,z:-20,radius:10,once:true,title:'Эхо 04:17',text:'Сигнальные огни моста мигают вразнобой, будто кто-то проверяет путь.'},
 ];
 const seen=new Set();
 return {
  events,seen,
  nearest(x,z){
   let best=null,d=1e9;
   for(const e of events){
    const dist=Math.hypot(x-e.x,z-e.z);
    if(dist<d){d=dist;best=e}
   }
   return best?{event:best,dist:d}:null;
  },
  tick(x,z){
   for(const e of events){
    if(seen.has(e.id))continue;
    if(Math.hypot(x-e.x,z-e.z)<e.radius){
     seen.add(e.id);
     return e;
    }
   }
   return null;
  }
 };
}
