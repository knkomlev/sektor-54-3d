// The railway interior has its own local coordinates. Outdoor x/z remain valid for older clients.
export const entrance={id:'train',name:'Войти в вагон № 7',x:11.85,z:37.5,yaw:.55};
export const gates=[
 {id:'station',x:4,z:38,name:'Перрон',yaw:-1.5},
 {id:'grove',x:1.6,z:-9,name:'Берёзовый лес',yaw:0},
 {id:'bridge',x:23,z:-20,name:'Мост через Томь',yaw:-Math.PI/2},
 {id:'east',x:48,z:-40.7,name:'Восточный пост',yaw:0}
];
export const cabinViews={
 wagon:{x:-1.22,z:7.6,yaw:0,button:'Войти в вагон № 7'},
 corridor:{x:-1.27,z:5.7,yaw:0,button:'Осмотреть коридор'},
 coupe:{x:-.78,z:0,yaw:-Math.PI/2,button:'Зайти в купе'},
 cab:{x:0,z:-7.9,yaw:0,button:'Осмотреть кабину'}
};
export const berths=[4,0,-4];
export const obstacles=[
 // Table and beds, plus the partition and its open sliding door.
 ...berths.flatMap(z=>[
  [1.73,z,.46,.54],
  ...[-1,1].flatMap(k=>[[.88,z+k*1.35,1.26,.55],[-.43,z+k*1.34,.06,.66],[.86,z+k*2,1.29,.05]])
 ]),
 [0,-9.98,2.2,.65],[1.26,-8.56,.36,.33],
 [0,8.35,2.2,.06], [1.8,7.25,.36,.66]
];
export function railClear(x,z){
 return Number.isFinite(x)&&Number.isFinite(z)&&Math.abs(x)<1.9&&z<8.06&&z> -9.1&&
 !obstacles.some(([a,b,w,d])=>Math.abs(x-a)<w+.21&&Math.abs(z-b)<d+.21);
}
export function room({x,z}){
 if(z< -6)return 'Кабина машиниста';
 if(z>6)return 'Тамбур';
 if(x<-.43)return 'Коридор';
 return 'Купе № '+(7-Math.round(z/4));
}
export function insideTarget(p,s){
 if(p.z>6.48)return {id:'exit',name:'Выйти на перрон'};
 if(p.z< -7.2)return {id:'console',name:'Пульт машиниста'};
 if(p.x>-.23){
  if(Math.abs(p.z)<1.9)return {id:'tape',name:s.tape?'Прослушать кассету':'Взять кассету'};
  if(p.z>2)return {id:'photo',name:'Осмотреть билет'};
  if(p.z< -2)return {id:'watch',name:'Осмотреть часы'};
 }
 if(p.x<-.5&&Math.abs(p.z)<.87)return {id:'slide',name:'Войти в купе № 7'};
 if(p.x<-.5&&p.z>3&&p.z<5)return {id:'notice',name:'Прочитать табличку'};
 return null;
}
export function trainGoal(s){
 if(!s.tape)return ['Найди кассету в купе № 7','Из тамбура иди по коридору до второго проёма справа. Войди в купе и осмотри стол.'];
 if(!s.trainEnd)return ['Включи пульт в кабине','Пройди до конца коридора к лобовому стеклу. Частота Лиды — 54,0 МГц.'];
 return ['Вернись на перрон','Иди к выходу через тамбур или открой карту. Можно переиграть финал у пульта.'];
}
export const endings={
 exchange:['Место у окна','Ты тянешь за красную рукоять. Лида падает на мокрый перрон. Ты стучишь в стекло изнутри. Она поднимает рацию и отвечает твоим позывным.'],
 departure:['Последний вагон','Состав растворяется в тумане. В эфире трещит её голос. «Брат, следующая остановка — мост». На карте вспыхивает бирюзовое кольцо.'],
 rescue:['Лишняя минута','Ты передаёшь себе в прошлое всего три слова. «Держи дверь открытой». Вторая ладонь ложится на рычаг рядом с твоей. Лида шагает на перрон. На часах впервые за семь лет меняется минута.']
};
export function branchEcho(s){
 return ({exchange:'На другой стороне стекла остался отпечаток Лидиной ладони.',departure:'В шуме воды слышится голос Лиды. «Я жду у моста».',rescue:'Сестра отвечает в эфире. «Я дома. Теперь найди остальных». '})[s.trainEnd]||'';
}
