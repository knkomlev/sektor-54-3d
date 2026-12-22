import * as T from 'three';

function canvas(size){
 const can=document.createElement('canvas');
 can.width=can.height=size;
 return can;
}

function hash(x,y,seed){
 const n=Math.sin(x*127.1+y*311.7+seed*74.7)*43758.5453;
 return n-Math.floor(n);
}

function noise(x,y,seed){
 const xi=Math.floor(x), yi=Math.floor(y);
 const xf=x-xi, yf=y-yi;
 const u=xf*xf*(3-2*xf), v=yf*yf*(3-2*yf);
 const a=hash(xi,yi,seed), b=hash(xi+1,yi,seed), c=hash(xi,yi+1,seed), d=hash(xi+1,yi+1,seed);
 return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;
}

const octaves=typeof innerWidth==='number'&&(innerWidth<700||(typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches))?3:4;
function fbm(x,y,seed){
 let v=0, a=.5, f=1;
 for(let i=0;i<octaves;i++){v+=a*noise(x*f,y*f,seed+i*19); a*=.5; f*=2.03}
 return v;
}

function texFrom(can,srgb=true){
 const t=new T.CanvasTexture(can);
 t.wrapS=t.wrapT=T.RepeatWrapping;
 t.anisotropy=mobileTex?2:4;
 t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;
 t.needsUpdate=true;
 return t;
}

function normalFromHeight(height, size, strength=2.4){
 const can=canvas(size), ctx=can.getContext('2d'), img=ctx.createImageData(size,size);
 const h=(x,y)=>height[(y+size)%size*size+(x+size)%size];
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const dx=(h(x+1,y)-h(x-1,y))*strength;
  const dy=(h(x,y+1)-h(x,y-1))*strength;
  const inv=1/Math.hypot(dx,dy,1);
  const i=(y*size+x)*4;
  img.data[i]=(dx*inv*.5+.5)*255;
  img.data[i+1]=(dy*inv*.5+.5)*255;
  img.data[i+2]=(inv*.5+.5)*255;
  img.data[i+3]=255;
 }
 ctx.putImageData(img,0,0);
 return texFrom(can,false);
}

const cache=new Map();
const mobileTex=typeof innerWidth==='number'&&(innerWidth<700||(typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches));

function mapsFromPainter(size, paint){
 const color=canvas(size), rough=canvas(size), bump=canvas(size);
 const cctx=color.getContext('2d'), rctx=rough.getContext('2d'), bctx=bump.getContext('2d');
 const cimg=cctx.createImageData(size,size), rimg=rctx.createImageData(size,size), bimg=bctx.createImageData(size,size);
 const height=new Float32Array(size*size);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const p=paint(x,y,size);
  const i=(y*size+x)*4;
  cimg.data[i]=p.r; cimg.data[i+1]=p.g; cimg.data[i+2]=p.b; cimg.data[i+3]=255;
  const rv=Math.max(0,Math.min(255,p.rough*255));
  rimg.data[i]=rimg.data[i+1]=rimg.data[i+2]=rv; rimg.data[i+3]=255;
  const hv=Math.max(0,Math.min(255,p.h*255));
  bimg.data[i]=bimg.data[i+1]=bimg.data[i+2]=hv; bimg.data[i+3]=255;
  height[y*size+x]=p.h;
 }
 cctx.putImageData(cimg,0,0); rctx.putImageData(rimg,0,0); bctx.putImageData(bimg,0,0);
 const maps={map:texFrom(color,true), roughnessMap:texFrom(rough,false), bumpMap:texFrom(bump,false), size};
 if(!mobileTex)maps.normalMap=normalFromHeight(height,size,1.8);
 return maps;
}

async function mapsFromPainterAsync(size, paint, yieldFn){
 const color=canvas(size), rough=canvas(size), bump=canvas(size);
 const cctx=color.getContext('2d'), rctx=rough.getContext('2d'), bctx=bump.getContext('2d');
 const cimg=cctx.createImageData(size,size), rimg=rctx.createImageData(size,size), bimg=bctx.createImageData(size,size);
 const height=new Float32Array(size*size);
 const band=mobileTex?32:48;
 for(let y=0;y<size;y++){
  for(let x=0;x<size;x++){
   const p=paint(x,y,size);
   const i=(y*size+x)*4;
   cimg.data[i]=p.r; cimg.data[i+1]=p.g; cimg.data[i+2]=p.b; cimg.data[i+3]=255;
   const rv=Math.max(0,Math.min(255,p.rough*255));
   rimg.data[i]=rimg.data[i+1]=rimg.data[i+2]=rv; rimg.data[i+3]=255;
   const hv=Math.max(0,Math.min(255,p.h*255));
   bimg.data[i]=bimg.data[i+1]=bimg.data[i+2]=hv; bimg.data[i+3]=255;
   height[y*size+x]=p.h;
  }
  if(y%band===band-1&&yieldFn)await yieldFn();
 }
 cctx.putImageData(cimg,0,0); rctx.putImageData(rimg,0,0); bctx.putImageData(bimg,0,0);
 const maps={map:texFrom(color,true), roughnessMap:texFrom(rough,false), bumpMap:texFrom(bump,false), size};
 if(!mobileTex){
  if(yieldFn)await yieldFn();
  maps.normalMap=normalFromHeight(height,size,1.8);
 }
 return maps;
}

