export function createAudio(){
 let ctx=null, master=null, enabled=true, started=false;
 const zones={platform:null,forest:null,river:null,post:null};
 let hiss=null, drone=null, currentZone='platform';

 function noiseBuffer(seconds=2){
  const buffer=ctx.createBuffer(1,ctx.sampleRate*seconds,ctx.sampleRate);
  const data=buffer.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
  return buffer;
 }

 function loopNoise(filterFreq,gainValue,type='lowpass'){
  const src=ctx.createBufferSource();
  src.buffer=noiseBuffer(2.4);
  src.loop=true;
  const filter=ctx.createBiquadFilter();
  filter.type=type;
  filter.frequency.value=filterFreq;
  const gain=ctx.createGain();
  gain.gain.value=0;
  src.connect(filter).connect(gain).connect(master);
  src.start();
  return {src,filter,gain,set(v){gain.gain.setTargetAtTime(v,ctx.currentTime,.4)}};
 }

 async function unlock(){
  if(started)return;
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)return;
  ctx=new AC();
  master=ctx.createGain();
  master.gain.value=enabled?.22:0;
  master.connect(ctx.destination);
  zones.platform=loopNoise(420,.05);
  zones.forest=loopNoise(900,.0,'bandpass');
  zones.river=loopNoise(280,.0);
  zones.post=loopNoise(360,.0);
  hiss=loopNoise(1800,.012,'highpass');
  const osc=ctx.createOscillator();
  osc.type='sine';
  osc.frequency.value=54;
  drone=ctx.createGain();
  drone.gain.value=0;
  osc.connect(drone).connect(master);
  osc.start();
  started=true;
  if(ctx.state==='suspended')await ctx.resume();
 }

 function tone(freq,dur=.12,type='sine',vol=.08,slide=0){
  if(!started||!enabled)return;
  const t=ctx.currentTime;
  const osc=ctx.createOscillator();
  const g=ctx.createGain();
  osc.type=type;
  osc.frequency.setValueAtTime(freq,t);
  if(slide)osc.frequency.exponentialRampToValueAtTime(Math.max(40,freq+slide),t+dur);
  g.gain.setValueAtTime(vol,t);
  g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  osc.connect(g).connect(master);
  osc.start(t);osc.stop(t+dur+.02);
 }

 function click(vol=.05){
  if(!started||!enabled)return;
  const t=ctx.currentTime;
  const src=ctx.createBufferSource();
  src.buffer=noiseBuffer(.05);
  const f=ctx.createBiquadFilter();
  f.type='highpass';f.frequency.value=1200;
  const g=ctx.createGain();
  g.gain.setValueAtTime(vol,t);
  g.gain.exponentialRampToValueAtTime(.0008,t+.05);
  src.connect(f).connect(g).connect(master);
  src.start(t);src.stop(t+.06);
 }

 return {
  unlock,
  get enabled(){return enabled},
  setEnabled(on){
   enabled=on;
   if(master)master.gain.setTargetAtTime(on?.22:0,ctx.currentTime,.08);
  },
  setZone(zone){
   if(!started)return;
   currentZone=zone;
   const map={platform:.055,forest:.04,river:.05,post:.035};
   for(const [name,node] of Object.entries(zones))node?.set(name===zone?map[name]:0);
  },
  setHiss(amount){
   if(hiss)hiss.set(.008+amount*.05);
  },
  setDrone(amount){
   if(drone)drone.gain.setTargetAtTime(amount*.04,ctx.currentTime,.5);
  },
  foot(surface,running){
   if(!started||!enabled)return;
   const table={platform:[180,.045],bridge:[140,.05],forest:[90,.035],gravel:[120,.04]};
   const [f,v]=table[surface]||table.gravel;
   tone(f+(running?30:0),.07,'triangle',v*(running?1.15:1),-40);
   click(v*.5);
  },
  flash(){click(.07);tone(880,.05,'square',.03)},
  ui(){tone(420,.08,'sine',.04)},
  pickup(){tone(620,.16,'sine',.06,80);tone(930,.2,'triangle',.03)},
  radioTick(){tone(240,.04,'square',.025)},
  locked(){tone(540,.22,'sine',.05);tone(810,.28,'triangle',.03)},
  horn(){tone(110,.7,'sawtooth',.05,-20);tone(164,.7,'sine',.03)},
  echo(){tone(70,.5,'sine',.05);click(.04)},
 };
}
