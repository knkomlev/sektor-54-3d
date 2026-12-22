import {entrance,gates,cabinViews,insideTarget,railClear,room,trainGoal,branchEcho} from './rail.js';
import {railway,stations} from './expedition.js';
import {interior,trainOutside} from './coach.js';
import {sunrise,lightPool,timeGates,verge} from './skyline.js';
import * as T from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {landscape,models,height,riverX,rnd,clamp,smooth,lerp,road,branch,eastRoad,dockTrail} from './land.js';
import {createPlaces,places,floor,isWalkable} from './places.js';
import {makePost,insidePost,postState,sendPostSignal} from './post.js';
import {frontier,views} from './frontier.js';
import {platform} from './platform.js';
import {details} from './detail.js';
import {softwareRenderer} from './paint.js';
import {createTraveler, addLampGlow} from './character.js';
import {createAtmosphere,createEchoes,districtName,surfaceAt,zoneAt} from './atmosphere.js';
import {createAudio} from './audio.js';
import {scanSignal,tuneLock} from './scanner.js';
import {defaults,readSave,writeSave,hasProgress} from './save.js';
import {dressStation} from './dressing.js';
import {addHorizon} from './horizon.js';
import {setLoadProgress, hideLoader, nextFrame} from './loader.js';
import {makeSurfaceMapsAsync, makePlatformMapsAsync} from './textures.js';

const $=id=>document.getElementById(id);
const viewName=new URLSearchParams(location.search).get('view');
const interiors=Object.hasOwn(cabinViews,viewName)?cabinViews[viewName]:null;
const preview=interiors?{...entrance,button:interiors.button,flags:{car:{...interiors},tape:viewName==='cab'}}:viewName==='train'?{x:10.1,z:37.5,yaw:-Math.PI/2,button:'К вагону № 7'}:Object.hasOwn(views,viewName)?views[viewName]:null;

const mobileView=()=>matchMedia('(pointer:coarse)').matches||innerWidth<700;

export async function boot(){
 setLoadProgress(12,'Лампа прогрева');
 await nextFrame();
 let renderer, composer=null, software=false;
 try{
  if(!$('view').getContext('webgl2',{antialias:!mobileView(),powerPreference:'high-performance',alpha:true}))throw new Error('Нет WebGL 2');
  renderer=new T.WebGLRenderer({canvas:$('view'),antialias:!mobileView(),powerPreference:'high-performance'});
  if(!renderer.getContext())throw new Error('WebGL недоступен');
 }catch{
  renderer=softwareRenderer($('view'));
  software=true;
  const note=document.createElement('span');
  note.className='graphics-note';
  note.textContent='Упрощённая графика';
  $('world').append(note);
 }
 if(!software){
  setLoadProgress(28,'Катушки текстур');
  const kinds=['ground','brick','concrete','wet','wood','enamel'];
  for(let i=0;i<kinds.length;i++){
   setLoadProgress(28+i*4,'Катушки текстур');
   await makeSurfaceMapsAsync(kinds[i], nextFrame);
  }
  await makePlatformMapsAsync(nextFrame);
  await nextFrame();
 }
 if(renderer)await startWorld(renderer,composer,software);
}

