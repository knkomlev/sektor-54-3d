'use strict';
const KEY='sector54-road-demo-v1';
const initial={loc:'nk',phase:'map',battery:false,clue:false,tuned:false,choice:null,notes:[]};
function restore(){try{const data=JSON.parse(localStorage.getItem(KEY));return data&&['nk','platform','relay','kem'].includes(data.loc)&&['map','scene'].includes(data.phase)&&Array.isArray(data.notes)?{...initial,...data}:{...initial,notes:[]}}catch{return {...initial,notes:[]}}}
let s=restore(), selected=s.loc, scale=1, sound=false, audio, notice='', walker={x:34,y:84}, walkingTimer;
const $=id=>document.getElementById(id);
const locations={
 nk:{title:'Новокузнецк',short:'Новокузнецк',kind:'ЮЖНЫЙ УЗЕЛ',x:22,y:73,scene:'city',hot:[53,51],spot:'Чемодан',detail:'Ни один поезд не ушёл после 04:17. На пустом перроне остался раскрытый чемодан. В рации щёлкает голос: «Если слышишь меня, ищи старый ретранслятор».'},
 platform:{title:'Запасная платформа',short:'Платформа',kind:'СХОД С МАРШРУТА',x:35,y:54,scene:'platform',hot:[75,56],spot:'Журнал смены',detail:'К платформе ведут две колеи, обе заросли. Под табличкой дежурного зажат журнал. Этот крюк необязательный: отсюда можно сразу вернуться на трассу.'},
 relay:{title:'Ретранслятор',short:'Ретранслятор',kind:'МЕЖДУ ГОРОДАМИ',x:52,y:43,scene:'relay',hot:[68,55],spot:'Пульт связи',detail:'В будке тепло, хотя генератор молчит. На пульте три канала. Можно подобрать частоту или пройти мимо: дорога на Кемерово уже видна за лесом.'},
 kem:{title:'Кемерово',short:'Кемерово',kind:'СЕВЕРНЫЙ УЗЕЛ',x:76,y:29,scene:'town',hot:[58,55],spot:'Диспетчерская',detail:'В окне диспетчерской горит свет. Возле микрофона лежит чистый журнал. На его обложке кто-то нацарапал: «Первый, кто услышит человека, пусть не молчит».'}
};
const ids=Object.keys(locations);
const finale={
 reply:['Голос вернулся','Ты отвечаешь позывным, и по ту сторону эфира наконец замолкает запись. «Я не знал, что ещё кто-то дойдёт», говорит незнакомец. В журнале теперь два имени.'],
 listen:['Тихая смена','Ты оставляешь запись и не выходишь в эфир. Чуть позже из рации звучат три удара, затем тишина. Если кто-то придёт следом, он найдёт рабочую частоту и твою подсказку.'],
 cold:['Последняя отметка','Рация не настроена. Ты оставляешь путь на бумаге и выходишь к рассвету. В диспетчерской всё ещё горит свет.']
};
const preload=[];
for(const img of ['map','city','platform','relay','town']){const i=new Image();i.src='./assets/'+img+'.webp';preload.push(i)}
function save(){try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}}
function ping(freq=432){if(!sound)return;try{audio??=new AudioContext();audio.resume().catch(()=>{});const t=audio.currentTime,osc=audio.createOscillator(),v=audio.createGain();osc.type='sine';osc.frequency.setValueAtTime(freq,t);osc.frequency.exponentialRampToValueAtTime(freq/1.35,t+.19);v.gain.setValueAtTime(.055,t);v.gain.exponentialRampToValueAtTime(.001,t+.22);osc.connect(v).connect(audio.destination);osc.start(t);osc.stop(t+.23)}catch{}}
function remember(line){if(!s.notes.includes(line))s.notes.unshift(line);save()}
function setNotice(t){notice=t;render()}
function move(id){if(!canVisit(id))return;clearTimeout(walkingTimer);walker={x:34,y:84};s.loc=id;s.phase='scene';selected=id;notice='';save();ping(355);render(true)}
function map(){clearTimeout(walkingTimer);selected=s.loc;s.phase='map';notice='';scale=1;save();render(true)}
function canVisit(id){
 if(s.choice)return id===s.loc;
 const next={nk:['nk','platform','relay'],platform:['nk','platform','relay'],relay:['platform','relay','kem'],kem:['kem','relay']};
 return next[s.loc].includes(id)
}
function select(id){clearTimeout(walkingTimer);if(s.phase==='scene'){s.phase='map';save();scale=1}selected=id;notice='';ping(600);render(true)}
function action(label,fn,primary=false){const b=document.createElement('button');b.type='button';b.textContent=label;if(primary)b.className='primary';b.addEventListener('click',fn);$('actions').append(b)}
function radio(f){
 if(!s.battery){setNotice('Нужна батарея. Её можно забрать из чемодана в Новокузнецке.');return}
 if(s.tuned)return;
 if(f!==54){ping(150);setNotice('Только шум. Ничего не израсходовано, попробуй другой канал.');return}
 s.tuned=true;remember('На 54-м канале услышан живой голос.');ping(543);setNotice('54-й канал. Сквозь треск: «В Кемерово есть диспетчерская. Жду ответа».' );
}
function inspect(){
 if(s.choice)return;
 switch(s.loc){
 case 'nk':if(!s.battery){s.battery=true;remember('Из чемодана взята батарея для рации.');ping(530)}setNotice('Батарея в рюкзаке. Она пригодится у ретранслятора.');break;
 case 'platform':if(!s.clue){s.clue=true;remember('Журнал: дежурному велели слушать канал 54.');ping(530)}setNotice('Запись дежурного: «При потере связи — канал 54. Другие каналы фонят».');break;
 case 'relay':setNotice(s.tuned?'Рация настроена на канал 54.':s.battery?'На рукоятке переключателя три номера. Выбери канал.':'Пульт обесточен. Для настройки нужна батарея.');break;
 case 'kem':setNotice(s.tuned?'В рации слышно дыхание. Можно ответить или оставить запись.':'Провод к антенне оборван. Можно оставить свой маршрут в журнале.');break;
 }
}
function end(choice){if(s.choice)return;s.choice=choice;remember('Финал: «'+finale[choice][0]+'».');notice='';ping(420);render(true)}
function point({x,y,title,number,active,click,hot=false}){
 const b=document.createElement('button');b.type='button';b.className='marker'+(hot?' hot':'');b.style.left=x+'%';b.style.top=y+'%';b.setAttribute('aria-label',title);if(active)b.setAttribute('aria-current','true');b.append(number);
 const small=document.createElement('small');small.textContent=title;b.append(small);b.onclick=click;$('points').append(b)
}
function walkTo(x,y,then){
 const figure=$('walker');if(!figure||s.phase!=='scene'||s.choice)return;
 clearTimeout(walkingTimer);
 walker={x:Math.min(94,Math.max(6,x)),y:Math.min(92,Math.max(55,y))};
 figure.style.left=walker.x+'%';figure.style.top=walker.y+'%';figure.classList.add('walking');
 walkingTimer=setTimeout(()=>{if($('walker')!==figure)return;figure.classList.remove('walking');if(then)then()},375)
}
function render(focus=false){
 const isMap=s.phase==='map', id=isMap?selected:s.loc, L=locations[id], ending=!isMap&&s.choice;
 $('stage').classList.toggle('scene',!isMap);$('terrain').style.backgroundImage='url("./assets/'+(isMap?'map':L.scene)+'.webp")';$('terrain').style.transform='scale('+(isMap?scale:1)+')';$('points').replaceChildren();$('trail').replaceChildren();$('actions').replaceChildren();$('zoom').hidden=!isMap;$('mapcaption').hidden=!isMap;$('mapback').hidden=isMap;
 $('coords').innerHTML=isMap?'ПОЛЕВАЯ КАРТА<br><strong>Новокузнецк — Кемерово</strong>':'<strong>'+L.title+'</strong>';
 $('tag').textContent=ending?'МАРШРУТ ЗАВЕРШЁН':L.kind+(id===s.loc&&isMap?' / ТЫ ЗДЕСЬ':'');
 $('heading').textContent=ending?finale[s.choice][0]:L.title;
 $('prose').textContent=ending?finale[s.choice][1]:L.detail;
 $('report').textContent=notice;
 $('finds').textContent=[s.battery,s.clue,s.tuned].filter(Boolean).length+' / 3 находки';
 $('logs').replaceChildren(...(s.notes.length?s.notes:['Пока только шум в эфире.']).map(t=>{const el=document.createElement('li');el.textContent=t;return el}));
 ids.forEach((key,i)=>{const a=document.createElement('button');a.type='button';a.textContent=locations[key].short;if(key===id)a.setAttribute('aria-current','true');a.onclick=()=>select(key);$('trail').append(a)});
 if(isMap){
  const pos=v=>50+(v-50)*scale;
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','route');svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');
  for(const [a,b,dash] of [['nk','relay',false],['nk','platform',true],['platform','relay',true],['relay','kem',false]]){
   const el=document.createElementNS(svg.namespaceURI,'path'), A=locations[a],B=locations[b],x=pos(A.x),y=pos(A.y),u=pos(B.x),v=pos(B.y);
   el.setAttribute('d','M'+x+' '+y+' Q'+(x+(u-x)*.24)+' '+(y+(v-y)*.75)+','+u+' '+v);el.setAttribute('fill','none');el.setAttribute('vector-effect','non-scaling-stroke');el.setAttribute('stroke',dash?'#b8d5b9':'#ffd192');el.setAttribute('stroke-opacity',dash?'.7':'.88');el.setAttribute('stroke-width',dash?'2':'3');if(dash)el.setAttribute('stroke-dasharray','4 6');svg.append(el);
  }
  $('points').append(svg);
  ids.forEach((key,i)=>{const p=locations[key];point({x:pos(p.x),y:pos(p.y),title:p.short,number:String(i+1),active:id===key,click:()=>select(key)})});
  if(canVisit(id)) action(id===s.loc?'Осмотреть локацию':'Отправиться сюда',()=>move(id),true);
  else $('report').textContent=s.choice?'Путевой журнал завершён. Начни заново для другой развязки.':'Отсюда нет прямого пути. Выбери ближайшую точку маршрута.';
 }else if(!ending){
  point({x:L.hot[0],y:L.hot[1],title:L.spot,number:'+',click:()=>walkTo(L.hot[0]-3,L.hot[1]+13,inspect),hot:true});
  if(typeof document.querySelector==='function'){
   const figure=document.createElement('span');figure.id='walker';figure.className='walker';figure.setAttribute('aria-hidden','true');figure.style.left=walker.x+'%';figure.style.top=walker.y+'%';
   figure.innerHTML='<svg viewBox="0 0 42 57" fill="none"><ellipse cx="22" cy="50" rx="14" ry="5" fill="#060d0a" opacity=".8"/><path d="M11 45 14 29 11 21 15 14 23 12 30 17 31 30 27 35 28 47 23 49 21 36 18 46Z" fill="#17261e" stroke="#f0c384" stroke-width="1.45"/><path d="M17 7Q22 1 27 8L29 16 24 19 17 15Z" fill="#25382a" stroke="#f0c384" stroke-width="1.3"/><path d="M14 30 15 20 24 20 26 31 20 34Z" fill="#826647" stroke="#cdad71" stroke-width="1"/><path d="M25 25 29 25" stroke="#e9ce8c" stroke-width="2"/></svg>';
   $('points').append(figure)
  }
  if(id==='nk') {action(s.battery?'Осмотреть чемодан':'Взять батарею из чемодана',inspect,true);action('Свернуть к платформе',()=>move('platform'));action('Идти к ретранслятору',()=>move('relay'))}
  if(id==='platform'){action('Прочитать журнал смены',inspect,true);action('Идти к ретранслятору',()=>move('relay'));action('Вернуться в Новокузнецк',()=>move('nk'))}
  if(id==='relay'){if(!s.tuned){for(const f of [21,54,93])action('Настроить канал '+f,()=>radio(f),s.clue&&f===54)}action('Идти в Кемерово',()=>move('kem'),s.tuned);action('Вернуться на платформу',()=>move('platform'))}
  if(id==='kem'){if(s.tuned)action('Ответить на вызов',()=>end('reply'),true);action(s.tuned?'Оставить запись, не отвечая':'Оставить свой маршрут',()=>end(s.tuned?'listen':'cold'),!s.tuned);action('Вернуться к ретранслятору',()=>move('relay'))}
 }
 if(focus){const H=$('heading');H.tabIndex=-1;H.focus({preventScroll:true});if(innerWidth<=850&&H.getBoundingClientRect().top>innerHeight-70)H.scrollIntoView({block:'nearest',behavior:'instant'})}
}
$('mapback').onclick=map;
$('stage').addEventListener('click',e=>{
 if(s.phase!=='scene'||s.choice||e.target.closest('button'))return;
 const r=$('stage').getBoundingClientRect();const y=100*(e.clientY-r.top)/r.height;
 if(y>=55)walkTo(100*(e.clientX-r.left)/r.width,y);
});
$('plus').onclick=()=>{scale=Math.min(1.48,scale+.16);render()};
$('minus').onclick=()=>{scale=Math.max(1,scale-.16);render()};
$('audio').onclick=()=>{sound=!sound;$('audio').setAttribute('aria-pressed',String(sound));$('audio').textContent=sound?'Звук: вкл.':'Звук: выкл.';if(sound)ping()};
$('reset').onclick=()=>{if(s.notes.length&&!confirm('Начать заново? Этот маршрут и находки будут сброшены.'))return;s={...initial,notes:[]};selected=s.loc;scale=1;notice='';save();render(true)};
document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;if(/^[1-4]$/.test(e.key)){e.preventDefault();select(ids[Number(e.key)-1])}if(e.key==='Escape'&&s.phase==='scene')map();
 if(s.phase==='scene'&&!s.choice){const dir={ArrowUp:[0,-4],ArrowDown:[0,4],ArrowLeft:[-4,0],ArrowRight:[4,0]}[e.key];if(dir){e.preventDefault();walkTo(walker.x+dir[0],walker.y+dir[1])}}});
render();
