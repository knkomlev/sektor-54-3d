import * as T from 'three';
import {height, seeded, road, branch, pathDist, riverX} from './land.js';

// Real scenery occupying world-space, built around three contrasting pools of colour.
export function details(scene,m){
 const {box,add,beam,barrier,group}=m, r=seeded(9981);
 const light=(x,y,z,colour,intensity,radius)=>{const a=new T.PointLight(colour,intensity,radius,2);a.position.set(x,y,z);scene.add(a)};
 // Platform facade: deep frames, brick courses, weathered enamel and reflected light.
 const stationX=-12,stationZ=23,h0=height(stationX,stationZ),face=stationZ+3.015;
 const brick=['#a96851','#aa6e56','#b97558','#9d5a48','#c18969','#a66e59'];
 for(let row=0;row<12;row++)for(let i=0;i<27;i++){
  const u=-18.05+i*.46+(row%2)*.22, v=h0+.77+row*.276;
  const windows=[-17,-14.48,-11.96,-9.44,-6.92];
  if(u> -5.84||(v>h0+1.50&&v<h0+3.43&&windows.some(w=>Math.abs(u-w)<.76)))continue;
  if((i+row)%4===0)box(u,v,face,.427,.248,.041,brick[(i+2*row+Math.floor(r()*5))%brick.length],'brk');
 }
 for(const u of [-18.14,-5.84]){
  box(u,h0+2.35,face+.15,.25,3.54,.21,'#b4a98b','conc');
  for(let n=0;n<6;n++)box(u,h0+.89+n*.55,face+.20,.39,.19,.27,'#c4b799','conc');
 }
 for(const u of [-17,-14.48,-9.44,-6.92]){
  for(const z of [-1,1])box(u+z*.70,h0+2.42,face+.251,.10,1.58,.075,'#686d60','metal');
  light(u,h0+2.08,face+.71,'#ffb56a',15,5.3);
 }
 for(let i=0;i<14;i++){
  const u=-18+.86*i;
  box(u,h0+.23,face+.89,.84,.12,1.25,i%3?'#7b827a':'#929488','conc');
  if(i<11)box(u,h0+.18,face+1.95,.83,.09,.75,'#657775','conc');
 }
 // Warm and cool material highlights on the platform.
 for(let i=0;i<22;i++){
  const u=-18+r()*14,v=28.1+r()*4,sh=height(u,v)+.022;
  add('stone','metal',u,sh,v,.48+r()*1.1,.022,.28+r()*.52,i%3?'#4e6461':'#777760',r()*6.28);
 }
 // Carriage bay. Amber glazing, catenary, buffer stops and wet freight concrete.
 for(let k=0;k<8;k++){
  const z=34.7+k*1.62, y=height(13.15,z);
  box(13.15,y+.055,z,3.8,.11,1.56,k%3?'#596a67':'#75817a','conc');
  for(const x of [11.53,14.77])box(x,y+.122,z,.06,.025,1.52,'#a99666');
 }
 for(const z of [34,43]){
  for(const x of [12,18.40]){
   const y=height(x,z);box(x,y+.25,z,.58,.5,.56,'#665e56','conc');
   box(x,y+2.55,z,.16,5.1,.19,'#344e4c','metal');
   barrier(x,z,.38,.38);
  }
  box(15.2,5.04,z,6.7,.19,.19,'#476360','metal');
  beam([12.1,4.27,z],[13.07,5.06,z],.085,'#76827a');
  beam([18.31,4.27,z],[17.31,5.06,z],.085,'#76827a');
  box(14.98,4.45,z,.30,.15,.26,'#d7ad71','glow');light(15,4.38,z,'#ffaa64',27,10);
 }
 for(const x of [14.14,15.82])beam([x,4.62,29],[x,4.62,51],.037,'#6e7462');
 // Old semaphore with an illuminated target and a real note at its base.
 const sx=9.6,sz=31.5,sy=height(sx,sz);
 box(sx,sy+.17,sz,1.26,.34,1.06,'#7c8073','conc');
 box(sx,sy+2,sz,.17,3.8,.21,'#858374','metal');barrier(sx,sz,.40,.39);
 for(let i=0;i<5;i++)box(sx,sy+.64+i*.55,sz,.181,.22,.22,'#697d6d','metal');
 box(sx,sy+3.46,sz+.16,.48,.91,.23,'#263833','metal');
 for(let i=0;i<3;i++)add('cyl',i!==1?'glow':'matte',sx,sy+3.19+i*.25,sz+.31,.19,.11,.19,i!==1?'#ff242b':'#433432',0,Math.PI/2);
 box(sx+.66,sy+.45,sz+.4,.67,.67,.46,'#526853','metal');
 box(sx+.66,sy+.819,sz+.44,.39,.042,.28,'#ddc69a','matte',.16);
 light(sx,sy+3.32,sz+.52,'#ff2a19',11,5);
 // Eastern landing: weathered ferry shelter, mooring posts, broken timber ramp.
 const x=43.0,z=-31.8,y=height(x,z);
 for(let i=0;i<10;i++)box(x+(i-4.5)*.49,y+.11,z,.465,.17,3.4,i%3?'#766752':'#8c7961');
 for(const a of [-2.15,2.15])for(const b of [-1.52,1.52]){box(x+a,y+1.23,z+b,.18,2.62,.18,'#5c5443');barrier(x+a,z+b,.29,.29)}
 for(let i=0;i<7;i++)box(x-2.11+i*.70,y+2.63,z,.68,.13,3.51,i%3?'#71675b':'#986c53','metal',0,0,.045);
 for(let i=0;i<6;i++)box(x-1.81+i*.72,y+1.22,z-1.5,.65,1.79,.084,i%2?'#7a6951':'#5f6150');
 barrier(x,z-1.5,4.55,.18);
 box(x-.84,y+.42,z-.86,.68,.64,.64,'#795b43');box(x-.84,y+.75,z-.84,.46,.045,.36,'#cb7752','metal',.12);
 box(x+1.64,y+2.29,z+.84,.23,.38,.23,'#6d6c55','metal');box(x+1.64,y+2.23,z+.972,.14,.21,.03,'#f8bc74','glow');
 light(x+1.64,y+2.20,z+1.12,'#ffc177',32,9);
 for(let i=0;i<7;i++){const a=40.5-i*.55,b=-31.4+i*.22;box(a,height(a,b)+.16,b,.53,.15,1.22,'#77624e','matte',-.18)}
 // Shelter construction traces: struts, roof seam, hanging rope, reeds at the waterline.
 for(const a of [-2.06,2.06]){
  for(const b of [-1.46,1.46])beam([x+a,y+1.86,z+b],[x+a*.74,y+2.45,z+b],.10,'#917955','matte');
 }
 for(let i=0;i<6;i++)box(x-1.77+i*.70,y+2.756,z,.031,.040,3.52,'#413e34','metal',0,0,.045);
 for(let i=0;i<6;i++){
   const t=i*.95, a=x+1.23,b=z+.86, h=y+.87;
   beam([a+.19*Math.cos(t),h+.20*Math.sin(t),b],[a+.19*Math.cos(t+.95),h+.20*Math.sin(t+.95),b],.058,'#b69a64','matte');
 }
 for(let i=0;i<76;i++){
  const zz=-38+r()*12,xx=riverX(zz)+5.5+r()*1.85,yy=height(xx,zz);
  if(yy<-.56)continue;
  const size=.33+r()*.68;
  add('tuft','grass',xx,yy,zz,.89,size,.60,i%3?'#8f9664':'#68795b',r()*6.28);
 }
 // Warm patches on the ground, encoded as geometry so both renderers see them.
 for(const [a,b,d] of [[-.1,36,2.5],[10.23,31.8,1.2],[15.1,35.6,2.2],[44.5,-30.5,1.9],[-14.5,4,1.75]]){
   for(let i=0;i<24;i++){
    const t=r()*Math.PI*2,l=Math.sqrt(r())*d,u=a+Math.cos(t)*l,v=b+Math.sin(t)*l;
    if(pathDist(u,v,road)>5&&Math.abs(u-a)>d*.78)continue;
    add('stone','matte',u,height(u,v)+.023,v,.11+r()*.24,.046,.09+r()*.13,i%4?'#a49368':'#ac8658',t);
   }
 }
 // Fallen trunks, fern rosettes and edge stones. Positioned clear of paths and objectives.
 for(let i=0;i<100;i++){
   const a=-18+r()*46,b=-60+r()*71;
   if(pathDist(a,b,road)<3.15||pathDist(a,b,branch)<3.4||Math.abs(a-riverX(b))<9||Math.hypot(a+14,b-7)<5||Math.hypot(a+4,b+65)<8)continue;
   const y=height(a,b), angle=r()*6.28, len=1.1+r()*1.8;
   if(i%4===0){
    beam([a,y+.25,b],[a+Math.cos(angle)*len,height(a+Math.cos(angle)*len,b+Math.sin(angle)*len)+.22,b+Math.sin(angle)*len],.31,'#645744','matte');
    for(let k=0;k<3;k++)add('stone','matte',a+Math.cos(angle)*len*k/3,y+.24,b+Math.sin(angle)*len*k/3,.49,.21,.34,'#6b7650',angle);
   }else{
    group('fern',()=>{for(let k=0;k<6;k++){const t=angle+k*1.05;add('tuft','grass',a+.2*Math.cos(t),y,b+.2*Math.sin(t),.66,.47+r()*.24,.69,i%3?'#788e58':'#586f59',t,.07,.30)}});
   }
 }
}