async function startWorld(renderer,composer,software){
 const mobile=mobileView();
 renderer.outputColorSpace=T.SRGBColorSpace;
 renderer.toneMapping=T.ACESFilmicToneMapping;
 renderer.toneMappingExposure=mobile?1.31:1.36;
 if(renderer.shadowMap){renderer.shadowMap.enabled=!software;renderer.shadowMap.type=mobile?T.PCFShadowMap:T.PCFSoftShadowMap}
 let ratio=Math.min(window.devicePixelRatio||1, mobile?1.5:2);
 renderer.setPixelRatio(ratio);

 const scene=new T.Scene();
 scene.background=new T.Color('#0b0f14');
 scene.fog=new T.FogExp2('#1a242c',.017);

 const sky=sunrise(scene);

 const camera=new T.PerspectiveCamera(54,innerWidth/innerHeight,.12,280);
 const hemi=new T.HemisphereLight('#cbdeff','#ad7c60',2.2);scene.add(hemi);
 const sun=new T.DirectionalLight('#ffe4ba',1.6);scene.add(sun,sun.target);
 sun.castShadow=!software;sun.shadow.mapSize.set(mobile?512:1024,mobile?512:1024);
 Object.assign(sun.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:.5,far:140});
 sun.shadow.bias=-.00025;sun.shadow.normalBias=.03;

 setLoadProgress(52,'Сборка перрона');
 await nextFrame();
 const tex=landscape(scene), m=models(scene,tex);
 createPlaces(scene,m);details(scene,m);platform(scene,m);frontier(scene,m);makePost(scene,m);dressStation(scene,m);trainOutside(scene,m);if(!software)verge(m);m.flush();
 const horizon=addHorizon(scene);
 if(!software){
  for(const light of scene.children.filter(o=>o.isPointLight&&o.position.y>2.15&&o.intensity>=18)){
   addLampGlow(scene,light.position.x,light.position.y,light.position.z,light.position.y>4?1.2:.9);
  }
 }

 const portals=timeGates(scene,software);
 const illuminate=software?()=>{}:lightPool(scene,mobile?4:7);
 illuminate(8,38);
 const traveler=createTraveler(scene);
 let coach=null, pitch=0, high=false;
 const beacons=[], beaconLights=[];
 scene.traverse(o=>{if(o.userData.beacon)beacons.push(o);if(o.userData.beaconLight)beaconLights.push(o)});
 const air=createAtmosphere(scene);
 const echoes=createEchoes(scene);
 const audio=createAudio();

 if(!software&&!mobile){
  try{
   composer=new EffectComposer(renderer);
   composer.addPass(new RenderPass(scene,camera));
   const bloomScale=mobile?.5:1;
   const bloom=new UnrealBloomPass(new T.Vector2(innerWidth*bloomScale,innerHeight*bloomScale),mobile?.12:.18,.28,.92);
   composer.addPass(bloom);
   composer.addPass(new OutputPass());
   composer.setPixelRatio(ratio);
  }catch{composer=null}
 }

 let s=preview?{...defaults,x:preview.x,z:preview.z,...preview.flags}:readSave();
 let started=false,fullMap=false,dialog=false,radioOpen=false,near=null,zone='';
 let yaw=s.car?.yaw??preview?.yaw??-1.24,yawGoal=yaw,dist=5.7,distGoal=5.7,elapsed=0,flash=0,saveIn=0,dirty=false;
 let heading=yaw,stepMark=0,using=0,freq=52.4,radioKind='relay';
 const keys=new Set(), j={x:0,y:0,id:null};
 const vec=new T.Vector3(), cameraFocus=new T.Vector3(s.x,1.15,s.z-2.7);
 traveler.player.position.set(s.x,floor(s.x,s.z),s.z);

 const journalIds=places.map(p=>p.id);
 const discovered=id=>id==='radio'?Boolean(s.choice):Boolean(s[id]);
 const mapMarks=new Map();
 const cutaway=scene.children.filter(o=>o.userData.part==='relay-roof');
 const postRoof=scene.children.filter(o=>o.userData.part==='post-roof');

 const rings=places.map(a=>{
  const item=new T.Mesh(new T.TorusGeometry(.34,.03,6,24).rotateX(Math.PI/2),new T.MeshBasicMaterial({color:'#e89b3c',transparent:true,opacity:.55,toneMapped:false}));
  item.position.set(a.x,floor(a.x,a.z)+.09,a.z);item.userData.pickup=true;scene.add(item);
  const glow=new T.Mesh(new T.OctahedronGeometry(.13),new T.MeshBasicMaterial({color:'#66f0a5',toneMapped:false}));
  glow.position.set(a.x,floor(a.x,a.z)+1.35,a.z);glow.userData.pickup=true;scene.add(glow);
  return {item,glow,a};
 });

 const can=$('view'), stick=$('joystick');
 const save=()=>{if(s.car)s.car.yaw=yaw;writeSave(s,preview)};
 function changePlace(p,inside=false){
  if(dialog)closeEntry();
  if(fullMap)showMap(false);
  if(radioOpen)closeRadio();
  resetMovement();near=null;orbit=null;zone='';pitch=0;
  s.car=inside?{x:p.x,z:p.z,yaw:p.yaw}:null;
  if(!inside){
   s.x=p.x;s.z=p.z;traveler.player.position.set(p.x,floor(p.x,p.z),p.z);
   cameraFocus.copy(traveler.player.position);cameraFocus.y+=1.2;
  }
  yaw=yawGoal=heading=p.yaw??Math.PI/2;
  document.body.classList.toggle('aboard',inside);resize();save();updateObjective();
  $('view').focus({preventScroll:true});
 }
 const rail=railway({state:()=>s,entry:openEntry,close:closeEntry,travel:changePlace,tune:openRadio,save:()=>{save();updateObjective()},audio});
 $('leaveTrain').onclick=()=>changePlace(entrance);
 $('toStation').onclick=()=>changePlace(gates[0]);
 addEventListener('pagehide',save);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});

 function resize(){
  const w=innerWidth,h=innerHeight;
  camera.aspect=w/h;camera.fov=s.car?(w<630?86:74):w<630?61:54;camera.updateProjectionMatrix();
  renderer.setSize(w,h,false);
  composer?.setSize(w,h);
 }
 addEventListener('resize',resize);resize();

 const setText=(el,t)=>{if(el&&el.textContent!==t)el.textContent=t};
 function message(t){setText($('feedback'),t);flash=3.6}
 function resetMovement(){keys.clear();j.x=j.y=0;j.id=null;if(stick.querySelector('i'))stick.querySelector('i').style.transform=''}
 const playChrome=[$('world').querySelector('.hud'),$('mission'),$('scanner'),$('world').querySelector('.bottom'),stick,$('use'),$('touchActions')];
 function syncPanels(){
  const blocked=!started||fullMap||dialog||radioOpen;
  document.body.classList.toggle('panel-open',fullMap||dialog||radioOpen);
  for(const node of playChrome)if(node)node.inert=blocked;
 }
 const compact=matchMedia('(pointer:coarse),(max-width:650px)');
 function showObjective(open){$('objectiveToggle').setAttribute('aria-expanded',String(open));$('objectiveBody').hidden=!open}
 showObjective(!compact.matches);
 $('objectiveToggle').onclick=()=>showObjective($('objectiveBody').hidden);

 function showMap(on){
  if(on&&(!started||dialog||radioOpen))return;
  fullMap=on;$('mapbox').hidden=!on;$('mapKey').setAttribute('aria-expanded',String(on));
  syncPanels();resetMovement();
  if(on){
   $('mapTitle').textContent=s.car?room(s.car):'Окраина';
   $('leaveTrain').hidden=!s.car;$('toStation').hidden=!!s.car;
   $('railNote').textContent=s.car?'Тамбур → купе 6 → купе 7 → купе 8 → кабина. Точка на карте показывает выход.':'Световые кольца связывают перрон, лес, мост и пост. Вагон № 7 стоит на юге, у семафора.';
   showFinds();$('closeMap').focus()}else $('mapKey').focus();
 }
 function showFinds(){
  const n=journalIds.filter(discovered).length;
  setText($('findCount'),`Находки: ${n} / ${journalIds.length}`);
  const count=$('hudCount');
  if(count){
   const icon=count.querySelector('svg');
   count.replaceChildren();
   if(icon)count.append(icon);
   count.append(`${n}/${journalIds.length}`);
  }
  for(const [id,d] of mapMarks){
   d.dot.setAttribute('fill',discovered(id)?'#ffcd87':d.secret?'#78948e':'#c3d7c8');
   d.text.hidden=d.secret&&!discovered(id);
   d.text.style.display=d.text.hidden?'none':'';
   setText(d.li,discovered(id)?d.name:d.secret?'Неизвестная находка':d.name+' · не осмотрено');
   d.li.dataset.done=String(discovered(id));
  }
 }
 function openEntry(k,title,copy,buttons=[],art=''){
  $('journal').dataset.art=art;
  $('closeEntry').textContent=art?'Закрыть':'Продолжить путь';
  dialog=true;syncPanels();resetMovement();
  $('journal').hidden=false;$('entryKind').textContent=k;$('entryTitle').textContent=title;$('entryText').textContent=copy;
  $('entryActions').replaceChildren();
  for(const [text,fn] of buttons){const b=document.createElement('button');b.textContent=text;b.onclick=fn;$('entryActions').append(b)}
  $('closeEntry').focus();
 }
 function closeEntry(){dialog=false;$('journal').hidden=true;syncPanels();$('mapKey').focus()}

 function updateObjective(){
  let goal='Найди источник сигнала', lead='Пройди вдоль путей к старому ретранслятору. По дороге осмотри станцию.';
  if(s.battery){goal='Дойди до ретранслятора';lead='Лесная тропа уходит на север. Журнал на запасной платформе может помочь с настройкой.'}
  if(s.log&&!s.tuned){goal='Настрой 54-й канал';lead='Следуй по лесной дороге до вышки и войди в будку. Для пульта нужна батарея со станции.'}
  if(s.tuned){goal='Ответь на сигнал';lead='Кто-то вышел в эфир. Теперь реши, стоит ли называть своё имя.'}
  if(s.choice){goal=s.postNote?'Передай отметку на посту':'Найди дорожный пост';lead=s.postNote?'Войди в домик у шлагбаума и включи резервную рацию.':'Перейди Томь по мосту и сверни на север, к дорожному посту. Проверь журнал у шлагбаума.'}
  if(s.postSignal){goal='Кемерово услышало сигнал';lead='Дорожный пост оставил ориентир на будущее. Этот маршрут завершён; остальные находки доступны.'}
  if(s.car)[goal,lead]=trainGoal(s);
  else if(!s.trainEnd&&!s.tuned&&!s.battery){goal='Загляни в вагон № 7';lead='У янтарной двери на востоке нажми «Войти». Или исследуй станцию и ищи батарею у фасада.'}
  else if(s.trainEnd&&!s.battery){lead=branchEcho(s)+' Найди батарею у фасада станции.'}
  setText($('railStatus'),s.car?'Вагон № 7 · '+room(s.car):'Сектор 54');
  setText($('objective'),goal);setText($('lead'),lead);showFinds();
 }

 function currentLock(){return stations[radioKind]?tuneLock(freq,stations[radioKind][1],.04):tuneLock(freq)}
 function openRadio(kind){
  radioKind=kind;radioOpen=true;dialog=false;$('journal').hidden=true;
  freq=kind==='post'&&s.tuned?53.6:52.4;
  $('freqSlider').value=String(Math.round(freq*10));
  $('radioDesk').hidden=false;
  $('radioTitle').textContent=kind==='post'?'Резервная рация':'Пульт ретранслятора';
  $('radioCopy').textContent=kind==='post'?'Восточный пост слушает ту же частоту. Поймай 54.0 МГц и передай позывной.':'На шкале три привычных канала, но живой голос держится около 54.0 МГц.';
  if(stations[kind]){
   $('radioTitle').textContent=stations[kind][0];
   freq=kind==='lida'?53.6:kind==='duty'?54:53.4;
   $('freqSlider').value=String(Math.round(freq*10));
  }
  syncPanels();resetMovement();drawRadio();$('freqSlider').focus();
 }
 function closeRadio(){radioOpen=false;$('radioDesk').hidden=true;syncPanels();audio.setHiss(.1)}

 function transmit(){
  openEntry('54-Й КАНАЛ','Живой голос','«Станция Кемерово. Я вижу свет у вышки. Если ты там, ответь».'+(s.ferry?' Ты сверяешься со схемой с причала: отмеченная на ней дорога ведёт к этой станции.':''),[
   ['Ответить',()=>{s.choice='reply';save();updateObjective();audio.locked();openEntry('СВЯЗЬ УСТАНОВЛЕНА','Кто-то ответил','Ты называешься. После паузы голос отвечает: «Тогда я оставлю свет. Ищи нас за рекой».')}],
   ['Оставить запись',()=>{s.choice='record';save();updateObjective();audio.locked();openEntry('ЗАПИСЬ СОХРАНЕНА','Следующему путнику','Ты оставляешь запись с координатами вышки. У двери на стене висит карта: через мост и дальше на север есть дорожный пост.')}]
  ]);
 }

 function interact(){
  if(!near||dialog||fullMap||radioOpen||!started)return;
  using=.45;audio.ui();
  if(s.car||near.id==='train'||near.id==='gate'){rail.interact(near);return}
  switch(near.id){
   case 'battery':s.battery=true;save();audio.pickup();openEntry(near.kind,'Батарея для рации','В чемодане осталась рабочая батарея. Забираешь её с собой: без неё старый пульт не включится.');break;
   case 'signal':s.signal=true;save();audio.pickup();openEntry(near.kind,'Поезд не пришёл','«04:17. Семь раз дали зелёный. Состав так и не ответил. Если радио оживёт, спросите дежурного с другого берега».');break;
   case 'ferry':s.ferry=true;save();audio.pickup();openEntry(near.kind,'Ключ от парома','Под лампой лежит ключ с биркой «Кемерово» и клочок схемы. Паром унесло течением, но на схеме отмечен старый путь в обход. Ты отмечаешь находку на карте.');break;
   case 'log':s.log=true;save();audio.pickup();openEntry(near.kind,'Последняя запись','«04:17. Город пропал из эфира. Если нас будут искать, оставляем открытым 54-й канал».');break;
   case 'look':s.look=true;save();openEntry(near.kind,'Огни на другом берегу','Мост цел. Вдали за долиной всё ещё горят несколько окон. Отсюда лучше видно вышку: она севернее, на западном берегу.');break;
   case 'postNote':if(!s.postNote){s.postNote=true;save()}audio.pickup();openEntry(near.kind,'Отметка в журнале','«Если эфир оборвётся, ищите резервную рацию в домике. Скажите: Восточный пост, мост цел. Это наш позывной».'+(s.ferry?' На обороте листа тот же знак, что на схеме с причала.':''));break;
   case 'postSignal':{
    const phase=postState(s);
    if(phase==='sent'){openEntry(near.kind,'Отметка передана','Кемерово приняло сообщение. На карте остался дорожный пост. Сам город впереди.');break}
    if(phase==='no-signal'){openEntry(near.kind,'Частота закрыта','Сначала ответь на 54-м канале у лесного ретранслятора на западном берегу. По этому ответу дежурный поймёт, что ты не случайный голос.');break}
    if(phase==='no-note'){openEntry(near.kind,'Нужен позывной','Посмотри журнал на ящике у шлагбаума. Там записано, что передать на частоте 54.');break}
    openRadio('post');break;
   }
   case 'radio':
    if(s.choice){openEntry(near.kind,s.choice==='reply'?'Кто-то ответил':'Следующему путнику','Радиозапись сохранена. За мостом есть дорожный пост. Поищи его на карте.');break}
    if(!s.battery){openEntry(near.kind,'Нет питания','Нужна батарея. Вернись к чемодану у фасада станции. Батарея видна как маленькая янтарная метка.');break}
    if(s.tuned){transmit();break}
    openRadio('relay');break;
  }
  updateObjective();
 }

 function begin(fromContinue){
  document.body.classList.toggle('aboard',!!s.car);resize();
  yaw=yawGoal=heading=s.car?.yaw??preview?.yaw??-1.24;
  cameraFocus.copy(traveler.player.position);cameraFocus.y+=1.18;
  started=true;$('intro').hidden=true;document.body.classList.add('playing');
  syncPanels();zone='';resetMovement();updateObjective();
  audio.unlock();
  message(fromContinue?'Экспедиция продолжается. Сканер ловит слабые следы.':'Удерживай WASD для ходьбы. F — фонарь, сканер подскажет направление.');
  if(compact.matches)message('Двигайся джойстиком. Проведи по сцене, чтобы повернуть камеру.');
 }

 $('boardNow').hidden=!!preview;
 $('boardNow').onclick=()=>{
  begin(true);changePlace(cabinViews.wagon,true);
  message('Иди вперёд до второго проёма справа. Возвращайся на перрон через карту.');
 };
 if(preview){
  $('start').textContent=preview.button;$('previewNote').hidden=false;$('returnGame').hidden=false;$('continue').hidden=true;
 }else if(hasProgress(s)){
  $('continue').hidden=false;
 }
 $('start').onclick=()=>{
  if(!preview&&hasProgress(readSave())&&!confirm('Начать заново? Текущее сохранение будет перезаписано после первых шагов.'))return;
  if(!preview){s={...defaults};save()}
  traveler.player.position.set(s.x,floor(s.x,s.z),s.z);
  begin(false);
 };
 $('continue').onclick=()=>begin(true);
 $('mapKey').onclick=()=>showMap(!fullMap);
 $('closeMap').onclick=()=>showMap(false);
 $('closeEntry').onclick=closeEntry;
 $('use').onclick=interact;
 $('touchUse').onclick=interact;
 $('touchMap').onclick=()=>showMap(!fullMap);
 const syncSound=()=>{
  $('soundKey').setAttribute('aria-pressed',String(audio.enabled));
  $('soundKey').setAttribute('aria-label',audio.enabled?'Выключить звук':'Включить звук');
  $('soundKey').classList.toggle('is-off',!audio.enabled);
  const label=$('soundKey').querySelector('.hud-label');
  if(label)label.textContent=audio.enabled?'Звук':'Тишина';
 };
 $('soundKey').onclick=()=>{
  audio.unlock();
  audio.setEnabled(!audio.enabled);
  syncSound();
 };
 const toggleFlash=()=>{
  traveler.setFlashlight(!traveler.flashlight());
  audio.flash();
  setText($('flashState'),traveler.flashlight()?'Фонарь · вкл':'Фонарь · выкл');
  $('touchFlash').classList.toggle('is-on',traveler.flashlight());
  $('touchFlash').setAttribute('aria-pressed',String(traveler.flashlight()));
 };
 $('touchFlash').classList.add('is-on');
 $('touchFlash').setAttribute('aria-pressed','true');
 $('touchFlash').onclick=toggleFlash;
 $('zoomView').onclick=()=>{
  const top=high=!high;
  distGoal=top?10.2:5.7;
  setText($('zoomView'),top?'Ближе':'Сверху');
 };
 $('freqSlider').oninput=()=>{freq=Number($('freqSlider').value)/10;audio.radioTick();drawRadio()};
 $('radioClose').onclick=closeRadio;
 for(const [id,d] of [['tuneLess',-1],['tuneMore',1]])$(id).onclick=()=>{const f=$('freqSlider');f.value=String(Number(f.value)+d);f.oninput()};
 $('radioLock').onclick=()=>{
  const lock=currentLock();
  if(stations[radioKind]){
   if(!lock.locked){audio.radioTick();$('radioCopy').textContent='Пока слышен только шум. '+stations[radioKind][2];return}
   audio.locked();closeRadio();rail.receive(radioKind);return
  }
  if(!lock.locked){$('radioCopy').textContent='Шум не уходит. Подведи стрелку ближе к 54.0 МГц.';audio.setHiss(1-lock.clarity);return}
  audio.locked();audio.setHiss(.05);
  if(radioKind==='relay'){
   s.tuned=true;save();updateObjective();closeRadio();transmit();
  }else{
   closeRadio();
   openEntry('ВОСТОЧНЫЙ ПОСТ',s.choice==='reply'?'Голос с вышки':'Своя же запись',s.choice==='reply'?'Ты узнаёшь голос с вышки. На этот раз помех почти нет.':'Из динамика звучит твоя же запись. Кто-то на другом конце повторяет координаты.',[
    ['Передать: мост цел',()=>{s=sendPostSignal(s);save();updateObjective();audio.locked();openEntry('ГЛАВА ЗАВЕРШЕНА','Кемерово на связи','«Восточный пост, услышали. До города держись старого тракта. Мы оставим свет». На этом заканчивается первый маршрут.')}]
   ]);
  }
 };

 const moveCodes=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight','KeyQ','KeyR']);
 addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  audio.unlock();
  if(e.code==='Tab'&&(!started||dialog||fullMap||radioOpen)){
   const active=$(radioOpen?'radioDesk':dialog?'journal':fullMap?'mapbox':'intro');
   const controls=[...active.querySelectorAll('button,a,summary,input')].filter(el=>el.getClientRects().length);
   const from=controls.indexOf(document.activeElement);
   if(controls.length&&(from<0||e.shiftKey&&from===0||!e.shiftKey&&from===controls.length-1)){e.preventDefault();controls[e.shiftKey?controls.length-1:0].focus()}
   return;
  }
  if(e.code==='Escape'){if(radioOpen)closeRadio();else if(dialog)closeEntry();else if(fullMap)showMap(false);return}
  if(radioOpen){
   if(e.code==='ArrowLeft'||e.code==='ArrowRight'){e.preventDefault();freq=clamp(freq+(e.code==='ArrowRight'?.1:-.1),52,56);$('freqSlider').value=String(Math.round(freq*10));drawRadio()}
   return;
  }
  if(!started||dialog)return;
  if(e.code==='KeyM'&&!e.repeat){e.preventDefault();showMap(!fullMap)}
  if(fullMap)return;
  if(e.code==='KeyE'&&!e.repeat){e.preventDefault();interact()}
  if(e.code==='KeyF'&&!e.repeat){e.preventDefault();toggleFlash()}
  if(moveCodes.has(e.code)){e.preventDefault();keys.add(e.code)}
 });
 addEventListener('keyup',e=>keys.delete(e.code));
 addEventListener('blur',resetMovement);
 addEventListener('pointerdown',()=>audio.unlock(),{once:true});

 function updateStick(e){
  const r=stick.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,d=Math.hypot(dx,dy),max=r.width*.32;
  const size=Math.min(d,max);j.x=d?dx/d*size/max:0;j.y=d?dy/d*size/max:0;
  stick.querySelector('i').style.transform=`translate(${j.x*max}px,${j.y*max}px)`;
 }
 stick.onpointerdown=e=>{if(!started||dialog||fullMap||radioOpen)return;j.id=e.pointerId;stick.setPointerCapture(e.pointerId);updateStick(e)};
 stick.onpointermove=e=>{if(j.id===e.pointerId)updateStick(e)};
 stick.onlostpointercapture=stick.onpointercancel=stick.onpointerup=e=>{if(j.id===e.pointerId){j.id=null;j.x=j.y=0;stick.querySelector('i').style.transform=''}};

 let orbit=null;
 can.onpointerdown=e=>{if(!started||dialog||fullMap||radioOpen)return;orbit={id:e.pointerId,x:e.clientX,y:e.clientY};can.setPointerCapture(e.pointerId)};
 can.onpointermove=e=>{if(orbit?.id===e.pointerId){yawGoal-=(e.clientX-orbit.x)*.006;
   pitch=clamp(pitch-(e.clientY-orbit.y)*.004,-.82,.48);orbit.x=e.clientX;orbit.y=e.clientY}};
 can.onpointerup=can.onpointercancel=can.onlostpointercapture=()=>{orbit=null};
 can.addEventListener('wheel',e=>{if(started&&!dialog&&!radioOpen){e.preventDefault();distGoal=clamp(distGoal+e.deltaY*.012,4.8,13.5)}},{passive:false});

 const ns='http://www.w3.org/2000/svg', mapX=x=>89+x*1.78, mapZ=z=>145+z*1.57;
 function svg(parent,tag,attributes){const el=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attributes))el.setAttribute(k,v);parent.append(el);return el}
 const terrain=$('mapTerrain'), routes=$('mapRoutes'), bands=['#243236','#2c3d40','#35484a','#415450','#53645c'], shapes=bands.map(()=>[]);
 for(let z=-92;z<59;z+=4)for(let x=-52;x<62;x+=4){
  const h=height(x+2,z+2);
  const i=clamp(Math.round(h*.49+1.6+.56*Math.sin(x*.2+z*.15)),0,bands.length-1);
  shapes[i].push(`M${mapX(x).toFixed(2)} ${mapZ(z).toFixed(2)}h7.14v6.30h-7.14Z`);
 }
 for(let i=0;i<bands.length;i++)svg(terrain,'path',{d:shapes[i].join(''),fill:bands[i]});
 const line=(parent,points,c,w,dash,alpha)=>svg(parent,'polyline',{points:points.map(([x,z])=>`${mapX(x).toFixed(1)},${mapZ(z).toFixed(1)}`).join(' '),fill:'none',stroke:c,'stroke-width':w,'stroke-dasharray':dash||'none','stroke-linejoin':'round','stroke-linecap':'round',opacity:alpha??1});
 const river=Array.from({length:41},(_,i)=>{const z=-95+3.7*i;return [riverX(z),z]});
 line(terrain,river,'#8eaeae',19);line(terrain,river,'#2d5564',17);line(terrain,river,'#92bec5',1,'1 3',.48);
 line(routes,road,'#202d2d',5);line(routes,road,'#deb88b',2.2);line(routes,branch,'#202d2d',4);line(routes,branch,'#bfaa89',1.8);
 line(routes,eastRoad,'#202d2d',4);line(routes,eastRoad,'#d4b68a',1.8);
 line(routes,dockTrail,'#ddc399',1.6,'3 3');line(routes,[[41,-20],[43,-32]],'#ddc399',1.3,'2 3');
 line(routes,[[14.8,58],[14.8,-35]],'#a3b6b1',1.3,'3 2');
 for(const g of gates)svg($('mapPins'),'circle',{cx:mapX(g.x),cy:mapZ(g.z),r:5,stroke:'#74ffe0',fill:'none','stroke-width':1.4});
 const carMark=svg($('mapPins'),'text',{x:mapX(15),y:mapZ(47)});carMark.textContent='Вагон 7';
 const markerOffset={battery:[-6,9],signal:[4,10],log:[-4,-6],look:[1,10],ferry:[0,-8],radio:[5,-7],postNote:[1,10],postSignal:[1,-8]};
 for(const mark of places){
  const c=document.createElementNS(ns,'circle'), t=document.createElementNS(ns,'text'), li=document.createElement('li');
  const [dx,dy]=markerOffset[mark.id], secret=mark.id==='ferry'||mark.id==='signal';
  c.setAttribute('cx',mapX(mark.x));c.setAttribute('cy',mapZ(mark.z));c.setAttribute('r',secret?'2.2':'3.2');
  t.setAttribute('x',mapX(mark.x)+dx);t.setAttribute('y',mapZ(mark.z)+dy);
  t.setAttribute('text-anchor',mark.id==='look'||mark.id==='ferry'||mark.id.startsWith('post')?'end':'middle');
  t.textContent=mark.map;
  $('mapPins').append(c,t);$('findList').append(li);
  mapMarks.set(mark.id,{dot:c,text:t,li,name:mark.name,secret});
 }
 showFinds();

 const scope=$('scope').getContext('2d');
 const radioScope=$('radioScope').getContext('2d');
 function drawScope(strength,bearing){
  const c=scope,w=$('scope').width,h=$('scope').height;
  c.fillStyle='#07110e';c.fillRect(0,0,w,h);
  c.strokeStyle='#66f0a555';c.beginPath();
  for(let x=0;x<w;x++){
   const n=Math.sin(x*.18+elapsed*7)*(.18+strength*.7)+Math.sin(x*.51-elapsed*11)*strength*.25;
   const y=h/2+n*h*.38;
   x?c.lineTo(x,y):c.moveTo(x,y);
  }
  c.stroke();
  setText($('scanLabel'),strength>.12?(Math.abs(bearing)<.4?'След впереди':bearing<0?'След левее':'След правее'):'Эфир пуст');
  $('scanFill').style.width=`${Math.round(strength*100)}%`;
  $('scanNeedle').style.left=`${50+clamp(bearing,-1.2,1.2)/1.2*46}%`;
 }
 function drawRadio(){
  const lock=currentLock();
  setText($('freqValue'),freq.toFixed(1));
  const c=radioScope,w=$('radioScope').width,h=$('radioScope').height;
  c.fillStyle='#07110e';c.fillRect(0,0,w,h);
  c.strokeStyle=lock.locked?'#66f0a5':'#8fbf9a';
  c.beginPath();
  for(let x=0;x<w;x++){
   const clean=lock.clarity;
   const n=(1-clean)*Math.sin(x*.7+elapsed*20)*.7+clean*Math.sin(x*.09+elapsed*3)*.45;
   const y=h/2+n*h*.4;
   x?c.lineTo(x,y):c.moveTo(x,y);
  }
  c.stroke();
  audio.setHiss(1-lock.clarity);
  if(stations[radioKind]){
   setText($('radioCopy'),lock.locked?'Сигнал чистый. Зафиксируй частоту.':stations[radioKind][2]);
  }else if(lock.locked)setText($('radioCopy'),'Шипение почти исчезло — можно фиксировать канал.');
 }

 const clear=(x,z)=>isWalkable(x,z,m.solids);
 let prev=performance.now(), frames=0, lastR=0;


 function frame(now){
  if(!started||document.hidden){prev=now;requestAnimationFrame(frame);return}
  const dt=Math.min(software?.112:.05,Math.max(0,(now-prev)/1000));prev=now;elapsed+=dt;using=Math.max(0,using-dt);
  const walking=started&&!dialog&&!fullMap&&!radioOpen;
  yawGoal+=walking?(+keys.has('KeyR')-+keys.has('KeyQ'))*dt*1.67:0;
  yaw=lerp(yaw,yawGoal,1-Math.exp(-11*dt));
  dist=lerp(dist,distGoal,1-Math.exp(-9*dt));
  const ax=walking?(+(keys.has('KeyD')||keys.has('ArrowRight'))-+(keys.has('KeyA')||keys.has('ArrowLeft'))+j.x):0;
  const az=walking?(+(keys.has('KeyS')||keys.has('ArrowDown'))-+(keys.has('KeyW')||keys.has('ArrowUp'))+j.y):0;
  const mag=Math.hypot(ax,az), v=mag>1?1/mag:1, cs=Math.cos(yaw), sn=Math.sin(yaw);
  const running=keys.has('ShiftLeft')||keys.has('ShiftRight');
  const pace=s.car?(running?4.8:2.55):running?9.4:5.4;
  const vx=(ax*cs+az*sn)*v, vz=(az*cs-ax*sn)*v;
  let changed=false, moved=false;
  if(s.car){
   if(!coach){coach=interior(software?{}:tex);coach.scene.userData.train=true}
   const p=s.car;
   if(mag>.05){
    const x=p.x+vx*pace*dt,z=p.z+vz*pace*dt;
    if(railClear(x,p.z)){p.x=x;moved=true}
    if(railClear(p.x,z)){p.z=z;moved=true}
    dirty=true;
    const mark=Math.floor(elapsed*(running?3.5:2.4));
    if(mark!==stepMark&&moved){stepMark=mark;audio.foot('bridge',running)}
   }
   if(dirty&&now-saveIn>660){dirty=false;saveIn=now;save()}
   near=insideTarget(p,s);
   const name=room(p);
   setText($('railStatus'),name);
   setText($('bearing'),name);
   $('use').hidden=!near||!walking;
   $('target').hidden=true;
   if(near)setText($('use').lastElementChild,near.name);
   $('touchUse').classList.toggle('is-ready',!!near&&walking);
   if(fullMap){$('mapPlayer').setAttribute('cx',mapX(entrance.x));$('mapPlayer').setAttribute('cy',mapZ(entrance.z))}
   camera.position.set(p.x,1.58+(moved?.027*Math.sin(elapsed*10):0),p.z);
   camera.rotation.set(pitch-.085,yaw,0,'YXZ');
   coach.torch.position.copy(camera.position);coach.torch.intensity=traveler.flashlight()?1.37:0;
   if(radioOpen)drawRadio();else audio.setHiss(.085);
   if((flash-=dt)<=0)setText($('feedback'),'');
   renderer.render(coach.scene,camera);
   requestAnimationFrame(frame);return
  }
  if(mag>.05){
   const nx=s.x+vx*pace*dt, nz=s.z+vz*pace*dt;
   if(clear(nx,s.z)){s.x=nx;changed=true}
   if(clear(s.x,nz)){s.z=nz;changed=true}
   if(changed){
    moved=true;
    const face=Math.atan2(-vx,-vz);
    heading+=Math.atan2(Math.sin(face-heading),Math.cos(face-heading))*(1-Math.exp(-18*dt));
    dirty=true;
    const mark=Math.floor(elapsed*(running?3.4:2.3));
    if(mark!==stepMark){stepMark=mark;audio.foot(surfaceAt(s.x,s.z),running)}
   }
  }
  if(dirty&&performance.now()-saveIn>660){dirty=false;saveIn=performance.now();save()}

  const insideRelay=Math.abs(s.x+4)<3.75&&s.z<-61.5&&s.z>-69;
  for(const roof of cutaway)roof.visible=!insideRelay;
  for(const roof of postRoof)roof.visible=!insidePost(s.x,s.z);

  const y=lerp(traveler.player.position.y,floor(s.x,s.z),1-Math.exp(-15*dt));
  traveler.update({dt,elapsed,moving:moved,running,heading,x:s.x,y,z:s.z,using:using>0});
  if(m.windTime)m.windTime.value=elapsed;

  const zoneInfo=air.update(dt,elapsed,s.x,s.z,scene.fog,tex.waterMat);
  hemi.intensity=lerp(hemi.intensity,zoneInfo.hemi*1.93,1-Math.exp(-1.5*dt));
  sun.intensity=lerp(sun.intensity,zoneInfo.sun*3.1,1-Math.exp(-1.5*dt));
  audio.setZone(zoneAt(s.x,s.z));

  const echoHit=started&&walking?echoes.tick(s.x,s.z):null;
  if(echoHit){
   message(echoHit.text);audio.echo();
   if(echoHit.id==='horn')audio.horn();
   audio.setDrone(.8);
  }else if(echoes.seen.size)audio.setDrone(.25);

  const targets=[...(!s.trainEnd?[entrance]:[]),
   ...places.filter(p=>!discovered(p.id)).map(p=>({...p,kind:'find'})),
   ...echoes.events.filter(e=>!echoes.seen.has(e.id)).map(e=>({...e,kind:'echo'}))
  ];
  const scan=scanSignal(s.x,s.z,heading,targets);
  if(started)drawScope(scan.strength,scan.bearing);
  audio.setHiss(radioOpen?1-currentLock().clarity:.08+scan.strength*.35);
  if(radioOpen)drawRadio();

  let cDist=dist;
  const rise=high?1.35:clamp(.24-pitch,.025,1.4);
  // Pull the camera forward if a wall would hide the explorer.
  for(let d=.65;d<cDist;d+=.23){
   const x=s.x+Math.sin(yaw)*d,z=s.z+Math.cos(yaw)*d;
   if(m.solids.some(([a,b,w,h])=>Math.abs(x-a)<w+.12&&Math.abs(z-b)<h+.12)){
    cDist=Math.max(1.45,d-.18);break
   }
  }
  traveler.body.visible=cDist>2.32;
  const cameraY=cDist*rise+.48;
  vec.set(s.x-.85*Math.sin(yaw+.28),traveler.player.position.y+1.08,s.z-.85*Math.cos(yaw+.28));
  cameraFocus.lerp(vec,1-Math.exp(-8*dt));
  camera.position.set(cameraFocus.x+Math.sin(yaw)*cDist,cameraFocus.y+cameraY,cameraFocus.z+Math.cos(yaw)*cDist);
  camera.lookAt(cameraFocus);
  portals(elapsed,yaw);illuminate(s.x,s.z);sky.position.copy(camera.position);
  if(sky.material.uniforms?.time)sky.material.uniforms.time.value=elapsed;
  sun.position.set(s.x-26,38,s.z+18);sun.target.position.set(s.x,0,s.z);
  const beaconOn=Math.sin(elapsed*4.2)>.15;
  for(const beacon of beacons)beacon.material.color.set(beaconOn?'#ff4a38':'#4a1814');
  for(const light of beaconLights)light.intensity=beaconOn?18:1.2;
  horizon.update(elapsed);

  let pick=null, range=2.8;
  for(const {a,item,glow} of rings){
   const d=Math.hypot(s.x-a.x,s.z-a.z), done=discovered(a.id), secret=a.id==='ferry'||a.id==='signal';
   glow.visible=!done&&(!secret||d<8||scan.strength>.45);
   item.visible=!secret||d<8||scan.strength>.4;
   item.material.opacity=done?.14:.48+Math.sin(elapsed*2.4)*.2;
   glow.rotation.y=elapsed*1.15;
   glow.position.y=floor(a.x,a.z)+1.22+Math.sin(elapsed*2.1)*.12;
   if(d<range){pick=a;range=d}
  }
  for(const marker of [entrance,...gates]){
   const d=Math.hypot(s.x-marker.x,s.z-marker.z);
   if(d<range&&d<(marker===entrance?2.55:1.95)){
    pick=marker===entrance?entrance:{...marker,id:'gate',name:'Перейти через разлом',place:marker};range=d
   }
  }
  near=pick;$('use').hidden=!near||!walking;
  $('touchUse').classList.toggle('is-ready',Boolean(near&&walking));
  if(near&&walking){
   setText($('use').lastElementChild,near.name);
   vec.set(near.x,floor(near.x,near.z)+1.7,near.z).project(camera);
   const left=innerWidth*(vec.x+1)/2, top=innerHeight*(1-vec.y)/2;
   $('target').hidden=vec.z>1||left<74||left>innerWidth-74||top<95||top>innerHeight-65;
   $('target').style.left=left+'px';$('target').style.top=top+'px';setText($('target'),near.name);
  }else $('target').hidden=true;

  const district=districtName(s.x,s.z);
  if(started&&zone!==district){
   zone=district;setText($('district'),district);
   const badge=$('districtLabel');
   badge.getAnimations().forEach(a=>a.cancel());
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)badge.animate([{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.76},{opacity:0}],{duration:2700,fill:'both'});
  }
  const cardinal=['С','СЗ','З','ЮЗ','Ю','ЮВ','В','СВ'];
  setText($('bearing'),cardinal[(Math.round(yaw/(Math.PI/4))%8+8)%8]);
  if(fullMap){$('mapPlayer').setAttribute('cx',mapX(s.x));$('mapPlayer').setAttribute('cy',mapZ(s.z))}
  flash-=dt;if(flash<=0&&$('feedback').textContent)$('feedback').textContent='';

  if(composer&&elapsed>.05)composer.render();else renderer.render(scene,camera);
  if(now-lastR>1000){
   if(lastR&&frames<(mobile?16:20)&&ratio>(mobile?1:1.25)){ratio=Math.max(mobile?1:1.25,ratio-.15);renderer.setPixelRatio(ratio);composer?.setPixelRatio(ratio);resize()}
   lastR=now;frames=0;
  }else frames++;
  requestAnimationFrame(frame);
 }

 const lineText='Семь лет назад на этом перроне пропала твоя сестра. Сегодня она машет тебе из окна седьмого вагона.';
  $('teletype').textContent=lineText;
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  $('teletype').textContent='';
  let i=0;const tick=()=>{if(i<=lineText.length){$('teletype').textContent=lineText.slice(0,i++);setTimeout(tick,12)}};
  tick();
 }

 syncPanels();updateObjective();
 document.getElementById("start").disabled=false;
 setLoadProgress(92,'Прогрев ламп');

 setLoadProgress(100,'Эфир открыт');
 requestAnimationFrame(now=>{
  frame(now);
  hideLoader();
 });
}