export function makeSurfaceMaps(kind, size=mobileTex?256:512){
 const key=kind+':'+size;
 if(cache.has(key))return cache.get(key);
 const maps=paintSurface(kind,size);
 cache.set(key,maps);
 return maps;
}

export async function makeSurfaceMapsAsync(kind, yieldFn, size=mobileTex?256:512){
 const key=kind+':'+size;
 if(cache.has(key))return cache.get(key);
 const maps=await paintSurfaceAsync(kind,size,yieldFn);
 cache.set(key,maps);
 return maps;
}

function paintSurface(kind, size){
 if(kind==='brick')return mapsFromPainter(size,(x,y,s)=>{
  const row=Math.floor(y/(s/18)), col=Math.floor((x+(row%2)*(s/16))/(s/8));
  const lx=(x+(row%2)*(s/16))%(s/8), ly=y%(s/18);
  const mortar=lx<s*.012||ly<s*.014;
  const n=fbm(x/s*8,y/s*8,3), chip=fbm(x/s*22,y/s*18,9);
  const tone=mortar?.28:.42+n*.16+((col*13+row*7)%5)*.015;
  const r=mortar?78:118+tone*90+chip*18;
  const g=mortar?70:62+tone*48;
  const b=mortar?64:42+tone*28;
  return {r,g,b,rough:mortar?.92:.72+n*.18,h:mortar?.28:.62+n*.2-chip*.08};
 });
 if(kind==='concrete')return mapsFromPainter(size,(x,y,s)=>{
  const n=fbm(x/s*6,y/s*6,11), g=fbm(x/s*28,y/s*28,4);
  const v=92+n*48+g*16;
  return {r:v,g:v+4,b:v-2,rough:.78+n*.16,h:.45+n*.25+g*.08};
 });
 if(kind==='ground')return mapsFromPainter(size,(x,y,s)=>{
  const n=fbm(x/s*5,y/s*5,21), g=fbm(x/s*24,y/s*24,8);
  const v=70+n*40;
  return {r:v*.72,g:v*.78,b:v*.62,rough:.86+g*.1,h:.4+n*.3};
 });
 if(kind==='enamel')return mapsFromPainter(size,(x,y,s)=>{
  const n=fbm(x/s*7,y/s*7,5), flake=fbm(x/s*18,y/s*30,14);
  const worn=flake>.62;
  return {r:worn?120:168,g:worn?96:176,b:worn?78:168,rough:worn?.7:.32+n*.12,h:.5+n*.12};
 });
 if(kind==='wet')return mapsFromPainter(size,(x,y,s)=>{
  const n=fbm(x/s*4,y/s*4,17), puddle=fbm(x/s*2.2+1.7,y/s*2.2,29);
  const wet=puddle>.52;
  const tile=((x%(s/8))<2||(y%(s/8))<2);
  const base=wet?38:62+n*22;
  return {r:base*.7,g:base*.86,b:base,rough:wet?.12+n*.08:.48+n*.2,h:tile?.35:.55+n*.1-(wet?.12:0)};
 });
 if(kind==='wood')return mapsFromPainter(size,(x,y,s)=>{
  const grain=Math.sin((x/s)*40+fbm(x/s*3,y/s*8,2)*4)*.5+.5;
  const n=fbm(x/s*10,y/s*3,6);
  return {r:92+grain*40,g:68+grain*24,b:42+grain*12,rough:.7+n*.15,h:.4+grain*.25};
 });
 return mapsFromPainter(size,(x,y,s)=>{
  const n=fbm(x/s*8,y/s*8,1);
  const v=80+n*50;
  return {r:v,g:v,b:v,rough:.8,h:n};
 });
}

