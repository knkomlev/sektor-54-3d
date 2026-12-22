import * as T from 'three';
import {height,road,branch,eastRoad,dockTrail,pathDist,riverX,clamp,smooth} from './land.js';
// Software fallback: projects the same solid meshes and moving camera into Canvas 2D.
export function softwareRenderer(canvas){
 const view=canvas.cloneNode(true);canvas.replaceWith(view);
 const ctx=view.getContext('2d',{alpha:false});
 const camP=new T.Vector3(), right=new T.Vector3(),up=new T.Vector3(),front=new T.Vector3();
 const lm=new T.Matrix4(), color=new T.Color(), palette=new T.Color(), origin=new T.Vector3();
 const geoCache=new WeakMap(), chunks=new Map(), terrain=new Map();
 const riverFaces=[], banks=[-8.5,-5.7,-1.7,1.7,5.7,8.5];
 const waterHue=(x,z)=>{const a=smooth(2,8,Math.abs(x)),b=Math.sin(z*.09)*5;return [38+a*28+b,87+a*41+b,122+a*24+b]};
 for(let z=-106;z<80;z+=2.1)for(let i=1;i<banks.length;i++){
  const l=banks[i-1],r=banks[i],nx=z+2.1;
  const a=[riverX(z)+l,-.61,z],b=[riverX(z)+r,-.61,z],c=[riverX(nx)+l,-.61,nx],d=[riverX(nx)+r,-.61,nx];
  const ca=waterHue(l,z),cb=waterHue(r,z),cc=waterHue(l,nx),cd=waterHue(r,nx);
  riverFaces.push([a,c,b,...ca,true,1,false,[ca,cc,cb]],[b,c,d,...cd,true,1,false,[cb,cc,cd]]);
 }
 let frame=0,ratio=1,width=1,heightPx=1,focal=1,cx=0,cy=0,raster,background,rgba,depth;
 let active=null;
 const panorama=new Image();
 function paintSky(){
  if(!panorama.naturalWidth||!width)return;
  const scale=Math.max(width/panorama.naturalWidth,heightPx/panorama.naturalHeight);
  const w=panorama.naturalWidth*scale,h=panorama.naturalHeight*scale;
  ctx.drawImage(panorama,(width-w)/2,(heightPx-h)/2,w,h);
  background.set(new Uint32Array(ctx.getImageData(0,0,width,heightPx).data.buffer));
 }
 panorama.onload=paintSky;panorama.src='./assets/art/aurora.webp';
 let vp=[],staticReady=false, mover=[], lamps=[], signs=[], posX=0,posZ=0,lastTick=-100;
 function setSize(w,h){const f=Math.min(ratio,1000/w,710/h);width=view.width=Math.max(1,Math.floor(w*f));heightPx=view.height=Math.max(1,Math.floor(h*f));cx=width*.5;cy=heightPx*.5;
  raster=ctx.createImageData(width,heightPx);rgba=new Uint32Array(raster.data.buffer);depth=new Float32Array(width*heightPx);background=new Uint32Array(width*heightPx);
  for(let y=0;y<heightPx;y++){
   const h=y/heightPx;
   for(let x=0;x<width;x++){
    const u=x/width, glow=Math.exp(-((u-.39)**2*10+(h-.24)**2*5));
    const r=(28+38*h+42*glow)|0,g=(36+28*h+16*glow)|0,b=(46+24*h-8*glow)|0;
    background[y*width+x]=(255<<24)|(b<<16)|(g<<8)|r;
   }
  }
  paintSky();
 }
 function triangles(geo){
  if(geoCache.has(geo))return geoCache.get(geo);
  const a=geo.attributes.position, ix=geo.index, list=[],n=ix?.count??a.count;
  for(let i=0;i<n;i+=3){const p=ix?[ix.getX(i),ix.getX(i+1),ix.getX(i+2)]:[i,i+1,i+2];list.push(p.map(k=>[a.getX(k),a.getY(k),a.getZ(k)]))}
  geoCache.set(geo,list);return list;
 }
 const cv=(c)=>clamp(Math.round(Math.pow(Math.max(0,c),.44)*255),0,255);
 function faceList(mesh,matrix,col){
  const A=matrix.elements;
  function trans([x,y,z]){return [x*A[0]+y*A[4]+z*A[8]+A[12],x*A[1]+y*A[5]+z*A[9]+A[13],x*A[2]+y*A[6]+z*A[10]+A[14]]}
  const out=[],rgb=[cv(col.r),cv(col.g),cv(col.b)];
  const warm=mesh.material.isMeshBasicMaterial?0:lamps.reduce((f,l)=>Math.max(f,1-Math.hypot(l.x-A[12],l.z-A[14],(l.y-A[13])*.64)/l.radius),0);
  const isGlow=Boolean(mesh.material.isMeshBasicMaterial);
  const faces=triangles(mesh.geometry);const side=mesh.material.side===T.DoubleSide, sheen=mesh.material.blending===T.AdditiveBlending;
  for(const [face,tri] of faces.entries()){const [a,b,c]=tri.map(trans), v=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
   const nx=v[1]*w[2]-v[2]*w[1],ny=v[2]*w[0]-v[0]*w[2],nz=v[0]*w[1]-v[1]*w[0],ln=Math.hypot(nx,ny,nz)||1;
   let light=mesh.material.isMeshBasicMaterial?1.21:.70+Math.max(0,(-.55*nx+.64*ny-.35*nz)/ln)*.35;
   if(mesh.material.map)light*=.92;
   if(sheen){
    const vc=mesh.geometry.attributes.color;
    out.push([a,b,c,...rgb,side,0,false,[0,1,2].map(i=>rgb.map(v=>v*vc.getX(3*face+i)*.41)),true]);
   }else out.push([a,b,c,rgb[0]*light+warm*48,rgb[1]*light+warm*22,rgb[2]*light+warm*4,side,0,isGlow]);

  }
  return out;
 }
 function init(scene){
  scene.updateMatrixWorld(true);
  lamps=scene.children.filter(o=>o.isPointLight).map(o=>({...o.position,radius:Math.min(7,o.distance*.59)}));
  scene.children.forEach(o=>{
   if(o.userData.skipSoftware)return;
   if(o.isInstancedMesh){
    const grass=o.material.side===T.DoubleSide;
    for(let i=0;i<o.count;i++){
     if(grass&&i%3!==0)continue;
     o.getMatrixAt(i,lm);origin.setFromMatrixPosition(lm);const {x,z}=origin;
     o.getColorAt(i,color);color.multiply(o.material.color);
     const k=Math.floor(x/9)+','+Math.floor(z/9);
     if(!chunks.has(k))chunks.set(k,[]);
     chunks.get(k).push({x,z,owner:o,fs:faceList(o,lm,color),grass});
    }
   }else if(o.userData.signText){signs.push(o)}else if(o.isGroup){o.traverse(m=>{if(m.isMesh&&!m.userData.skipSoftware&&m.material?.color)mover.push(m)})}
  });
  staticReady=true;
 }
 function project(v){
  const x=v[0]-camP.x,y=v[1]-camP.y,z=v[2]-camP.z;
  const d=x*front.x+y*front.y+z*front.z;
  if(d<.32)return null;
  const scale=focal/d;
  return [cx+(x*right.x+y*right.y+z*right.z)*scale,cy-(x*up.x+y*up.y+z*up.z)*scale,d];
 }
 function viewDepth(v){return (v[0]-camP.x)*front.x+(v[1]-camP.y)*front.y+(v[2]-camP.z)*front.z}
 function submit(t){
  const ds=[viewDepth(t[0]),viewDepth(t[1]),viewDepth(t[2])];
  if(Math.max(...ds)<.36)return;
  if(Math.min(...ds)<.36){
   const poly=[];
   for(let i=0;i<3;i++){const j=(i+1)%3,a=t[i],b=t[j],v=ds[i],w=ds[j];if(v>=.36)poly.push(a);
    if((v>=.36)!==(w>=.36)){const k=(.36-v)/(w-v);poly.push(a.map((p,l)=>p+(b[l]-p)*k))}
   }
   for(let i=1;i<poly.length-1;i++)polyface(poly[0],poly[i],poly[i+1],t);return
  }
  polyface(t[0],t[1],t[2],t);
 }
 function polyface(v,w,k,t){
  const a=project(v),b=project(w),c=project(k);
  if(!a||!b||!c)return;
  if(Math.max(a[0],b[0],c[0])<0||Math.min(a[0],b[0],c[0])>width||Math.max(a[1],b[1],c[1])<0||Math.min(a[1],b[1],c[1])>heightPx)return;
  const cross=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  if(!t[6]&&cross>=0||Math.abs(cross)<.30)return;
  const d=(a[2]+b[2]+c[2])/3,fog=1-Math.exp(-Math.pow(d*.010,2)),mx=t[7]??0;
  let r=t[3],g=t[4],bb=t[5];
  const wave=mx?.013*Math.sin(frame*.062+(v[2]+w[2]+k[2])*.34):0;
  if(mx){r+=wave*190;g+=wave*250;bb+=wave*250;}
  const low=.1*Math.exp(-Math.max(0,(v[1]+w[1]+k[1])/3)*.51)*smooth(8,40,d);
  const mix=Math.min(.99,fog+low);
  const biome=1-smooth(-6,13,(v[2]+w[2]+k[2])/3), fogRGB=[38+biome*18,48-biome*6,56+biome*10];
  r=Math.round(r+(fogRGB[0]-r)*mix);g=Math.round(g+(fogRGB[1]-g)*mix);bb=Math.round(bb+(fogRGB[2]-bb)*mix);
  const far=d>34?0:1;
  let shade=null;
  if(t[9]&&v===t[0]&&w===t[1]&&k===t[2]){
   shade=t[9].map(rgb=>rgb.map((v,j)=>t[10]?v*(1-mix):(v+wave*180)*(1-mix)+fogRGB[j]*mix));
  }
  if(t[10]&&!shade)return;
  vp.push([d,a,b,c,r,g,bb,far,t[8],shade,t[10]]);
 }
 function fillTriangle(t){
  const [,a,b,c,r,g,bb,grain,,shade,additive]=t;
  const vertices=[a,b,c], order=[0,1,2].sort((i,j)=>vertices[i][1]-vertices[j][1]);
  const q=order.map(i=>vertices[i]), sh=shade&&order.map(i=>shade[i]);
  const [u,v,w]=q, rowStart=Math.max(0,Math.ceil(u[1]-.5)),rowEnd=Math.min(heightPx-1,Math.floor(w[1]-.5));
  if(rowStart>rowEnd||w[1]-u[1]<.04)return;
  const ia=1/u[2],ib=1/v[2],ic=1/w[2],full=1/(w[1]-u[1]),g0=Math.max(0,Math.min(255,g));
  const color=(255<<24)|(Math.max(0,Math.min(255,bb))<<16)|(g0<<8)|Math.max(0,Math.min(255,r));
  const grainColor=(255<<24)|(Math.max(0,Math.min(255,bb+3))<<16)|(Math.max(0,Math.min(255,g0+4))<<8)|Math.max(0,Math.min(255,r+4));
  for(let yy=rowStart;yy<=rowEnd;yy++){
   const k=yy+.5,p=(k-u[1])*full;
   const lower=k>=v[1];const e=lower?v:u,h=lower?w:v,ie=lower?ib:ia,ih=lower?ic:ib,frac=clamp((k-e[1])/Math.max(.0001,h[1]-e[1]),0,1);
   let X1=u[0]+(w[0]-u[0])*p,Z1=ia+(ic-ia)*p,X2=e[0]+(h[0]-e[0])*frac,Z2=ie+(ih-ie)*frac;
   const swap=X1>X2;if(swap){[X1,X2]=[X2,X1];[Z1,Z2]=[Z2,Z1]}
   const dx=(Z2-Z1)/Math.max(.001,X2-X1), left=Math.max(0,Math.ceil(X1-.5)),right=Math.min(width-1,Math.floor(X2-.5));
   let zz=Z1+(left+.5-X1)*dx,idx=yy*width+left;
   if(sh){
    const l=sh[0].map((v,i)=>v+(sh[2][i]-v)*p), a=sh[lower?1:0], b=sh[lower?2:1], rt=a.map((v,i)=>v+(b[i]-v)*frac);
    const f=swap?rt:l,g=swap?l:rt, inv=1/Math.max(.001,X2-X1), start=(left+.5-X1)*inv;
    let r0=f[0]+(g[0]-f[0])*start,g0=f[1]+(g[1]-f[1])*start,b0=f[2]+(g[2]-f[2])*start;
    const dr=(g[0]-f[0])*inv,dg=(g[1]-f[1])*inv,db=(g[2]-f[2])*inv;
    for(let xx=left;xx<=right;xx++,idx++,zz+=dx,r0+=dr,g0+=dg,b0+=db)if(zz>=depth[idx]){
     if(additive){
      const under=rgba[idx], blue=Math.min(255,((under>>>16)&255)+b0)|0,green=Math.min(255,((under>>>8)&255)+g0)|0,red=Math.min(255,(under&255)+r0)|0;
      rgba[idx]=(255<<24)|(blue<<16)|(green<<8)|red;
     }else{
      depth[idx]=zz;const n=grain?((xx*17+yy*13)&7)-3:0;
      rgba[idx]=(255<<24)|((b0+n)|0)<<16|((g0+n)|0)<<8|((r0+n)|0);
     }
    }
   }else for(let xx=left;xx<=right;xx++,idx++,zz+=dx)if(zz>=depth[idx]){depth[idx]=zz;rgba[idx]=grain&&((xx*17+yy*13)&7)<2?grainColor:color}
  }
 }

 function groundColor(x,z,y){
  const rnd=.5+.28*Math.sin(x*.39+z*.19)+.13*Math.cos(x*.74-z*.37), blend=.45+.3*Math.sin(z*.11+x*.15)+.25*Math.sin(x*.32-z*.27);
  const d=Math.min(pathDist(x,z,road),pathDist(x,z,branch),pathDist(x,z,dockTrail),pathDist(x,z,eastRoad));
  const station=Math.max(1-smooth(14,22,Math.hypot((x+1)*.85,z-24)),1-smooth(2,4,Math.abs(x-15))*(1-smooth(41,59,Math.abs(z-17))));
  const roadBlend=(1-smooth(1.15,3.8,d))*.84;
  const yD=Math.max(0,height(x,z)-height(x-.55,z+.44));
  const warm=Math.max(0,1-Math.min(Math.hypot(x+1,z-36),Math.hypot(x+8,z-26),Math.hypot(x+15,z-4),Math.hypot(x-.5,z+60))/7);
  const fac=.80+rnd*.26+yD*.19+warm*.10;
  const base=[42-blend*18,54-blend*16,48-blend*8];
  return base.map((v,i)=>{const a=v*(1-station*.71)+[114,115,98][i]*station*.71;return (a*(1-roadBlend)+[155,148,121][i]*roadBlend)*fac+warm*[24,12,2][i]});
 }
 function tile(i,j){
  const k=i+','+j;if(terrain.has(k))return terrain.get(k);
  const x=i*2,z=j*2;
  const a=[x,height(x,z),z],b=[x+2,height(x+2,z),z],c=[x+2,height(x+2,z+2),z+2],d=[x,height(x,z+2),z+2];
  const rgb=groundColor(x+1,z+1,a[1]),ca=groundColor(a[0],a[2],a[1]),cb=groundColor(b[0],b[2],b[1]),cc=groundColor(c[0],c[2],c[1]),cd=groundColor(d[0],d[2],d[1]);
  const ts=[[a,d,b,...rgb,true,0,false,[ca,cd,cb]],[b,d,c,...rgb,true,0,false,[cb,cd,cc]]];
  terrain.set(k,ts);return ts
 }
 function render(scene,camera){
  const ms=performance.now();if(ms-lastTick<31)return;lastTick=ms;frame++;
  if(active!==scene){
    active=scene;staticReady=false;chunks.clear();mover=[];signs=[];lamps=[];
   }
   if(!staticReady)init(scene);
  scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);camP.copy(camera.position);
  right.setFromMatrixColumn(camera.matrixWorld,0);up.setFromMatrixColumn(camera.matrixWorld,1);front.setFromMatrixColumn(camera.matrixWorld,2).negate();
  focal=cy/Math.tan(camera.fov*Math.PI/360);
  posX=camP.x+front.x*13;posZ=camP.z+front.z*13;
  vp=[];
  const xx=Math.floor(posX/2),zz=Math.floor(posZ/2);
  if(!scene.userData.train)for(let i=xx-28;i<=xx+28;i++)for(let j=zz-37;j<=zz+37;j++){
   const dx=i*2-camP.x,dz=j*2-camP.z,d=dx*front.x+dz*front.z;
   if(d< -10||d>77||Math.abs(dx*right.x+dz*right.z)>Math.max(15,d*1.17))continue;
   for(const t of tile(i,j))submit(t)
  }
  if(!scene.userData.train)for(const t of riverFaces)if(Math.abs(t[0][2]-posZ)<72)submit(t);
  const xc=Math.floor(posX/9),zc=Math.floor(posZ/9);
  for(let i=xc-7;i<=xc+7;i++)for(let j=zc-8;j<=zc+8;j++){
    const dx=i*9+4.5-camP.x,dz=j*9+4.5-camP.z,d=dx*front.x+dz*front.z;
    if(d< -11||d>80||Math.abs(dx*right.x+dz*right.z)>Math.max(14,d*1.11))continue;
    for(const obj of chunks.get(i+','+j)??[]){
     if(!obj.owner.visible)continue;
     const x=obj.x-camP.x,z=obj.z-camP.z,d=x*front.x+z*front.z;
     if(!scene.userData.train&&(d< -4||d>76||obj.grass&&d>26||Math.abs(x*right.x+z*right.z)>Math.max(7,d*1.1)))continue;
     for(const t of obj.fs)submit(t);
    }
  }
  moving:for(const o of mover){
   for(let p=o;p;p=p.parent)if(!p.visible)continue moving;
   for(const t of faceList(o,o.matrixWorld,o.material.color))submit(t);
  }
  // Dynamic geometry such as pickups is rendered from its current transform.
  for(const o of scene.children)if(o.isMesh&&o.visible&&!o.userData.skipSoftware&&(o.geometry.type==='TorusGeometry'||o.geometry.type==='OctahedronGeometry'||o.userData.pickup)){
   const dx=o.position.x-camP.x,dz=o.position.z-camP.z;
   if(dx*dx+dz*dz<2400)for(const t of faceList(o,o.matrixWorld,o.material.color))submit(t)
  }
  rgba.set(background);depth.fill(0);
  vp.sort((a,b)=>a[0]-b[0]);
  for(const t of vp)if(!t[10])fillTriangle(t);
  for(const t of vp)if(t[10])fillTriangle(t);
  ctx.putImageData(raster,0,0);
  for(const o of signs){
   const {x,y,z}=o.position,w=o.geometry.parameters.width*.5,h=o.geometry.parameters.height*.5;
   const u=Math.cos(o.rotation.y),v=Math.sin(o.rotation.y);
   if((camP.z-z)*u+(camP.x-x)*v<=0)continue;
   const p=project([x,y,z]),a=project([x-w*u,y+h,z+w*v]),b=project([x+w*u,y+h,z-w*v]),c=project([x-w*u,y-h,z+w*v]);
   if(!p||!a||!b||!c||p[2]>53)continue;
   const ix=Math.round(p[0]),iy=Math.round(p[1]);if(ix<0||ix>=width||iy<0||iy>=heightPx||depth[iy*width+ix]>1/p[2]+.0015)continue;
   ctx.save();ctx.transform((b[0]-a[0])/512,(b[1]-a[1])/512,(c[0]-a[0])/92,(c[1]-a[1])/92,a[0],a[1]);ctx.drawImage(o.material.map.image,0,0,512,92);ctx.restore();
  }
  // Only an emitter with a visible surface can paint a soft halo.
  const emitted=new Set();
  for(const [d,a,b,c,r,g,bl,,glow] of vp){
    if(!glow||d>40||r<150||g<95)continue;
    const x=(a[0]+b[0]+c[0])/3,y=(a[1]+b[1]+c[1])/3,ix=Math.round(x),iy=Math.round(y),k=(ix>>3)+','+(iy>>3);
    if(ix<0||ix>=width||iy<0||iy>=heightPx||depth[iy*width+ix]>1/d+.003||emitted.has(k))continue;
    emitted.add(k);const sz=Math.max(3,Math.min(24,focal/d*.30));
    const grad=ctx.createRadialGradient(x,y,0,x,y,sz);grad.addColorStop(0,'rgba(249,183,105,.24)');grad.addColorStop(1,'rgba(249,183,105,0)');
    ctx.fillStyle=grad;ctx.fillRect(x-sz,y-sz,sz*2,sz*2);
  }
 }
 return {domElement:view,shadowMap:{},isSoftware:true,setPixelRatio(r){ratio=Math.min(.86,r)},setSize,render};
}
