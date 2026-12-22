import * as T from 'three';
import {height, seeded} from './land.js';

export function platform(scene,m){
 const {box,beam,add,group}=m, r=seeded(54901), h=height(-12,23);
 const tc=['#265e63','#397c78','#4c8c84','#4f9090','#27646e'];
 const amber='#fbc37a', warm='#995139', white='#e6caaa';
 const light=(x,y,z,colour,intensity,radius)=>{const a=new T.PointLight(colour,intensity,radius,2);a.position.set(x,y,z);scene.add(a)};
 group('platform-props',()=>{
   // Glazed sill, flaking teal enamel and mineral trails below the plaster.
   for(const u of [-17,-14.48,-11.96,-9.44,-6.92]){
    for(const side of [-1,1]){
     box(u+side*.61,h+2.42,26.268,.09,1.67,.053,tc[1],'enamel');
     for(let q=0;q<7;q++)box(u+side*.61+.03*(r()-.5),h+1.67+r()*1.50,26.300,.025+r()*.027,.049+r()*.19,.007,q%3?'#835b47':'#b99f84');
    }
    box(u,h+1.67,26.30,1.27,.09,.16,tc[0],'enamel');
    for(let i=0;i<7;i++){
     const x=u+(r()-.5)*1.45,y=h+1.44-r()*.51;
     box(x,y,26.042,.016+r()*.045,.045+r()*.24,.006,i%3?'#b29d83':'#626c59');
    }
   }
   for(const x of [-4,3.5,10.7]){
    const z=26.83;
    box(x,.24,z,.34,.48,.32,'#455152','conc');
    box(x,2.48,z,.24,.14,.26,tc[2],'enamel');
    beam([x,2.17,z],[x,2.80,z+1.2],.085,tc[1],'enamel');
    beam([x,2.17,z],[x,2.80,z-1.0],.085,tc[1],'enamel');
    for(let i=0;i<10;i++){
     const y=.53+r()*1.55;
     box(x+(r()-.5)*.13,y,z+.092,.027+r()*.027,.038+r()*.14,.007,i%2?warm:white);
    }
    box(x+.50,2.77,z+.66,.60,.14,.23,tc[0],'enamel');box(x+.5,2.69,z+.66,.55,.026,.18,amber,'glow');
    light(x+.5,2.59,z+.70,'#ffb366',24,7.6);
   }
   // Scored tiles, repaired seams, and shallow rain patches under the lamps.
   for(let i=0;i<21;i++)for(let row=0;row<4;row++){
    const u=-17.88+i*.633,v=27.17+row*.68;
    box(u,h+.305,v,.609,.056,.645,['#425968','#4b696d','#5f7777','#526f73','#647778'][Math.floor(r()*5)],'wet');
    if(r()>.66)box(u+.04,h+.336,v-.01,.45,.006,.019,'#324851','matte',r()*1.8);
   }
   for(let i=0;i<18;i++){
    const u=-15.82+i*1.63,v=30.56+(r()-.5)*1.16;
    add('sheen','sheen',u,Math.max(h+.337,.174,height(u,v)+.048)+i*.0004,v,.37+r()*.64,1,.48+r()*.53,i%3?'#25445c':'#455f75',r()*6.28);
   }
   for(const [x,z,c] of [[-16.98,28.25,'#b85c24'],[-14.43,28.78,'#aa582c'],[-9.35,28.39,'#b16535'],[-6.93,29.03,'#a85b23'],[-3.4,29.1,'#c27a37'],[3.95,29.1,'#ae5727'],[11.2,29.08,'#a24c1d']]){
    for(let j=0;j<4;j++)add('sheen','sheen',x+(r()-.5)*.11,(x<-5.1?h+.341:.166)+j*.003,z+j*.44,.34-j*.04,1,.71-j*.095,c,.13*(r()-.5));
   }
   // Contrasting detail colour, not merely a post-processing tint.
   for(const z of [14.5,22.3]){
    const y=height(15,z);
    box(16.465,y+1.73,z,.078,1.52,1.55,'#8e483d','enamel');
    box(16.514,y+2.39,z,.026,.072,1.46,'#cc8c67','enamel');
    box(16.522,y+1.55,z+.44,.037,.31,.06,'#d1a183','metal');
    for(let j=0;j<14;j++)box(16.535,y+.91+r()*.32,z-3+r()*6,.02,.10+r()*.24,.035+r()*.12,r()>.4?'#6a433b':'#aa7e5d');
   }
 });
}