async function paintSurfaceAsync(kind, size, yieldFn){
 const painters={
  brick:(x,y,s)=>{
   const row=Math.floor(y/(s/18)), col=Math.floor((x+(row%2)*(s/16))/(s/8));
   const lx=(x+(row%2)*(s/16))%(s/8), ly=y%(s/18);
   const mortar=lx<s*.012||ly<s*.014;
   const n=fbm(x/s*8,y/s*8,3), chip=fbm(x/s*22,y/s*18,9);
   const tone=mortar?.28:.42+n*.16+((col*13+row*7)%5)*.015;
   const r=mortar?78:118+tone*90+chip*18;
   const g=mortar?70:62+tone*48;
   const b=mortar?64:42+tone*28;
   return {r,g,b,rough:mortar?.92:.72+n*.18,h:mortar?.28:.62+n*.2-chip*.08};
  },
  concrete:(x,y,s)=>{
   const n=fbm(x/s*6,y/s*6,11), g=fbm(x/s*28,y/s*28,4);
   const v=92+n*48+g*16;
   return {r:v,g:v+4,b:v-2,rough:.78+n*.16,h:.45+n*.25+g*.08};
  },
  ground:(x,y,s)=>{
   const n=fbm(x/s*5,y/s*5,21), g=fbm(x/s*24,y/s*24,8);
   const v=70+n*40;
   return {r:v*.72,g:v*.78,b:v*.62,rough:.86+g*.1,h:.4+n*.3};
  },
  enamel:(x,y,s)=>{
   const n=fbm(x/s*7,y/s*7,5), flake=fbm(x/s*18,y/s*30,14);
   const worn=flake>.62;
   return {r:worn?120:168,g:worn?96:176,b:worn?78:168,rough:worn?.7:.32+n*.12,h:.5+n*.12};
  },
  wet:(x,y,s)=>{
   const n=fbm(x/s*4,y/s*4,17), puddle=fbm(x/s*2.2+1.7,y/s*2.2,29);
   const wet=puddle>.52;
   const tile=((x%(s/8))<2||(y%(s/8))<2);
   const base=wet?38:62+n*22;
   return {r:base*.7,g:base*.86,b:base,rough:wet?.12+n*.08:.48+n*.2,h:tile?.35:.55+n*.1-(wet?.12:0)};
  },
  wood:(x,y,s)=>{
   const grain=Math.sin((x/s)*40+fbm(x/s*3,y/s*8,2)*4)*.5+.5;
   const n=fbm(x/s*10,y/s*3,6);
   return {r:92+grain*40,g:68+grain*24,b:42+grain*12,rough:.7+n*.15,h:.4+grain*.25};
  }
 };
 const paint=painters[kind]||((x,y,s)=>{
  const n=fbm(x/s*8,y/s*8,1);
  const v=80+n*50;
  return {r:v,g:v,b:v,rough:.8,h:n};
 });
 return mapsFromPainterAsync(size,paint,yieldFn);
}

export function makePlatformMaps(size=mobileTex?256:512){
 const key='platform:'+size;
 if(cache.has(key))return cache.get(key);
 const maps=mapsFromPainter(size,(x,y,s)=>{
  const n=fbm(x/s*5,y/s*5,41), seam=((x%(s/10))<3||(y%(s/7))<3);
  const puddle=Math.max(
   Math.exp(-(((x/s)-.28)**2*18+((y/s)-.42)**2*26)),
   Math.exp(-(((x/s)-.62)**2*14+((y/s)-.58)**2*22)),
   Math.exp(-(((x/s)-.46)**2*20+((y/s)-.30)**2*18))
  );
  const wet=puddle>.28;
  const v=seam?34:48+n*18;
  return {
   r:wet?v*.55:v*.78,
   g:wet?v*.7:v*.86,
   b:wet?v*.82:v*.9,
   rough:wet?.08+puddle*.1:.42+n*.2,
   h:seam?.3:.52+n*.08-puddle*.08
  };
 });
 cache.set(key,maps);
 return maps;
}

export async function makePlatformMapsAsync(yieldFn, size=mobileTex?256:512){
 const key='platform:'+size;
 if(cache.has(key))return cache.get(key);
 const maps=await mapsFromPainterAsync(size,(x,y,s)=>{
  const n=fbm(x/s*5,y/s*5,41), seam=((x%(s/10))<3||(y%(s/7))<3);
  const puddle=Math.max(
   Math.exp(-(((x/s)-.28)**2*18+((y/s)-.42)**2*26)),
   Math.exp(-(((x/s)-.62)**2*14+((y/s)-.58)**2*22)),
   Math.exp(-(((x/s)-.46)**2*20+((y/s)-.30)**2*18))
  );
  const wet=puddle>.28;
  const v=seam?34:48+n*18;
  return {
   r:wet?v*.55:v*.78,
   g:wet?v*.7:v*.86,
   b:wet?v*.82:v*.9,
   rough:wet?.08+puddle*.1:.42+n*.2,
   h:seam?.3:.52+n*.08-puddle*.08
  };
 },yieldFn);
 cache.set(key,maps);
 return maps;
}

export function applyMaps(material, maps, repeat=1){
 if(!maps)return material;
 material.map=maps.map;
 material.roughnessMap=maps.roughnessMap;
 if(maps.normalMap)material.normalMap=maps.normalMap;
 material.bumpMap=maps.bumpMap;
 material.bumpScale=.045;
 if(maps.normalMap)material.normalScale=new T.Vector2(.7,.7);
 for(const key of ['map','roughnessMap','normalMap','bumpMap']){
  if(material[key]){material[key].repeat.set(repeat,repeat); material[key].needsUpdate=true}
 }
 material.needsUpdate=true;
 return material;
}
