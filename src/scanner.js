export function scanSignal(px,pz,heading,targets){
 let best=null;
 for(const t of targets){
  const dx=t.x-px, dz=t.z-pz, dist=Math.hypot(dx,dz);
  if(!best||dist<best.dist)best={...t,dist,dx,dz};
 }
 if(!best)return {strength:0,bearing:0,label:'Эфир пуст',target:null};
 const strength=Math.max(0,Math.min(1,1-best.dist/28));
 const world=Math.atan2(-best.dx,-best.dz);
 let bearing=world-heading;
 while(bearing>Math.PI)bearing-=Math.PI*2;
 while(bearing<-Math.PI)bearing+=Math.PI*2;
 const label=strength>.72?'Сильный след':strength>.38?'Слабый след':strength>.12?'Далёкий фон':'Эфир пуст';
 return {strength,bearing,label,target:best,dist:best.dist};
}

export function tuneLock(freq,target=54,window=.12){
 const delta=Math.abs(freq-target);
 return {delta,locked:delta<=window,clarity:Math.max(0,1-delta/1.6)};
}
