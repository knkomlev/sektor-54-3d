import * as T from 'three';
import {height, seeded} from './land.js';
export const post={x:49,z:-54,w:7.8,d:6.4};
export const postMarkers=[
 {id:'postNote',x:44.9,z:-47.7,name:'Журнал дорожного поста',map:'Шлагбаум',kind:'ВОСТОЧНЫЙ БЕРЕГ · ДОРОЖНЫЙ ПОСТ'},
 {id:'postSignal',x:49,z:-53.9,name:'Резервная рация',map:'Дорожный пост',kind:'ДОРОЖНЫЙ ПОСТ · КАНАЛ 54'}
];
export const insidePost=(x,z)=>Math.abs(x-post.x)<post.w/2-.16&&Math.abs(z-post.z)<post.d/2+.18;
export function postState(s){
 if(s.postSignal)return 'sent';
 if(!s.choice)return 'no-signal';
 if(!s.postNote)return 'no-note';
 return 'ready';
}
export function sendPostSignal(s){
 return postState(s)==='ready'?{...s,postSignal:true}:s;
}
export function makePost(scene,m){
 const {x,z,w,d}=post,y=height(x,z),front=z+d/2,back=z-d/2, r=seeded(54954);
 const {box,beam,barrier,roof,group,add}=m;const plaster='#a69d75', frame='#526b63', teal='#357779', warm='#fbc785';
 box(x,y+.13,z,w,.25,d,'#626968','conc');
 box(x,y+1.62,back,w,3.24,.23,plaster,'brk');barrier(x,back,w,.28);
 for(const side of [-1,1]){
  const a=x+side*w/2;
  box(a,y+1.62,z,.23,3.24,d,plaster,'brk');barrier(a,z,.26,d);
  box(a,y+.68,z+1.07,.26,.23,1.56,'#665c4d','enamel');
 }
 for(const side of [-1,1]){
  const a=x+side*2.52;
  box(a,y+1.61,front,2.77,3.22,.25,plaster,'brk');
  barrier(a,front,2.77,.25);
  box(x+side*1.10,y+1.17,front+.16,.17,2.25,.25,frame,'enamel');
  box(a,y+1.94,front+.145,1.48,1.33,.16,frame,'enamel');
  box(a,y+1.94,front+.237,1.23,1.10,.04,side>0?'#facd83':'#6f8985',side>0?'glow':'enamel');
  box(a,y+1.94,front+.274,.084,1.19,.065,frame,'enamel');
  box(a,y+1.97,front+.274,1.31,.074,.065,frame,'enamel');
  box(a,y+1.27,front+.223,1.58,.13,.43,'#a4a698','conc');
 }
 box(x,y+2.75,front,2.38,.86,.27,plaster,'brk');
 group('post-roof',()=>roof(x,y+3.26,z,8.52,7.06,1.00,'#4e6570'));
 for(let i=0;i<13;i++)box(x+(i-6)*.61,y+.16,front+1.09,.587,.19,1.95,i%3?'#5c6e6c':'#466364','wet');
 // Desktop radio inside, source of the second exchange. Stool stays out of the doorway.
 box(x,y+.61,z-1.44,2.33,.96,.93,'#765c4d');
 barrier(x,z-1.44,2.33,.91);
 box(x,y+1.19,z-1.42,1.03,.32,.50,teal,'enamel');
 box(x+.16,y+1.23,z-1.147,.65,.14,.025,'#c7ce88','glow');
 box(x-.39,y+1.24,z-1.12,.074,.09,.04,'#353f3c','metal');
 beam([x-.40,y+1.34,z-1.37],[x-.58,y+2.13,z-1.45],.04,'#babea5');
 box(x-1.78,y+.49,z-.90,.56,.67,.56,'#836c53','wet');barrier(x-1.78,z-.90,.56,.56);
 box(x+.2,y+2.80,z+.11,.52,.09,.36,warm,'glow');
 box(x+2.9,y+3.55,z-2.4,.08,1.4,.08,'#6d746c','metal');
 box(x+2.9,y+4.28,z-2.4,.16,.08,.16,'#ff5a42','glow');
 const lamp=new T.PointLight('#ffbb78',31,8,2);lamp.position.set(x+.2,y+2.64,z+.11);scene.add(lamp);
 const pane=new T.PointLight('#ffba74',18,7,2);pane.position.set(x+2.52,y+1.98,front+.74);scene.add(pane);
 // Bent barrier, striped plank, desk and a weathered direction sign.
 const bx=44.5,bz=-48.9,by=height(bx,bz);
 box(bx,by+.61,bz,.21,1.22,.23,'#4d6c6d','enamel');barrier(bx,bz,.28,.28);
 for(let i=0;i<10;i++)box(bx+(i-3)*.255,by+.94+i*.038,bz+.105,.266,.15,.115,i%2?'#e1c89d':'#9f654f','enamel',0,0,.135);
 box(bx-.14,by+.30,bz+1.00,.82,.59,.56,'#7f6955');barrier(bx-.14,bz+1.0,.67,.47);
 box(bx-.14,by+.64,bz+1.10,.33,.06,.22,'#ecd397','matte',.27);
 const sx=46.56,sz=-43.7,sy=height(sx,sz);
 box(sx,sy+1.24,sz,.17,2.48,.20,'#436063','enamel');barrier(sx,sz,.24,.24);
 box(sx,sy+2.25,sz+.07,2.39,.51,.19,'#244f62','enamel');
 const sign=document.createElement('canvas');sign.width=512;sign.height=92;
 const ctx=sign.getContext('2d');ctx.fillStyle='#234d60';ctx.fillRect(0,0,512,92);ctx.fillStyle='#e6d9a8';ctx.textAlign='center';ctx.font='bold 54px sans-serif';ctx.fillText('КЕМЕРОВО',256,65);
 const plate=new T.CanvasTexture(sign);plate.colorSpace=T.SRGBColorSpace;
 const face=new T.Mesh(new T.PlaneGeometry(2.28,.455),new T.MeshStandardMaterial({map:plate,roughness:.7}));
 face.position.set(sx,sy+2.26,sz+.177);face.userData.signText='КЕМЕРОВО';scene.add(face);
 for(let i=0;i<19;i++){const u=45+r()*8,v=-47+r()*6;add('stone','wet',u,height(u,v)+.041,v,.3+r()*.7,.042,.3+r()*.4,i%3?'#576d6d':'#8c8268',r()*6.28)}
}
