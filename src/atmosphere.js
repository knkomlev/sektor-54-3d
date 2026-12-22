import * as T from 'three';
import {height, riverX, seeded} from './land.js';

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
  transparent:true,depthWrite:false,side:T.DoubleSide,
  uniforms:{time:{value:0},opacity:{value:.11},tint:{value:new T.Color('#9aafb4')}},
  vertexShader:`varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 vUv; uniform float time; uniform float opacity; uniform vec3 tint;
   void main(){
    vec2 p=vUv*2.-1.;
    float d=dot(p,p);
    float n=.55+.45*sin((vUv.x+time*.03)*9.+vUv.y*6.);
    float a=smoothstep(1.,.18,d)*opacity*n;
    if(a<.01)discard;
    gl_FragColor=vec4(tint,a);
   }`
 });
 for(let i=0;i<7;i++){
  const plane=new T.Mesh(new T.PlaneGeometry(16+rand()*10,9+rand()*6),mistMat.clone());
  plane.rotation.x=-Math.PI/2;
  plane.position.set((rand()-.5)*28, .22+rand()*.18, 24-i*11);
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
 const puddleMat=new T.MeshStandardMaterial({color:'#1a2a30',roughness:.08,metalness:.55,transparent:true,opacity:.72});
 for(const [x,z,s] of [[-8,29.4,1.6],[-2,28.6,1.2],[4.2,29.8,1.8],[9.4,28.2,1.1],[-13.5,27.6,1.3],[1.2,36.2,1.4]]){
  const p=new T.Mesh(new T.CircleGeometry(s,18).rotateX(-Math.PI/2),puddleMat);
  p.position.set(x,Math.max(height(x,z)+.04,.19),z);
  p.receiveShadow=true;
  p.userData.skipSoftware=true;
  scene.add(p);
  puddles.push(p);
 }

 const fogNow={color:new T.Color(ZONES.platform.fog),density:ZONES.platform.density};
 const tmp=new T.Color();

 return {
  dust,mist,puddles,fogNow,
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
   for(let i=0;i<mist.length;i++){
    const m=mist[i];
    m.position.x=x+Math.sin(elapsed*.07+i)*4.2+(i%2?5:-6);
    m.position.z=z-10+i*6+Math.cos(elapsed*.05+i)*2;
    m.material.uniforms.time.value=elapsed;
    m.material.uniforms.opacity.value=.07+.03*Math.sin(elapsed*.3+i);
    m.rotation.z=elapsed*.015*(i%2?1:-1);
   }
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
