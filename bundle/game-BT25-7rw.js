import{s as fr,n as zr,h as nu}from"./index-CRTSLV08.js";const An={id:"train",name:"Войти в вагон № 7",x:11.85,z:37.5,yaw:.55},Wr=[{id:"station",x:4,z:38,name:"Перрон",yaw:-1.5},{id:"grove",x:1.6,z:-9,name:"Берёзовый лес",yaw:0},{id:"bridge",x:23,z:-20,name:"Мост через Томь",yaw:-Math.PI/2},{id:"east",x:48,z:-40.7,name:"Восточный пост",yaw:0}],Yr={wagon:{x:-1.22,z:7.6,yaw:0,button:"Войти в вагон № 7"},corridor:{x:-1.27,z:5.7,yaw:0,button:"Осмотреть коридор"},coupe:{x:-.78,z:0,yaw:-Math.PI/2,button:"Зайти в купе"},cab:{x:0,z:-7.9,yaw:0,button:"Осмотреть кабину"}},al=[4,0,-4],iu=[...al.flatMap(i=>[[1.73,i,.46,.54],...[-1,1].flatMap(t=>[[.88,i+t*1.35,1.26,.55],[-.43,i+t*1.34,.06,.66],[.86,i+t*2,1.29,.05]])]),[0,-9.98,2.2,.65],[1.26,-8.56,.36,.33],[0,8.35,2.2,.06],[1.8,7.25,.36,.66]];function Ia(i,t){return Number.isFinite(i)&&Number.isFinite(t)&&Math.abs(i)<1.9&&t<8.06&&t>-9.1&&!iu.some(([e,n,r,s])=>Math.abs(i-e)<r+.21&&Math.abs(t-n)<s+.21)}function Zs({x:i,z:t}){return t<-6?"Кабина машиниста":t>6?"Тамбур":i<-.43?"Коридор":"Купе № "+(7-Math.round(t/4))}function ru(i,t){if(i.z>6.48)return{id:"exit",name:"Выйти на перрон"};if(i.z<-7.2)return{id:"console",name:"Пульт машиниста"};if(i.x>-.23){if(Math.abs(i.z)<1.9)return{id:"tape",name:t.tape?"Прослушать кассету":"Взять кассету"};if(i.z>2)return{id:"photo",name:"Осмотреть билет"};if(i.z<-2)return{id:"watch",name:"Осмотреть часы"}}return i.x<-.5&&Math.abs(i.z)<.87?{id:"slide",name:"Войти в купе № 7"}:i.x<-.5&&i.z>3&&i.z<5?{id:"notice",name:"Прочитать табличку"}:null}function su(i){return i.tape?i.trainEnd?["Вернись на перрон","Иди к выходу через тамбур или открой карту. Можно переиграть финал у пульта."]:["Включи пульт в кабине","Пройди до конца коридора к лобовому стеклу. Частота Лиды — 54,0 МГц."]:["Найди кассету в купе № 7","Из тамбура иди по коридору до второго проёма справа. Войди в купе и осмотри стол."]}const ol={exchange:["Место у окна","Ты тянешь за красную рукоять. Лида падает на мокрый перрон. Ты стучишь в стекло изнутри. Она поднимает рацию и отвечает твоим позывным."],departure:["Последний вагон","Состав растворяется в тумане. В эфире трещит её голос. «Брат, следующая остановка — мост». На карте вспыхивает бирюзовое кольцо."],rescue:["Лишняя минута","Ты передаёшь себе в прошлое всего три слова. «Держи дверь открытой». Вторая ладонь ложится на рычаг рядом с твоей. Лида шагает на перрон. На часах впервые за семь лет меняется минута."]};function cl(i){return{exchange:"На другой стороне стекла остался отпечаток Лидиной ладони.",departure:"В шуме воды слышится голос Лиды. «Я жду у моста».",rescue:"Сестра отвечает в эфире. «Я дома. Теперь найди остальных». "}[i.trainEnd]||""}function au({state:i,entry:t,close:e,travel:n,tune:r,save:s,audio:a}){const o=(f,d,g,_,m=[])=>t(d,g,_,m,f),l=f=>{const d=i();d.trainEnd=f,s(),a.horn();const[g,_]=ol[f];o("platform","ВАГОН № 7  /  "+(f==="rescue"?"04:18":"04:17"),g,_,[["На перрон",()=>n(An)],["К развилке",c]])};function c(){o("cab","53,4 МГц  /  ДЕЖУРНЫЙ","Пятьдесят четыре секунды","«Вагон отстаёт от нас на 54 секунды. Откроешь дверь — займёшь её место. Дашь отбой — поезд уйдёт вместе с ней». На панели выбита подсказка к аварийному каналу. После 54 и запятой укажи число красных огней семафора.",[["Открыть дверь",()=>l("exchange")],["Дать отбой",()=>l("departure")],["Аварийный канал",()=>r("emergency")],["Посмотреть на перрон",()=>o("platform","СНИМОК  /  04:17","Семафор","Сосчитай красные огни слева от вагона.",[["Назад к пульту",c]])]])}function h(f){f==="lida"&&o("coupe","54,0 МГц  /  КАССЕТА","Голос Лиды","«Ты же только что был здесь, со мной. Как ты опять оказался на перроне? Подожди… Я вижу вас обоих». Сквозь треск прорывается вызов дежурного на 53,4 МГц.",[["Вызвать дежурного",()=>r("duty")]]),f==="duty"&&c(),f==="emergency"&&o("cab","54,2 МГц  /  ОБРАТНАЯ СВЯЗЬ","Собственный голос","«Лида в седьмом. Я уже у двери. Открываю». Это ты сам, на 54 секунды раньше. Передатчик ещё тёплый.",[["«Держи дверь открытой»",()=>l("rescue")],["Вернуться к выбору",c]])}function u(f){const d=i();if(f)switch(f.id){case"train":o("platform","НОВОКУЗНЕЦК  /  04:17","Окно в 04:17","Семь лет назад на этом перроне пропала твоя сестра Лида. Сейчас она машет тебе из окна седьмого вагона. Из тамбура доносится стук.",[["Войти в тамбур",()=>n(Yr.wagon,!0)]]);break;case"exit":n(An);break;case"slide":n({...Yr.coupe,x:.33},!0);break;case"photo":o("coupe","КУПЕ 6  /  БИЛЕТ","Обратный рейс","Новокузнецк — Кемерово. Билет пробит завтрашним числом. На обороте знакомым почерком выведено «Лида, седьмое купе, нижняя полка».");break;case"notice":o("corridor","ВАГОН 7  /  СХЕМА","Следующее купе — седьмое","От тамбура к кабине идут купе 6, 7 и 8. Напротив второго окна кто-то царапнул на дереве «Ищи мою запись под билетами».");break;case"watch":o("coupe","КУПЕ 8  /  ЧАСЫ","Секундная стрелка","Она доходит до 54 и возвращается к нулю. Под крышкой часов нацарапано «Резервная частота зависит от красных огней».");break;case"tape":d.tape=!0,s(),a.pickup(),o("coupe","КУПЕ 7  /  КАССЕТА","Запись Лиды","«Если слышишь меня, значит, ещё успеешь. Иди в кабину. Вставь кассету в пульт и найди меня на 54,0». Чай в стакане ещё горячий.",[["Выйти в коридор",()=>n({x:-1.28,z:0,yaw:0},!0)]]);break;case"console":d.tape?o("cab","КАБИНА  /  РС–54","Обратный эфир","Магнитофон щёлкает. На пульте мигает шкала. Лида оставила тебе частоту 54,0 МГц.",[["Вставить кассету",()=>r("lida")],...d.trainEnd?[["Повторить выбор",c]]:[]]):o("cab","КАБИНА  /  РС–54","Пустое гнездо","Приёмник ждёт кассету. Иди обратно вдоль окон до купе № 7. Запись лежит на столике.",[["Повернуться к коридору",()=>n({x:-1.28,z:-7.8,yaw:Math.PI},!0)]]);break;case"gate":t("РАЗЛОМ  /  "+f.place.name,"Куда перейти?",cl(d)+" Световые кольца соединяют четыре точки маршрута. Найденные вещи останутся с тобой.",Wr.filter(g=>g!==f.place).map(g=>[g.name,()=>n(g)]));break}}return{interact:u,receive:h}}const ri={lida:["Голос Лиды",54,"Настрой частоту кассеты на 54,0 МГц."],duty:["Дежурный",53.4,"Поймай голос дежурного на 53,4 МГц."],emergency:["Аварийная линия",54.2,"54,Х МГц. Вместо Х — число красных огней семафора."]};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yo="179",ou=0,qo=1,cu=2,bo=1,ll=2,$n=3,mi=0,je=1,en=2,ti=0,dr=1,gi=2,Yo=3,Ko=4,lu=5,Pi=100,uu=101,hu=102,fu=103,du=104,pu=200,mu=201,gu=202,_u=203,Ua=204,Na=205,xu=206,vu=207,Mu=208,Su=209,yu=210,bu=211,Eu=212,Tu=213,wu=214,Fa=0,Oa=1,Ba=2,gr=3,za=4,ka=5,Ha=6,Va=7,ul=0,Au=1,Ru=2,pi=0,hl=1,fl=2,dl=3,Eo=4,pl=5,ml=6,gl=7,_l=300,_r=301,xr=302,Ga=303,Wa=304,Xs=306,ks=1e3,Li=1001,Xa=1002,cn=1003,Cu=1004,is=1005,Fn=1006,Js=1007,Ii=1008,kn=1009,xl=1010,vl=1011,Kr=1012,To=1013,Oi=1014,On=1015,ei=1016,wo=1017,Ao=1018,jr=1020,Ml=35902,Sl=1021,yl=1022,Cn=1023,$r=1026,Zr=1027,Ro=1028,Co=1029,bl=1030,Po=1031,Do=1033,Ls=33776,Is=33777,Us=33778,Ns=33779,qa=35840,Ya=35841,Ka=35842,ja=35843,$a=36196,Za=37492,Ja=37496,Qa=37808,to=37809,eo=37810,no=37811,io=37812,ro=37813,so=37814,ao=37815,oo=37816,co=37817,lo=37818,uo=37819,ho=37820,fo=37821,Fs=36492,po=36494,mo=36495,El=36283,go=36284,_o=36285,xo=36286,Pu=3200,Du=3201,Tl=0,Lu=1,Qn="",Te="srgb",vr="srgb-linear",Hs="linear",le="srgb",Vi=7680,jo=519,Iu=512,Uu=513,Nu=514,wl=515,Fu=516,Ou=517,Bu=518,zu=519,$o=35044,Zo="300 es",Bn=2e3,Vs=2001;class br{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Jo=1234567;const Xr=Math.PI/180,Mr=180/Math.PI;function Er(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function Lo(i,t){return(i%t+t)%t}function ku(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Hu(i,t,e){return i!==t?(e-i)/(t-i):0}function qr(i,t,e){return(1-e)*i+e*t}function Vu(i,t,e,n){return qr(i,t,1-Math.exp(-e*n))}function Gu(i,t=1){return t-Math.abs(Lo(i,t*2)-t)}function Wu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Xu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function qu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Yu(i,t){return i+Math.random()*(t-i)}function Ku(i){return i*(.5-Math.random())}function ju(i){i!==void 0&&(Jo=i);let t=Jo+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $u(i){return i*Xr}function Zu(i){return i*Mr}function Ju(i){return(i&i-1)===0&&i!==0}function Qu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function th(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function eh(i,t,e,n,r){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),f=a((t-n)/2),d=s((n-t)/2),g=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ar(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const nh={DEG2RAD:Xr,RAD2DEG:Mr,generateUUID:Er,clamp:ee,euclideanModulo:Lo,mapLinear:ku,inverseLerp:Hu,lerp:qr,damp:Vu,pingpong:Gu,smoothstep:Wu,smootherstep:Xu,randInt:qu,randFloat:Yu,randFloatSpread:Ku,seededRandom:ju,degToRad:$u,radToDeg:Zu,isPowerOfTwo:Ju,ceilPowerOfTwo:Qu,floorPowerOfTwo:th,setQuaternionFromProperEuler:eh,normalize:Ye,denormalize:ar};class Yt{constructor(t=0,e=0){Yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Tr{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3];const f=s[a+0],d=s[a+1],g=s[a+2],_=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*_,v=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const A=Math.sqrt(S),w=Math.atan2(A,p*v);m=Math.sin(m*w)/A,o=Math.sin(o*w)/A}const x=o*v;if(l=l*m+f*x,c=c*m+d*x,h=h*m+g*x,u=u*m+_*x,m===1-o){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),f=l(n/2),d=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qs.copy(this).projectOnVector(t),this.sub(Qs)}reflect(t){return this.sub(Qs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qs=new k,Qo=new Tr;class Zt{constructor(t,e,n,r,s,a,o,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=r[0],m=r[3],p=r[6],v=r[1],S=r[4],x=r[7],A=r[2],w=r[5],C=r[8];return s[0]=a*_+o*v+l*A,s[3]=a*m+o*S+l*w,s[6]=a*p+o*x+l*C,s[1]=c*_+h*v+u*A,s[4]=c*m+h*S+u*w,s[7]=c*p+h*x+u*C,s[2]=f*_+d*v+g*A,s[5]=f*m+d*S+g*w,s[8]=f*p+d*x+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,g=e*u+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(r*c-h*n)*_,t[2]=(o*n-r*a)*_,t[3]=f*_,t[4]=(h*e-r*l)*_,t[5]=(r*s-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ta.makeScale(t,e)),this}rotate(t){return this.premultiply(ta.makeRotation(-t)),this}translate(t,e){return this.premultiply(ta.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ta=new Zt;function Al(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ih(){const i=Jr("canvas");return i.style.display="block",i}const tc={};function pr(i){i in tc||(tc[i]=!0,console.warn(i))}function rh(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const ec=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nc=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sh(){const i={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===le&&(r.r=ni(r.r),r.g=ni(r.g),r.b=ni(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(r.r=mr(r.r),r.g=mr(r.g),r.b=mr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qn?Hs:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vr]:{primaries:t,whitePoint:n,transfer:Hs,toXYZ:ec,fromXYZ:nc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:n,transfer:le,toXYZ:ec,fromXYZ:nc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),i}const se=sh();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Gi;class ah{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gi===void 0&&(Gi=Jr("canvas")),Gi.width=t.width,Gi.height=t.height;const r=Gi.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Gi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Jr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ni(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let oh=0;class Io{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=Er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ea(r[a].image)):s.push(ea(r[a]))}else s=ea(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function ea(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ah.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ch=0;const na=new k;class He extends br{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=Li,r=Li,s=Fn,a=Ii,o=Cn,l=kn,c=He.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ch++}),this.uuid=Er(),this.name="",this.source=new Io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(na).x}get height(){return this.source.getSize(na).y}get depth(){return this.source.getSize(na).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ks:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ks:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=_l;He.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,r=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,x=(d+1)/2,A=(p+1)/2,w=(h+f)/4,C=(u+_)/4,E=(g+m)/4;return S>x&&S>A?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=w/n,s=C/n):x>A?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=w/r,s=E/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=C/s,r=E/s),this.set(n,r,s,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lh extends br{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new He(r);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Io(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pn extends lh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Rl extends He{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class uh extends He{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zi{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bn):bn.fromBufferAttribute(s,a),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rs.copy(n.boundingBox)),rs.applyMatrix4(t.matrixWorld),this.union(rs)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pr),ss.subVectors(this.max,Pr),Wi.subVectors(t.a,Pr),Xi.subVectors(t.b,Pr),qi.subVectors(t.c,Pr),si.subVectors(Xi,Wi),ai.subVectors(qi,Xi),yi.subVectors(Wi,qi);let e=[0,-si.z,si.y,0,-ai.z,ai.y,0,-yi.z,yi.y,si.z,0,-si.x,ai.z,0,-ai.x,yi.z,0,-yi.x,-si.y,si.x,0,-ai.y,ai.x,0,-yi.y,yi.x,0];return!ia(e,Wi,Xi,qi,ss)||(e=[1,0,0,0,1,0,0,0,1],!ia(e,Wi,Xi,qi,ss))?!1:(as.crossVectors(si,ai),e=[as.x,as.y,as.z],ia(e,Wi,Xi,qi,ss))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Xn=[new k,new k,new k,new k,new k,new k,new k,new k],bn=new k,rs=new zi,Wi=new k,Xi=new k,qi=new k,si=new k,ai=new k,yi=new k,Pr=new k,ss=new k,as=new k,bi=new k;function ia(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){bi.fromArray(i,s);const o=r.x*Math.abs(bi.x)+r.y*Math.abs(bi.y)+r.z*Math.abs(bi.z),l=t.dot(bi),c=e.dot(bi),h=n.dot(bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const hh=new zi,Dr=new k,ra=new k;class ki{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):hh.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);const e=Dr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Dr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(ra)),this.expandByPoint(Dr.copy(t.center).sub(ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const qn=new k,sa=new k,os=new k,oi=new k,aa=new k,cs=new k,oa=new k;class Uo{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){sa.copy(t).add(e).multiplyScalar(.5),os.copy(e).sub(t).normalize(),oi.copy(this.origin).sub(sa);const s=t.distanceTo(e)*.5,a=-this.direction.dot(os),o=oi.dot(this.direction),l=-oi.dot(os),c=oi.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=s*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(sa).addScaledVector(os,f),d}intersectSphere(t,e){qn.subVectors(t.center,this.origin);const n=qn.dot(this.direction),r=qn.dot(qn)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,r,s){aa.subVectors(e,t),cs.subVectors(n,t),oa.crossVectors(aa,cs);let a=this.direction.dot(oa),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;oi.subVectors(this.origin,t);const l=o*this.direction.dot(cs.crossVectors(oi,cs));if(l<0)return null;const c=o*this.direction.dot(aa.cross(oi));if(c<0||l+c>a)return null;const h=-o*oi.dot(oa);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,r,s,a,o,l,c,h,u,f,d,g,_,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,u,f,d,g,_,m)}set(t,e,n,r,s,a,o,l,c,h,u,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Yi.setFromMatrixColumn(t,0).length(),s=1/Yi.setFromMatrixColumn(t,1).length(),a=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fh,t,dh)}lookAt(t,e,n){const r=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ci.crossVectors(n,sn),ci.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ci.crossVectors(n,sn)),ci.normalize(),ls.crossVectors(sn,ci),r[0]=ci.x,r[4]=ls.x,r[8]=sn.x,r[1]=ci.y,r[5]=ls.y,r[9]=sn.y,r[2]=ci.z,r[6]=ls.z,r[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],S=n[7],x=n[11],A=n[15],w=r[0],C=r[4],E=r[8],y=r[12],b=r[1],D=r[5],X=r[9],G=r[13],I=r[2],O=r[6],L=r[10],W=r[14],B=r[3],J=r[7],ut=r[11],ft=r[15];return s[0]=a*w+o*b+l*I+c*B,s[4]=a*C+o*D+l*O+c*J,s[8]=a*E+o*X+l*L+c*ut,s[12]=a*y+o*G+l*W+c*ft,s[1]=h*w+u*b+f*I+d*B,s[5]=h*C+u*D+f*O+d*J,s[9]=h*E+u*X+f*L+d*ut,s[13]=h*y+u*G+f*W+d*ft,s[2]=g*w+_*b+m*I+p*B,s[6]=g*C+_*D+m*O+p*J,s[10]=g*E+_*X+m*L+p*ut,s[14]=g*y+_*G+m*W+p*ft,s[3]=v*w+S*b+x*I+A*B,s[7]=v*C+S*D+x*O+A*J,s[11]=v*E+S*X+x*L+A*ut,s[15]=v*y+S*G+x*W+A*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*u-r*c*u-s*o*f+n*c*f+r*o*d-n*l*d)+_*(+e*l*d-e*c*f+s*a*f-r*a*d+r*c*h-s*l*h)+m*(+e*c*u-e*o*d-s*a*u+n*a*d+s*o*h-n*c*h)+p*(-r*o*h-e*l*u+e*o*f+r*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=u*m*c-_*f*c+_*l*d-o*m*d-u*l*p+o*f*p,S=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,x=h*_*c-g*u*c+g*o*d-a*_*d-h*o*p+a*u*p,A=g*u*l-h*_*l-g*o*f+a*_*f+h*o*m-a*u*m,w=e*v+n*S+r*x+s*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return t[0]=v*C,t[1]=(_*f*s-u*m*s-_*r*d+n*m*d+u*r*p-n*f*p)*C,t[2]=(o*m*s-_*l*s+_*r*c-n*m*c-o*r*p+n*l*p)*C,t[3]=(u*l*s-o*f*s-u*r*c+n*f*c+o*r*d-n*l*d)*C,t[4]=S*C,t[5]=(h*m*s-g*f*s+g*r*d-e*m*d-h*r*p+e*f*p)*C,t[6]=(g*l*s-a*m*s-g*r*c+e*m*c+a*r*p-e*l*p)*C,t[7]=(a*f*s-h*l*s+h*r*c-e*f*c-a*r*d+e*l*d)*C,t[8]=x*C,t[9]=(g*u*s-h*_*s-g*n*d+e*_*d+h*n*p-e*u*p)*C,t[10]=(a*_*s-g*o*s+g*n*c-e*_*c-a*n*p+e*o*p)*C,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*d-e*o*d)*C,t[12]=A*C,t[13]=(h*_*r-g*u*r+g*n*f-e*_*f-h*n*m+e*u*m)*C,t[14]=(g*o*r-a*_*r-g*n*l+e*_*l+a*n*m-e*o*m)*C,t[15]=(a*u*r-h*o*r+h*n*l-e*u*l-a*n*f+e*o*f)*C,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,g=s*u,_=a*h,m=a*u,p=o*u,v=l*c,S=l*h,x=l*u,A=n.x,w=n.y,C=n.z;return r[0]=(1-(_+p))*A,r[1]=(d+x)*A,r[2]=(g-S)*A,r[3]=0,r[4]=(d-x)*w,r[5]=(1-(f+p))*w,r[6]=(m+v)*w,r[7]=0,r[8]=(g+S)*C,r[9]=(m-v)*C,r[10]=(1-(f+_))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Yi.set(r[0],r[1],r[2]).length();const a=Yi.set(r[4],r[5],r[6]).length(),o=Yi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],En.copy(this);const c=1/s,h=1/a,u=1/o;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=Bn,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),d=(n+r)/(n-r);let g,_;if(l)g=s/(a-s),_=a*s/(a-s);else if(o===Bn)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Vs)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=Bn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-r),f=-(e+t)/(e-t),d=-(n+r)/(n-r);let g,_;if(l)g=1/(a-s),_=a/(a-s);else if(o===Bn)g=-2/(a-s),_=-(a+s)/(a-s);else if(o===Vs)g=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Yi=new k,En=new fe,fh=new k(0,0,0),dh=new k(1,1,1),ci=new k,ls=new k,sn=new k,ic=new fe,rc=new Tr;class Ln{constructor(t=0,e=0,n=0,r=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ic.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ic,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rc.setFromEuler(this),this.setFromQuaternion(rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class Cl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ph=0;const sc=new k,Ki=new Tr,Yn=new fe,us=new k,Lr=new k,mh=new k,gh=new Tr,ac=new k(1,0,0),oc=new k(0,1,0),cc=new k(0,0,1),lc={type:"added"},_h={type:"removed"},ji={type:"childadded",child:null},ca={type:"childremoved",child:null};class Me extends br{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new k,e=new Ln,n=new Tr,r=new k(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new fe},normalMatrix:{value:new Zt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(ac,t)}rotateY(t){return this.rotateOnAxis(oc,t)}rotateZ(t){return this.rotateOnAxis(cc,t)}translateOnAxis(t,e){return sc.copy(t).applyQuaternion(this.quaternion),this.position.add(sc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ac,t)}translateY(t){return this.translateOnAxis(oc,t)}translateZ(t){return this.translateOnAxis(cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?us.copy(t):us.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Lr,us,this.up):Yn.lookAt(us,Lr,this.up),this.quaternion.setFromRotationMatrix(Yn),r&&(Yn.extractRotation(r.matrixWorld),Ki.setFromRotationMatrix(Yn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lc),ji.child=t,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_h),ca.child=t,this.dispatchEvent(ca),ca.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lc),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,mh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,gh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Me.DEFAULT_UP=new k(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new k,Kn=new k,la=new k,jn=new k,$i=new k,Zi=new k,uc=new k,ua=new k,ha=new k,fa=new k,da=new he,pa=new he,ma=new he;class Rn{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Tn.subVectors(t,e),r.cross(Tn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Tn.subVectors(r,e),Kn.subVectors(n,e),la.subVectors(t,e);const a=Tn.dot(Tn),o=Tn.dot(Kn),l=Tn.dot(la),c=Kn.dot(Kn),h=Kn.dot(la),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return da.setScalar(0),pa.setScalar(0),ma.setScalar(0),da.fromBufferAttribute(t,e),pa.fromBufferAttribute(t,n),ma.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(da,s.x),a.addScaledVector(pa,s.y),a.addScaledVector(ma,s.z),a}static isFrontFacing(t,e,n,r){return Tn.subVectors(n,e),Kn.subVectors(t,e),Tn.cross(Kn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Tn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Rn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;$i.subVectors(r,n),Zi.subVectors(s,n),ua.subVectors(t,n);const l=$i.dot(ua),c=Zi.dot(ua);if(l<=0&&c<=0)return e.copy(n);ha.subVectors(t,r);const h=$i.dot(ha),u=Zi.dot(ha);if(h>=0&&u<=h)return e.copy(r);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector($i,a);fa.subVectors(t,s);const d=$i.dot(fa),g=Zi.dot(fa);if(g>=0&&d<=g)return e.copy(s);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Zi,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return uc.subVectors(s,r),o=(u-h)/(u-h+(d-g)),e.copy(r).addScaledVector(uc,o);const p=1/(m+_+f);return a=_*p,o=f*p,e.copy(n).addScaledVector($i,a).addScaledVector(Zi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Pl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},hs={h:0,s:0,l:0};function ga(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=se.workingColorSpace){if(t=Lo(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=ga(a,s,t+1/3),this.g=ga(a,s,t),this.b=ga(a,s,t-1/3)}return se.colorSpaceToWorking(this,r),this}setStyle(t,e=Te){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){const n=Pl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return se.workingToColorSpace(Ge.copy(this),t),Math.round(ee(Ge.r*255,0,255))*65536+Math.round(ee(Ge.g*255,0,255))*256+Math.round(ee(Ge.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Ge.copy(this),e);const n=Ge.r,r=Ge.g,s=Ge.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Te){se.workingToColorSpace(Ge.copy(this),t);const e=Ge.r,n=Ge.g,r=Ge.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(hs);const n=qr(li.h,hs.h,e),r=qr(li.s,hs.s,e),s=qr(li.l,hs.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ge=new qt;qt.NAMES=Pl;let xh=0;class Hi extends br{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=Er(),this.name="",this.type="Material",this.blending=dr,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ua,this.blendDst=Na,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ua&&(n.blendSrc=this.blendSrc),this.blendDst!==Na&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class me extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new k,fs=new Yt;let vh=0;class nn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$o,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fs.fromBufferAttribute(this,e),fs.applyMatrix3(t),this.setXY(e,fs.x,fs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ar(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ar(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ar(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ar(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ar(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),r=Ye(r,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$o&&(t.usage=this.usage),t}}class Dl extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ll extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Mh=0;const mn=new fe,_a=new Me,Ji=new k,an=new zi,Ir=new zi,Ne=new k;class be extends br{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Al(t)?Ll:Dl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return _a.lookAt(t),_a.updateMatrix(),this.applyMatrix4(_a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];an.setFromBufferAttribute(s),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(an.min,Ir.min),an.expandByPoint(Ne),Ne.addVectors(an.max,Ir.max),an.expandByPoint(Ne)):(an.expandByPoint(Ir.min),an.expandByPoint(Ir.max))}an.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Ne.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ne));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ne.fromBufferAttribute(o,c),l&&(Ji.fromBufferAttribute(t,c),Ne.add(Ji)),r=Math.max(r,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new k,l[E]=new k;const c=new k,h=new k,u=new k,f=new Yt,d=new Yt,g=new Yt,_=new k,m=new k;function p(E,y,b){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,b),f.fromBufferAttribute(s,E),d.fromBufferAttribute(s,y),g.fromBufferAttribute(s,b),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(D),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(D),o[E].add(_),o[y].add(_),o[b].add(_),l[E].add(m),l[y].add(m),l[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let E=0,y=v.length;E<y;++E){const b=v[E],D=b.start,X=b.count;for(let G=D,I=D+X;G<I;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const S=new k,x=new k,A=new k,w=new k;function C(E){A.fromBufferAttribute(r,E),w.copy(A);const y=o[E];S.copy(y),S.sub(A.multiplyScalar(A.dot(y))).normalize(),x.crossVectors(w,y);const D=x.dot(l[E])<0?-1:1;a.setXYZW(E,S.x,S.y,S.z,D)}for(let E=0,y=v.length;E<y;++E){const b=v[E],D=b.start,X=b.count;for(let G=D,I=D+X;G<I;G+=3)C(t.getX(G+0)),C(t.getX(G+1)),C(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const r=new k,s=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new nn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hc=new fe,Ei=new Uo,ds=new ki,fc=new k,ps=new k,ms=new k,gs=new k,xa=new k,_s=new k,dc=new k,xs=new k;class Kt extends Me{constructor(t=new be,e=new me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){_s.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(xa.fromBufferAttribute(u,t),a?_s.addScaledVector(xa,h):_s.addScaledVector(xa.sub(e),h))}e.add(_s)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ds.copy(n.boundingSphere),ds.applyMatrix4(s),Ei.copy(t.ray).recast(t.near),!(ds.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(ds,fc)===null||Ei.origin.distanceToSquared(fc)>(t.far-t.near)**2))&&(hc.copy(s).invert(),Ei.copy(t.ray).applyMatrix4(hc),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,A=S;x<A;x+=3){const w=o.getX(x),C=o.getX(x+1),E=o.getX(x+2);r=vs(this,p,t,n,c,h,u,w,C,E),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const v=o.getX(m),S=o.getX(m+1),x=o.getX(m+2);r=vs(this,a,t,n,c,h,u,v,S,x),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,A=S;x<A;x+=3){const w=x,C=x+1,E=x+2;r=vs(this,p,t,n,c,h,u,w,C,E),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const v=m,S=m+1,x=m+2;r=vs(this,a,t,n,c,h,u,v,S,x),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function Sh(i,t,e,n,r,s,a,o){let l;if(t.side===je?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===mi,o),l===null)return null;xs.copy(o),xs.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(xs);return c<e.near||c>e.far?null:{distance:c,point:xs.clone(),object:i}}function vs(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,ps),i.getVertexPosition(l,ms),i.getVertexPosition(c,gs);const h=Sh(i,t,e,n,ps,ms,gs,dc);if(h){const u=new k;Rn.getBarycoord(dc,ps,ms,gs,u),r&&(h.uv=Rn.getInterpolatedAttribute(r,o,l,c,u,new Yt)),s&&(h.uv1=Rn.getInterpolatedAttribute(s,o,l,c,u,new Yt)),a&&(h.normal=Rn.getInterpolatedAttribute(a,o,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new k,materialIndex:0};Rn.getNormal(ps,ms,gs,f.normal),h.face=f,h.barycoord=u}return h}class ln extends be{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(_,m,p,v,S,x,A,w,C,E,y){const b=x/C,D=A/E,X=x/2,G=A/2,I=w/2,O=C+1,L=E+1;let W=0,B=0;const J=new k;for(let ut=0;ut<L;ut++){const ft=ut*D-G;for(let wt=0;wt<O;wt++){const Bt=wt*b-X;J[_]=Bt*v,J[m]=ft*S,J[p]=I,c.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[p]=w>0?1:-1,h.push(J.x,J.y,J.z),u.push(wt/C),u.push(1-ut/E),W+=1}}for(let ut=0;ut<E;ut++)for(let ft=0;ft<C;ft++){const wt=f+ft+O*ut,Bt=f+ft+O*(ut+1),Vt=f+(ft+1)+O*(ut+1),it=f+(ft+1)+O*ut;l.push(wt,Bt,it),l.push(Bt,Vt,it),B+=6}o.addGroup(d,B,y),d+=B,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Sr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Ke(i){const t={};for(let e=0;e<i.length;e++){const n=Sr(i[e]);for(const r in n)t[r]=n[r]}return t}function yh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Il(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const Qr={clone:Sr,merge:Ke};var bh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class we extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bh,this.fragmentShader=Eh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Sr(t.uniforms),this.uniformsGroups=yh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ul extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ui=new k,pc=new Yt,mc=new Yt;class tn extends Ul{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,pc,mc),e.subVectors(mc,pc)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Qi=-90,tr=1;class Th extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new tn(Qi,tr,t,e);r.layers=this.layers,this.add(r);const s=new tn(Qi,tr,t,e);s.layers=this.layers,this.add(s);const a=new tn(Qi,tr,t,e);a.layers=this.layers,this.add(a);const o=new tn(Qi,tr,t,e);o.layers=this.layers,this.add(o);const l=new tn(Qi,tr,t,e);l.layers=this.layers,this.add(l);const c=new tn(Qi,tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Nl extends He{constructor(t=[],e=_r,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wh extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Nl(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ln(5,5,5),s=new we({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:ti});s.uniforms.tEquirect.value=e;const a=new Kt(r,s),o=e.minFilter;return e.minFilter===Ii&&(e.minFilter=Fn),new Th(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}class zn extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ah={type:"move"};class va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ah)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class qs{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new qs(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Fl extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Rh extends He{constructor(t=null,e=1,n=1,r,s,a,o,l,c=cn,h=cn,u,f){super(null,a,o,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gc extends nn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const er=new fe,_c=new fe,Ms=[],xc=new zi,Ch=new fe,Ur=new Kt,Nr=new ki;class Ph extends Kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Ch)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),xc.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(xc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),Nr.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),t.ray.intersectsSphere(Nr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,er),_c.multiplyMatrices(n,er),Ur.matrixWorld=_c,Ur.raycast(t,Ms);for(let a=0,o=Ms.length;a<o;a++){const l=Ms[a];l.instanceId=s,l.object=this,e.push(l)}Ms.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new gc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rh(new Float32Array(r*this.count),r,this.count,Ro,On));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ma=new k,Dh=new k,Lh=new Zt;class Ri{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Ma.subVectors(n,e).cross(Dh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ma),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Lh.getNormalMatrix(t),r=this.coplanarPoint(Ma).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ti=new ki,Ih=new Yt(.5,.5),Ss=new k;class No{constructor(t=new Ri,e=new Ri,n=new Ri,r=new Ri,s=new Ri,a=new Ri){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){const r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],_=s[9],m=s[10],p=s[11],v=s[12],S=s[13],x=s[14],A=s[15];if(r[0].setComponents(c-a,d-h,p-g,A-v).normalize(),r[1].setComponents(c+a,d+h,p+g,A+v).normalize(),r[2].setComponents(c+o,d+u,p+_,A+S).normalize(),r[3].setComponents(c-o,d-u,p-_,A-S).normalize(),n)r[4].setComponents(l,f,m,x).normalize(),r[5].setComponents(c-l,d-f,p-m,A-x).normalize();else if(r[4].setComponents(c-l,d-f,p-m,A-x).normalize(),e===Bn)r[5].setComponents(c+l,d+f,p+m,A+x).normalize();else if(e===Vs)r[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(t){Ti.center.set(0,0,0);const e=Ih.distanceTo(t.center);return Ti.radius=.7071067811865476+e,Ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Ss.x=r.normal.x>0?t.max.x:t.min.x,Ss.y=r.normal.y>0?t.max.y:t.min.y,Ss.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ss)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ol extends Hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Gs=new k,Ws=new k,vc=new fe,Fr=new Uo,ys=new ki,Sa=new k,Mc=new k;class Uh extends Me{constructor(t=new be,e=new Ol){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Gs.fromBufferAttribute(e,r-1),Ws.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Gs.distanceTo(Ws);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(r),ys.radius+=s,t.ray.intersectsSphere(ys)===!1)return;vc.copy(r).invert(),Fr.copy(t.ray).applyMatrix4(vc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=c){const p=h.getX(_),v=h.getX(_+1),S=bs(this,t,Fr,l,p,v,_);S&&e.push(S)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(d),p=bs(this,t,Fr,l,_,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=c){const p=bs(this,t,Fr,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=bs(this,t,Fr,l,g-1,d,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function bs(i,t,e,n,r,s,a){const o=i.geometry.attributes.position;if(Gs.fromBufferAttribute(o,r),Ws.fromBufferAttribute(o,s),e.distanceSqToSegment(Gs,Ws,Sa,Mc)>n)return;Sa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Sa);if(!(c<t.near||c>t.far))return{distance:c,point:Mc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Sc=new k,yc=new k;class Nh extends Uh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Sc.fromBufferAttribute(e,r),yc.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Sc.distanceTo(yc);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bl extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const bc=new fe,vo=new Uo,Es=new ki,Ts=new k;class zl extends Me{constructor(t=new be,e=new Bl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(r),Es.radius+=s,t.ray.intersectsSphere(Es)===!1)return;bc.copy(r).invert(),vo.copy(t.ray).applyMatrix4(bc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,_=d;g<_;g++){const m=c.getX(g);Ts.fromBufferAttribute(u,m),Ec(Ts,m,l,r,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,_=d;g<_;g++)Ts.fromBufferAttribute(u,g),Ec(Ts,g,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ec(i,t,e,n,r,s,a){const o=vo.distanceSqToPoint(i);if(o<e){const l=new k;vo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class wr extends He{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kl extends He{constructor(t,e,n=Oi,r,s,a,o=cn,l=cn,c,h=$r,u=1){if(h!==$r&&h!==Zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Io(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Jn extends be{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=n*2+s,_=r+1,m=new k,p=new k;for(let v=0;v<=g;v++){let S=0,x=0,A=0,w=0;if(v<=n){const y=v/n,b=y*Math.PI/2;x=-h-t*Math.cos(b),A=t*Math.sin(b),w=-t*Math.cos(b),S=y*u}else if(v<=n+s){const y=(v-n)/s;x=-h+y*e,A=t,w=0,S=u+y*f}else{const y=(v-n-s)/n,b=y*Math.PI/2;x=h+t*Math.sin(b),A=t*Math.cos(b),w=t*Math.sin(b),S=u+f+y*u}const C=Math.max(0,Math.min(1,S/d));let E=0;v===0?E=.5/r:v===g&&(E=-.5/r);for(let y=0;y<=r;y++){const b=y/r,D=b*Math.PI*2,X=Math.sin(D),G=Math.cos(D);p.x=-A*G,p.y=x,p.z=A*X,o.push(p.x,p.y,p.z),m.set(-A*G,w,A*X),m.normalize(),l.push(m.x,m.y,m.z),c.push(b+E,C)}if(v>0){const y=(v-1)*_;for(let b=0;b<r;b++){const D=y+b,X=y+b+1,G=v*_+b,I=v*_+b+1;a.push(D,X,G),a.push(X,I,G)}}}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ys extends be{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new k,h=new Yt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*r;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ze extends be{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],f=[],d=[];let g=0;const _=[],m=n/2;let p=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2));function v(){const x=new k,A=new k;let w=0;const C=(e-t)/n;for(let E=0;E<=s;E++){const y=[],b=E/s,D=b*(e-t)+t;for(let X=0;X<=r;X++){const G=X/r,I=G*l+o,O=Math.sin(I),L=Math.cos(I);A.x=D*O,A.y=-b*n+m,A.z=D*L,u.push(A.x,A.y,A.z),x.set(O,C,L).normalize(),f.push(x.x,x.y,x.z),d.push(G,1-b),y.push(g++)}_.push(y)}for(let E=0;E<r;E++)for(let y=0;y<s;y++){const b=_[y][E],D=_[y+1][E],X=_[y+1][E+1],G=_[y][E+1];(t>0||y!==0)&&(h.push(b,D,G),w+=3),(e>0||y!==s-1)&&(h.push(D,X,G),w+=3)}c.addGroup(p,w,0),p+=w}function S(x){const A=g,w=new Yt,C=new k;let E=0;const y=x===!0?t:e,b=x===!0?1:-1;for(let X=1;X<=r;X++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;const D=g;for(let X=0;X<=r;X++){const I=X/r*l+o,O=Math.cos(I),L=Math.sin(I);C.x=y*L,C.y=m*b,C.z=y*O,u.push(C.x,C.y,C.z),f.push(0,b,0),w.x=O*.5+.5,w.y=L*.5*b+.5,d.push(w.x,w.y),g++}for(let X=0;X<r;X++){const G=A+X,I=D+X;x===!0?h.push(I,I+1,G):h.push(I+1,I,G),E+=3}c.addGroup(p,E,x===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ts extends ze{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ts(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class es extends be{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],a=[];o(r),c(n),h(),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(s.slice(),3)),this.setAttribute("uv",new te(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const S=new k,x=new k,A=new k;for(let w=0;w<e.length;w+=3)d(e[w+0],S),d(e[w+1],x),d(e[w+2],A),l(S,x,A,v)}function l(v,S,x,A){const w=A+1,C=[];for(let E=0;E<=w;E++){C[E]=[];const y=v.clone().lerp(x,E/w),b=S.clone().lerp(x,E/w),D=w-E;for(let X=0;X<=D;X++)X===0&&E===w?C[E][X]=y:C[E][X]=y.clone().lerp(b,X/D)}for(let E=0;E<w;E++)for(let y=0;y<2*(w-E)-1;y++){const b=Math.floor(y/2);y%2===0?(f(C[E][b+1]),f(C[E+1][b]),f(C[E][b])):(f(C[E][b+1]),f(C[E+1][b+1]),f(C[E+1][b]))}}function c(v){const S=new k;for(let x=0;x<s.length;x+=3)S.x=s[x+0],S.y=s[x+1],S.z=s[x+2],S.normalize().multiplyScalar(v),s[x+0]=S.x,s[x+1]=S.y,s[x+2]=S.z}function h(){const v=new k;for(let S=0;S<s.length;S+=3){v.x=s[S+0],v.y=s[S+1],v.z=s[S+2];const x=m(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;a.push(x,1-A)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){const S=a[v+0],x=a[v+2],A=a[v+4],w=Math.max(S,x,A),C=Math.min(S,x,A);w>.9&&C<.1&&(S<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function d(v,S){const x=v*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function g(){const v=new k,S=new k,x=new k,A=new k,w=new Yt,C=new Yt,E=new Yt;for(let y=0,b=0;y<s.length;y+=9,b+=6){v.set(s[y+0],s[y+1],s[y+2]),S.set(s[y+3],s[y+4],s[y+5]),x.set(s[y+6],s[y+7],s[y+8]),w.set(a[b+0],a[b+1]),C.set(a[b+2],a[b+3]),E.set(a[b+4],a[b+5]),A.copy(v).add(S).add(x).divideScalar(3);const D=m(A);_(w,b+0,v,D),_(C,b+2,S,D),_(E,b+4,x,D)}}function _(v,S,x,A){A<0&&v.x===1&&(a[S]=v.x-1),x.x===0&&x.z===0&&(a[S]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new es(t.vertices,t.indices,t.radius,t.details)}}class Fo extends es{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fo(t.radius,t.detail)}}class Oo extends es{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Oo(t.radius,t.detail)}}class Ks extends es{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ks(t.radius,t.detail)}}class $e extends be{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const v=p*f-a;for(let S=0;S<c;S++){const x=S*u-s;g.push(x,-v,0),_.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const S=v+c*p,x=v+c*(p+1),A=v+1+c*(p+1),w=v+1+c*p;d.push(S,x,w),d.push(x,A,w)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $e(t.width,t.height,t.widthSegments,t.heightSegments)}}class Bo extends be{constructor(t=.5,e=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/r,d=new k,g=new Yt;for(let _=0;_<=r;_++){for(let m=0;m<=n;m++){const p=s+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<r;_++){const m=_*(n+1);for(let p=0;p<n;p++){const v=p+m,S=v,x=v+n+1,A=v+n+2,w=v+1;o.push(S,x,w),o.push(x,A,w)}}this.setIndex(o),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ke extends be{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new k,f=new k,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const v=[],S=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){const w=A/e;u.x=-t*Math.cos(r+w*s)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(r+w*s)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(w+x,1-S),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const S=h[p][v+1],x=h[p][v],A=h[p+1][v],w=h[p+1][v+1];(p!==0||a>0)&&d.push(S,x,w),(p!==n-1||l<Math.PI)&&d.push(x,A,w)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Nn extends be{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],o=[],l=[],c=[],h=new k,u=new k,f=new k;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){const _=g/r*s,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){const _=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,v=(r+1)*d+g;a.push(_,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Fh extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class oe extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Oh extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Bh extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ya={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class zh{constructor(t,e,n){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const kh=new zh;class zo{constructor(t){this.manager=t!==void 0?t:kh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}zo.DEFAULT_MATERIAL_NAME="__DEFAULT";const nr=new WeakMap;class Hh extends zo{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=ya.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let u=nr.get(a);u===void 0&&(u=[],nr.set(a,u)),u.push({onLoad:e,onError:r})}return a}const o=Jr("img");function l(){h(),e&&e(this);const u=nr.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}nr.delete(this),s.manager.itemEnd(t)}function c(u){h(),r&&r(u),ya.remove(`image:${t}`);const f=nr.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}nr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ya.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}}class Hl extends zo{constructor(t){super(t)}load(t,e,n,r){const s=new He,a=new Hh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}}class js extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Vl extends js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ba=new fe,Tc=new k,wc=new k;class ko{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new No,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Tc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tc),wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wc),e.updateMatrixWorld(),ba.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ba,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ba)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Vh extends ko{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Mr*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||r!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=r,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Gh extends js{constructor(t,e,n=0,r=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Vh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Ac=new fe,Or=new k,Ea=new k;class Wh extends ko{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Yt(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Or.setFromMatrixPosition(t.matrixWorld),n.position.copy(Or),Ea.copy(n.position),Ea.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ea),n.updateMatrixWorld(),r.makeTranslation(-Or.x,-Or.y,-Or.z),Ac.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ac,n.coordinateSystem,n.reversedDepth)}}class Ze extends js{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Wh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ho extends Ul{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Xh extends ko{constructor(){super(new Ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qh extends js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new Xh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Yh extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Kh{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Rc(i,t,e,n){const r=jh(n);switch(e){case Sl:return i*t;case Ro:return i*t/r.components*r.byteLength;case Co:return i*t/r.components*r.byteLength;case bl:return i*t*2/r.components*r.byteLength;case Po:return i*t*2/r.components*r.byteLength;case yl:return i*t*3/r.components*r.byteLength;case Cn:return i*t*4/r.components*r.byteLength;case Do:return i*t*4/r.components*r.byteLength;case Ls:case Is:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Us:case Ns:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:case ja:return Math.max(i,16)*Math.max(t,8)/4;case qa:case Ka:return Math.max(i,8)*Math.max(t,8)/2;case $a:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case eo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case no:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case io:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ro:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ao:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case oo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case lo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case uo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ho:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fs:case po:case mo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case El:case go:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _o:case xo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jh(i){switch(i){case kn:case xl:return{byteLength:1,components:1};case Kr:case vl:case ei:return{byteLength:2,components:1};case wo:case Ao:return{byteLength:2,components:4};case Oi:case To:case On:return{byteLength:4,components:1};case Ml:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Gl(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function $h(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Zh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Qh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,af=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,hf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ff=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Sf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,yf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,bf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Af=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,If=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Nf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Of=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Wf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Xf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,$f=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Zf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,td=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ed=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,id=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ad=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,od=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ld=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ud=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,pd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,md=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,gd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_d=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Md=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Sd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ed=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Td=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ad=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ld=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Id=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ud=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Nd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Fd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Od=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,zd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kd=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Hd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wd=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xd=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,qd=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,$d=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jd=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,rp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSEDEPTHBUF
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ap=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,up=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,fp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_p=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,yp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ep=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,wp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ap=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Cp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:Zh,alphahash_pars_fragment:Jh,alphamap_fragment:Qh,alphamap_pars_fragment:tf,alphatest_fragment:ef,alphatest_pars_fragment:nf,aomap_fragment:rf,aomap_pars_fragment:sf,batching_pars_vertex:af,batching_vertex:of,begin_vertex:cf,beginnormal_vertex:lf,bsdfs:uf,iridescence_fragment:hf,bumpmap_pars_fragment:ff,clipping_planes_fragment:df,clipping_planes_pars_fragment:pf,clipping_planes_pars_vertex:mf,clipping_planes_vertex:gf,color_fragment:_f,color_pars_fragment:xf,color_pars_vertex:vf,color_vertex:Mf,common:Sf,cube_uv_reflection_fragment:yf,defaultnormal_vertex:bf,displacementmap_pars_vertex:Ef,displacementmap_vertex:Tf,emissivemap_fragment:wf,emissivemap_pars_fragment:Af,colorspace_fragment:Rf,colorspace_pars_fragment:Cf,envmap_fragment:Pf,envmap_common_pars_fragment:Df,envmap_pars_fragment:Lf,envmap_pars_vertex:If,envmap_physical_pars_fragment:Wf,envmap_vertex:Uf,fog_vertex:Nf,fog_pars_vertex:Ff,fog_fragment:Of,fog_pars_fragment:Bf,gradientmap_pars_fragment:zf,lightmap_pars_fragment:kf,lights_lambert_fragment:Hf,lights_lambert_pars_fragment:Vf,lights_pars_begin:Gf,lights_toon_fragment:Xf,lights_toon_pars_fragment:qf,lights_phong_fragment:Yf,lights_phong_pars_fragment:Kf,lights_physical_fragment:jf,lights_physical_pars_fragment:$f,lights_fragment_begin:Zf,lights_fragment_maps:Jf,lights_fragment_end:Qf,logdepthbuf_fragment:td,logdepthbuf_pars_fragment:ed,logdepthbuf_pars_vertex:nd,logdepthbuf_vertex:id,map_fragment:rd,map_pars_fragment:sd,map_particle_fragment:ad,map_particle_pars_fragment:od,metalnessmap_fragment:cd,metalnessmap_pars_fragment:ld,morphinstance_vertex:ud,morphcolor_vertex:hd,morphnormal_vertex:fd,morphtarget_pars_vertex:dd,morphtarget_vertex:pd,normal_fragment_begin:md,normal_fragment_maps:gd,normal_pars_fragment:_d,normal_pars_vertex:xd,normal_vertex:vd,normalmap_pars_fragment:Md,clearcoat_normal_fragment_begin:Sd,clearcoat_normal_fragment_maps:yd,clearcoat_pars_fragment:bd,iridescence_pars_fragment:Ed,opaque_fragment:Td,packing:wd,premultiplied_alpha_fragment:Ad,project_vertex:Rd,dithering_fragment:Cd,dithering_pars_fragment:Pd,roughnessmap_fragment:Dd,roughnessmap_pars_fragment:Ld,shadowmap_pars_fragment:Id,shadowmap_pars_vertex:Ud,shadowmap_vertex:Nd,shadowmask_pars_fragment:Fd,skinbase_vertex:Od,skinning_pars_vertex:Bd,skinning_vertex:zd,skinnormal_vertex:kd,specularmap_fragment:Hd,specularmap_pars_fragment:Vd,tonemapping_fragment:Gd,tonemapping_pars_fragment:Wd,transmission_fragment:Xd,transmission_pars_fragment:qd,uv_pars_fragment:Yd,uv_pars_vertex:Kd,uv_vertex:jd,worldpos_vertex:$d,background_vert:Zd,background_frag:Jd,backgroundCube_vert:Qd,backgroundCube_frag:tp,cube_vert:ep,cube_frag:np,depth_vert:ip,depth_frag:rp,distanceRGBA_vert:sp,distanceRGBA_frag:ap,equirect_vert:op,equirect_frag:cp,linedashed_vert:lp,linedashed_frag:up,meshbasic_vert:hp,meshbasic_frag:fp,meshlambert_vert:dp,meshlambert_frag:pp,meshmatcap_vert:mp,meshmatcap_frag:gp,meshnormal_vert:_p,meshnormal_frag:xp,meshphong_vert:vp,meshphong_frag:Mp,meshphysical_vert:Sp,meshphysical_frag:yp,meshtoon_vert:bp,meshtoon_frag:Ep,points_vert:Tp,points_frag:wp,shadow_vert:Ap,shadow_frag:Rp,sprite_vert:Cp,sprite_frag:Pp},Lt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Un={basic:{uniforms:Ke([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ke([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ke([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ke([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ke([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ke([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ke([Lt.points,Lt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ke([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ke([Lt.common,Lt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ke([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ke([Lt.sprite,Lt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Ke([Lt.common,Lt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Ke([Lt.lights,Lt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Un.physical={uniforms:Ke([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const ws={r:0,b:0,g:0},wi=new Ln,Dp=new fe;function Lp(i,t,e,n,r,s,a){const o=new qt(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function _(S){let x=!1;const A=g(S);A===null?p(o,l):A&&A.isColor&&(p(A,1),x=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,x){const A=g(x);A&&(A.isCubeTexture||A.mapping===Xs)?(h===void 0&&(h=new Kt(new ln(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:Sr(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),wi.copy(x.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dp.makeRotationFromEuler(wi)),h.material.toneMapped=se.getTransfer(A.colorSpace)!==le,(u!==A||f!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Kt(new $e(2,2),new we({name:"BackgroundMaterial",uniforms:Sr(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=se.getTransfer(A.colorSpace)!==le,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,x){S.getRGB(ws,Il(i)),n.buffers.color.setClear(ws.r,ws.g,ws.b,x,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,x=1){o.set(S),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:_,addToRenderList:m,dispose:v}}function Ip(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,a=!1;function o(b,D,X,G,I){let O=!1;const L=u(G,X,D);s!==L&&(s=L,c(s.object)),O=d(b,G,X,I),O&&g(b,G,X,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,x(b,D,X,G),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,D,X){const G=X.wireframe===!0;let I=n[b.id];I===void 0&&(I={},n[b.id]=I);let O=I[D.id];O===void 0&&(O={},I[D.id]=O);let L=O[G];return L===void 0&&(L=f(l()),O[G]=L),L}function f(b){const D=[],X=[],G=[];for(let I=0;I<e;I++)D[I]=0,X[I]=0,G[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:X,attributeDivisors:G,object:b,attributes:{},index:null}}function d(b,D,X,G){const I=s.attributes,O=D.attributes;let L=0;const W=X.getAttributes();for(const B in W)if(W[B].location>=0){const ut=I[B];let ft=O[B];if(ft===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor)),ut===void 0||ut.attribute!==ft||ft&&ut.data!==ft.data)return!0;L++}return s.attributesNum!==L||s.index!==G}function g(b,D,X,G){const I={},O=D.attributes;let L=0;const W=X.getAttributes();for(const B in W)if(W[B].location>=0){let ut=O[B];ut===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor));const ft={};ft.attribute=ut,ut&&ut.data&&(ft.data=ut.data),I[B]=ft,L++}s.attributes=I,s.attributesNum=L,s.index=G}function _(){const b=s.newAttributes;for(let D=0,X=b.length;D<X;D++)b[D]=0}function m(b){p(b,0)}function p(b,D){const X=s.newAttributes,G=s.enabledAttributes,I=s.attributeDivisors;X[b]=1,G[b]===0&&(i.enableVertexAttribArray(b),G[b]=1),I[b]!==D&&(i.vertexAttribDivisor(b,D),I[b]=D)}function v(){const b=s.newAttributes,D=s.enabledAttributes;for(let X=0,G=D.length;X<G;X++)D[X]!==b[X]&&(i.disableVertexAttribArray(X),D[X]=0)}function S(b,D,X,G,I,O,L){L===!0?i.vertexAttribIPointer(b,D,X,I,O):i.vertexAttribPointer(b,D,X,G,I,O)}function x(b,D,X,G){_();const I=G.attributes,O=X.getAttributes(),L=D.defaultAttributeValues;for(const W in O){const B=O[W];if(B.location>=0){let J=I[W];if(J===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),J!==void 0){const ut=J.normalized,ft=J.itemSize,wt=t.get(J);if(wt===void 0)continue;const Bt=wt.buffer,Vt=wt.type,it=wt.bytesPerElement,xt=Vt===i.INT||Vt===i.UNSIGNED_INT||J.gpuType===To;if(J.isInterleavedBufferAttribute){const pt=J.data,z=pt.stride,Y=J.offset;if(pt.isInstancedInterleavedBuffer){for(let ot=0;ot<B.locationSize;ot++)p(B.location+ot,pt.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let ot=0;ot<B.locationSize;ot++)m(B.location+ot);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let ot=0;ot<B.locationSize;ot++)S(B.location+ot,ft/B.locationSize,Vt,ut,z*it,(Y+ft/B.locationSize*ot)*it,xt)}else{if(J.isInstancedBufferAttribute){for(let pt=0;pt<B.locationSize;pt++)p(B.location+pt,J.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let pt=0;pt<B.locationSize;pt++)m(B.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let pt=0;pt<B.locationSize;pt++)S(B.location+pt,ft/B.locationSize,Vt,ut,ft*it,ft/B.locationSize*pt*it,xt)}}else if(L!==void 0){const ut=L[W];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(B.location,ut);break;case 3:i.vertexAttrib3fv(B.location,ut);break;case 4:i.vertexAttrib4fv(B.location,ut);break;default:i.vertexAttrib1fv(B.location,ut)}}}}v()}function A(){E();for(const b in n){const D=n[b];for(const X in D){const G=D[X];for(const I in G)h(G[I].object),delete G[I];delete D[X]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;const D=n[b.id];for(const X in D){const G=D[X];for(const I in G)h(G[I].object),delete G[I];delete D[X]}delete n[b.id]}function C(b){for(const D in n){const X=n[D];if(X[b.id]===void 0)continue;const G=X[b.id];for(const I in G)h(G[I].object),delete G[I];delete X[b.id]}}function E(){y(),a=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:E,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Up(i,t,e){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Np(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==Cn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const E=C===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==kn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==On&&!E)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:A,maxSamples:w}}function Fp(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new Ri,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{const v=s?0:n,S=v*4;let x=p.clippingState||null;l.value=x,x=h(g,f,S,d);for(let A=0;A!==S;++A)x[A]=e[A];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,x=d;S!==_;++S,x+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Op(i){let t=new WeakMap;function e(a,o){return o===Ga?a.mapping=_r:o===Wa&&(a.mapping=xr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ga||o===Wa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new wh(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const ur=4,Cc=[.125,.215,.35,.446,.526,.582],Di=20,Ta=new Ho,Pc=new qt;let wa=null,Aa=0,Ra=0,Ca=!1;const Ci=(1+Math.sqrt(5))/2,ir=1/Ci,Dc=[new k(-Ci,ir,0),new k(Ci,ir,0),new k(-ir,0,Ci),new k(ir,0,Ci),new k(0,Ci,-ir),new k(0,Ci,ir),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Bp=new k;class Lc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:a=256,position:o=Bp}=s;wa=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wa,Aa,Ra),this._renderer.xr.enabled=Ca,t.scissorTest=!1,As(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_r||t.mapping===xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wa=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:ei,format:Cn,colorSpace:vr,depthBuffer:!1},r=Ic(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ic(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zp(s)),this._blurMaterial=kp(s,t,e)}return r}_compileMaterial(t){const e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,Ta)}_sceneToCubeUV(t,e,n,r,s){const l=new tn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Pc),u.toneMapping=pi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const _=new me({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),m=new Kt(new ln,_);let p=!1;const v=t.background;v?v.isColor&&(_.color.copy(v),t.background=null,p=!0):(_.color.copy(Pc),p=!0);for(let S=0;S<6;S++){const x=S%3;x===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[S],s.y,s.z)):x===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[S]));const A=this._cubeSize;As(r,x*A,S>2?A:0,A,A),u.setRenderTarget(r),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===_r||t.mapping===xr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Kt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;As(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ta)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Dc[(r-s-1)%Dc.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Kt(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Di-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):Di;m>Di&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Di}`);const p=[];let v=0;for(let C=0;C<Di;++C){const E=C/_,y=Math.exp(-E*E/2);p.push(y),C===0?v+=y:C<m&&(v+=2*y)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const x=this._sizeLods[r],A=3*x*(r>S-ur?r-S+ur:0),w=4*(this._cubeSize-x);As(e,A,w,3*x,2*x),l.setRenderTarget(e),l.render(u,Ta)}}function zp(i){const t=[],e=[],n=[];let r=i;const s=i-ur+1+Cc.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>i-ur?l=Cc[a-i+ur-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*d),S=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let w=0;w<d;w++){const C=w%3*2/3-1,E=w>2?0:-1,y=[C,E,0,C+2/3,E,0,C+2/3,E+1,0,C,E,0,C+2/3,E+1,0,C,E+1,0];v.set(y,_*g*w),S.set(f,m*g*w);const b=[w,w,w,w,w,w];x.set(b,p*g*w)}const A=new be;A.setAttribute("position",new nn(v,_)),A.setAttribute("uv",new nn(S,m)),A.setAttribute("faceIndex",new nn(x,p)),t.push(A),r>ur&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ic(i,t,e){const n=new Pn(i,t,e);return n.texture.mapping=Xs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function As(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function kp(i,t,e){const n=new Float32Array(Di),r=new k(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Vo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Uc(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Nc(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Vo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Hp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ga||l===Wa,h=l===_r||l===xr;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Lc(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&r(d)?(e===null&&(e=new Lc(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Vp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&pr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Gp(i,t,e,n){const r={},s=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const v=d.array;_=d.version;for(let S=0,x=v.length;S<x;S+=3){const A=v[S+0],w=v[S+1],C=v[S+2];f.push(A,w,w,C,C,A)}}else if(g!==void 0){const v=g.array;_=g.version;for(let S=0,x=v.length/3-1;S<x;S+=3){const A=S+0,w=S+1,C=S+2;f.push(A,w,w,C,C,A)}}else return;const m=new(Al(f)?Ll:Dl)(f,1);m.version=_;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Wp(i,t,e){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*_[v];e.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Xp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function qp(i,t,e){const n=new WeakMap,r=new he;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let y=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let S=0;d===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let x=o.attributes.position.count*S,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const w=new Float32Array(x*A*4*u),C=new Rl(w,x,A,u);C.type=On,C.needsUpdate=!0;const E=S*4;for(let b=0;b<u;b++){const D=m[b],X=p[b],G=v[b],I=x*A*4*b;for(let O=0;O<D.count;O++){const L=O*E;d===!0&&(r.fromBufferAttribute(D,O),w[I+L+0]=r.x,w[I+L+1]=r.y,w[I+L+2]=r.z,w[I+L+3]=0),g===!0&&(r.fromBufferAttribute(X,O),w[I+L+4]=r.x,w[I+L+5]=r.y,w[I+L+6]=r.z,w[I+L+7]=0),_===!0&&(r.fromBufferAttribute(G,O),w[I+L+8]=r.x,w[I+L+9]=r.y,w[I+L+10]=r.z,w[I+L+11]=G.itemSize===4?r.w:1)}}f={count:u,texture:C,size:new Yt(x,A)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];const g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Yp(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const Wl=new He,Fc=new kl(1,1),Xl=new Rl,ql=new uh,Yl=new Nl,Oc=[],Bc=[],zc=new Float32Array(16),kc=new Float32Array(9),Hc=new Float32Array(4);function Ar(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Oc[r];if(s===void 0&&(s=new Float32Array(r),Oc[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $s(i,t){let e=Bc[t];e===void 0&&(e=new Int32Array(t),Bc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function $p(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function Zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function Jp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ie(e,n))return;Hc.set(n),i.uniformMatrix2fv(this.addr,!1,Hc),Ue(e,n)}}function Qp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ie(e,n))return;kc.set(n),i.uniformMatrix3fv(this.addr,!1,kc),Ue(e,n)}}function tm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ie(e,n))return;zc.set(n),i.uniformMatrix4fv(this.addr,!1,zc),Ue(e,n)}}function em(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function sm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function lm(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Fc.compareFunction=wl,s=Fc):s=Wl,e.setTexture2D(t||s,r)}function um(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||ql,r)}function hm(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Yl,r)}function fm(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Xl,r)}function dm(i){switch(i){case 5126:return Kp;case 35664:return jp;case 35665:return $p;case 35666:return Zp;case 35674:return Jp;case 35675:return Qp;case 35676:return tm;case 5124:case 35670:return em;case 35667:case 35671:return nm;case 35668:case 35672:return im;case 35669:case 35673:return rm;case 5125:return sm;case 36294:return am;case 36295:return om;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return hm;case 36289:case 36303:case 36311:case 36292:return fm}}function pm(i,t){i.uniform1fv(this.addr,t)}function mm(i,t){const e=Ar(t,this.size,2);i.uniform2fv(this.addr,e)}function gm(i,t){const e=Ar(t,this.size,3);i.uniform3fv(this.addr,e)}function _m(i,t){const e=Ar(t,this.size,4);i.uniform4fv(this.addr,e)}function xm(i,t){const e=Ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vm(i,t){const e=Ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Mm(i,t){const e=Ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sm(i,t){i.uniform1iv(this.addr,t)}function ym(i,t){i.uniform2iv(this.addr,t)}function bm(i,t){i.uniform3iv(this.addr,t)}function Em(i,t){i.uniform4iv(this.addr,t)}function Tm(i,t){i.uniform1uiv(this.addr,t)}function wm(i,t){i.uniform2uiv(this.addr,t)}function Am(i,t){i.uniform3uiv(this.addr,t)}function Rm(i,t){i.uniform4uiv(this.addr,t)}function Cm(i,t,e){const n=this.cache,r=t.length,s=$s(e,r);Ie(n,s)||(i.uniform1iv(this.addr,s),Ue(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Wl,s[a])}function Pm(i,t,e){const n=this.cache,r=t.length,s=$s(e,r);Ie(n,s)||(i.uniform1iv(this.addr,s),Ue(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||ql,s[a])}function Dm(i,t,e){const n=this.cache,r=t.length,s=$s(e,r);Ie(n,s)||(i.uniform1iv(this.addr,s),Ue(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Yl,s[a])}function Lm(i,t,e){const n=this.cache,r=t.length,s=$s(e,r);Ie(n,s)||(i.uniform1iv(this.addr,s),Ue(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Xl,s[a])}function Im(i){switch(i){case 5126:return pm;case 35664:return mm;case 35665:return gm;case 35666:return _m;case 35674:return xm;case 35675:return vm;case 35676:return Mm;case 5124:case 35670:return Sm;case 35667:case 35671:return ym;case 35668:case 35672:return bm;case 35669:case 35673:return Em;case 5125:return Tm;case 36294:return wm;case 36295:return Am;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return Pm;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Lm}}class Um{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dm(e.type)}}class Nm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Im(e.type)}}class Fm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const Pa=/(\w+)(\])?(\[|\.)?/g;function Vc(i,t){i.seq.push(t),i.map[t.id]=t}function Om(i,t,e){const n=i.name,r=n.length;for(Pa.lastIndex=0;;){const s=Pa.exec(n),a=Pa.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Vc(e,c===void 0?new Um(o,i,t):new Nm(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Fm(o),Vc(e,u)),e=u}}}class Os{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);Om(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function Gc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Bm=37297;let zm=0;function km(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Wc=new Zt;function Hm(i){se._getMatrix(Wc,se.workingColorSpace,i);const t=`mat3( ${Wc.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Hs:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+km(i.getShaderSource(t),o)}else return s}function Vm(i,t){const e=Hm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gm(i,t){let e;switch(t){case hl:e="Linear";break;case fl:e="Reinhard";break;case dl:e="Cineon";break;case Eo:e="ACESFilmic";break;case ml:e="AgX";break;case gl:e="Neutral";break;case pl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Rs=new k;function Wm(){se.getLuminanceCoefficients(Rs);const i=Rs.x.toFixed(4),t=Rs.y.toFixed(4),e=Rs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function qm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ym(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function kr(i){return i!==""}function qc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Km=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mo(i){return i.replace(Km,$m)}const jm=new Map;function $m(i,t){let e=Jt[t];if(e===void 0){const n=jm.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mo(e)}const Zm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(i){return i.replace(Zm,Jm)}function Jm(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function jc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Qm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ll?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function t0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _r:case xr:t="ENVMAP_TYPE_CUBE";break;case Xs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function e0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xr:t="ENVMAP_MODE_REFRACTION";break}return t}function n0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ul:t="ENVMAP_BLENDING_MULTIPLY";break;case Au:t="ENVMAP_BLENDING_MIX";break;case Ru:t="ENVMAP_BLENDING_ADD";break}return t}function i0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function r0(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Qm(e),c=t0(e),h=e0(e),u=n0(e),f=i0(e),d=Xm(e),g=qm(s),_=r.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(kr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(kr).join(`
`),p.length>0&&(p+=`
`)):(m=[jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),p=[jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==pi?Gm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Vm("linearToOutputTexel",e.outputColorSpace),Wm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),a=Mo(a),a=qc(a,e),a=Yc(a,e),o=Mo(o),o=qc(o,e),o=Yc(o,e),a=Kc(a),o=Kc(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Zo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=v+m+a,x=v+p+o,A=Gc(r,r.VERTEX_SHADER,S),w=Gc(r,r.FRAGMENT_SHADER,x);r.attachShader(_,A),r.attachShader(_,w),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function C(D){if(i.debug.checkShaderErrors){const X=r.getProgramInfoLog(_)||"",G=r.getShaderInfoLog(A)||"",I=r.getShaderInfoLog(w)||"",O=X.trim(),L=G.trim(),W=I.trim();let B=!0,J=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,A,w);else{const ut=Xc(r,A,"vertex"),ft=Xc(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+ut+`
`+ft)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(L===""||W==="")&&(J=!1);J&&(D.diagnostics={runnable:B,programLog:O,vertexShader:{log:L,prefix:m},fragmentShader:{log:W,prefix:p}})}r.deleteShader(A),r.deleteShader(w),E=new Os(r,_),y=Ym(r,_)}let E;this.getUniforms=function(){return E===void 0&&C(this),E};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(_,Bm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=w,this}let s0=0;class a0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new o0(t),e.set(t,n)),n}}class o0{constructor(t){this.id=s0++,this.code=t,this.usedTimes=0}}function c0(i,t,e,n,r,s,a){const o=new Cl,l=new a0,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,b,D,X,G){const I=X.fog,O=G.geometry,L=y.isMeshStandardMaterial?X.environment:null,W=(y.isMeshStandardMaterial?e:t).get(y.envMap||L),B=W&&W.mapping===Xs?W.image.height:null,J=g[y.type];y.precision!==null&&(d=r.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const ut=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ft=ut!==void 0?ut.length:0;let wt=0;O.morphAttributes.position!==void 0&&(wt=1),O.morphAttributes.normal!==void 0&&(wt=2),O.morphAttributes.color!==void 0&&(wt=3);let Bt,Vt,it,xt;if(J){const jt=Un[J];Bt=jt.vertexShader,Vt=jt.fragmentShader}else Bt=y.vertexShader,Vt=y.fragmentShader,l.update(y),it=l.getVertexShaderID(y),xt=l.getFragmentShaderID(y);const pt=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),Y=G.isInstancedMesh===!0,ot=G.isBatchedMesh===!0,Ut=!!y.map,Nt=!!y.matcap,F=!!W,Qt=!!y.aoMap,Q=!!y.lightMap,Z=!!y.bumpMap,$=!!y.normalMap,nt=!!y.displacementMap,tt=!!y.emissiveMap,ct=!!y.metalnessMap,Ct=!!y.roughnessMap,At=y.anisotropy>0,R=y.clearcoat>0,M=y.dispersion>0,H=y.iridescence>0,j=y.sheen>0,et=y.transmission>0,K=At&&!!y.anisotropyMap,gt=R&&!!y.clearcoatMap,ht=R&&!!y.clearcoatNormalMap,mt=R&&!!y.clearcoatRoughnessMap,Et=H&&!!y.iridescenceMap,at=H&&!!y.iridescenceThicknessMap,St=j&&!!y.sheenColorMap,Rt=j&&!!y.sheenRoughnessMap,Pt=!!y.specularMap,Tt=!!y.specularColorMap,kt=!!y.specularIntensityMap,V=et&&!!y.transmissionMap,yt=et&&!!y.thicknessMap,vt=!!y.gradientMap,It=!!y.alphaMap,Mt=y.alphaTest>0,lt=!!y.alphaHash,Ft=!!y.extensions;let Gt=pi;y.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Gt=i.toneMapping);const re={shaderID:J,shaderType:y.type,shaderName:y.name,vertexShader:Bt,fragmentShader:Vt,defines:y.defines,customVertexShaderID:it,customFragmentShaderID:xt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:ot,batchingColor:ot&&G._colorsTexture!==null,instancing:Y,instancingColor:Y&&G.instanceColor!==null,instancingMorph:Y&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:vr,alphaToCoverage:!!y.alphaToCoverage,map:Ut,matcap:Nt,envMap:F,envMapMode:F&&W.mapping,envMapCubeUVHeight:B,aoMap:Qt,lightMap:Q,bumpMap:Z,normalMap:$,displacementMap:f&&nt,emissiveMap:tt,normalMapObjectSpace:$&&y.normalMapType===Lu,normalMapTangentSpace:$&&y.normalMapType===Tl,metalnessMap:ct,roughnessMap:Ct,anisotropy:At,anisotropyMap:K,clearcoat:R,clearcoatMap:gt,clearcoatNormalMap:ht,clearcoatRoughnessMap:mt,dispersion:M,iridescence:H,iridescenceMap:Et,iridescenceThicknessMap:at,sheen:j,sheenColorMap:St,sheenRoughnessMap:Rt,specularMap:Pt,specularColorMap:Tt,specularIntensityMap:kt,transmission:et,transmissionMap:V,thicknessMap:yt,gradientMap:vt,opaque:y.transparent===!1&&y.blending===dr&&y.alphaToCoverage===!1,alphaMap:It,alphaTest:Mt,alphaHash:lt,combine:y.combine,mapUv:Ut&&_(y.map.channel),aoMapUv:Qt&&_(y.aoMap.channel),lightMapUv:Q&&_(y.lightMap.channel),bumpMapUv:Z&&_(y.bumpMap.channel),normalMapUv:$&&_(y.normalMap.channel),displacementMapUv:nt&&_(y.displacementMap.channel),emissiveMapUv:tt&&_(y.emissiveMap.channel),metalnessMapUv:ct&&_(y.metalnessMap.channel),roughnessMapUv:Ct&&_(y.roughnessMap.channel),anisotropyMapUv:K&&_(y.anisotropyMap.channel),clearcoatMapUv:gt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:ht&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:at&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:St&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&_(y.sheenRoughnessMap.channel),specularMapUv:Pt&&_(y.specularMap.channel),specularColorMapUv:Tt&&_(y.specularColorMap.channel),specularIntensityMapUv:kt&&_(y.specularIntensityMap.channel),transmissionMapUv:V&&_(y.transmissionMap.channel),thicknessMapUv:yt&&_(y.thicknessMap.channel),alphaMapUv:It&&_(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&($||At),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!O.attributes.uv&&(Ut||It),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:z,skinning:G.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:wt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:Ut&&y.map.isVideoTexture===!0&&se.getTransfer(y.map.colorSpace)===le,decodeVideoTextureEmissive:tt&&y.emissiveMap.isVideoTexture===!0&&se.getTransfer(y.emissiveMap.colorSpace)===le,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===en,flipSided:y.side===je,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ft&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&y.extensions.multiDraw===!0||ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function p(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const D in y.defines)b.push(D),b.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(v(b,y),S(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function v(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function S(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){const b=g[y.type];let D;if(b){const X=Un[b];D=Qr.clone(X.uniforms)}else D=y.uniforms;return D}function A(y,b){let D;for(let X=0,G=h.length;X<G;X++){const I=h[X];if(I.cacheKey===b){D=I,++D.usedTimes;break}}return D===void 0&&(D=new r0(i,b,y,s),h.push(D)),D}function w(y){if(--y.usedTimes===0){const b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function C(y){l.remove(y)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:E}}function l0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function u0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function $c(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zc(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(u,f,d,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,f,d,g,_,m){const p=a(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):e.push(p)}function l(u,f,d,g,_,m){const p=a(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||u0),n.length>1&&n.sort(f||$c),r.length>1&&r.sort(f||$c)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function h0(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new Zc,i.set(n,[a])):r>=s.length?(a=new Zc,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function f0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new qt};break;case"SpotLight":e={position:new k,direction:new k,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function d0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let p0=0;function m0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function g0(i){const t=new f0,e=d0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);const r=new k,s=new fe,a=new fe;function o(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,v=0,S=0,x=0,A=0,w=0,C=0;c.sort(m0);for(let y=0,b=c.length;y<b;y++){const D=c[y],X=D.color,G=D.intensity,I=D.distance,O=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=X.r*G,u+=X.g*G,f+=X.b*G;else if(D.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(D.sh.coefficients[L],G);C++}else if(D.isDirectionalLight){const L=t.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,B=e.get(D);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=D.shadow.matrix,v++}n.directional[d]=L,d++}else if(D.isSpotLight){const L=t.get(D);L.position.setFromMatrixPosition(D.matrixWorld),L.color.copy(X).multiplyScalar(G),L.distance=I,L.coneCos=Math.cos(D.angle),L.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),L.decay=D.decay,n.spot[_]=L;const W=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,W.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[_]=W.matrix,D.castShadow){const B=e.get(D);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=O,x++}_++}else if(D.isRectAreaLight){const L=t.get(D);L.color.copy(X).multiplyScalar(G),L.halfWidth.set(D.width*.5,0,0),L.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=L,m++}else if(D.isPointLight){const L=t.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),L.distance=D.distance,L.decay=D.decay,D.castShadow){const W=D.shadow,B=e.get(D);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,B.shadowCameraNear=W.camera.near,B.shadowCameraFar=W.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=L,g++}else if(D.isHemisphereLight){const L=t.get(D);L.skyColor.copy(D.color).multiplyScalar(G),L.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[p]=L,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==v||E.numPointShadows!==S||E.numSpotShadows!==x||E.numSpotMaps!==A||E.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,E.directionalLength=d,E.pointLength=g,E.spotLength=_,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=v,E.numPointShadows=S,E.numSpotShadows=x,E.numSpotMaps=A,E.numLightProbes=C,n.version=p0++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const S=c[p];if(S.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(S.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),d++}else if(S.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(S.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Jc(i){const t=new g0(i),e=[],n=[];function r(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function _0(i){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new Jc(i),t.set(r,[o])):s>=a.length?(o=new Jc(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const x0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function M0(i,t,e){let n=new No;const r=new Yt,s=new Yt,a=new he,o=new Oh({depthPacking:Du}),l=new Bh,c={},h=e.maxTextureSize,u={[mi]:je,[je]:mi,[en]:en},f=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:x0,fragmentShader:v0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new be;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Kt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bo;let p=this.type;this.render=function(w,C,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const y=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),X=i.state;X.setBlending(ti),X.buffers.depth.getReversed()?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const G=p!==$n&&this.type===$n,I=p===$n&&this.type!==$n;for(let O=0,L=w.length;O<L;O++){const W=w[O],B=W.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const J=B.getFrameExtents();if(r.multiply(J),s.copy(B.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/J.x),r.x=s.x*J.x,B.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/J.y),r.y=s.y*J.y,B.mapSize.y=s.y)),B.map===null||G===!0||I===!0){const ft=this.type!==$n?{minFilter:cn,magFilter:cn}:{};B.map!==null&&B.map.dispose(),B.map=new Pn(r.x,r.y,ft),B.map.texture.name=W.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const ut=B.getViewportCount();for(let ft=0;ft<ut;ft++){const wt=B.getViewport(ft);a.set(s.x*wt.x,s.y*wt.y,s.x*wt.z,s.y*wt.w),X.viewport(a),B.updateMatrices(W,ft),n=B.getFrustum(),x(C,E,B.camera,W,this.type)}B.isPointLightShadow!==!0&&this.type===$n&&v(B,E),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,b,D)};function v(w,C){const E=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Pn(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,E,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,E,d,_,null)}function S(w,C,E,y){let b=null;const D=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)b=D;else if(b=E.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const X=b.uuid,G=C.uuid;let I=c[X];I===void 0&&(I={},c[X]=I);let O=I[G];O===void 0&&(O=b.clone(),I[G]=O,C.addEventListener("dispose",A)),b=O}if(b.visible=C.visible,b.wireframe=C.wireframe,y===$n?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const X=i.properties.get(b);X.light=E}return b}function x(w,C,E,y,b){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===$n)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const G=t.update(w),I=w.material;if(Array.isArray(I)){const O=G.groups;for(let L=0,W=O.length;L<W;L++){const B=O[L],J=I[B.materialIndex];if(J&&J.visible){const ut=S(w,J,y,b);w.onBeforeShadow(i,w,C,E,G,ut,B),i.renderBufferDirect(E,null,G,ut,w,B),w.onAfterShadow(i,w,C,E,G,ut,B)}}}else if(I.visible){const O=S(w,I,y,b);w.onBeforeShadow(i,w,C,E,G,O,null),i.renderBufferDirect(E,null,G,O,w,null),w.onAfterShadow(i,w,C,E,G,O,null)}}const X=w.children;for(let G=0,I=X.length;G<I;G++)x(X[G],C,E,y,b)}function A(w){w.target.removeEventListener("dispose",A);for(const E in c){const y=c[E],b=w.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}const S0={[Fa]:Oa,[Ba]:Ha,[za]:Va,[gr]:ka,[Oa]:Fa,[Ha]:Ba,[Va]:za,[ka]:gr};function y0(i,t){function e(){let V=!1;const yt=new he;let vt=null;const It=new he(0,0,0,0);return{setMask:function(Mt){vt!==Mt&&!V&&(i.colorMask(Mt,Mt,Mt,Mt),vt=Mt)},setLocked:function(Mt){V=Mt},setClear:function(Mt,lt,Ft,Gt,re){re===!0&&(Mt*=Gt,lt*=Gt,Ft*=Gt),yt.set(Mt,lt,Ft,Gt),It.equals(yt)===!1&&(i.clearColor(Mt,lt,Ft,Gt),It.copy(yt))},reset:function(){V=!1,vt=null,It.set(-1,0,0,0)}}}function n(){let V=!1,yt=!1,vt=null,It=null,Mt=null;return{setReversed:function(lt){if(yt!==lt){const Ft=t.get("EXT_clip_control");lt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),yt=lt;const Gt=Mt;Mt=null,this.setClear(Gt)}},getReversed:function(){return yt},setTest:function(lt){lt?pt(i.DEPTH_TEST):z(i.DEPTH_TEST)},setMask:function(lt){vt!==lt&&!V&&(i.depthMask(lt),vt=lt)},setFunc:function(lt){if(yt&&(lt=S0[lt]),It!==lt){switch(lt){case Fa:i.depthFunc(i.NEVER);break;case Oa:i.depthFunc(i.ALWAYS);break;case Ba:i.depthFunc(i.LESS);break;case gr:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case ka:i.depthFunc(i.GEQUAL);break;case Ha:i.depthFunc(i.GREATER);break;case Va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=lt}},setLocked:function(lt){V=lt},setClear:function(lt){Mt!==lt&&(yt&&(lt=1-lt),i.clearDepth(lt),Mt=lt)},reset:function(){V=!1,vt=null,It=null,Mt=null,yt=!1}}}function r(){let V=!1,yt=null,vt=null,It=null,Mt=null,lt=null,Ft=null,Gt=null,re=null;return{setTest:function(jt){V||(jt?pt(i.STENCIL_TEST):z(i.STENCIL_TEST))},setMask:function(jt){yt!==jt&&!V&&(i.stencilMask(jt),yt=jt)},setFunc:function(jt,Se,xe){(vt!==jt||It!==Se||Mt!==xe)&&(i.stencilFunc(jt,Se,xe),vt=jt,It=Se,Mt=xe)},setOp:function(jt,Se,xe){(lt!==jt||Ft!==Se||Gt!==xe)&&(i.stencilOp(jt,Se,xe),lt=jt,Ft=Se,Gt=xe)},setLocked:function(jt){V=jt},setClear:function(jt){re!==jt&&(i.clearStencil(jt),re=jt)},reset:function(){V=!1,yt=null,vt=null,It=null,Mt=null,lt=null,Ft=null,Gt=null,re=null}}}const s=new e,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,v=null,S=null,x=null,A=null,w=null,C=new qt(0,0,0),E=0,y=!1,b=null,D=null,X=null,G=null,I=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,W=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(B)[1]),L=W>=1):B.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),L=W>=2);let J=null,ut={};const ft=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),Bt=new he().fromArray(ft),Vt=new he().fromArray(wt);function it(V,yt,vt,It){const Mt=new Uint8Array(4),lt=i.createTexture();i.bindTexture(V,lt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<vt;Ft++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(yt+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return lt}const xt={};xt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(gr),Z(!1),$(qo),pt(i.CULL_FACE),Qt(ti);function pt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function z(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Y(V,yt){return u[V]!==yt?(i.bindFramebuffer(V,yt),u[V]=yt,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=yt),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function ot(V,yt){let vt=d,It=!1;if(V){vt=f.get(yt),vt===void 0&&(vt=[],f.set(yt,vt));const Mt=V.textures;if(vt.length!==Mt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Ft=Mt.length;lt<Ft;lt++)vt[lt]=i.COLOR_ATTACHMENT0+lt;vt.length=Mt.length,It=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,It=!0);It&&i.drawBuffers(vt)}function Ut(V){return g!==V?(i.useProgram(V),g=V,!0):!1}const Nt={[Pi]:i.FUNC_ADD,[uu]:i.FUNC_SUBTRACT,[hu]:i.FUNC_REVERSE_SUBTRACT};Nt[fu]=i.MIN,Nt[du]=i.MAX;const F={[pu]:i.ZERO,[mu]:i.ONE,[gu]:i.SRC_COLOR,[Ua]:i.SRC_ALPHA,[yu]:i.SRC_ALPHA_SATURATE,[Mu]:i.DST_COLOR,[xu]:i.DST_ALPHA,[_u]:i.ONE_MINUS_SRC_COLOR,[Na]:i.ONE_MINUS_SRC_ALPHA,[Su]:i.ONE_MINUS_DST_COLOR,[vu]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[Eu]:i.ONE_MINUS_CONSTANT_COLOR,[Tu]:i.CONSTANT_ALPHA,[wu]:i.ONE_MINUS_CONSTANT_ALPHA};function Qt(V,yt,vt,It,Mt,lt,Ft,Gt,re,jt){if(V===ti){_===!0&&(z(i.BLEND),_=!1);return}if(_===!1&&(pt(i.BLEND),_=!0),V!==lu){if(V!==m||jt!==y){if((p!==Pi||x!==Pi)&&(i.blendEquation(i.FUNC_ADD),p=Pi,x=Pi),jt)switch(V){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFunc(i.ONE,i.ONE);break;case Yo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ko:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ko:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}v=null,S=null,A=null,w=null,C.set(0,0,0),E=0,m=V,y=jt}return}Mt=Mt||yt,lt=lt||vt,Ft=Ft||It,(yt!==p||Mt!==x)&&(i.blendEquationSeparate(Nt[yt],Nt[Mt]),p=yt,x=Mt),(vt!==v||It!==S||lt!==A||Ft!==w)&&(i.blendFuncSeparate(F[vt],F[It],F[lt],F[Ft]),v=vt,S=It,A=lt,w=Ft),(Gt.equals(C)===!1||re!==E)&&(i.blendColor(Gt.r,Gt.g,Gt.b,re),C.copy(Gt),E=re),m=V,y=!1}function Q(V,yt){V.side===en?z(i.CULL_FACE):pt(i.CULL_FACE);let vt=V.side===je;yt&&(vt=!vt),Z(vt),V.blending===dr&&V.transparent===!1?Qt(ti):Qt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),s.setMask(V.colorWrite);const It=V.stencilWrite;o.setTest(It),It&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),tt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):z(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(V){b!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),b=V)}function $(V){V!==ou?(pt(i.CULL_FACE),V!==D&&(V===qo?i.cullFace(i.BACK):V===cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):z(i.CULL_FACE),D=V}function nt(V){V!==X&&(L&&i.lineWidth(V),X=V)}function tt(V,yt,vt){V?(pt(i.POLYGON_OFFSET_FILL),(G!==yt||I!==vt)&&(i.polygonOffset(yt,vt),G=yt,I=vt)):z(i.POLYGON_OFFSET_FILL)}function ct(V){V?pt(i.SCISSOR_TEST):z(i.SCISSOR_TEST)}function Ct(V){V===void 0&&(V=i.TEXTURE0+O-1),J!==V&&(i.activeTexture(V),J=V)}function At(V,yt,vt){vt===void 0&&(J===null?vt=i.TEXTURE0+O-1:vt=J);let It=ut[vt];It===void 0&&(It={type:void 0,texture:void 0},ut[vt]=It),(It.type!==V||It.texture!==yt)&&(J!==vt&&(i.activeTexture(vt),J=vt),i.bindTexture(V,yt||xt[V]),It.type=V,It.texture=yt)}function R(){const V=ut[J];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function j(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function et(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function gt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ht(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function mt(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Et(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function at(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function St(V){Bt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Bt.copy(V))}function Rt(V){Vt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Vt.copy(V))}function Pt(V,yt){let vt=c.get(yt);vt===void 0&&(vt=new WeakMap,c.set(yt,vt));let It=vt.get(V);It===void 0&&(It=i.getUniformBlockIndex(yt,V.name),vt.set(V,It))}function Tt(V,yt){const It=c.get(yt).get(V);l.get(yt)!==It&&(i.uniformBlockBinding(yt,It,V.__bindingPointIndex),l.set(yt,It))}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,ut={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,v=null,S=null,x=null,A=null,w=null,C=new qt(0,0,0),E=0,y=!1,b=null,D=null,X=null,G=null,I=null,Bt.set(0,0,i.canvas.width,i.canvas.height),Vt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:pt,disable:z,bindFramebuffer:Y,drawBuffers:ot,useProgram:Ut,setBlending:Qt,setMaterial:Q,setFlipSided:Z,setCullFace:$,setLineWidth:nt,setPolygonOffset:tt,setScissorTest:ct,activeTexture:Ct,bindTexture:At,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:H,texImage2D:Et,texImage3D:at,updateUBOMapping:Pt,uniformBlockBinding:Tt,texStorage2D:ht,texStorage3D:mt,texSubImage2D:j,texSubImage3D:et,compressedTexSubImage2D:K,compressedTexSubImage3D:gt,scissor:St,viewport:Rt,reset:kt}}function b0(i,t,e,n,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return d?new OffscreenCanvas(R,M):Jr("canvas")}function _(R,M,H){let j=1;const et=At(R);if((et.width>H||et.height>H)&&(j=H/Math.max(et.width,et.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const K=Math.floor(j*et.width),gt=Math.floor(j*et.height);u===void 0&&(u=g(K,gt));const ht=M?g(K,gt):u;return ht.width=K,ht.height=gt,ht.getContext("2d").drawImage(R,0,0,K,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+K+"x"+gt+")."),ht}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,M,H,j,et=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=M;if(M===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),M===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),M===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),M===i.RGBA){const gt=et?Hs:se.getTransfer(j);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=gt===le?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(R,M){let H;return R?M===null||M===Oi||M===jr?H=i.DEPTH24_STENCIL8:M===On?H=i.DEPTH32F_STENCIL8:M===Kr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Oi||M===jr?H=i.DEPTH_COMPONENT24:M===On?H=i.DEPTH_COMPONENT32F:M===Kr&&(H=i.DEPTH_COMPONENT16),H}function A(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==cn&&R.minFilter!==Fn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function w(R){const M=R.target;M.removeEventListener("dispose",w),E(M),M.isVideoTexture&&h.delete(M)}function C(R){const M=R.target;M.removeEventListener("dispose",C),b(M)}function E(R){const M=n.get(R);if(M.__webglInit===void 0)return;const H=R.source,j=f.get(H);if(j){const et=j[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&y(R),Object.keys(j).length===0&&f.delete(H)}n.remove(R)}function y(R){const M=n.get(R);i.deleteTexture(M.__webglTexture);const H=R.source,j=f.get(H);delete j[M.__cacheKey],a.memory.textures--}function b(R){const M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let et=0;et<M.__webglFramebuffer[j].length;et++)i.deleteFramebuffer(M.__webglFramebuffer[j][et]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const H=R.textures;for(let j=0,et=H.length;j<et;j++){const K=n.get(H[j]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(H[j])}n.remove(R)}let D=0;function X(){D=0}function G(){const R=D;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),D+=1,R}function I(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function O(R,M){const H=n.get(R);if(R.isVideoTexture&&ct(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){const j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xt(H,R,M);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function L(R,M){const H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){xt(H,R,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function W(R,M){const H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){xt(H,R,M);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function B(R,M){const H=n.get(R);if(R.version>0&&H.__version!==R.version){pt(H,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}const J={[ks]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[Xa]:i.MIRRORED_REPEAT},ut={[cn]:i.NEAREST,[Cu]:i.NEAREST_MIPMAP_NEAREST,[is]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[Js]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},ft={[Iu]:i.NEVER,[zu]:i.ALWAYS,[Uu]:i.LESS,[wl]:i.LEQUAL,[Nu]:i.EQUAL,[Bu]:i.GEQUAL,[Fu]:i.GREATER,[Ou]:i.NOTEQUAL};function wt(R,M){if(M.type===On&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Fn||M.magFilter===Js||M.magFilter===is||M.magFilter===Ii||M.minFilter===Fn||M.minFilter===Js||M.minFilter===is||M.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,J[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,J[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,J[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ut[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ut[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ft[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===cn||M.minFilter!==is&&M.minFilter!==Ii||M.type===On&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Bt(R,M){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",w));const j=M.source;let et=f.get(j);et===void 0&&(et={},f.set(j,et));const K=I(M);if(K!==R.__cacheKey){et[K]===void 0&&(et[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[K].usedTimes++;const gt=et[R.__cacheKey];gt!==void 0&&(et[R.__cacheKey].usedTimes--,gt.usedTimes===0&&y(M)),R.__cacheKey=K,R.__webglTexture=et[K].texture}return H}function Vt(R,M,H){return Math.floor(Math.floor(R/H)/M)}function it(R,M,H,j){const K=R.updateRanges;if(K.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,H,j,M.data);else{K.sort((at,St)=>at.start-St.start);let gt=0;for(let at=1;at<K.length;at++){const St=K[gt],Rt=K[at],Pt=St.start+St.count,Tt=Vt(Rt.start,M.width,4),kt=Vt(St.start,M.width,4);Rt.start<=Pt+1&&Tt===kt&&Vt(Rt.start+Rt.count-1,M.width,4)===Tt?St.count=Math.max(St.count,Rt.start+Rt.count-St.start):(++gt,K[gt]=Rt)}K.length=gt+1;const ht=i.getParameter(i.UNPACK_ROW_LENGTH),mt=i.getParameter(i.UNPACK_SKIP_PIXELS),Et=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let at=0,St=K.length;at<St;at++){const Rt=K[at],Pt=Math.floor(Rt.start/4),Tt=Math.ceil(Rt.count/4),kt=Pt%M.width,V=Math.floor(Pt/M.width),yt=Tt,vt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,kt,V,yt,vt,H,j,M.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ht),i.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function xt(R,M,H){let j=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=i.TEXTURE_3D);const et=Bt(R,M),K=M.source;e.bindTexture(j,R.__webglTexture,i.TEXTURE0+H);const gt=n.get(K);if(K.version!==gt.__version||et===!0){e.activeTexture(i.TEXTURE0+H);const ht=se.getPrimaries(se.workingColorSpace),mt=M.colorSpace===Qn?null:se.getPrimaries(M.colorSpace),Et=M.colorSpace===Qn||ht===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let at=_(M.image,!1,r.maxTextureSize);at=Ct(M,at);const St=s.convert(M.format,M.colorSpace),Rt=s.convert(M.type);let Pt=S(M.internalFormat,St,Rt,M.colorSpace,M.isVideoTexture);wt(j,M);let Tt;const kt=M.mipmaps,V=M.isVideoTexture!==!0,yt=gt.__version===void 0||et===!0,vt=K.dataReady,It=A(M,at);if(M.isDepthTexture)Pt=x(M.format===Zr,M.type),yt&&(V?e.texStorage2D(i.TEXTURE_2D,1,Pt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Pt,at.width,at.height,0,St,Rt,null));else if(M.isDataTexture)if(kt.length>0){V&&yt&&e.texStorage2D(i.TEXTURE_2D,It,Pt,kt[0].width,kt[0].height);for(let Mt=0,lt=kt.length;Mt<lt;Mt++)Tt=kt[Mt],V?vt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Tt.width,Tt.height,St,Rt,Tt.data):e.texImage2D(i.TEXTURE_2D,Mt,Pt,Tt.width,Tt.height,0,St,Rt,Tt.data);M.generateMipmaps=!1}else V?(yt&&e.texStorage2D(i.TEXTURE_2D,It,Pt,at.width,at.height),vt&&it(M,at,St,Rt)):e.texImage2D(i.TEXTURE_2D,0,Pt,at.width,at.height,0,St,Rt,at.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){V&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Pt,kt[0].width,kt[0].height,at.depth);for(let Mt=0,lt=kt.length;Mt<lt;Mt++)if(Tt=kt[Mt],M.format!==Cn)if(St!==null)if(V){if(vt)if(M.layerUpdates.size>0){const Ft=Rc(Tt.width,Tt.height,M.format,M.type);for(const Gt of M.layerUpdates){const re=Tt.data.subarray(Gt*Ft/Tt.data.BYTES_PER_ELEMENT,(Gt+1)*Ft/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,Gt,Tt.width,Tt.height,1,St,re)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,Tt.width,Tt.height,at.depth,St,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,Pt,Tt.width,Tt.height,at.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,Tt.width,Tt.height,at.depth,St,Rt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,Pt,Tt.width,Tt.height,at.depth,0,St,Rt,Tt.data)}else{V&&yt&&e.texStorage2D(i.TEXTURE_2D,It,Pt,kt[0].width,kt[0].height);for(let Mt=0,lt=kt.length;Mt<lt;Mt++)Tt=kt[Mt],M.format!==Cn?St!==null?V?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,Tt.width,Tt.height,St,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,Pt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?vt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Tt.width,Tt.height,St,Rt,Tt.data):e.texImage2D(i.TEXTURE_2D,Mt,Pt,Tt.width,Tt.height,0,St,Rt,Tt.data)}else if(M.isDataArrayTexture)if(V){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Pt,at.width,at.height,at.depth),vt)if(M.layerUpdates.size>0){const Mt=Rc(at.width,at.height,M.format,M.type);for(const lt of M.layerUpdates){const Ft=at.data.subarray(lt*Mt/at.data.BYTES_PER_ELEMENT,(lt+1)*Mt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,at.width,at.height,1,St,Rt,Ft)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,St,Rt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,at.width,at.height,at.depth,0,St,Rt,at.data);else if(M.isData3DTexture)V?(yt&&e.texStorage3D(i.TEXTURE_3D,It,Pt,at.width,at.height,at.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,St,Rt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,at.width,at.height,at.depth,0,St,Rt,at.data);else if(M.isFramebufferTexture){if(yt)if(V)e.texStorage2D(i.TEXTURE_2D,It,Pt,at.width,at.height);else{let Mt=at.width,lt=at.height;for(let Ft=0;Ft<It;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,Pt,Mt,lt,0,St,Rt,null),Mt>>=1,lt>>=1}}else if(kt.length>0){if(V&&yt){const Mt=At(kt[0]);e.texStorage2D(i.TEXTURE_2D,It,Pt,Mt.width,Mt.height)}for(let Mt=0,lt=kt.length;Mt<lt;Mt++)Tt=kt[Mt],V?vt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,St,Rt,Tt):e.texImage2D(i.TEXTURE_2D,Mt,Pt,St,Rt,Tt);M.generateMipmaps=!1}else if(V){if(yt){const Mt=At(at);e.texStorage2D(i.TEXTURE_2D,It,Pt,Mt.width,Mt.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Rt,at)}else e.texImage2D(i.TEXTURE_2D,0,Pt,St,Rt,at);m(M)&&p(j),gt.__version=K.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function pt(R,M,H){if(M.image.length!==6)return;const j=Bt(R,M),et=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);const K=n.get(et);if(et.version!==K.__version||j===!0){e.activeTexture(i.TEXTURE0+H);const gt=se.getPrimaries(se.workingColorSpace),ht=M.colorSpace===Qn?null:se.getPrimaries(M.colorSpace),mt=M.colorSpace===Qn||gt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Et=M.isCompressedTexture||M.image[0].isCompressedTexture,at=M.image[0]&&M.image[0].isDataTexture,St=[];for(let lt=0;lt<6;lt++)!Et&&!at?St[lt]=_(M.image[lt],!0,r.maxCubemapSize):St[lt]=at?M.image[lt].image:M.image[lt],St[lt]=Ct(M,St[lt]);const Rt=St[0],Pt=s.convert(M.format,M.colorSpace),Tt=s.convert(M.type),kt=S(M.internalFormat,Pt,Tt,M.colorSpace),V=M.isVideoTexture!==!0,yt=K.__version===void 0||j===!0,vt=et.dataReady;let It=A(M,Rt);wt(i.TEXTURE_CUBE_MAP,M);let Mt;if(Et){V&&yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,kt,Rt.width,Rt.height);for(let lt=0;lt<6;lt++){Mt=St[lt].mipmaps;for(let Ft=0;Ft<Mt.length;Ft++){const Gt=Mt[Ft];M.format!==Cn?Pt!==null?V?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft,0,0,Gt.width,Gt.height,Pt,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft,kt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft,0,0,Gt.width,Gt.height,Pt,Tt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft,kt,Gt.width,Gt.height,0,Pt,Tt,Gt.data)}}}else{if(Mt=M.mipmaps,V&&yt){Mt.length>0&&It++;const lt=At(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,kt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(at){V?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,St[lt].width,St[lt].height,Pt,Tt,St[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,kt,St[lt].width,St[lt].height,0,Pt,Tt,St[lt].data);for(let Ft=0;Ft<Mt.length;Ft++){const re=Mt[Ft].image[lt].image;V?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft+1,0,0,re.width,re.height,Pt,Tt,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft+1,kt,re.width,re.height,0,Pt,Tt,re.data)}}else{V?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Pt,Tt,St[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,kt,Pt,Tt,St[lt]);for(let Ft=0;Ft<Mt.length;Ft++){const Gt=Mt[Ft];V?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft+1,0,0,Pt,Tt,Gt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft+1,kt,Pt,Tt,Gt.image[lt])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),K.__version=et.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function z(R,M,H,j,et,K){const gt=s.convert(H.format,H.colorSpace),ht=s.convert(H.type),mt=S(H.internalFormat,gt,ht,H.colorSpace),Et=n.get(M),at=n.get(H);if(at.__renderTarget=M,!Et.__hasExternalTextures){const St=Math.max(1,M.width>>K),Rt=Math.max(1,M.height>>K);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,K,mt,St,Rt,M.depth,0,gt,ht,null):e.texImage2D(et,K,mt,St,Rt,0,gt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),tt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,et,at.__webglTexture,0,nt(M)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,et,at.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(R,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){const j=M.depthTexture,et=j&&j.isDepthTexture?j.type:null,K=x(M.stencilBuffer,et),gt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=nt(M);tt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,K,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,R)}else{const j=M.textures;for(let et=0;et<j.length;et++){const K=j[et],gt=s.convert(K.format,K.colorSpace),ht=s.convert(K.type),mt=S(K.internalFormat,gt,ht,K.colorSpace),Et=nt(M);H&&tt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,mt,M.width,M.height):tt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,mt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,mt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(M.depthTexture);j.__renderTarget=M,(!j.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),O(M.depthTexture,0);const et=j.__webglTexture,K=nt(M);if(M.depthTexture.format===$r)tt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(M.depthTexture.format===Zr)tt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ut(R){const M=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const j=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){const et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",et)};j.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=j}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const j=R.texture.mipmaps;j&&j.length>0?ot(M.__webglFramebuffer[0],R):ot(M.__webglFramebuffer,R)}else if(H){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=i.createRenderbuffer(),Y(M.__webglDepthbuffer[j],R,!1);else{const et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,K)}}else{const j=R.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Y(M.__webglDepthbuffer,R,!1);else{const et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,K)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(R,M,H){const j=n.get(R);M!==void 0&&z(j.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ut(R)}function F(R){const M=R.texture,H=n.get(R),j=n.get(M);R.addEventListener("dispose",C);const et=R.textures,K=R.isWebGLCubeRenderTarget===!0,gt=et.length>1;if(gt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=M.version,a.memory.textures++),K){H.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[ht]=[];for(let mt=0;mt<M.mipmaps.length;mt++)H.__webglFramebuffer[ht][mt]=i.createFramebuffer()}else H.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let ht=0;ht<M.mipmaps.length;ht++)H.__webglFramebuffer[ht]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(gt)for(let ht=0,mt=et.length;ht<mt;ht++){const Et=n.get(et[ht]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&tt(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ht=0;ht<et.length;ht++){const mt=et[ht];H.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ht]);const Et=s.convert(mt.format,mt.colorSpace),at=s.convert(mt.type),St=S(mt.internalFormat,Et,at,mt.colorSpace,R.isXRRenderTarget===!0),Rt=nt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,St,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,H.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),wt(i.TEXTURE_CUBE_MAP,M);for(let ht=0;ht<6;ht++)if(M.mipmaps&&M.mipmaps.length>0)for(let mt=0;mt<M.mipmaps.length;mt++)z(H.__webglFramebuffer[ht][mt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else z(H.__webglFramebuffer[ht],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let ht=0,mt=et.length;ht<mt;ht++){const Et=et[ht],at=n.get(Et);let St=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(St=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,at.__webglTexture),wt(St,Et),z(H.__webglFramebuffer,R,Et,i.COLOR_ATTACHMENT0+ht,St,0),m(Et)&&p(St)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ht=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,j.__webglTexture),wt(ht,M),M.mipmaps&&M.mipmaps.length>0)for(let mt=0;mt<M.mipmaps.length;mt++)z(H.__webglFramebuffer[mt],R,M,i.COLOR_ATTACHMENT0,ht,mt);else z(H.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,ht,0);m(M)&&p(ht),e.unbindTexture()}R.depthBuffer&&Ut(R)}function Qt(R){const M=R.textures;for(let H=0,j=M.length;H<j;H++){const et=M[H];if(m(et)){const K=v(R),gt=n.get(et).__webglTexture;e.bindTexture(K,gt),p(K),e.unbindTexture()}}}const Q=[],Z=[];function $(R){if(R.samples>0){if(tt(R)===!1){const M=R.textures,H=R.width,j=R.height;let et=i.COLOR_BUFFER_BIT;const K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(R),ht=M.length>1;if(ht)for(let Et=0;Et<M.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer);const mt=R.texture.mipmaps;mt&&mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Et=0;Et<M.length;Et++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[Et]);const at=n.get(M[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,H,j,0,0,H,j,et,i.NEAREST),l===!0&&(Q.length=0,Z.length=0,Q.push(i.COLOR_ATTACHMENT0+Et),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Q.push(K),Z.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Et=0;Et<M.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,gt.__webglColorRenderbuffer[Et]);const at=n.get(M[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,at,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function nt(R){return Math.min(r.maxSamples,R.samples)}function tt(R){const M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ct(R){const M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Ct(R,M){const H=R.colorSpace,j=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==vr&&H!==Qn&&(se.getTransfer(H)===le?(j!==Cn||et!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function At(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=X,this.setTexture2D=O,this.setTexture2DArray=L,this.setTexture3D=W,this.setTextureCube=B,this.rebindTextures=Nt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=z,this.useMultisampledRTT=tt}function E0(i,t){function e(n,r=Qn){let s;const a=se.getTransfer(r);if(n===kn)return i.UNSIGNED_BYTE;if(n===wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ao)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ml)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xl)return i.BYTE;if(n===vl)return i.SHORT;if(n===Kr)return i.UNSIGNED_SHORT;if(n===To)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===Sl)return i.ALPHA;if(n===yl)return i.RGB;if(n===Cn)return i.RGBA;if(n===$r)return i.DEPTH_COMPONENT;if(n===Zr)return i.DEPTH_STENCIL;if(n===Ro)return i.RED;if(n===Co)return i.RED_INTEGER;if(n===bl)return i.RG;if(n===Po)return i.RG_INTEGER;if(n===Do)return i.RGBA_INTEGER;if(n===Ls||n===Is||n===Us||n===Ns)if(a===le)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ls)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Is)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Us)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ls)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Is)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Us)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ns)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Ya||n===Ka||n===ja)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===qa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Za||n===Ja)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===$a||n===Za)return a===le?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ja)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qa||n===to||n===eo||n===no||n===io||n===ro||n===so||n===ao||n===oo||n===co||n===lo||n===uo||n===ho||n===fo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Qa)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===to)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===eo)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===no)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===io)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ro)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===so)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ao)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oo)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===co)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lo)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uo)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ho)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fo)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fs||n===po||n===mo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Fs)return a===le?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===po)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===go||n===_o||n===xo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Fs)return s.COMPRESSED_RED_RGTC1_EXT;if(n===go)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_o)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Kl extends He{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}}const T0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class A0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Kl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new we({vertexShader:T0,fragmentShader:w0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new $e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class R0 extends br{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const _=new A0,m={},p=e.getContextAttributes();let v=null,S=null;const x=[],A=[],w=new Yt;let C=null;const E=new tn;E.viewport=new he;const y=new tn;y.viewport=new he;const b=[E,y],D=new Yh;let X=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let xt=x[it];return xt===void 0&&(xt=new va,x[it]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(it){let xt=x[it];return xt===void 0&&(xt=new va,x[it]=xt),xt.getGripSpace()},this.getHand=function(it){let xt=x[it];return xt===void 0&&(xt=new va,x[it]=xt),xt.getHandSpace()};function I(it){const xt=A.indexOf(it.inputSource);if(xt===-1)return;const pt=x[xt];pt!==void 0&&(pt.update(it.inputSource,it.frame,c||a),pt.dispatchEvent({type:it.type,data:it.inputSource}))}function O(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",L);for(let it=0;it<x.length;it++){const xt=A[it];xt!==null&&(A[it]=null,x[it].disconnect(xt))}X=null,G=null,_.reset();for(const it in m)delete m[it];t.setRenderTarget(v),d=null,f=null,u=null,r=null,S=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){s=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(it){if(r=it,r!==null){if(v=t.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",O),r.addEventListener("inputsourceschange",L),p.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(w),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(r,e)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,z=null,Y=null;p.depth&&(Y=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=p.stencil?Zr:$r,z=p.stencil?jr:Oi);const ot={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:s};f=u.createProjectionLayer(ot),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Pn(f.textureWidth,f.textureHeight,{format:Cn,type:kn,depthTexture:new kl(f.textureWidth,f.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const pt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,pt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Pn(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Vt.setContext(r),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function L(it){for(let xt=0;xt<it.removed.length;xt++){const pt=it.removed[xt],z=A.indexOf(pt);z>=0&&(A[z]=null,x[z].disconnect(pt))}for(let xt=0;xt<it.added.length;xt++){const pt=it.added[xt];let z=A.indexOf(pt);if(z===-1){for(let ot=0;ot<x.length;ot++)if(ot>=A.length){A.push(pt),z=ot;break}else if(A[ot]===null){A[ot]=pt,z=ot;break}if(z===-1)break}const Y=x[z];Y&&Y.connect(pt)}}const W=new k,B=new k;function J(it,xt,pt){W.setFromMatrixPosition(xt.matrixWorld),B.setFromMatrixPosition(pt.matrixWorld);const z=W.distanceTo(B),Y=xt.projectionMatrix.elements,ot=pt.projectionMatrix.elements,Ut=Y[14]/(Y[10]-1),Nt=Y[14]/(Y[10]+1),F=(Y[9]+1)/Y[5],Qt=(Y[9]-1)/Y[5],Q=(Y[8]-1)/Y[0],Z=(ot[8]+1)/ot[0],$=Ut*Q,nt=Ut*Z,tt=z/(-Q+Z),ct=tt*-Q;if(xt.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(ct),it.translateZ(tt),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),Y[10]===-1)it.projectionMatrix.copy(xt.projectionMatrix),it.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{const Ct=Ut+tt,At=Nt+tt,R=$-ct,M=nt+(z-ct),H=F*Nt/At*Ct,j=Qt*Nt/At*Ct;it.projectionMatrix.makePerspective(R,M,H,j,Ct,At),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function ut(it,xt){xt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(xt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(r===null)return;let xt=it.near,pt=it.far;_.texture!==null&&(_.depthNear>0&&(xt=_.depthNear),_.depthFar>0&&(pt=_.depthFar)),D.near=y.near=E.near=xt,D.far=y.far=E.far=pt,(X!==D.near||G!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),X=D.near,G=D.far),D.layers.mask=it.layers.mask|6,E.layers.mask=D.layers.mask&3,y.layers.mask=D.layers.mask&5;const z=it.parent,Y=D.cameras;ut(D,z);for(let ot=0;ot<Y.length;ot++)ut(Y[ot],z);Y.length===2?J(D,E,y):D.projectionMatrix.copy(E.projectionMatrix),ft(it,D,z)};function ft(it,xt,pt){pt===null?it.matrix.copy(xt.matrixWorld):(it.matrix.copy(pt.matrixWorld),it.matrix.invert(),it.matrix.multiply(xt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(xt.projectionMatrix),it.projectionMatrixInverse.copy(xt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Mr*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(it){l=it,f!==null&&(f.fixedFoveation=it),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=it)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(D)},this.getCameraTexture=function(it){return m[it]};let wt=null;function Bt(it,xt){if(h=xt.getViewerPose(c||a),g=xt,h!==null){const pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let z=!1;pt.length!==D.cameras.length&&(D.cameras.length=0,z=!0);for(let Nt=0;Nt<pt.length;Nt++){const F=pt[Nt];let Qt=null;if(d!==null)Qt=d.getViewport(F);else{const Z=u.getViewSubImage(f,F);Qt=Z.viewport,Nt===0&&(t.setRenderTargetTextures(S,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(S))}let Q=b[Nt];Q===void 0&&(Q=new tn,Q.layers.enable(Nt),Q.viewport=new he,b[Nt]=Q),Q.matrix.fromArray(F.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(F.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Nt===0&&(D.matrix.copy(Q.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),z===!0&&D.cameras.push(Q)}const Y=r.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){const Nt=u.getDepthInformation(pt[0]);Nt&&Nt.isValid&&Nt.texture&&_.init(Nt,r.renderState)}if(Y&&Y.includes("camera-access")&&(t.state.unbindTexture(),u))for(let Nt=0;Nt<pt.length;Nt++){const F=pt[Nt].camera;if(F){let Qt=m[F];Qt||(Qt=new Kl,m[F]=Qt);const Q=u.getCameraImage(F);Qt.sourceTexture=Q}}}for(let pt=0;pt<x.length;pt++){const z=A[pt],Y=x[pt];z!==null&&Y!==void 0&&Y.update(z,xt,c||a)}wt&&wt(it,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),g=null}const Vt=new Gl;Vt.setAnimationLoop(Bt),this.setAnimationLoop=function(it){wt=it},this.dispose=function(){}}}const Ai=new Ln,C0=new fe;function P0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Il(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,v,S,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),S=v.envMap,x=v.envMapRotation;S&&(m.envMap.value=S,Ai.copy(x),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),m.envMapRotation.value.setFromMatrix4(C0.makeRotationFromEuler(Ai)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function D0(i,t,e,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,S){const x=S.program;n.uniformBlockBinding(v,x)}function c(v,S){let x=r[v.id];x===void 0&&(g(v),x=h(v),r[v.id]=x,v.addEventListener("dispose",m));const A=S.program;n.updateUBOMapping(v,A);const w=t.render.frame;s[v.id]!==w&&(f(v),s[v.id]=w)}function h(v){const S=u();v.__bindingPointIndex=S;const x=i.createBuffer(),A=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const S=r[v.id],x=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,C=x.length;w<C;w++){const E=Array.isArray(x[w])?x[w]:[x[w]];for(let y=0,b=E.length;y<b;y++){const D=E[y];if(d(D,w,y,A)===!0){const X=D.__offset,G=Array.isArray(D.value)?D.value:[D.value];let I=0;for(let O=0;O<G.length;O++){const L=G[O],W=_(L);typeof L=="number"||typeof L=="boolean"?(D.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,X+I,D.__data)):L.isMatrix3?(D.__data[0]=L.elements[0],D.__data[1]=L.elements[1],D.__data[2]=L.elements[2],D.__data[3]=0,D.__data[4]=L.elements[3],D.__data[5]=L.elements[4],D.__data[6]=L.elements[5],D.__data[7]=0,D.__data[8]=L.elements[6],D.__data[9]=L.elements[7],D.__data[10]=L.elements[8],D.__data[11]=0):(L.toArray(D.__data,I),I+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,S,x,A){const w=v.value,C=S+"_"+x;if(A[C]===void 0)return typeof w=="number"||typeof w=="boolean"?A[C]=w:A[C]=w.clone(),!0;{const E=A[C];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return A[C]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function g(v){const S=v.uniforms;let x=0;const A=16;for(let C=0,E=S.length;C<E;C++){const y=Array.isArray(S[C])?S[C]:[S[C]];for(let b=0,D=y.length;b<D;b++){const X=y[b],G=Array.isArray(X.value)?X.value:[X.value];for(let I=0,O=G.length;I<O;I++){const L=G[I],W=_(L),B=x%A,J=B%W.boundary,ut=B+J;x+=J,ut!==0&&A-ut<W.storage&&(x+=A-ut),X.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=x,x+=W.storage}}}const w=x%A;return w>0&&(x+=A-w),v.__size=x,v.__cache={},this}function _(v){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function m(v){const S=v.target;S.removeEventListener("dispose",m);const x=a.indexOf(S.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(const v in r)i.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}class L0{constructor(t={}){const{canvas:e=ih(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const v=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let A=!1;this._outputColorSpace=Te;let w=0,C=0,E=null,y=-1,b=null;const D=new he,X=new he;let G=null;const I=new qt(0);let O=0,L=e.width,W=e.height,B=1,J=null,ut=null;const ft=new he(0,0,L,W),wt=new he(0,0,L,W);let Bt=!1;const Vt=new No;let it=!1,xt=!1;const pt=new fe,z=new k,Y=new he,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ut=!1;function Nt(){return E===null?B:1}let F=n;function Qt(P,q){return e.getContext(P,q)}try{const P={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yo}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),F===null){const q="webgl2";if(F=Qt(q,P),F===null)throw Qt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Q,Z,$,nt,tt,ct,Ct,At,R,M,H,j,et,K,gt,ht,mt,Et,at,St,Rt,Pt,Tt,kt;function V(){Q=new Vp(F),Q.init(),Pt=new E0(F,Q),Z=new Np(F,Q,t,Pt),$=new y0(F,Q),Z.reversedDepthBuffer&&f&&$.buffers.depth.setReversed(!0),nt=new Xp(F),tt=new l0,ct=new b0(F,Q,$,tt,Z,Pt,nt),Ct=new Op(x),At=new Hp(x),R=new $h(F),Tt=new Ip(F,R),M=new Gp(F,R,nt,Tt),H=new Yp(F,M,R,nt),at=new qp(F,Z,ct),ht=new Fp(tt),j=new c0(x,Ct,At,Q,Z,Tt,ht),et=new P0(x,tt),K=new h0,gt=new _0(Q),Et=new Lp(x,Ct,At,$,H,d,l),mt=new M0(x,H,Z),kt=new D0(F,nt,Z,$),St=new Up(F,Q,nt),Rt=new Wp(F,Q,nt),nt.programs=j.programs,x.capabilities=Z,x.extensions=Q,x.properties=tt,x.renderLists=K,x.shadowMap=mt,x.state=$,x.info=nt}V();const yt=new R0(x,F);this.xr=yt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const P=Q.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Q.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(P){P!==void 0&&(B=P,this.setSize(L,W,!1))},this.getSize=function(P){return P.set(L,W)},this.setSize=function(P,q,T=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=P,W=q,e.width=Math.floor(P*B),e.height=Math.floor(q*B),T===!0&&(e.style.width=P+"px",e.style.height=q+"px"),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(L*B,W*B).floor()},this.setDrawingBufferSize=function(P,q,T){L=P,W=q,B=T,e.width=Math.floor(P*T),e.height=Math.floor(q*T),this.setViewport(0,0,P,q)},this.getCurrentViewport=function(P){return P.copy(D)},this.getViewport=function(P){return P.copy(ft)},this.setViewport=function(P,q,T,U){P.isVector4?ft.set(P.x,P.y,P.z,P.w):ft.set(P,q,T,U),$.viewport(D.copy(ft).multiplyScalar(B).round())},this.getScissor=function(P){return P.copy(wt)},this.setScissor=function(P,q,T,U){P.isVector4?wt.set(P.x,P.y,P.z,P.w):wt.set(P,q,T,U),$.scissor(X.copy(wt).multiplyScalar(B).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(P){$.setScissorTest(Bt=P)},this.setOpaqueSort=function(P){J=P},this.setTransparentSort=function(P){ut=P},this.getClearColor=function(P){return P.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(P=!0,q=!0,T=!0){let U=0;if(P){let N=!1;if(E!==null){const st=E.texture.format;N=st===Do||st===Po||st===Co}if(N){const st=E.texture.type,dt=st===kn||st===Oi||st===Kr||st===jr||st===wo||st===Ao,_t=Et.getClearColor(),bt=Et.getClearAlpha(),Ot=_t.r,Xt=_t.g,zt=_t.b;dt?(g[0]=Ot,g[1]=Xt,g[2]=zt,g[3]=bt,F.clearBufferuiv(F.COLOR,0,g)):(_[0]=Ot,_[1]=Xt,_[2]=zt,_[3]=bt,F.clearBufferiv(F.COLOR,0,_))}else U|=F.COLOR_BUFFER_BIT}q&&(U|=F.DEPTH_BUFFER_BIT),T&&(U|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Et.dispose(),K.dispose(),gt.dispose(),tt.dispose(),Ct.dispose(),At.dispose(),H.dispose(),Tt.dispose(),kt.dispose(),j.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",xe),yt.removeEventListener("sessionend",un),ve.stop()};function vt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const P=nt.autoReset,q=mt.enabled,T=mt.autoUpdate,U=mt.needsUpdate,N=mt.type;V(),nt.autoReset=P,mt.enabled=q,mt.autoUpdate=T,mt.needsUpdate=U,mt.type=N}function Mt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function lt(P){const q=P.target;q.removeEventListener("dispose",lt),Ft(q)}function Ft(P){Gt(P),tt.remove(P)}function Gt(P){const q=tt.get(P).programs;q!==void 0&&(q.forEach(function(T){j.releaseProgram(T)}),P.isShaderMaterial&&j.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,T,U,N,st){q===null&&(q=ot);const dt=N.isMesh&&N.matrixWorld.determinant()<0,_t=Cr(P,q,T,U,N);$.setMaterial(U,dt);let bt=T.index,Ot=1;if(U.wireframe===!0){if(bt=M.getWireframeAttribute(T),bt===void 0)return;Ot=2}const Xt=T.drawRange,zt=T.attributes.position;let $t=Xt.start*Ot,ae=(Xt.start+Xt.count)*Ot;st!==null&&($t=Math.max($t,st.start*Ot),ae=Math.min(ae,(st.start+st.count)*Ot)),bt!==null?($t=Math.max($t,0),ae=Math.min(ae,bt.count)):zt!=null&&($t=Math.max($t,0),ae=Math.min(ae,zt.count));const pe=ae-$t;if(pe<0||pe===1/0)return;Tt.setup(N,U,_t,T,bt);let ce,ie=St;if(bt!==null&&(ce=R.get(bt),ie=Rt,ie.setIndex(ce)),N.isMesh)U.wireframe===!0?($.setLineWidth(U.wireframeLinewidth*Nt()),ie.setMode(F.LINES)):ie.setMode(F.TRIANGLES);else if(N.isLine){let Wt=U.linewidth;Wt===void 0&&(Wt=1),$.setLineWidth(Wt*Nt()),N.isLineSegments?ie.setMode(F.LINES):N.isLineLoop?ie.setMode(F.LINE_LOOP):ie.setMode(F.LINE_STRIP)}else N.isPoints?ie.setMode(F.POINTS):N.isSprite&&ie.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ie.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))ie.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Wt=N._multiDrawStarts,ge=N._multiDrawCounts,ne=N._multiDrawCount,Oe=bt?R.get(bt).bytesPerElement:1,ii=tt.get(U).currentProgram.getUniforms();for(let Pe=0;Pe<ne;Pe++)ii.setValue(F,"_gl_DrawID",Pe),ie.render(Wt[Pe]/Oe,ge[Pe])}else if(N.isInstancedMesh)ie.renderInstances($t,pe,N.count);else if(T.isInstancedBufferGeometry){const Wt=T._maxInstanceCount!==void 0?T._maxInstanceCount:1/0,ge=Math.min(T.instanceCount,Wt);ie.renderInstances($t,pe,ge)}else ie.render($t,pe)};function re(P,q,T){P.transparent===!0&&P.side===en&&P.forceSinglePass===!1?(P.side=je,P.needsUpdate=!0,rn(P,q,T),P.side=mi,P.needsUpdate=!0,rn(P,q,T),P.side=en):rn(P,q,T)}this.compile=function(P,q,T=null){T===null&&(T=P),p=gt.get(T),p.init(q),S.push(p),T.traverseVisible(function(N){N.isLight&&N.layers.test(q.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),P!==T&&P.traverseVisible(function(N){N.isLight&&N.layers.test(q.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const U=new Set;return P.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const st=N.material;if(st)if(Array.isArray(st))for(let dt=0;dt<st.length;dt++){const _t=st[dt];re(_t,T,N),U.add(_t)}else re(st,T,N),U.add(st)}),p=S.pop(),U},this.compileAsync=function(P,q,T=null){const U=this.compile(P,q,T);return new Promise(N=>{function st(){if(U.forEach(function(dt){tt.get(dt).currentProgram.isReady()&&U.delete(dt)}),U.size===0){N(P);return}setTimeout(st,10)}Q.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let jt=null;function Se(P){jt&&jt(P)}function xe(){ve.stop()}function un(){ve.start()}const ve=new Gl;ve.setAnimationLoop(Se),typeof self<"u"&&ve.setContext(self),this.setAnimationLoop=function(P){jt=P,yt.setAnimationLoop(P),P===null?ve.stop():ve.start()},yt.addEventListener("sessionstart",xe),yt.addEventListener("sessionend",un),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(q),q=yt.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,q,E),p=gt.get(P,S.length),p.init(q),S.push(p),pt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Vt.setFromProjectionMatrix(pt,Bn,q.reversedDepth),xt=this.localClippingEnabled,it=ht.init(this.clippingPlanes,xt),m=K.get(P,v.length),m.init(),v.push(m),yt.enabled===!0&&yt.isPresenting===!0){const st=x.xr.getDepthSensingMesh();st!==null&&hn(st,q,-1/0,x.sortObjects)}hn(P,q,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(J,ut),Ut=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Ut&&Et.addToRenderList(m,P),this.info.render.frame++,it===!0&&ht.beginShadows();const T=p.state.shadowsArray;mt.render(T,P,q),it===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const U=m.opaque,N=m.transmissive;if(p.setupLights(),q.isArrayCamera){const st=q.cameras;if(N.length>0)for(let dt=0,_t=st.length;dt<_t;dt++){const bt=st[dt];Ce(U,N,P,bt)}Ut&&Et.render(P);for(let dt=0,_t=st.length;dt<_t;dt++){const bt=st[dt];Vn(m,P,bt,bt.viewport)}}else N.length>0&&Ce(U,N,P,q),Ut&&Et.render(P),Vn(m,P,q);E!==null&&C===0&&(ct.updateMultisampleRenderTarget(E),ct.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(x,P,q),Tt.resetDefaultState(),y=-1,b=null,S.pop(),S.length>0?(p=S[S.length-1],it===!0&&ht.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function hn(P,q,T,U){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)T=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Vt.intersectsSprite(P)){U&&Y.setFromMatrixPosition(P.matrixWorld).applyMatrix4(pt);const dt=H.update(P),_t=P.material;_t.visible&&m.push(P,dt,_t,T,Y.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Vt.intersectsObject(P))){const dt=H.update(P),_t=P.material;if(U&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Y.copy(P.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Y.copy(dt.boundingSphere.center)),Y.applyMatrix4(P.matrixWorld).applyMatrix4(pt)),Array.isArray(_t)){const bt=dt.groups;for(let Ot=0,Xt=bt.length;Ot<Xt;Ot++){const zt=bt[Ot],$t=_t[zt.materialIndex];$t&&$t.visible&&m.push(P,dt,$t,T,Y.z,zt)}}else _t.visible&&m.push(P,dt,_t,T,Y.z,null)}}const st=P.children;for(let dt=0,_t=st.length;dt<_t;dt++)hn(st[dt],q,T,U)}function Vn(P,q,T,U){const N=P.opaque,st=P.transmissive,dt=P.transparent;p.setupLightsView(T),it===!0&&ht.setGlobalState(x.clippingPlanes,T),U&&$.viewport(D.copy(U)),N.length>0&&Je(N,q,T),st.length>0&&Je(st,q,T),dt.length>0&&Je(dt,q,T),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Ce(P,q,T,U){if((T.isScene===!0?T.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[U.id]===void 0&&(p.state.transmissionRenderTarget[U.id]=new Pn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?ei:kn,minFilter:Ii,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const st=p.state.transmissionRenderTarget[U.id],dt=U.viewport||D;st.setSize(dt.z*x.transmissionResolutionScale,dt.w*x.transmissionResolutionScale);const _t=x.getRenderTarget(),bt=x.getActiveCubeFace(),Ot=x.getActiveMipmapLevel();x.setRenderTarget(st),x.getClearColor(I),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),Ut&&Et.render(T);const Xt=x.toneMapping;x.toneMapping=pi;const zt=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),p.setupLightsView(U),it===!0&&ht.setGlobalState(x.clippingPlanes,U),Je(P,T,U),ct.updateMultisampleRenderTarget(st),ct.updateRenderTargetMipmap(st),Q.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let ae=0,pe=q.length;ae<pe;ae++){const ce=q[ae],ie=ce.object,Wt=ce.geometry,ge=ce.material,ne=ce.group;if(ge.side===en&&ie.layers.test(U.layers)){const Oe=ge.side;ge.side=je,ge.needsUpdate=!0,xi(ie,T,U,Wt,ge,ne),ge.side=Oe,ge.needsUpdate=!0,$t=!0}}$t===!0&&(ct.updateMultisampleRenderTarget(st),ct.updateRenderTargetMipmap(st))}x.setRenderTarget(_t,bt,Ot),x.setClearColor(I,O),zt!==void 0&&(U.viewport=zt),x.toneMapping=Xt}function Je(P,q,T){const U=q.isScene===!0?q.overrideMaterial:null;for(let N=0,st=P.length;N<st;N++){const dt=P[N],_t=dt.object,bt=dt.geometry,Ot=dt.group;let Xt=dt.material;Xt.allowOverride===!0&&U!==null&&(Xt=U),_t.layers.test(T.layers)&&xi(_t,q,T,bt,Xt,Ot)}}function xi(P,q,T,U,N,st){P.onBeforeRender(x,q,T,U,N,st),P.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),N.onBeforeRender(x,q,T,U,P,st),N.transparent===!0&&N.side===en&&N.forceSinglePass===!1?(N.side=je,N.needsUpdate=!0,x.renderBufferDirect(T,q,U,N,P,st),N.side=mi,N.needsUpdate=!0,x.renderBufferDirect(T,q,U,N,P,st),N.side=en):x.renderBufferDirect(T,q,U,N,P,st),P.onAfterRender(x,q,T,U,N,st)}function rn(P,q,T){q.isScene!==!0&&(q=ot);const U=tt.get(P),N=p.state.lights,st=p.state.shadowsArray,dt=N.state.version,_t=j.getParameters(P,N.state,st,q,T),bt=j.getProgramCacheKey(_t);let Ot=U.programs;U.environment=P.isMeshStandardMaterial?q.environment:null,U.fog=q.fog,U.envMap=(P.isMeshStandardMaterial?At:Ct).get(P.envMap||U.environment),U.envMapRotation=U.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,Ot===void 0&&(P.addEventListener("dispose",lt),Ot=new Map,U.programs=Ot);let Xt=Ot.get(bt);if(Xt!==void 0){if(U.currentProgram===Xt&&U.lightsStateVersion===dt)return Sn(P,_t),Xt}else _t.uniforms=j.getUniforms(P),P.onBeforeCompile(_t,x),Xt=j.acquireProgram(_t,bt),Ot.set(bt,Xt),U.uniforms=_t.uniforms;const zt=U.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(zt.clippingPlanes=ht.uniform),Sn(P,_t),U.needsLights=vi(P),U.lightsStateVersion=dt,U.needsLights&&(zt.ambientLightColor.value=N.state.ambient,zt.lightProbe.value=N.state.probe,zt.directionalLights.value=N.state.directional,zt.directionalLightShadows.value=N.state.directionalShadow,zt.spotLights.value=N.state.spot,zt.spotLightShadows.value=N.state.spotShadow,zt.rectAreaLights.value=N.state.rectArea,zt.ltc_1.value=N.state.rectAreaLTC1,zt.ltc_2.value=N.state.rectAreaLTC2,zt.pointLights.value=N.state.point,zt.pointLightShadows.value=N.state.pointShadow,zt.hemisphereLights.value=N.state.hemi,zt.directionalShadowMap.value=N.state.directionalShadowMap,zt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,zt.spotShadowMap.value=N.state.spotShadowMap,zt.spotLightMatrix.value=N.state.spotLightMatrix,zt.spotLightMap.value=N.state.spotLightMap,zt.pointShadowMap.value=N.state.pointShadowMap,zt.pointShadowMatrix.value=N.state.pointShadowMatrix),U.currentProgram=Xt,U.uniformsList=null,Xt}function We(P){if(P.uniformsList===null){const q=P.currentProgram.getUniforms();P.uniformsList=Os.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function Sn(P,q){const T=tt.get(P);T.outputColorSpace=q.outputColorSpace,T.batching=q.batching,T.batchingColor=q.batchingColor,T.instancing=q.instancing,T.instancingColor=q.instancingColor,T.instancingMorph=q.instancingMorph,T.skinning=q.skinning,T.morphTargets=q.morphTargets,T.morphNormals=q.morphNormals,T.morphColors=q.morphColors,T.morphTargetsCount=q.morphTargetsCount,T.numClippingPlanes=q.numClippingPlanes,T.numIntersection=q.numClipIntersection,T.vertexAlphas=q.vertexAlphas,T.vertexTangents=q.vertexTangents,T.toneMapping=q.toneMapping}function Cr(P,q,T,U,N){q.isScene!==!0&&(q=ot),ct.resetTextureUnits();const st=q.fog,dt=U.isMeshStandardMaterial?q.environment:null,_t=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:vr,bt=(U.isMeshStandardMaterial?At:Ct).get(U.envMap||dt),Ot=U.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,Xt=!!T.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),zt=!!T.morphAttributes.position,$t=!!T.morphAttributes.normal,ae=!!T.morphAttributes.color;let pe=pi;U.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(pe=x.toneMapping);const ce=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,ie=ce!==void 0?ce.length:0,Wt=tt.get(U),ge=p.state.lights;if(it===!0&&(xt===!0||P!==b)){const De=P===b&&U.id===y;ht.setState(U,P,De)}let ne=!1;U.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==ge.state.version||Wt.outputColorSpace!==_t||N.isBatchedMesh&&Wt.batching===!1||!N.isBatchedMesh&&Wt.batching===!0||N.isBatchedMesh&&Wt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Wt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Wt.instancing===!1||!N.isInstancedMesh&&Wt.instancing===!0||N.isSkinnedMesh&&Wt.skinning===!1||!N.isSkinnedMesh&&Wt.skinning===!0||N.isInstancedMesh&&Wt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Wt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Wt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Wt.instancingMorph===!1&&N.morphTexture!==null||Wt.envMap!==bt||U.fog===!0&&Wt.fog!==st||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ht.numPlanes||Wt.numIntersection!==ht.numIntersection)||Wt.vertexAlphas!==Ot||Wt.vertexTangents!==Xt||Wt.morphTargets!==zt||Wt.morphNormals!==$t||Wt.morphColors!==ae||Wt.toneMapping!==pe||Wt.morphTargetsCount!==ie)&&(ne=!0):(ne=!0,Wt.__version=U.version);let Oe=Wt.currentProgram;ne===!0&&(Oe=rn(U,q,N));let ii=!1,Pe=!1,dn=!1;const _e=Oe.getUniforms(),Qe=Wt.uniforms;if($.useProgram(Oe.program)&&(ii=!0,Pe=!0,dn=!0),U.id!==y&&(y=U.id,Pe=!0),ii||b!==P){$.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),_e.setValue(F,"projectionMatrix",P.projectionMatrix),_e.setValue(F,"viewMatrix",P.matrixWorldInverse);const Le=_e.map.cameraPosition;Le!==void 0&&Le.setValue(F,z.setFromMatrixPosition(P.matrixWorld)),Z.logarithmicDepthBuffer&&_e.setValue(F,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&_e.setValue(F,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,Pe=!0,dn=!0)}if(N.isSkinnedMesh){_e.setOptional(F,N,"bindMatrix"),_e.setOptional(F,N,"bindMatrixInverse");const De=N.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),_e.setValue(F,"boneTexture",De.boneTexture,ct))}N.isBatchedMesh&&(_e.setOptional(F,N,"batchingTexture"),_e.setValue(F,"batchingTexture",N._matricesTexture,ct),_e.setOptional(F,N,"batchingIdTexture"),_e.setValue(F,"batchingIdTexture",N._indirectTexture,ct),_e.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&_e.setValue(F,"batchingColorTexture",N._colorsTexture,ct));const qe=T.morphAttributes;if((qe.position!==void 0||qe.normal!==void 0||qe.color!==void 0)&&at.update(N,T,Oe),(Pe||Wt.receiveShadow!==N.receiveShadow)&&(Wt.receiveShadow=N.receiveShadow,_e.setValue(F,"receiveShadow",N.receiveShadow)),U.isMeshGouraudMaterial&&U.envMap!==null&&(Qe.envMap.value=bt,Qe.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),U.isMeshStandardMaterial&&U.envMap===null&&q.environment!==null&&(Qe.envMapIntensity.value=q.environmentIntensity),Pe&&(_e.setValue(F,"toneMappingExposure",x.toneMappingExposure),Wt.needsLights&&Gn(Qe,dn),st&&U.fog===!0&&et.refreshFogUniforms(Qe,st),et.refreshMaterialUniforms(Qe,U,B,W,p.state.transmissionRenderTarget[P.id]),Os.upload(F,We(Wt),Qe,ct)),U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Os.upload(F,We(Wt),Qe,ct),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&_e.setValue(F,"center",N.center),_e.setValue(F,"modelViewMatrix",N.modelViewMatrix),_e.setValue(F,"normalMatrix",N.normalMatrix),_e.setValue(F,"modelMatrix",N.matrixWorld),U.isShaderMaterial||U.isRawShaderMaterial){const De=U.uniformsGroups;for(let Le=0,Mi=De.length;Le<Mi;Le++){const Wn=De[Le];kt.update(Wn,Oe),kt.bind(Wn,Oe)}}return Oe}function Gn(P,q){P.ambientLightColor.needsUpdate=q,P.lightProbe.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function vi(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,q,T){const U=tt.get(P);U.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),tt.get(P.texture).__webglTexture=q,tt.get(P.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:T,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,q){const T=tt.get(P);T.__webglFramebuffer=q,T.__useDefaultFramebuffer=q===void 0};const Xe=F.createFramebuffer();this.setRenderTarget=function(P,q=0,T=0){E=P,w=q,C=T;let U=!0,N=null,st=!1,dt=!1;if(P){const bt=tt.get(P);if(bt.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(F.FRAMEBUFFER,null),U=!1;else if(bt.__webglFramebuffer===void 0)ct.setupRenderTarget(P);else if(bt.__hasExternalTextures)ct.rebindTextures(P,tt.get(P.texture).__webglTexture,tt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const zt=P.depthTexture;if(bt.__boundDepthTexture!==zt){if(zt!==null&&tt.has(zt)&&(P.width!==zt.image.width||P.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(P)}}const Ot=P.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(dt=!0);const Xt=tt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Xt[q])?N=Xt[q][T]:N=Xt[q],st=!0):P.samples>0&&ct.useMultisampledRTT(P)===!1?N=tt.get(P).__webglMultisampledFramebuffer:Array.isArray(Xt)?N=Xt[T]:N=Xt,D.copy(P.viewport),X.copy(P.scissor),G=P.scissorTest}else D.copy(ft).multiplyScalar(B).floor(),X.copy(wt).multiplyScalar(B).floor(),G=Bt;if(T!==0&&(N=Xe),$.bindFramebuffer(F.FRAMEBUFFER,N)&&U&&$.drawBuffers(P,N),$.viewport(D),$.scissor(X),$.setScissorTest(G),st){const bt=tt.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+q,bt.__webglTexture,T)}else if(dt){const bt=q;for(let Ot=0;Ot<P.textures.length;Ot++){const Xt=tt.get(P.textures[Ot]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ot,Xt.__webglTexture,T,bt)}}else if(P!==null&&T!==0){const bt=tt.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bt.__webglTexture,T)}y=-1},this.readRenderTargetPixels=function(P,q,T,U,N,st,dt,_t=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=tt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt){$.bindFramebuffer(F.FRAMEBUFFER,bt);try{const Ot=P.textures[_t],Xt=Ot.format,zt=Ot.type;if(!Z.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-U&&T>=0&&T<=P.height-N&&(P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t),F.readPixels(q,T,U,N,Pt.convert(Xt),Pt.convert(zt),st))}finally{const Ot=E!==null?tt.get(E).__webglFramebuffer:null;$.bindFramebuffer(F.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(P,q,T,U,N,st,dt,_t=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=tt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt)if(q>=0&&q<=P.width-U&&T>=0&&T<=P.height-N){$.bindFramebuffer(F.FRAMEBUFFER,bt);const Ot=P.textures[_t],Xt=Ot.format,zt=Ot.type;if(!Z.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $t=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,$t),F.bufferData(F.PIXEL_PACK_BUFFER,st.byteLength,F.STREAM_READ),P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t),F.readPixels(q,T,U,N,Pt.convert(Xt),Pt.convert(zt),0);const ae=E!==null?tt.get(E).__webglFramebuffer:null;$.bindFramebuffer(F.FRAMEBUFFER,ae);const pe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await rh(F,pe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,$t),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,st),F.deleteBuffer($t),F.deleteSync(pe),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,q=null,T=0){const U=Math.pow(2,-T),N=Math.floor(P.image.width*U),st=Math.floor(P.image.height*U),dt=q!==null?q.x:0,_t=q!==null?q.y:0;ct.setTexture2D(P,0),F.copyTexSubImage2D(F.TEXTURE_2D,T,0,0,dt,_t,N,st),$.unbindTexture()};const fn=F.createFramebuffer(),In=F.createFramebuffer();this.copyTextureToTexture=function(P,q,T=null,U=null,N=0,st=null){st===null&&(N!==0?(pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=N,N=0):st=0);let dt,_t,bt,Ot,Xt,zt,$t,ae,pe;const ce=P.isCompressedTexture?P.mipmaps[st]:P.image;if(T!==null)dt=T.max.x-T.min.x,_t=T.max.y-T.min.y,bt=T.isBox3?T.max.z-T.min.z:1,Ot=T.min.x,Xt=T.min.y,zt=T.isBox3?T.min.z:0;else{const qe=Math.pow(2,-N);dt=Math.floor(ce.width*qe),_t=Math.floor(ce.height*qe),P.isDataArrayTexture?bt=ce.depth:P.isData3DTexture?bt=Math.floor(ce.depth*qe):bt=1,Ot=0,Xt=0,zt=0}U!==null?($t=U.x,ae=U.y,pe=U.z):($t=0,ae=0,pe=0);const ie=Pt.convert(q.format),Wt=Pt.convert(q.type);let ge;q.isData3DTexture?(ct.setTexture3D(q,0),ge=F.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ct.setTexture2DArray(q,0),ge=F.TEXTURE_2D_ARRAY):(ct.setTexture2D(q,0),ge=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,q.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,q.unpackAlignment);const ne=F.getParameter(F.UNPACK_ROW_LENGTH),Oe=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ii=F.getParameter(F.UNPACK_SKIP_PIXELS),Pe=F.getParameter(F.UNPACK_SKIP_ROWS),dn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ce.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ce.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ot),F.pixelStorei(F.UNPACK_SKIP_ROWS,Xt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,zt);const _e=P.isDataArrayTexture||P.isData3DTexture,Qe=q.isDataArrayTexture||q.isData3DTexture;if(P.isDepthTexture){const qe=tt.get(P),De=tt.get(q),Le=tt.get(qe.__renderTarget),Mi=tt.get(De.__renderTarget);$.bindFramebuffer(F.READ_FRAMEBUFFER,Le.__webglFramebuffer),$.bindFramebuffer(F.DRAW_FRAMEBUFFER,Mi.__webglFramebuffer);for(let Wn=0;Wn<bt;Wn++)_e&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,tt.get(P).__webglTexture,N,zt+Wn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,tt.get(q).__webglTexture,st,pe+Wn)),F.blitFramebuffer(Ot,Xt,dt,_t,$t,ae,dt,_t,F.DEPTH_BUFFER_BIT,F.NEAREST);$.bindFramebuffer(F.READ_FRAMEBUFFER,null),$.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(N!==0||P.isRenderTargetTexture||tt.has(P)){const qe=tt.get(P),De=tt.get(q);$.bindFramebuffer(F.READ_FRAMEBUFFER,fn),$.bindFramebuffer(F.DRAW_FRAMEBUFFER,In);for(let Le=0;Le<bt;Le++)_e?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qe.__webglTexture,N,zt+Le):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,qe.__webglTexture,N),Qe?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.__webglTexture,st,pe+Le):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,De.__webglTexture,st),N!==0?F.blitFramebuffer(Ot,Xt,dt,_t,$t,ae,dt,_t,F.COLOR_BUFFER_BIT,F.NEAREST):Qe?F.copyTexSubImage3D(ge,st,$t,ae,pe+Le,Ot,Xt,dt,_t):F.copyTexSubImage2D(ge,st,$t,ae,Ot,Xt,dt,_t);$.bindFramebuffer(F.READ_FRAMEBUFFER,null),$.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Qe?P.isDataTexture||P.isData3DTexture?F.texSubImage3D(ge,st,$t,ae,pe,dt,_t,bt,ie,Wt,ce.data):q.isCompressedArrayTexture?F.compressedTexSubImage3D(ge,st,$t,ae,pe,dt,_t,bt,ie,ce.data):F.texSubImage3D(ge,st,$t,ae,pe,dt,_t,bt,ie,Wt,ce):P.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,st,$t,ae,dt,_t,ie,Wt,ce.data):P.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,st,$t,ae,ce.width,ce.height,ie,ce.data):F.texSubImage2D(F.TEXTURE_2D,st,$t,ae,dt,_t,ie,Wt,ce);F.pixelStorei(F.UNPACK_ROW_LENGTH,ne),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Oe),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ii),F.pixelStorei(F.UNPACK_SKIP_ROWS,Pe),F.pixelStorei(F.UNPACK_SKIP_IMAGES,dn),st===0&&q.generateMipmaps&&F.generateMipmap(ge),$.unbindTexture()},this.copyTextureToTexture3D=function(P,q,T=null,U=null,N=0){return pr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,q,T,U,N)},this.initRenderTarget=function(P){tt.get(P).__webglFramebuffer===void 0&&ct.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ct.setTextureCube(P,0):P.isData3DTexture?ct.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ct.setTexture2DArray(P,0):ct.setTexture2D(P,0),$.unbindTexture()},this.resetState=function(){w=0,C=0,E=null,$.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}function Ui(i){const t=document.createElement("canvas");return t.width=t.height=i,t}function Cs(i,t,e){const n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)}function I0(i,t,e){const n=Math.floor(i),r=Math.floor(t),s=i-n,a=t-r,o=s*s*(3-2*s),l=a*a*(3-2*a),c=Cs(n,r,e),h=Cs(n+1,r,e),u=Cs(n,r+1,e),f=Cs(n+1,r+1,e);return c+(h-c)*o+(u-c)*l+(c-h-u+f)*o*l}const U0=typeof innerWidth=="number"&&(innerWidth<700||typeof matchMedia=="function"&&matchMedia("(pointer:coarse)").matches)?3:4;function ue(i,t,e){let n=0,r=.5,s=1;for(let a=0;a<U0;a++)n+=r*I0(i*s,t*s,e+a*19),r*=.5,s*=2.03;return n}function Ni(i,t=!0){const e=new wr(i);return e.wrapS=e.wrapT=ks,e.anisotropy=_i?2:4,e.colorSpace=t?Te:Qn,e.needsUpdate=!0,e}function jl(i,t,e=2.4){const n=Ui(t),r=n.getContext("2d"),s=r.createImageData(t,t),a=(o,l)=>i[(l+t)%t*t+(o+t)%t];for(let o=0;o<t;o++)for(let l=0;l<t;l++){const c=(a(l+1,o)-a(l-1,o))*e,h=(a(l,o+1)-a(l,o-1))*e,u=1/Math.hypot(c,h,1),f=(o*t+l)*4;s.data[f]=(c*u*.5+.5)*255,s.data[f+1]=(h*u*.5+.5)*255,s.data[f+2]=(u*.5+.5)*255,s.data[f+3]=255}return r.putImageData(s,0,0),Ni(n,!1)}const vn=new Map,_i=typeof innerWidth=="number"&&(innerWidth<700||typeof matchMedia=="function"&&matchMedia("(pointer:coarse)").matches);function hi(i,t){const e=Ui(i),n=Ui(i),r=Ui(i),s=e.getContext("2d"),a=n.getContext("2d"),o=r.getContext("2d"),l=s.createImageData(i,i),c=a.createImageData(i,i),h=o.createImageData(i,i),u=new Float32Array(i*i);for(let d=0;d<i;d++)for(let g=0;g<i;g++){const _=t(g,d,i),m=(d*i+g)*4;l.data[m]=_.r,l.data[m+1]=_.g,l.data[m+2]=_.b,l.data[m+3]=255;const p=Math.max(0,Math.min(255,_.rough*255));c.data[m]=c.data[m+1]=c.data[m+2]=p,c.data[m+3]=255;const v=Math.max(0,Math.min(255,_.h*255));h.data[m]=h.data[m+1]=h.data[m+2]=v,h.data[m+3]=255,u[d*i+g]=_.h}s.putImageData(l,0,0),a.putImageData(c,0,0),o.putImageData(h,0,0);const f={map:Ni(e,!0),roughnessMap:Ni(n,!1),bumpMap:Ni(r,!1),size:i};return _i||(f.normalMap=jl(u,i,1.8)),f}async function $l(i,t,e){const n=Ui(i),r=Ui(i),s=Ui(i),a=n.getContext("2d"),o=r.getContext("2d"),l=s.getContext("2d"),c=a.createImageData(i,i),h=o.createImageData(i,i),u=l.createImageData(i,i),f=new Float32Array(i*i),d=_i?32:48;for(let _=0;_<i;_++){for(let m=0;m<i;m++){const p=t(m,_,i),v=(_*i+m)*4;c.data[v]=p.r,c.data[v+1]=p.g,c.data[v+2]=p.b,c.data[v+3]=255;const S=Math.max(0,Math.min(255,p.rough*255));h.data[v]=h.data[v+1]=h.data[v+2]=S,h.data[v+3]=255;const x=Math.max(0,Math.min(255,p.h*255));u.data[v]=u.data[v+1]=u.data[v+2]=x,u.data[v+3]=255,f[_*i+m]=p.h}_%d===d-1&&e&&await e()}a.putImageData(c,0,0),o.putImageData(h,0,0),l.putImageData(u,0,0);const g={map:Ni(n,!0),roughnessMap:Ni(r,!1),bumpMap:Ni(s,!1),size:i};return _i||(e&&await e(),g.normalMap=jl(f,i,1.8)),g}function N0(i,t=_i?256:512){const e=i+":"+t;if(vn.has(e))return vn.get(e);const n=O0(i,t);return vn.set(e,n),n}async function F0(i,t,e=_i?256:512){const n=i+":"+e;if(vn.has(n))return vn.get(n);const r=await B0(i,e,t);return vn.set(n,r),r}function O0(i,t){return i==="brick"?hi(t,(e,n,r)=>{const s=Math.floor(n/(r/18)),a=Math.floor((e+s%2*(r/16))/(r/8)),o=(e+s%2*(r/16))%(r/8),l=n%(r/18),c=o<r*.012||l<r*.014,h=ue(e/r*8,n/r*8,3),u=ue(e/r*22,n/r*18,9),f=c?.28:.42+h*.16+(a*13+s*7)%5*.015,d=c?78:118+f*90+u*18,g=c?70:62+f*48,_=c?64:42+f*28;return{r:d,g,b:_,rough:c?.92:.72+h*.18,h:c?.28:.62+h*.2-u*.08}}):i==="concrete"?hi(t,(e,n,r)=>{const s=ue(e/r*6,n/r*6,11),a=ue(e/r*28,n/r*28,4),o=92+s*48+a*16;return{r:o,g:o+4,b:o-2,rough:.78+s*.16,h:.45+s*.25+a*.08}}):i==="ground"?hi(t,(e,n,r)=>{const s=ue(e/r*5,n/r*5,21),a=ue(e/r*24,n/r*24,8),o=70+s*40;return{r:o*.72,g:o*.78,b:o*.62,rough:.86+a*.1,h:.4+s*.3}}):i==="enamel"?hi(t,(e,n,r)=>{const s=ue(e/r*7,n/r*7,5),o=ue(e/r*18,n/r*30,14)>.62;return{r:o?120:168,g:o?96:176,b:o?78:168,rough:o?.7:.32+s*.12,h:.5+s*.12}}):i==="wet"?hi(t,(e,n,r)=>{const s=ue(e/r*4,n/r*4,17),o=ue(e/r*2.2+1.7,n/r*2.2,29)>.52,l=e%(r/8)<2||n%(r/8)<2,c=o?38:62+s*22;return{r:c*.7,g:c*.86,b:c,rough:o?.12+s*.08:.48+s*.2,h:l?.35:.55+s*.1-(o?.12:0)}}):i==="wood"?hi(t,(e,n,r)=>{const s=Math.sin(e/r*40+ue(e/r*3,n/r*8,2)*4)*.5+.5,a=ue(e/r*10,n/r*3,6);return{r:92+s*40,g:68+s*24,b:42+s*12,rough:.7+a*.15,h:.4+s*.25}}):hi(t,(e,n,r)=>{const s=ue(e/r*8,n/r*8,1),a=80+s*50;return{r:a,g:a,b:a,rough:.8,h:s}})}async function B0(i,t,e){const r={brick:(s,a,o)=>{const l=Math.floor(a/(o/18)),c=Math.floor((s+l%2*(o/16))/(o/8)),h=(s+l%2*(o/16))%(o/8),u=a%(o/18),f=h<o*.012||u<o*.014,d=ue(s/o*8,a/o*8,3),g=ue(s/o*22,a/o*18,9),_=f?.28:.42+d*.16+(c*13+l*7)%5*.015,m=f?78:118+_*90+g*18,p=f?70:62+_*48,v=f?64:42+_*28;return{r:m,g:p,b:v,rough:f?.92:.72+d*.18,h:f?.28:.62+d*.2-g*.08}},concrete:(s,a,o)=>{const l=ue(s/o*6,a/o*6,11),c=ue(s/o*28,a/o*28,4),h=92+l*48+c*16;return{r:h,g:h+4,b:h-2,rough:.78+l*.16,h:.45+l*.25+c*.08}},ground:(s,a,o)=>{const l=ue(s/o*5,a/o*5,21),c=ue(s/o*24,a/o*24,8),h=70+l*40;return{r:h*.72,g:h*.78,b:h*.62,rough:.86+c*.1,h:.4+l*.3}},enamel:(s,a,o)=>{const l=ue(s/o*7,a/o*7,5),h=ue(s/o*18,a/o*30,14)>.62;return{r:h?120:168,g:h?96:176,b:h?78:168,rough:h?.7:.32+l*.12,h:.5+l*.12}},wet:(s,a,o)=>{const l=ue(s/o*4,a/o*4,17),h=ue(s/o*2.2+1.7,a/o*2.2,29)>.52,u=s%(o/8)<2||a%(o/8)<2,f=h?38:62+l*22;return{r:f*.7,g:f*.86,b:f,rough:h?.12+l*.08:.48+l*.2,h:u?.35:.55+l*.1-(h?.12:0)}},wood:(s,a,o)=>{const l=Math.sin(s/o*40+ue(s/o*3,a/o*8,2)*4)*.5+.5,c=ue(s/o*10,a/o*3,6);return{r:92+l*40,g:68+l*24,b:42+l*12,rough:.7+c*.15,h:.4+l*.25}}}[i]||((s,a,o)=>{const l=ue(s/o*8,a/o*8,1),c=80+l*50;return{r:c,g:c,b:c,rough:.8,h:l}});return $l(t,r,e)}function z0(i=_i?256:512){const t="platform:"+i;if(vn.has(t))return vn.get(t);const e=hi(i,(n,r,s)=>{const a=ue(n/s*5,r/s*5,41),o=n%(s/10)<3||r%(s/7)<3,l=Math.max(Math.exp(-((n/s-.28)**2*18+(r/s-.42)**2*26)),Math.exp(-((n/s-.62)**2*14+(r/s-.58)**2*22)),Math.exp(-((n/s-.46)**2*20+(r/s-.3)**2*18))),c=l>.28,h=o?34:48+a*18;return{r:c?h*.55:h*.78,g:c?h*.7:h*.86,b:c?h*.82:h*.9,rough:c?.08+l*.1:.42+a*.2,h:o?.3:.52+a*.08-l*.08}});return vn.set(t,e),e}async function k0(i,t=_i?256:512){const e="platform:"+t;if(vn.has(e))return vn.get(e);const n=await $l(t,(r,s,a)=>{const o=ue(r/a*5,s/a*5,41),l=r%(a/10)<3||s%(a/7)<3,c=Math.max(Math.exp(-((r/a-.28)**2*18+(s/a-.42)**2*26)),Math.exp(-((r/a-.62)**2*14+(s/a-.58)**2*22)),Math.exp(-((r/a-.46)**2*20+(s/a-.3)**2*18))),h=c>.28,u=l?34:48+o*18;return{r:h?u*.55:u*.78,g:h?u*.7:u*.86,b:h?u*.82:u*.9,rough:h?.08+c*.1:.42+o*.2,h:l?.3:.52+o*.08-c*.08}},i);return vn.set(e,n),n}function or(i,t,e=1){if(!t)return i;i.map=t.map,i.roughnessMap=t.roughnessMap,t.normalMap&&(i.normalMap=t.normalMap),i.bumpMap=t.bumpMap,i.bumpScale=.045,t.normalMap&&(i.normalScale=new Yt(.7,.7));for(const n of["map","roughnessMap","normalMap","bumpMap"])i[n]&&(i[n].repeat.set(e,e),i[n].needsUpdate=!0);return i.needsUpdate=!0,i}const cr=(i,t,e)=>i+(t-i)*e,xn=(i,t,e)=>Math.max(t,Math.min(i,e)),ye=(i,t,e)=>{const n=xn((e-i)/(t-i),0,1);return n*n*(3-2*n)};function Hn(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}const Be=Hn(41754),Mn=[[0,59],[1,38],[-3,21],[-2,5],[2,-9],[6,-24],[2,-43],[-4,-53],[-4,-72]],Dn=[[3,-14],[17,-19],[26,-20],[45,-20],[49,-30]],Bi=[[49,-28],[49,-35],[48,-43],[48,-49],[49,-54],[49,-62],[51,-72]],Go=[[-2,5],[-10,9],[-18,6]];function de(i,t,e){let n=1e6;for(let r=1;r<e.length;r++){const[s,a]=e[r-1],[o,l]=e[r],c=o-s,h=l-a,u=xn(((i-s)*c+(t-a)*h)/(c*c+h*h),0,1);n=Math.min(n,Math.hypot(i-s-c*u,t-a-h*u))}return n}function Fe(i){return 34+3.8*Math.sin(i*.049)+2.4*Math.cos(i*.051+.55)}function Dt(i,t){const e=Math.abs(i-Fe(t)),n=.56*Math.sin(i*.115+t*.035)+.49*Math.cos(t*.101-i*.024)+.34*Math.sin(t*.231+i*.213),r=Math.max(1-ye(1.7,9,de(i,t,Mn)),1-ye(2,8,de(i,t,Dn)),1-ye(19,31,Math.hypot((i+1)*.84,t-22)),1-ye(8,19,Math.hypot(i+4,t+65))),s=1-ye(2,7,de(i,t,Bi));let a=n*(1-Math.max(r,s))+.055*Math.sin(i*.8+t*.31);return a+=ye(29,66,-i)*(5+4*Math.sin(t*.039))+ye(47,73,i)*(5+3*Math.cos(t*.038)),i>17&&i<50&&(a=cr(-1.32,a,ye(4.1,10,e))),a}function fi(i){return new qt(i)}function rr(i){return N0(i)}function Qc(i){return i?.map??i??null}function H0(i){const t=rr("ground"),e=new oe({vertexColors:!0,map:t.map,roughness:.86,roughnessMap:t.roughnessMap,bumpMap:t.bumpMap,bumpScale:.04});t.normalMap&&(e.normalMap=t.normalMap),t.map.repeat.set(1,1),t.roughnessMap.repeat.set(1,1),t.bumpMap.repeat.set(1,1),t.normalMap&&t.normalMap.repeat.set(1,1);const n=typeof innerWidth=="number"&&(innerWidth<700||typeof matchMedia=="function"&&matchMedia("(pointer:coarse)").matches)?80:128,r=new $e(230,235,n,n).rotateX(-Math.PI/2).translate(0,0,-13),s=r.attributes.position,a=r.attributes.uv,o=[],l=[fi("#2a3c34"),fi("#1c2c2a"),fi("#3a4634")],c=fi("#6d6754"),h=fi("#152226"),u=fi("#3c4442"),f=fi("#6a5330");for(let p=0;p<s.count;p++){const v=s.getX(p),S=s.getZ(p),x=Dt(v,S);s.setY(p,x),a.setXY(p,v/4,S/4);const A=.5+.24*Math.sin(S*.11+v*.15)+.25*Math.sin(v*.32-S*.27),w=Be(),C=l[0].clone().lerp(l[1],A).lerp(l[2],.32*w),E=Math.min(de(v,S,Mn),de(v,S,Dn),de(v,S,Go),de(v,S,Bi)),y=Math.max(1-ye(14,22,Math.hypot((v+1)*.85,S-24)),1-ye(2,4,Math.abs(v-15))*(1-ye(41,59,Math.abs(S-17)))),b=ye(8,-18,S)*ye(-52,-28,S);C.lerp(f,b*.28).lerp(u,.72*y).lerp(c,(1-ye(1.15,3.8,E))*(.63+w*.24)).lerp(h,1-ye(-.8,-.34,x)),C.multiplyScalar(1.05+w*.42),o.push(C.r,C.g,C.b)}r.setAttribute("color",new te(o,3)),r.computeVertexNormals();const d=new Kt(r,e);d.receiveShadow=!0,i.add(d);const g=new $e(32,232,16,130).rotateX(-Math.PI/2),_=g.attributes.position;for(let p=0;p<_.count;p++){const v=_.getZ(p)-12;_.setXYZ(p,Fe(v)+_.getX(p)*.27,-.63,v)}g.computeVertexNormals();const m=new we({transparent:!0,toneMapped:!1,uniforms:{time:{value:0},fogColor:{value:new qt("#1a2830")},fogDensity:{value:.018}},vertexShader:`
  varying vec3 w; varying float depth; varying vec3 vView;
  void main(){w=position;vec4 v=modelViewMatrix*vec4(position,1.);depth=-v.z;vView=v.xyz;gl_Position=projectionMatrix*v;}
 `,fragmentShader:`precision highp float; varying vec3 w; varying float depth; varying vec3 vView; uniform float time; uniform vec3 fogColor; uniform float fogDensity;
  void main(){
   float center=34.+3.8*sin(w.z*.049)+2.4*cos(w.z*.051+.55);
   float b=abs(w.x-center);
   float ripple=sin(w.z*5.+sin(w.x*2.7-time*.7)*1.6-time*2.);
   float run=sin(w.z*11.+w.x*1.1-time*3.1);
   float spark=pow(.5+.5*sin(w.x*18.+w.z*9.-time*4.2),18.);
   float wave=pow(.5+.5*ripple,7.)*.08+pow(.5+.5*run,10.)*.03+spark*.16;
   vec3 c=mix(vec3(.012,.03,.05),vec3(.03,.08,.11),smoothstep(2.9,7.5,b)*.72);
   c=mix(c,vec3(.16,.30,.34),wave+pow(max(0.,1.-depth*.017),2.)*.10);
   float amber=exp(-pow((b-6.1)*.92,2.)-pow((w.z+19.2)*.34,2.))*pow(.5+.5*ripple,7.)*.55;
   float lamp=exp(-pow((b-5.4)*.7,2.)-pow((w.z+20.0)*.22,2.))*spark*.35;
   c=mix(c,vec3(.86,.58,.24),amber+lamp);
   float fres=pow(1.-clamp(normalize(-vView).y,0.,1.),2.4);
   c=mix(c,vec3(.08,.14,.18),fres*.28);
   float edge=smoothstep(3.2,4.5,b);
   c=mix(c,fogColor,edge*.7);
   float f=1.-exp(-pow(depth*fogDensity*1.55,2.));
   float alpha=1.-smoothstep(4.15,4.55,b);
   gl_FragColor=vec4(mix(c,fogColor,clamp(f,0.,.96)),alpha);
  }`});return i.add(new Kt(g,m)),{waterMat:m,brick:rr("brick"),concrete:rr("concrete"),enamel:rr("enamel"),wet:rr("wet"),wood:rr("wood")}}function Zl(i,t){const e=[],n=new Map,r=new Me;let s="";function a(I,O){const L=s;s=I;try{O()}finally{s=L}}const o={box:new ln(1,1,1),cyl:new ze(.5,.5,1,12),fir:new ts(.5,1,10),stone:new Fo(.54,0),ball:new Oo(.52,0),roof:new ze(1,1,1,3,1,!1,Math.PI)},l={enamel:or(new oe({color:16777215,roughness:.36,metalness:.24}),t.enamel?.map?t.enamel:null,2),wet:or(new oe({color:16777215,roughness:.22,metalness:.28}),t.wet?.map?t.wet:null,3),sheen:new me({color:16777215,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,blending:gi}),metal:new oe({color:16777215,roughness:.52,metalness:.38}),matte:or(new oe({color:16777215,roughness:.9}),t.wood?.map?t.wood:null,2),brk:or(new oe({color:16777215,roughness:.88}),t.brick?.map?t.brick:null,3),conc:or(new oe({color:16777215,roughness:.82}),t.concrete?.map?t.concrete:null,2),leaf:new oe({color:16777215,roughness:.9}),glow:new me({color:16777215,toneMapped:!1}),grass:new oe({color:16777215,roughness:.92,side:en})};!t.brick?.map&&t.brick&&(l.brk.map=Qc(t.brick)),!t.concrete?.map&&t.concrete&&(l.conc.map=Qc(t.concrete));const c={value:0};function h(I,O,L){I.userData.wind=c,I.onBeforeCompile=W=>{W.uniforms.uTime=c,W.vertexShader=`uniform float uTime;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    #ifdef USE_INSTANCING
      float phase=instanceMatrix[3].x*.37+instanceMatrix[3].z*.29;
    #else
      float phase=0.;
    #endif
    float h=max(transformed.y,0.);
    transformed.x+=sin(uTime*${L.toFixed(2)}+phase)*${O.toFixed(3)}*h;
    transformed.z+=cos(uTime*${(L*.81).toFixed(2)}+phase*1.27)*${(O*.58).toFixed(3)}*h;`)},I.customProgramCacheKey=()=>`sway-${O}-${L}`}h(l.grass,.11,1.35),h(l.leaf,.045,.92);const u=new be,f=[];for(let I=0;I<7;I++){const O=I/7*Math.PI*2,L=.08+I%3*.03,W=.55+I%4*.12,B=Math.cos(O)*.16,J=Math.sin(O)*.16;f.push(B-.03,0,J,B+.03,0,J,B+Math.cos(O)*L,W,J+Math.sin(O)*L)}u.setAttribute("position",new te(f,3)),u.computeVertexNormals(),o.tuft=u;const d=new be,g=[],_=[],m=16;function p(I,O,L){const W=I/m*Math.PI*2;return[Math.cos(W)*O*(.94+.08*Math.sin(I*7)),0,Math.sin(W)*O,L]}function v(I,O,L){for(const W of[I,O,L])g.push(W[0],W[1],W[2]),_.push(W[3],W[3],W[3])}for(let I=0;I<m;I++){const O=p(I,.54,.48),L=p(I+1,.54,.48),W=p(I,1,0),B=p(I+1,1,0);v([0,0,0,1],L,O),v(O,L,W),v(L,B,W)}d.setAttribute("position",new te(g,3)),d.setAttribute("color",new te(_,3)),d.computeVertexNormals(),o.sheen=d;function S(I,O,L,W,B,J,ut,ft,wt,Bt=0,Vt=0,it=0){const xt=I+":"+O+":"+s;n.has(xt)||n.set(xt,{geo:I,mat:O,layer:s,list:[]}),n.get(xt).list.push([L,W,B,J,ut,ft,wt,Vt,Bt,it])}function x(I,O,L,W,B,J,ut,ft="matte",wt=0,Bt=0,Vt=0){S("box",ft,I,O,L,W,B,J,ut,wt,Bt,Vt)}function A(I,O,L,W,B,J,ut="matte",ft=0){x(I,Dt(I,O)+W/2+ft,O,L,W,B,J,ut)}function w(I,O,L,W){e.push([I,O,L/2,W/2])}function C(I,O,L=4.8,W="#434f47"){const B=Dt(I,O);S("cyl","metal",I,B+L/2,O,.17,L,.17,W),x(I+.43,B+L,O,.94,.13,.19,W,"metal"),x(I+.83,B+L-.08,O,.51,.21,.33,"#887771","metal"),x(I+.83,B+L-.205,O,.39,.04,.24,"#ffd289","glow"),S("cyl","metal",I+.83,B+L-.28,O,.22,.1,.22,"#3a403c");const J=new Ze("#ffc480",38,14,2);J.position.set(I+.83,B+L-.34,O),i.add(J)}function E(I,O,L,W,B,J,ut){const ft=Math.atan2(J,W/2);x(I-W/4,O+J/2,L,Math.hypot(W/2,J)+.12,.19,B,ut,"metal",0,0,ft),x(I+W/4,O+J/2,L,Math.hypot(W/2,J)+.12,.19,B,ut,"metal",0,0,-ft),x(I,O+J+.04,L,.16,.18,B+.14,"#56605a","metal");for(let wt=-B/2+.24;wt<B/2;wt+=.57)x(I-W/4,O+J/2+.13,L+wt,Math.hypot(W/2,J),.045,.074,"#68706a","metal",0,0,ft),x(I+W/4,O+J/2+.13,L+wt,Math.hypot(W/2,J),.045,.074,"#68706a","metal",0,0,-ft)}function y(I,O,L,W,B="metal"){const J=new k(...I),ut=new k(...O),ft=ut.clone().sub(J),wt=J.clone().lerp(ut,.5),Bt=new Tr().setFromUnitVectors(new k(0,1,0),ft.clone().normalize()),Vt=new Ln().setFromQuaternion(Bt);x(wt.x,wt.y,wt.z,L,ft.length(),L,W,B,Vt.y,Vt.x,Vt.z)}function b(I,O,L=Dt(I,O)){for(let W=0;W<3;W++)x(I,L+.51,O+(W-1)*.14,1.78,.09,.13,W===1?"#8a7858":"#6e634e");for(const W of[-.68,.68])x(I+W,L+.26,O,.085,.52,.49,"#303f3c","metal"),x(I+W,L+.73,O-.29,.1,.76,.09,"#46554a","metal");for(let W=0;W<2;W++)x(I,L+.87+W*.14,O-.312,1.79,.11,.09,"#887558")}function D(I,O,L,W=0){const B=Dt(I,O),J=Be()*Math.PI,ut=W?["#394e43","#53644a","#617257"]:["#274841","#3c5a4d","#56725a"];S("cyl","matte",I,B+L*.42,O,L*.077,L*.84,L*.08,"#594e41",J,0,.05);for(let ft=0;ft<7;ft++){let wt=ut[ft<2?0:ft<5?1:2],Bt=L*(.62-ft*.07);S("fir","leaf",I+(ft%2?.08:-.07)*L*.18,B+L*(.36+ft*.11),O+.08*ft,Bt,L*(.34-ft*.028),Bt*(.88+Be()*.18),wt,J+ft*.7,0,.03*(ft%2?1:-1)),S("ball","leaf",I+Math.cos(J+ft)*L*.12,B+L*(.48+ft*.09),O+Math.sin(J+ft)*L*.12,Bt*.42,Bt*.28,Bt*.4,wt,J)}}function X(I,O,L){const W=Dt(I,O);S("cyl","matte",I,W+L*.39,O,.14,L*.78,.14,"#afa992");for(let B=0;B<6;B++){const J=W+L*(.33+B*.091),ut=B*2.39;y([I,J,O],[I+Math.cos(ut)*L*.21,J+L*.22,O+Math.sin(ut)*L*.21],.071,"#787f68","matte"),x(I+.013,J-.25,O,.15,.046,.15,"#505044")}for(let B=0;B<8;B++){const J=B*2.15,ut=B%2?"#c4a15a":"#8d8a52";S("ball","leaf",I+Math.cos(J)*L*.22,W+L*(.68+B*.04),O+Math.sin(J)*L*.22,L*.34,L*.28,L*.32,ut,J),S("ball","leaf",I+Math.cos(J+.6)*L*.3,W+L*(.78+B*.03),O+Math.sin(J+.6)*L*.28,L*.22,L*.18,L*.2,B%2?"#d2b56a":"#9a9458",J+.4)}}function G(){for(const{geo:I,mat:O,list:L,layer:W}of n.values()){const B=new Ph(o[I],l[O],L.length);for(let J=0;J<L.length;J++){const[ut,ft,wt,Bt,Vt,it,xt,pt,z,Y]=L[J];r.position.set(ut,ft,wt),r.scale.set(Bt,Vt,it),r.rotation.set(pt,z,Y),r.updateMatrix(),B.setMatrixAt(J,r.matrix),B.setColorAt(J,fi(xt))}B.userData.part=W,B.castShadow=!["grass","glow","sheen"].includes(O),B.receiveShadow=!["glow","sheen"].includes(O),O==="sheen"&&(B.renderOrder=7),i.add(B)}}return{solids:e,group:a,add:S,box:x,groundbox:A,barrier:w,pole:C,roof:E,beam:y,bench:b,pine:D,birch:X,flush:G,geos:o,mats:l,windTime:c}}const Ee="#e6ac58",lr="#26767d",on="#19242c",Hr="#ffdfae",di="#915231",wn="#56291e";function Bs(i,t,e,n,r,s,a){const o=new Ze(r,s,a,2);return o.position.set(t,e,n),i.add(o),o}function Vr(i,t,e,n,r,s,a,o=0){const l=document.createElement("canvas");l.width=512,l.height=144;const c=l.getContext("2d");c.fillStyle="#153338",c.fillRect(0,0,512,144),c.fillStyle=c.strokeStyle="#ffdc93",c.lineWidth=7,c.strokeRect(8,8,496,128),c.textAlign="center",c.textBaseline="middle",c.font="bold 86px Arial",c.fillText(r,256,76,458);const h=new wr(l);h.colorSpace=Te,h.anisotropy=4;const u=new Kt(new $e(s,a),new me({map:h,toneMapped:!1}));return u.userData.signText=r,u.position.set(t,e,n),u.rotation.y=o,i.add(u),u}function V0(i,t){const{box:e,add:n,barrier:r}=t,s=(a,o,l,c,h,u,f)=>n("cyl","metal",a,o,l,c,h,u,f,0,0,Math.PI/2);for(const[a,o,l]of[[32.85,13.3,!1],[22.7,6.65,!0]]){r(15,a,3.32,o),e(15,.8,a,3.32,.42,o,on,"metal"),e(15,2.25,a,3.17,2.66,o,lr,"enamel");for(let c=0;c<9;c++){const h=(c-4)*.21;e(15+1.94*Math.sin(h),2.28+1.94*Math.cos(h),a,.46,.14,o+.08,"#455565","metal",0,0,-h)}for(const c of[-1,1]){const h=15+c*1.61;for(const u of[1.14,1.82,3.22])e(h,u,a,.065,.07,o,Ee,"metal");for(let u=0;u<4;u++)e(h,1.28+u*.12,a,.045,.045,o,"#428083","enamel");for(let u=0;u<(l?3:7);u++){const f=a-o/2+1.08+u*1.46;e(h,2.55,f,.095,1.08,1.17,on,"metal");const d=u===3||l;e(h+c*.06,2.55,f,.036,.94,1.04,d?"#ffc068":"#38778d",d?"glow":"enamel"),e(h+c*.09,2.79,f,.035,.038,1.06,Ee,"metal");for(const g of[-1,1])e(h+c*.086,2.55,f+g*.445,.04,.94,.13,d?di:"#254056")}for(const u of[-1,1])for(const f of[-.54,.54]){const d=a+u*(o*.5-1.6)+f;s(15+1.12*c,.52,d,.84,.24,.84,on),s(15+1.12*c,.52,d,.39,.33,.39,"#976648")}}}e(15,2.1,26,2.7,2.65,.84,on);for(let a=0;a<5;a++)e(12.32+a*.24,.12+a*.207,37.5,.32,.11,1.48,"#936d43","metal");e(13.23,2.22,37.5,.34,2.84,1.81,on),e(13.04,2.19,37.5,.07,2.43,1.53,"#ffb74c","glow"),e(12.99,2.1,37.5,.05,2.06,1.21,di),e(12.94,2.48,37.5,.04,.91,.85,Hr,"glow");for(const a of[-1,1])e(12.95,1.96,37.5+a*.91,.08,2.03,.08,Ee,"metal"),t.beam([12.95,1.94,37.5+a*.91],[12.15,1.16,37.5+a*.91],.075,Ee),e(15+a*.85,2.1,39.54,.22,.22,.1,"#ff5e39","glow");Vr(i,13.22,2.53,35.88,"№ 7",1.05,.44,-Math.PI/2),Bs(i,11.86,2.44,37.5,"#ff9b35",33,6)}function G0(i={}){const t=new Fl,e=Zl(t,i),{box:n,add:r,beam:s}=e;e.mats.fabric=new oe({roughness:.98}),e.geos.pillow=new ke(.5,12,8),e.geos.handle=new Nn(.5,.086,6,18);const a=Hn(417),o=(u,f,d,g,_,m,p="metal",v=0)=>r("cyl",p,u,f,d,g,_,g,m,0,v);t.background=new qt("#425980"),t.fog=new qs("#4d3832",.032),t.add(new Vl("#ffe3bf","#8b7379",1.45));const l=new Hl().load("./assets/art/aurora.webp");l.colorSpace=Te;function c(u,f,d,g,_,m){const p=new Kt(new $e(g,_),new me({map:l,toneMapped:!1}));p.position.set(u,f,d),p.rotation.y=m,t.add(p)}n(0,-.08,-1.15,4.4,.15,19.1,wn),n(0,2.91,-1.15,4.42,.15,19.1,"#d7c3a3"),n(0,1.44,8.4,4.4,2.88,.16,lr),n(-1.22,1.24,8.29,1.39,2.49,.08,di),n(-1.22,1.6,8.22,.96,.8,.05,"#78cfe4","glow"),Vr(t,-1.22,2.45,8.2,"ВЫХОД",1.12,.29,Math.PI),n(1.81,1.15,7.25,.71,2.35,1.32,lr,"metal");for(let u=0;u<9;u++)n(1.44,1.78+u*.048,7.25,.024,.021,.84,on);for(let u=0;u<24;u++)n(-2.06+u*.18,.002,-1.12,.17,.018,18.96,u%2?di:"#815338");n(-1.29,.022,.94,1.19,.023,14.18,"#8e233a","fabric");for(const u of[-1,1]){n(-1.29+u*.48,.039,.94,.041,.008,14.18,Ee),n(2.19*u,.46,-1.12,.13,.92,19.05,wn),n(2.19*u,2.61,-1.12,.13,.51,19.05,di);for(const f of[.12,.87,2.36,2.75])n(2.1*u,f,-1.12,.11,.08,19.05,Ee,"metal");for(let f=0;f<6;f++){const d=6.76-f*3.13;c(u*2.235,1.61,d,3.18,1.61,-u*Math.PI/2),n(u*2.15,1.62,d+1.55,.18,2.05,.23,di);for(let g=0;g<9;g++){const _=2.06*u+Math.sin(g*2.8)*.04;n(_,1.62,d+1.28-g*.057,.074,1.52,.066,g%2?"#b56526":"#e89735")}for(let g=0;g<32;g++)n(u*2.21,1.06+a()*1.23,d-1.4+a()*2.68,.012,.02+a()*.12,.008,"#92c4d2","glow")}n(-1.28+u*.69,2.799,.9,.09,.13,14.3,wn)}o(-1.26,1.25,8.14,.056,.76,Ee,"metal",Math.PI/2),n(-1.96,1.02,1.02,.049,.054,14.45,Ee,"metal");for(let u=0;u<56;u++)n(-1.28,.042,7.7-u*.24,.12,.004,.12,"#d48653","matte",Math.PI/4);for(let u=0;u<7;u++){const f=7.1-u*2.45;o(-1.28,2.77,f,.52,.11,wn),o(-1.28,2.682,f,.39,.11,Hr,"glow"),o(-1.28,2.61,f,.28,.039,Ee),u%2===0&&Bs(t,-1.28,2.34,f,"#ffac51",8.4,4.8)}for(const u of al){for(const f of[-1,1]){const d=u+f*1.35;n(.86,1.44,u+f*2,2.56,2.88,.09,di),n(-.43,1.45,d,.12,2.88,1.32,di),n(-.516,1.31,d,.05,2.26,1.14,wn);for(const g of[.7,1.84])n(-.551,g,d,.035,1,1.01,"#874526");n(-.62,1.15,d-f*.37,.07,.29,.04,Ee,"metal"),n(-.508,1.24,u+f*.66,.075,2.46,.06,Ee,"metal");for(const g of[.41,1.87])n(.9,g,d,2.34,.19,1,wn),n(.9,g+.146,d,2.32,.16,.99,"#a33642","fabric"),n(.91,g+.202,d-f*.481,2.29,.03,.041,Ee),r("pillow","fabric",1.794,g+.536,d,.282,.648,.784,"#fff5dc",0,0,-.34),n(1.653,g+.5,d,.034,.054,.74,"#b64430","fabric",0,0,-.34),n(.24,g+.256,d,.54,.064,.96,"#cbd1c4","fabric"),n(.24,g+.29,d,.05,.01,.95,"#9b3530");n(.91,1.29,u+f*1.89,2.35,.76,.14,"#8a3543","fabric")}n(-.43,2.59,u,.13,.51,1.45,wn),Vr(t,-.51,2.57,u,"КУПЕ  "+(7-u/4),1.08,.32,-Math.PI/2),n(1.73,.79,u,.92,.1,1.03,"#d79e59"),o(1.72,.42,u,.1,.76,on),o(1.89,.9,u-.29,.25,.1,Ee),o(1.89,1.12,u-.29,.045,.48,Ee),o(1.89,1.36,u-.29,.34,.19,"#ffcf74","glow"),o(1.89,1.48,u-.29,.34,.04,Ee),Bs(t,1.65,1.37,u-.25,"#ffac4a",3.3,2.7),o(1.77,.964,u+.27,.14,.23,Hr),o(1.77,1.08,u+.27,.12,.012,wn),o(1.77,.865,u+.27,.21,.03,Ee);for(const f of[.91,1,1.072])o(1.77,f,u+.27,.149,.012,Ee);if(r("handle","metal",1.77,.966,u+.365,.11,.14,.12,Ee,Math.PI/2),u===0){o(1.989,1.008,u+.419,.112,.235,lr,"enamel");for(let f=0;f<5;f++){const d=1.92+Math.cos(f*1.3)*.129,g=1.3+a()*.22,_=u+.433+Math.sin(f*1.3)*.096;s([1.989,1.08,u+.419],[d,g,_],.008,wn);for(let m=0;m<4;m++)r("ball","fabric",d+a()*.065,g+a()*.053,_+a()*.06,.047,.051,.048,m?"#fb481f":"#ffc049");r("pillow","fabric",d,g-.063,_,.046,.16,.063,"#ffc347",.4,.22,f%2?-.96:.96)}}if(n(1.45,.856,u,.26,.024,.37,Hr,"matte",.22),u===0){n(1.4,.895,u,.23,.05,.31,on),n(1.4,.923,u,.18,.009,.27,"#f8ba67");for(const f of[-1,1])o(1.4,.931,u+f*.07,.049,.012,on)}else u<0&&o(1.45,.89,u,.17,.04,Ee)}Vr(t,-1.3,2.42,-6,"КАБИНА",1.32,.31),n(-1.3,2.59,-6.04,1.63,.5,.07,lr),c(0,1.77,-10.65,4.46,2.45,0),n(0,1.88,-10.57,.087,2.07,.08,on),n(0,.62,-9.97,4.32,1.22,1.31,lr,"enamel"),n(0,1.26,-9.97,4.3,.09,1.31,"#32616c","metal"),n(0,1.48,-10.14,4.18,.53,.19,on),n(1.26,.57,-8.58,.78,.26,.66,wn),n(1.26,.98,-8.29,.74,.91,.15,wn),o(1.26,.29,-8.58,.18,.58,on);for(let u=0;u<8;u++){const f=-1.73+u*.49;o(f,1.48,-10.01,.38,.09,Ee,"metal",Math.PI/2),o(f,1.48,-9.95,.31,.05,Hr,"glow",Math.PI/2),s([f,1.48,-9.91],[f+.12*Math.sin(u),1.48+.12*Math.cos(u),-9.91],.024,on);for(let d=0;d<3;d++)o(f+d*.097,1.33,-9.7,.062,.047,["#85ffc9","#ffb64f","#f74e45"][d],"glow")}s([.65,1.3,-9.64],[.65,1.64,-9.37],.06,Ee),r("ball","enamel",.65,1.65,-9.37,.17,.17,.17,"#ed3524"),Vr(t,0,1.03,-9.29,"РС · 54",.96,.28),Bs(t,0,2.25,-9,"#52dfff",13,5);const h=new Ze("#ffdfaa",1,3);return t.add(h),e.flush(),{scene:t,torch:h}}function W0(i){const t=new Hl().load("./assets/art/aurora.webp");t.colorSpace=Te;const e=new Kt(new ke(189,48,28),new we({uniforms:{pano:{value:t},time:{value:0}},side:je,depthWrite:!1,vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform sampler2D pano;uniform float time;
  void main(){
   vec3 d=normalize(dir);
   float u=atan(d.x,-d.z)/3.14159265;
   float v=clamp(.19+asin(d.y)*1.34,.0,1.);
   float shift=.003*sin(5.*u+time*.15)*smoothstep(.3,.75,v);
   vec3 c=texture2D(pano,vec2(abs(fract(.26+u*.5)*2.-1.),v+shift)).rgb;
   c=mix(vec3(.067,.125,.202),c*1.35,smoothstep(.02,.23,v));
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));return e.renderOrder=-999,i.add(e),e}function X0(i,t){const e=i.children.filter(r=>r.isPointLight);for(const r of e)i.remove(r);const n=e.slice(0,t).map(()=>{const r=new Ze;return i.add(r),r});return(r,s)=>{for(const a of e)a.userData.dist=(a.position.x-r)**2+(a.position.z-s)**2;e.sort((a,o)=>a.userData.dist-o.userData.dist),n.forEach((a,o)=>{const l=e[o];a.position.copy(l.position),a.color.copy(l.color),a.intensity=l.intensity,a.distance=l.distance})}}function q0(i,t){const e=Hn(407),n=["#ffc36d","#59fff4","#69cfff","#ffae62"],r=Wr.map(({x:s,z:a},o)=>{const l=new zn;i.add(l),l.position.set(s,Dt(s,a)+1.62,a);const c=n[o],h=new me({color:c,toneMapped:!1,transparent:!0,opacity:.94}),u=(m,p,v)=>{const S=new Kt(new Nn(m,p,5,60),h);return v.add(S),S},f=u(.93,.018,l);u(.85,.009,l);const d=u(1.11,.021,l);d.rotation.x=Math.PI/2,d.position.y=-1.52;for(let m=0;m<36;m++){const p=new Kt(new ln(.016,m%3===0?.146:.06,.021),h);p.rotation.z=m*Math.PI/18,p.position.set(-Math.sin(p.rotation.z)*.98,Math.cos(p.rotation.z)*.98,0),f.add(p)}const g=new Kt(new Ks(.167),h);if(g.scale.y=1.77,l.add(g),!t){const m=new Kt(new $e(3,3),new we({transparent:!0,blending:gi,depthWrite:!1,uniforms:{uColor:{value:new qt(c)},t:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform vec3 uColor;uniform float t;
    void main(){vec2 p=(v-.5)*3.;float d=length(p);float e=abs(d-.916);
    float waves=.5+.5*sin(23.*d-3.*t+sin(atan(p.y,p.x)*6.+t)*2.);
    gl_FragColor=vec4(uColor,.48*exp(-e*13.)+.28*exp(-e*5.)+.25*exp(-d*4.)+.18*waves*max(.0,1.-d));}`}));l.add(m),l.userData.aura=m}const _=new Ze(c,16,5);return _.position.copy(l.position),i.add(_),{group:l,arc:f,heart:g}});if(!t){const s=[],a=[];for(let c=0;c<2e3;c++){const h=e()*96-45,u=e()*123-77;s.push(h,Dt(h,u)+e()*3,u),a.push(...new qt(c%3?"#ffc654":"#4cfbff").toArray())}const o=new be;o.setAttribute("position",new te(s,3)),o.setAttribute("color",new te(a,3));const l=new zl(o,new Bl({vertexColors:!0,size:.056,transparent:!0,opacity:.83,depthWrite:!1,blending:gi}));i.add(l),r.spores=l}return(s,a)=>{for(const{group:o,arc:l,heart:c}of r)o.rotation.y=a,l.rotation.z=s*.31,c.rotation.y=s,c.position.y=.12*Math.sin(s*2),o.userData.aura&&(o.userData.aura.material.uniforms.t.value=s);r.spores&&(r.spores.position.y=.26*Math.sin(s),r.spores.position.x=Math.sin(.4*s)*.73)}}function Y0(i){const t=Hn(998);for(let e=0;e<9300;e++){const n=t()*69-31,r=t()*96-64;if(Math.abs(n-15)<2.1||Dt(n,r)<-.4||Math.min(de(n,r,Mn),de(n,r,Dn))<1.78||r>15&&n<18&&n>-22)continue;const s=.2+t()*.55;i.add("tuft","grass",n,Dt(n,r)-.06,r,.91,s,1.1,Math.sin(.19*n+r*.44)+t()>.79?"#ffc458":t()>.38?"#69b69d":"#94c9ef",t()*6.28)}}const zs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Rr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const K0=new Ho(-1,1,1,-1,0,1);class j0 extends be{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}}const $0=new j0;class Wo{constructor(t){this._mesh=new Kt($0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,K0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Z0 extends Rr{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof we?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Qr.clone(t.uniforms),this.material=new we({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Wo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class tl extends Rr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const r=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class J0 extends Rr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Q0{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Yt);this._width=n.width,this._height=n.height,e=new Pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ei}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Z0(zs),this.copyPass.material.blending=ti,this.clock=new Kh}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}tl!==void 0&&(a instanceof tl?n=!0:a instanceof J0&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class tg extends Rr{constructor(t,e,n=null,r=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new qt}render(t,e,n){const r=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=r}}const eg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class yr extends Rr{constructor(t,e=1,n,r){super(),this.strength=e,this.radius=n,this.threshold=r,this.resolution=t!==void 0?new Yt(t.x,t.y):new Yt(256,256),this.clearColor=new qt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Pn(s,a,{type:ei}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Pn(s,a,{type:ei});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Pn(s,a,{type:ei});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=eg;this.highPassUniforms=Qr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new we({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Yt(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Qr.clone(zs.uniforms),this.blendMaterial=new we({uniforms:this.copyUniforms,vertexShader:zs.vertexShader,fragmentShader:zs.fragmentShader,blending:gi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qt,this._oldClearAlpha=1,this._basic=new me,this._fsQuad=new Wo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),r=Math.round(e/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Yt(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,e,n,r,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=yr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=yr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new we({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Yt(.5,.5)},direction:{value:new Yt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new we({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}yr.BlurDirectionX=new Yt(1,0);yr.BlurDirectionY=new Yt(0,1);const Ps={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class ng extends Rr{constructor(){super(),this.uniforms=Qr.clone(Ps.uniforms),this.material=new Fh({name:Ps.name,uniforms:this.uniforms,vertexShader:Ps.vertexShader,fragmentShader:Ps.fragmentShader}),this._fsQuad=new Wo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===dl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Eo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ml?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===pl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Gr={x:49,z:-54,w:7.8,d:6.4},ig=[{id:"postNote",x:44.9,z:-47.7,name:"Журнал дорожного поста",map:"Шлагбаум",kind:"ВОСТОЧНЫЙ БЕРЕГ · ДОРОЖНЫЙ ПОСТ"},{id:"postSignal",x:49,z:-53.9,name:"Резервная рация",map:"Дорожный пост",kind:"ДОРОЖНЫЙ ПОСТ · КАНАЛ 54"}],rg=(i,t)=>Math.abs(i-Gr.x)<Gr.w/2-.16&&Math.abs(t-Gr.z)<Gr.d/2+.18;function Jl(i){return i.postSignal?"sent":i.choice?i.postNote?"ready":"no-note":"no-signal"}function sg(i){return Jl(i)==="ready"?{...i,postSignal:!0}:i}function ag(i,t){const{x:e,z:n,w:r,d:s}=Gr,a=Dt(e,n),o=n+s/2,l=n-s/2,c=Hn(54954),{box:h,beam:u,barrier:f,roof:d,group:g,add:_}=t,m="#a69d75",p="#526b63",v="#357779",S="#fbc785";h(e,a+.13,n,r,.25,s,"#626968","conc"),h(e,a+1.62,l,r,3.24,.23,m,"brk"),f(e,l,r,.28);for(const L of[-1,1]){const W=e+L*r/2;h(W,a+1.62,n,.23,3.24,s,m,"brk"),f(W,n,.26,s),h(W,a+.68,n+1.07,.26,.23,1.56,"#665c4d","enamel")}for(const L of[-1,1]){const W=e+L*2.52;h(W,a+1.61,o,2.77,3.22,.25,m,"brk"),f(W,o,2.77,.25),h(e+L*1.1,a+1.17,o+.16,.17,2.25,.25,p,"enamel"),h(W,a+1.94,o+.145,1.48,1.33,.16,p,"enamel"),h(W,a+1.94,o+.237,1.23,1.1,.04,L>0?"#facd83":"#6f8985",L>0?"glow":"enamel"),h(W,a+1.94,o+.274,.084,1.19,.065,p,"enamel"),h(W,a+1.97,o+.274,1.31,.074,.065,p,"enamel"),h(W,a+1.27,o+.223,1.58,.13,.43,"#a4a698","conc")}h(e,a+2.75,o,2.38,.86,.27,m,"brk"),g("post-roof",()=>d(e,a+3.26,n,8.52,7.06,1,"#4e6570"));for(let L=0;L<13;L++)h(e+(L-6)*.61,a+.16,o+1.09,.587,.19,1.95,L%3?"#5c6e6c":"#466364","wet");h(e,a+.61,n-1.44,2.33,.96,.93,"#765c4d"),f(e,n-1.44,2.33,.91),h(e,a+1.19,n-1.42,1.03,.32,.5,v,"enamel"),h(e+.16,a+1.23,n-1.147,.65,.14,.025,"#c7ce88","glow"),h(e-.39,a+1.24,n-1.12,.074,.09,.04,"#353f3c","metal"),u([e-.4,a+1.34,n-1.37],[e-.58,a+2.13,n-1.45],.04,"#babea5"),h(e-1.78,a+.49,n-.9,.56,.67,.56,"#836c53","wet"),f(e-1.78,n-.9,.56,.56),h(e+.2,a+2.8,n+.11,.52,.09,.36,S,"glow"),h(e+2.9,a+3.55,n-2.4,.08,1.4,.08,"#6d746c","metal"),h(e+2.9,a+4.28,n-2.4,.16,.08,.16,"#ff5a42","glow");const x=new Ze("#ffbb78",31,8,2);x.position.set(e+.2,a+2.64,n+.11),i.add(x);const A=new Ze("#ffba74",18,7,2);A.position.set(e+2.52,a+1.98,o+.74),i.add(A);const w=44.5,C=-48.9,E=Dt(w,C);h(w,E+.61,C,.21,1.22,.23,"#4d6c6d","enamel"),f(w,C,.28,.28);for(let L=0;L<10;L++)h(w+(L-3)*.255,E+.94+L*.038,C+.105,.266,.15,.115,L%2?"#e1c89d":"#9f654f","enamel",0,0,.135);h(w-.14,E+.3,C+1,.82,.59,.56,"#7f6955"),f(w-.14,C+1,.67,.47),h(w-.14,E+.64,C+1.1,.33,.06,.22,"#ecd397","matte",.27);const y=46.56,b=-43.7,D=Dt(y,b);h(y,D+1.24,b,.17,2.48,.2,"#436063","enamel"),f(y,b,.24,.24),h(y,D+2.25,b+.07,2.39,.51,.19,"#244f62","enamel");const X=document.createElement("canvas");X.width=512,X.height=92;const G=X.getContext("2d");G.fillStyle="#234d60",G.fillRect(0,0,512,92),G.fillStyle="#e6d9a8",G.textAlign="center",G.font="bold 54px sans-serif",G.fillText("КЕМЕРОВО",256,65);const I=new wr(X);I.colorSpace=Te;const O=new Kt(new $e(2.28,.455),new oe({map:I,roughness:.7}));O.position.set(y,D+2.26,b+.177),O.userData.signText="КЕМЕРОВО",i.add(O);for(let L=0;L<19;L++){const W=45+c()*8,B=-47+c()*6;_("stone","wet",W,Dt(W,B)+.041,B,.3+c()*.7,.042,.3+c()*.4,L%3?"#576d6d":"#8c8268",c()*6.28)}}const Ds=[{id:"battery",x:-6,z:27,name:"Чемодан",map:"Станция",kind:"СТАНЦИЯ · ПЕРОН"},{id:"signal",x:10.7,z:32.53,name:"Записка сигнальщика",map:"Семафор",kind:"СТАНЦИЯ · СЕМАФОР"},{id:"ferry",x:42.12,z:-31.52,name:"Ключ от парома",map:"Причал",kind:"ТОМЬ · СТАРЫЙ ПРИЧАЛ"},{id:"log",x:-14,z:7,name:"Журнал смены",map:"Пакгауз",kind:"ЗАПАСНАЯ ПЛАТФОРМА"},{id:"look",x:49,z:-27,name:"Осмотреть долину",map:"Мост",kind:"ТОМЬ · СМОТРОВАЯ"},{id:"radio",x:-3.7,z:-64.3,name:"Пульт связи",map:"Ретранслятор",kind:"ЛЕСНАЯ РЕТРАНСЛЯЦИЯ"},...ig],Zn=(i,t)=>Math.abs(t+20)<2.06&&Math.abs(i-Fe(-20))<9.5?Math.max(.74,Dt(i,t)):Dt(i,t);function og(i,t,e){return i<-54||i>55||t<-79||t>55||Dt(i,t)<-.62&&Zn(i,t)<.69?!1:!e.some(([n,r,s,a])=>Math.abs(i-n)<s+.3&&Math.abs(t-r)<a+.3)}function cg(i,t){const{group:e,add:n,box:r,groundbox:s,barrier:a,pole:o,roof:l,beam:c,bench:h,birch:u,pine:f}=t,d="#aeaba0",g="#2c756f",_="#53b3a5",m=-12,p=23,v=Dt(m,p),S=p+3;r(m,v+.31,p,13.4,.62,6.6,d,"conc"),r(m,v+2.35,p,12.6,3.8,5.9,"#b68068","brk"),a(m,p,12.8,6.05),r(m,v+4.23,S,13,.24,.25,"#4e5853","metal"),r(m,v+.72,S,13,.46,.39,"#9b9d8b","conc"),l(m,v+4.31,p,14,6.9,1.3,"#3b5f6e");for(let z=0;z<5;z++){const Y=m-5+z*2.52;if(r(Y,v+2.38,S+.02,1.52,1.8,.28,"#1d3334"),r(Y,v+2.41,S+.16,1.18,1.5,.05,z===2?"#433f33":"#ffb85c","glow"),r(Y,v+2.42,S+.24,1.28,.07,.07,_,"enamel"),r(Y,v+2.42,S+.24,.07,1.58,.07,_,"enamel"),r(Y,v+2.42,S+.25,.04,1.5,.04,"#d7c39a","enamel"),r(Y,v+2.42,S+.25,1.16,.04,.04,"#d7c39a","enamel"),r(Y,v+1.57,S+.23,1.6,.14,.56,d,"conc"),r(Y,v+3.33,S+.21,1.67,.17,.46,d,"conc"),z!==2){const ot=new Ze("#ffb066",12,4.6,2);ot.position.set(Y,v+1.55,S+1.15),i.add(ot)}}for(const z of[m-6.15,m+6.15])r(z,v+2.42,S+.08,.4,3.43,.34,"#a5a18e","conc"),r(z,v+3.91,S+.14,.51,.22,.46,_,"conc");r(m,v+3.76,S+.28,3.4,.5,.13,"#504e3e","metal");const x=document.createElement("canvas");x.width=512,x.height=92;const A=x.getContext("2d");A.fillStyle="#1b5253",A.fillRect(0,0,512,92),A.fillStyle="#e7dacc",A.font="bold 45px sans-serif",A.textAlign="center",A.fillText("НОВОКУЗНЕЦК",256,62);const w=new wr(x);w.colorSpace=Te;const C=new Kt(new $e(3.2,.53),new oe({map:w,roughness:.8}));C.position.set(m,v+3.77,S+.37),C.userData.signText="НОВОКУЗНЕЦК",i.add(C);const E=m-5.3,y=v+4.5;n("cyl","matte",E,y,S+.22,.78,.12,.78,"#d8ccb0",0,Math.PI/2);const b=(4+17/60)/12*Math.PI*2,D=17/60*Math.PI*2;c([E,y,S+.34],[E+Math.sin(b)*.2,y+Math.cos(b)*.2,S+.34],.035,"#24302c","matte"),c([E,y,S+.35],[E+Math.sin(D)*.3,y+Math.cos(D)*.3,S+.35],.028,"#24302c","matte");for(let z=0;z<18;z++)r(-4+z*.99,.06,28.5,.96,.2,4,z%3?"#607879":"#435966","wet");for(let z=0;z<16;z++)r(-4+z*1.04,.181,30.23,.9,.026,.13,"#dbad65");for(const z of[-4,3.5,10.7])r(z,1.34,26.83,.18,2.7,.18,g,"enamel"),r(z,2.78,26.73,.24,.23,3.3,g,"enamel");r(3.4,2.96,26.8,15.2,.12,3.15,"#426b74","enamel");for(let z=0;z<25;z++)r(-4.05+z*.61,3.04,26.8,.064,.045,3.22,"#a2a292","metal");h(1.7,27.28,.13),h(6.6,27.28,.13),o(-.9,36),o(8.7,19),o(-7,12,4.1),r(-6,.36,27,.76,.53,.44,"#866848","matte",.23),r(-6,.62,27,.76,.08,.42,"#4d5140","metal",.23),r(-6,.73,27.08,.22,.13,.09,"#f1bd61","glow");for(const[z,Y]of[[-8.3,28],[-7.5,28.5],[-5.7,29.3]])s(z,Y,.77,.62,.72,"#775f44");for(let z=-35;z<51;z+=.83){r(14.98,Dt(15,z)+.035,z,2.78,.14,.28,z%3?"#6d5b45":"#5c4c3a","matte");for(const Y of[-.92,.92])r(15+Y,Dt(15,z)+.12,z,.05,.08,.08,"#8a8174","metal");for(const Y of[-.74,.74])r(15+Y,Dt(15,z)+.2,z,.09,.09,.9,"#e7eeea","metal")}for(const z of[14.5]){const Y=Dt(15,z);r(15,Y+1.65,z,2.86,1.8,7.23,z>15?"#a25341":"#8b4c42","enamel"),r(15,Y+.56,z,2.87,.37,7.57,"#393e34","metal"),a(15,z,2.94,7.5);for(let ot=0;ot<13;ot++){const Ut=z-3.52+ot*.59;for(const Nt of[-1,1])r(15+Nt*1.46,Y+1.65,Ut,.085,1.83,.095,z>15?"#b66f55":"#bc7a56","enamel")}for(const ot of[-2.75,2.75])for(const Ut of[-1.05,1.05])n("cyl","metal",15+Ut,Y+.46,z+ot,.62,.21,.62,"#393e36",0,0,Math.PI/2);r(15,Y+2.64,z,2.99,.23,7.36,"#686d5e","metal")}for(let z=-39;z<=51;z+=18){const Y=Dt(19,z);r(19,Y+2.9,z,.19,5.8,.19,"#696351"),r(19,Y+5.25,z,1.46,.17,.23,"#79715b");for(const ot of[-.55,.55])n("cyl","conc",19+ot,Y+5.52,z,.19,.28,.19,"#8e9b86"),z<43&&c([19+ot,Y+5.61,z],[19+ot,Dt(19,z+18)+5.61,z+18],.027,"#575852")}const X=-20,G=5,I=Dt(X,G);r(X,I+1.52,G,7.2,3.05,6.5,"#cac4a0","brk"),a(X,G,7.2,6.5),l(X,I+3.08,G,8.35,7,.94,"#575e4f"),r(X+3.64,I+1.46,G,.23,2.36,2.65,"#605a44","metal");for(let z=0;z<9;z++)r(X+3.78,I+1.47,G-1.18+z*.28,.05,2.29,.033,"#827760","metal");for(const z of[2.4,7.6])r(-15.8,I+1.31,z,.17,2.7,.17,"#7b765c");r(-15.55,I+2.74,5,2.32,.16,5.72,"#6a7160","metal",0,0,-.17),h(-14.6,7.1,I),r(-14.25,I+.64,7.02,.37,.075,.29,"#d7c091","matte",.33),o(-15.4,3.6,3.8);const O=Fe(-20);for(let z=0;z<39;z++)r(O-9.45+z*.493,.69,-20,.464,.16,4.05,z%3?"#8f7761":"#a99470");for(const z of[-21.92,-18.08]){for(let Y=-9;Y<=9;Y+=2.25)r(O+Y,1.29,z,.17,1.13,.19,"#766853");for(const Y of[1.71,1.17])r(O,Y,z,19.1,.145,.12,"#8b7b63")}for(const z of[-6.4,6.4])for(const Y of[-21.3,-18.7])r(O+z,-.31,Y,.63,2.12,.59,d,"conc");for(let z=0;z<8;z++)r(46+z*.7,Dt(49,-27)+.05,-28.6,.59,.22,2.7,"#8f8975","conc");h(48.9,-28.8,Dt(49,-27)),o(48,-23,3.9);for(let z=0;z<5;z++)r(46.35+z*1.4,Dt(49,-27)+.47,-30.02,.145,.88,.17,"#6f685c","metal");r(49.15,Dt(49,-27)+.93,-30,6.2,.12,.14,"#9e9277","metal");const L=-4,W=-65,B=Dt(L,W),J=7.5,ut=6.9;r(L,B+.1,W,J,.21,ut,"#9a967e","conc"),r(L,B+1.6,W-ut/2,J,3.1,.26,"#ada58c","brk"),r(L-J/2,B+1.6,W,.26,3.1,ut,"#c1b399","brk"),r(L+J/2,B+1.6,W,.26,3.1,ut,"#c1b399","brk");for(const z of[-2.43,2.43])r(L+z,B+1.58,W+ut/2,2.63,3.13,.29,"#c5b899","brk");r(L,B+2.75,W+ut/2,2.25,.78,.28,"#a9a385","brk");for(const z of[-1.13,1.13])r(L+z,B+1.2,W+ut/2,.12,2.45,.36,"#4a584b","metal");r(L,B+2.4,W+ut/2,2.33,.16,.34,"#4a584b","metal"),e("relay-roof",()=>l(L,B+3.13,W,8.55,7.91,.89,"#626b54")),a(L,W-ut/2,J,.32),a(L-J/2,W,.29,ut),a(L+J/2,W,.29,ut);for(const z of[-2.43,2.43])a(L+z,W+ut/2,2.64,.33);o(L+4.5,W+4.7,3.7),r(L,B+.47,W-1.22,2.1,.78,.82,"#776653","matte"),r(L,B+1.04,W-1.19,1.34,.34,.58,"#6e7860","metal"),r(L,B+1.23,W-1.18,1.32,.035,.54,"#465245","metal");for(let z=0;z<4;z++)r(L-.46+z*.29,B+1.258,W-1.16,.11,.029,.12,z===2?"#f8a365":"#accda0","glow");a(L,W-1.22,2.12,.86),r(L,B+2.68,W,.42,.13,.39,"#ffd08d","glow");const ft=new Ze("#ffbb78",78,14,2);ft.position.set(L,B+2.35,W+.47),i.add(ft);const wt=5.1,Bt=-68,Vt=Dt(wt,Bt);for(const z of[-1,1])for(const Y of[-1,1])c([wt+z*1.33,Vt,Bt+Y*1.33],[wt+z*.34,Vt+14,Bt+Y*.34],.15,"#859286");for(let z=0;z<7;z++){const Y=Vt+z*2,ot=Y+2,Ut=1.33-z*.141,Nt=Ut-.141;for(const F of[-1,1])c([wt-Ut,Y,Bt+F*Ut],[wt+Nt,ot,Bt+F*Nt],.075,z%2?"#827975":"#687f72"),c([wt+F*Ut,Y,Bt-Ut],[wt+F*Nt,ot,Bt+Nt],.075,"#677f73"),c([wt-Ut,Y,Bt+F*Ut],[wt+Ut,Y,Bt+F*Ut],.083,"#a0a494")}r(wt,Vt+14.76,Bt,.077,1.64,.077,"#849082","metal");const it=new Kt(new ke(.15,14,12),new me({color:"#ff4a38",toneMapped:!1}));it.position.set(wt,Vt+15.62,Bt),it.userData.beacon=!0,i.add(it);const xt=new Ze("#ff3a2a",16,9,2);xt.position.copy(it.position),xt.userData.beaconLight=!0,i.add(xt),a(wt,Bt,2.65,2.65);for(let z=0;z<730;z++){const Y=(Be()-.5)*176,ot=Be()*191-104;if(Y>43&&Y<55&&ot<-39&&ot>-60||de(Y,ot,Bi)<3.15||Math.abs(Y-Fe(ot))<7.7||de(Y,ot,Mn)<5.4||de(Y,ot,Dn)<4.4||de(Y,ot,[[-2,5],[-10,9],[-18,6]])<3.3||Math.abs(Y+2)<23&&ot>-1&&ot<49||Y>10.9&&Y<20.7&&ot>-45&&ot<53||Math.abs(Y)<12&&Math.abs(ot+66)<11||Math.hypot(Y-49,ot+25)<9||Math.hypot(Y-43,ot+31.8)<5)continue;const Ut=2.2+Be()*5.9;Be()<.16?u(Y,ot,Ut*.82):f(Y,ot,Ut,Be()<.35?1:0),Ut>4&&Y>-52&&Y<55&&ot>-84&&ot<58&&a(Y,ot,.7,.7)}const pt=typeof innerWidth=="number"&&innerWidth<700?1600:3600;for(let z=0;z<pt;z++){const Y=(Be()-.46)*125,ot=Be()*149-88,Ut=Dt(Y,ot),Nt=de(Y,ot,Mn),F=de(Y,ot,Dn);if(Y>43&&Y<54&&ot<-48&&ot>-60||Ut<-.7||Math.min(Nt,F)<1.9||Y>-19&&Y<18&&ot>13&&ot<46||Math.abs(Y+4)<4.2&&Math.abs(ot+65)<4.4||Math.abs(Y-15)<1.94&&ot>-41)continue;const Qt=.24+Be()*.7;n("tuft","grass",Y,Ut,ot,Qt*1.05,Qt*1.18,Qt*1.05,z%3===0?"#8a8a52":z%3===1?"#5d734c":"#6f8358",Be()*6.28)}for(let z=0;z<263;z++){const Y=(Be()-.48)*154,ot=Be()*172-97,Ut=Dt(Y,ot);if(Y>43&&Y<55&&ot<-39&&ot>-60||Math.min(de(Y,ot,Mn),de(Y,ot,Dn),de(Y,ot,Bi))<3||Ut<-.6||Y>-18&&Y<13&&ot>24&&ot<47)continue;const Nt=.2+Be()*1.8;n("stone","conc",Y,Ut+Nt*.19,ot,Nt,Nt*.71,Nt*.89,z%3?"#7b877c":"#a8a99a",Be()*6.28,.22),Nt>1.35&&!(Y>-22&&Y<21&&ot>3&&ot<50)&&Math.hypot(Y+4,ot+65)>8&&Math.hypot(Y-49,ot+27)>5&&a(Y,ot,Nt*.68,Nt*.61)}for(let z=0;z<9;z++){const Y=-47-z*3.6,ot=20+z*4.2,Ut=5+Be()*6,Nt=Dt(Y,ot);r(Y,Nt+2.3,ot,5.6,4.6,7.3,"#52645f","conc"),n("cyl","brk",Y+2,Nt+Ut*.53,ot-2,1.24,Ut,1.24,"#aaa59a"),n("cyl","metal",Y+2,Nt+Ut*1.03,ot-2,1.45,.47,1.45,"#8d8879")}for(const[z,Y]of[[1,-7],[9,-24],[-.7,-44],[-1.8,-53],[21,-21]]){const ot=Dt(z,Y);r(z,ot+.49,Y,.16,.98,.18,"#5d6558","metal"),r(z,ot+.96,Y,.2,.15,.2,"#ffc980","glow")}}const el={platform:{x:-2.3,z:35.8,yaw:.67,button:"Осмотреть перрон"},forest:{x:4.7,z:-3.8,yaw:.06,button:"Осмотреть берёзовый лес"},river:{x:24,z:-20,yaw:-Math.PI/2,button:"Осмотреть мост через Томь"},post:{x:48,z:-40.7,yaw:0,button:"Начать у дорожного поста",flags:{battery:!0,tuned:!0,choice:"record"}}};function lg(i,t){const{add:e,box:n,beam:r,barrier:s,group:a}=t,o=Hn(54931),l=["#dc9c49","#bf762e","#dcb45b","#a15e39","#f1c96d","#b98b49"],c=["#aa663d","#986742","#bf8c50","#c59b57","#805649"],h=(f,d)=>{const g=new Ze("#ffc490",22,7,2);g.position.set(f,Dt(f,d)+1.15,d),i.add(g)},u=[[-4,-11,5.9],[-5.7,-15.8,6.6],[-7.6,-21,5.1],[-3.4,-25.8,6.2],[9.5,-8.7,5.6],[11.3,-13.1,4.7],[12.9,-28,6.1],[12.6,-33,6],[-5.7,-35,7.5],[-7.8,-39,6.8],[8.8,-42,6.4],[13.2,-46,5.4]];a("gold-grove",()=>{for(const[f,d,g]of u){const _=Dt(f,d),m=(o()-.5)*.8,p=(o()-.5)*.6;r([f,_,d],[f+m,_+g*.91,d+p],.21,"#c7c2ac"),s(f,d,.49,.49);for(let v=0;v<8;v++){const S=o()*6.28,x=.72+o()*.94,A=.48+v*.051,w=f+m*A,C=d+p*A,E=w+Math.cos(S)*x,y=C+Math.sin(S)*x;r([w,_+g*A,C],[E,_+g*A+.86,y],.075,"#9b9686"),n(w,_+g*A-.33,C+.105,.215,.044+o()*.1,.012,v%2?"#544443":"#817c68","matte",0,0,(o()-.5)*.59);const b=l[Math.floor(o()*l.length)],D=1.48+o()*1.23;e("ball","leaf",E,_+g*A+1.12,y,D,D*.79,D*.88,b,S,.12,.17),e("ball","leaf",E+Math.cos(S)*.37,_+g*A+1.52,y+Math.sin(S)*.34,D*.58,D*.63,D*.65,l[(v+2)%l.length],S+.69),e("ball","leaf",E+Math.cos(S+.8)*D*.28,_+g*A+1.34,y+Math.sin(S+.8)*D*.24,D*.36,D*.3,D*.34,l[(v+4)%l.length],S+1.1)}}for(let f=0;f<250;f++){const d=-9+o()*25,g=-50+o()*48,_=de(d,g,Mn);if(_<1.6||_>6.1||de(d,g,Dn)<1.9)continue;const m=Dt(d,g)+.034,p=.13+o()*.23;e("stone","matte",d,m,g,p,.05,p*.52,c[f%c.length],o()*6.28)}for(const[f,d]of[[-2,-10],[6.4,-18.9],[1.3,-32],[-1.2,-42.9]]){const g=Dt(f,d);n(f,g+.51,d,.16,1.02,.16,"#3f5b5e","enamel"),n(f,g+1.03,d,.19,.12,.21,"#fab475","glow"),h(f,d)}}),a("waterline",()=>{for(let f=0;f<120;f++){const d=-57+o()*75,g=f%2?1:-1,_=Fe(d)+g*(5.6+o()*3);if(Math.abs(d+20)<3.05||Math.hypot(_-43,d+31.8)<3.3)continue;const m=Dt(_,d);if(m<-.78)continue;const p=.21+o()*.67;e("stone","wet",_,m+p*.13,d,p,p*.52,p*.82,f%3?"#667d87":"#81939a",o()*6.28);for(let v=0;v<2;v++)e("tuft","grass",_+(o()-.5)*.7,m-.025,d+(o()-.5)*.8,.53,.44+o()*.69,.51,f%3?"#ad8d58":"#6e836f",o()*6.28,.18)}for(let f=0;f<112;f++){const d=-65+o()*88,g=Fe(d)+(o()-.5)*11.3;Dt(g,d)>-.69||Math.abs(d+20)<1||n(g,-.594,d,.16+o()*.56,.009,.038+o()*.07,f%3?"#508597":"#8cb4b8","enamel",.08*(o()-.5))}}),a("bridge-details",()=>{const f=Fe(-20);for(const d of[-8.7,8.7])for(const g of[-21.92,-18.08])n(f+d,.95,g,.34,.43,.33,"#485d63","enamel"),n(f+d,1.45,g,.21,.23,.22,"#47646b","enamel"),n(f+d,1.57,g,.22,.05,.22,"#adc7c1","metal"),n(f+d,1.45,g+.119,.15,.075,.023,"#e5af70","glow");for(const d of[-6,0,6])for(const g of[-21.9,-18.1]){n(f+d,1.69,g,.25,.124,.23,"#647781","metal");for(const _ of[-.076,.076])e("cyl","metal",f+d+_,1.763,g,.046,.039,.049,"#ac8c68")}nl(i,f-8.7,-18.08),nl(i,f+8.7,-18.08)})}function nl(i,t,e){const n=new Ze("#ffb461",32,8,2);n.position.set(t,1.55,e+.2),i.add(n)}function ug(i,t){const{box:e,beam:n,add:r,group:s}=t,a=Hn(54901),o=Dt(-12,23),l=["#265e63","#397c78","#4c8c84","#4f9090","#27646e"],c="#fbc37a",h="#995139",u="#e6caaa",f=(d,g,_,m,p,v)=>{const S=new Ze(m,p,v,2);S.position.set(d,g,_),i.add(S)};s("platform-props",()=>{for(const d of[-17,-14.48,-11.96,-9.44,-6.92]){for(const g of[-1,1]){e(d+g*.61,o+2.42,26.268,.09,1.67,.053,l[1],"enamel");for(let _=0;_<7;_++)e(d+g*.61+.03*(a()-.5),o+1.67+a()*1.5,26.3,.025+a()*.027,.049+a()*.19,.007,_%3?"#835b47":"#b99f84")}e(d,o+1.67,26.3,1.27,.09,.16,l[0],"enamel");for(let g=0;g<7;g++){const _=d+(a()-.5)*1.45,m=o+1.44-a()*.51;e(_,m,26.042,.016+a()*.045,.045+a()*.24,.006,g%3?"#b29d83":"#626c59")}}for(const d of[-4,3.5,10.7]){e(d,.24,26.83,.34,.48,.32,"#455152","conc"),e(d,2.48,26.83,.24,.14,.26,l[2],"enamel"),n([d,2.17,26.83],[d,2.8,26.83+1.2],.085,l[1],"enamel"),n([d,2.17,26.83],[d,2.8,26.83-1],.085,l[1],"enamel");for(let _=0;_<10;_++){const m=.53+a()*1.55;e(d+(a()-.5)*.13,m,26.83+.092,.027+a()*.027,.038+a()*.14,.007,_%2?h:u)}e(d+.5,2.77,26.83+.66,.6,.14,.23,l[0],"enamel"),e(d+.5,2.69,26.83+.66,.55,.026,.18,c,"glow"),f(d+.5,2.59,26.83+.7,"#ffb366",24,7.6)}for(let d=0;d<21;d++)for(let g=0;g<4;g++){const _=-17.88+d*.633,m=27.17+g*.68;e(_,o+.305,m,.609,.056,.645,["#425968","#4b696d","#5f7777","#526f73","#647778"][Math.floor(a()*5)],"wet"),a()>.66&&e(_+.04,o+.336,m-.01,.45,.006,.019,"#324851","matte",a()*1.8)}for(const d of[-17,-14.48,-11.96,-9.44,-6.92]){e(d,o+2.42,26.34,.04,1.42,.03,"#d7c39a","enamel"),e(d,o+2.42,26.34,1.08,.04,.03,"#d7c39a","enamel");const g=new Ze("#ffb066",10,4.2,2);g.position.set(d,o+1.7,27.15),i.add(g)}for(const d of[14.5]){const g=Dt(15,d);e(16.465,g+1.73,d,.078,1.52,1.55,"#8e483d","enamel"),e(16.514,g+2.39,d,.026,.072,1.46,"#cc8c67","enamel"),e(16.522,g+1.55,d+.44,.037,.31,.06,"#d1a183","metal");for(let _=0;_<14;_++)e(16.535,g+.91+a()*.32,d-3+a()*6,.02,.1+a()*.24,.035+a()*.12,a()>.4?"#6a433b":"#aa7e5d")}})}function hg(i,t){const{box:e,add:n,beam:r,barrier:s,group:a}=t,o=Hn(9981),l=(x,A,w,C,E,y)=>{const b=new Ze(C,E,y,2);b.position.set(x,A,w),i.add(b)},c=-12,h=23,u=Dt(c,h),f=h+3.015,d=["#a96851","#aa6e56","#b97558","#9d5a48","#c18969","#a66e59"];for(let x=0;x<12;x++)for(let A=0;A<27;A++){const w=-18.05+A*.46+x%2*.22,C=u+.77+x*.276,E=[-17,-14.48,-11.96,-9.44,-6.92];w>-5.84||C>u+1.5&&C<u+3.43&&E.some(y=>Math.abs(w-y)<.76)||(A+x)%4===0&&e(w,C,f,.427,.248,.041,d[(A+2*x+Math.floor(o()*5))%d.length],"brk")}for(const x of[-18.14,-5.84]){e(x,u+2.35,f+.15,.25,3.54,.21,"#b4a98b","conc");for(let A=0;A<6;A++)e(x,u+.89+A*.55,f+.2,.39,.19,.27,"#c4b799","conc")}for(const x of[-17,-14.48,-9.44,-6.92]){for(const A of[-1,1])e(x+A*.7,u+2.42,f+.251,.1,1.58,.075,"#686d60","metal");l(x,u+2.08,f+.71,"#ffb56a",15,5.3)}for(let x=0;x<14;x++){const A=-18+.86*x;e(A,u+.23,f+.89,.84,.12,1.25,x%3?"#7b827a":"#929488","conc"),x<11&&e(A,u+.18,f+1.95,.83,.09,.75,"#657775","conc")}for(let x=0;x<22;x++){const A=-18+o()*14,w=28.1+o()*4,C=Dt(A,w)+.022;n("stone","metal",A,C,w,.48+o()*1.1,.022,.28+o()*.52,x%3?"#4e6461":"#777760",o()*6.28)}for(let x=0;x<8;x++){const A=34.7+x*1.62,w=Dt(13.15,A);e(13.15,w+.055,A,3.8,.11,1.56,x%3?"#596a67":"#75817a","conc");for(const C of[11.53,14.77])e(C,w+.122,A,.06,.025,1.52,"#a99666")}for(const x of[34,43]){for(const A of[12,18.4]){const w=Dt(A,x);e(A,w+.25,x,.58,.5,.56,"#665e56","conc"),e(A,w+2.55,x,.16,5.1,.19,"#344e4c","metal"),s(A,x,.38,.38)}e(15.2,5.04,x,6.7,.19,.19,"#476360","metal"),r([12.1,4.27,x],[13.07,5.06,x],.085,"#76827a"),r([18.31,4.27,x],[17.31,5.06,x],.085,"#76827a"),e(14.98,4.45,x,.3,.15,.26,"#d7ad71","glow"),l(15,4.38,x,"#ffaa64",27,10)}for(const x of[14.14,15.82])r([x,4.62,29],[x,4.62,51],.037,"#6e7462");const g=9.6,_=31.5,m=Dt(g,_);e(g,m+.17,_,1.26,.34,1.06,"#7c8073","conc"),e(g,m+2,_,.17,3.8,.21,"#858374","metal"),s(g,_,.4,.39);for(let x=0;x<5;x++)e(g,m+.64+x*.55,_,.181,.22,.22,"#697d6d","metal");e(g,m+3.46,_+.16,.48,.91,.23,"#263833","metal");for(let x=0;x<3;x++)n("cyl",x!==1?"glow":"matte",g,m+3.19+x*.25,_+.31,.19,.11,.19,x!==1?"#ff242b":"#433432",0,Math.PI/2);e(g+.66,m+.45,_+.4,.67,.67,.46,"#526853","metal"),e(g+.66,m+.819,_+.44,.39,.042,.28,"#ddc69a","matte",.16),l(g,m+3.32,_+.52,"#ff2a19",11,5);const p=43,v=-31.8,S=Dt(p,v);for(let x=0;x<10;x++)e(p+(x-4.5)*.49,S+.11,v,.465,.17,3.4,x%3?"#766752":"#8c7961");for(const x of[-2.15,2.15])for(const A of[-1.52,1.52])e(p+x,S+1.23,v+A,.18,2.62,.18,"#5c5443"),s(p+x,v+A,.29,.29);for(let x=0;x<7;x++)e(p-2.11+x*.7,S+2.63,v,.68,.13,3.51,x%3?"#71675b":"#986c53","metal",0,0,.045);for(let x=0;x<6;x++)e(p-1.81+x*.72,S+1.22,v-1.5,.65,1.79,.084,x%2?"#7a6951":"#5f6150");s(p,v-1.5,4.55,.18),e(p-.84,S+.42,v-.86,.68,.64,.64,"#795b43"),e(p-.84,S+.75,v-.84,.46,.045,.36,"#cb7752","metal",.12),e(p+1.64,S+2.29,v+.84,.23,.38,.23,"#6d6c55","metal"),e(p+1.64,S+2.23,v+.972,.14,.21,.03,"#f8bc74","glow"),l(p+1.64,S+2.2,v+1.12,"#ffc177",32,9);for(let x=0;x<7;x++){const A=40.5-x*.55,w=-31.4+x*.22;e(A,Dt(A,w)+.16,w,.53,.15,1.22,"#77624e","matte",-.18)}for(const x of[-2.06,2.06])for(const A of[-1.46,1.46])r([p+x,S+1.86,v+A],[p+x*.74,S+2.45,v+A],.1,"#917955","matte");for(let x=0;x<6;x++)e(p-1.77+x*.7,S+2.756,v,.031,.04,3.52,"#413e34","metal",0,0,.045);for(let x=0;x<6;x++){const A=x*.95,w=p+1.23,C=v+.86,E=S+.87;r([w+.19*Math.cos(A),E+.2*Math.sin(A),C],[w+.19*Math.cos(A+.95),E+.2*Math.sin(A+.95),C],.058,"#b69a64","matte")}for(let x=0;x<76;x++){const A=-38+o()*12,w=Fe(A)+5.5+o()*1.85,C=Dt(w,A);if(C<-.56)continue;const E=.33+o()*.68;n("tuft","grass",w,C,A,.89,E,.6,x%3?"#8f9664":"#68795b",o()*6.28)}for(const[x,A,w]of[[-.1,36,2.5],[10.23,31.8,1.2],[15.1,35.6,2.2],[44.5,-30.5,1.9],[-14.5,4,1.75]])for(let C=0;C<24;C++){const E=o()*Math.PI*2,y=Math.sqrt(o())*w,b=x+Math.cos(E)*y,D=A+Math.sin(E)*y;de(b,D,Mn)>5&&Math.abs(b-x)>w*.78||n("stone","matte",b,Dt(b,D)+.023,D,.11+o()*.24,.046,.09+o()*.13,C%4?"#a49368":"#ac8658",E)}for(let x=0;x<100;x++){const A=-18+o()*46,w=-60+o()*71;if(de(A,w,Mn)<3.15||de(A,w,Dn)<3.4||Math.abs(A-Fe(w))<9||Math.hypot(A+14,w-7)<5||Math.hypot(A+4,w+65)<8)continue;const C=Dt(A,w),E=o()*6.28,y=1.1+o()*1.8;if(x%4===0){r([A,C+.25,w],[A+Math.cos(E)*y,Dt(A+Math.cos(E)*y,w+Math.sin(E)*y)+.22,w+Math.sin(E)*y],.31,"#645744","matte");for(let b=0;b<3;b++)n("stone","matte",A+Math.cos(E)*y*b/3,C+.24,w+Math.sin(E)*y*b/3,.49,.21,.34,"#6b7650",E)}else a("fern",()=>{for(let b=0;b<6;b++){const D=E+b*1.05;n("tuft","grass",A+.2*Math.cos(D),C,w+.2*Math.sin(D),.66,.47+o()*.24,.69,x%3?"#788e58":"#586f59",D,.07,.3)}})}}function fg(i){const t=i.cloneNode(!0);i.replaceWith(t);const e=t.getContext("2d",{alpha:!1}),n=new k,r=new k,s=new k,a=new k,o=new fe,l=new qt;new qt;const c=new k,h=new WeakMap,u=new Map,f=new Map,d=[],g=[-8.5,-5.7,-1.7,1.7,5.7,8.5],_=(Q,Z)=>{const $=ye(2,8,Math.abs(Q)),nt=Math.sin(Z*.09)*5;return[38+$*28+nt,87+$*41+nt,122+$*24+nt]};for(let Q=-106;Q<80;Q+=2.1)for(let Z=1;Z<g.length;Z++){const $=g[Z-1],nt=g[Z],tt=Q+2.1,ct=[Fe(Q)+$,-.61,Q],Ct=[Fe(Q)+nt,-.61,Q],At=[Fe(tt)+$,-.61,tt],R=[Fe(tt)+nt,-.61,tt],M=_($,Q),H=_(nt,Q),j=_($,tt),et=_(nt,tt);d.push([ct,At,Ct,...M,!0,1,!1,[M,j,H]],[Ct,At,R,...et,!0,1,!1,[H,j,et]])}let m=0,p=1,v=1,S=1,x=1,A=0,w=0,C,E,y,b,D=null;const X=new Image;function G(){if(!X.naturalWidth||!v)return;const Q=Math.max(v/X.naturalWidth,S/X.naturalHeight),Z=X.naturalWidth*Q,$=X.naturalHeight*Q;e.drawImage(X,(v-Z)/2,(S-$)/2,Z,$),E.set(new Uint32Array(e.getImageData(0,0,v,S).data.buffer))}X.onload=G,X.src="./assets/art/aurora.webp";let I=[],O=!1,L=[],W=[],B=[],J=0,ut=0,ft=-100;function wt(Q,Z){const $=Math.min(p,1e3/Q,710/Z);v=t.width=Math.max(1,Math.floor(Q*$)),S=t.height=Math.max(1,Math.floor(Z*$)),A=v*.5,w=S*.5,C=e.createImageData(v,S),y=new Uint32Array(C.data.buffer),b=new Float32Array(v*S),E=new Uint32Array(v*S);for(let nt=0;nt<S;nt++){const tt=nt/S;for(let ct=0;ct<v;ct++){const Ct=ct/v,At=Math.exp(-((Ct-.39)**2*10+(tt-.24)**2*5)),R=28+38*tt+42*At|0,M=36+28*tt+16*At|0,H=46+24*tt-8*At|0;E[nt*v+ct]=255<<24|H<<16|M<<8|R}}G()}function Bt(Q){if(h.has(Q))return h.get(Q);const Z=Q.attributes.position,$=Q.index,nt=[],tt=$?.count??Z.count;for(let ct=0;ct<tt;ct+=3){const Ct=$?[$.getX(ct),$.getX(ct+1),$.getX(ct+2)]:[ct,ct+1,ct+2];nt.push(Ct.map(At=>[Z.getX(At),Z.getY(At),Z.getZ(At)]))}return h.set(Q,nt),nt}const Vt=Q=>xn(Math.round(Math.pow(Math.max(0,Q),.44)*255),0,255);function it(Q,Z,$){const nt=Z.elements;function tt([et,K,gt]){return[et*nt[0]+K*nt[4]+gt*nt[8]+nt[12],et*nt[1]+K*nt[5]+gt*nt[9]+nt[13],et*nt[2]+K*nt[6]+gt*nt[10]+nt[14]]}const ct=[],Ct=[Vt($.r),Vt($.g),Vt($.b)],At=Q.material.isMeshBasicMaterial?0:W.reduce((et,K)=>Math.max(et,1-Math.hypot(K.x-nt[12],K.z-nt[14],(K.y-nt[13])*.64)/K.radius),0),R=!!Q.material.isMeshBasicMaterial,M=Bt(Q.geometry),H=Q.material.side===en,j=Q.material.blending===gi;for(const[et,K]of M.entries()){const[gt,ht,mt]=K.map(tt),Et=[ht[0]-gt[0],ht[1]-gt[1],ht[2]-gt[2]],at=[mt[0]-gt[0],mt[1]-gt[1],mt[2]-gt[2]],St=Et[1]*at[2]-Et[2]*at[1],Rt=Et[2]*at[0]-Et[0]*at[2],Pt=Et[0]*at[1]-Et[1]*at[0],Tt=Math.hypot(St,Rt,Pt)||1;let kt=Q.material.isMeshBasicMaterial?1.21:.7+Math.max(0,(-.55*St+.64*Rt-.35*Pt)/Tt)*.35;if(Q.material.map&&(kt*=.92),j){const V=Q.geometry.attributes.color;ct.push([gt,ht,mt,...Ct,H,0,!1,[0,1,2].map(yt=>Ct.map(vt=>vt*V.getX(3*et+yt)*.41)),!0])}else ct.push([gt,ht,mt,Ct[0]*kt+At*48,Ct[1]*kt+At*22,Ct[2]*kt+At*4,H,0,R])}return ct}function xt(Q){Q.updateMatrixWorld(!0),W=Q.children.filter(Z=>Z.isPointLight).map(Z=>({...Z.position,radius:Math.min(7,Z.distance*.59)})),Q.children.forEach(Z=>{if(!Z.userData.skipSoftware)if(Z.isInstancedMesh){const $=Z.material.side===en;for(let nt=0;nt<Z.count;nt++){if($&&nt%3!==0)continue;Z.getMatrixAt(nt,o),c.setFromMatrixPosition(o);const{x:tt,z:ct}=c;Z.getColorAt(nt,l),l.multiply(Z.material.color);const Ct=Math.floor(tt/9)+","+Math.floor(ct/9);u.has(Ct)||u.set(Ct,[]),u.get(Ct).push({x:tt,z:ct,owner:Z,fs:it(Z,o,l),grass:$})}}else Z.userData.signText?B.push(Z):Z.isGroup&&Z.traverse($=>{$.isMesh&&!$.userData.skipSoftware&&$.material?.color&&L.push($)})}),O=!0}function pt(Q){const Z=Q[0]-n.x,$=Q[1]-n.y,nt=Q[2]-n.z,tt=Z*a.x+$*a.y+nt*a.z;if(tt<.32)return null;const ct=x/tt;return[A+(Z*r.x+$*r.y+nt*r.z)*ct,w-(Z*s.x+$*s.y+nt*s.z)*ct,tt]}function z(Q){return(Q[0]-n.x)*a.x+(Q[1]-n.y)*a.y+(Q[2]-n.z)*a.z}function Y(Q){const Z=[z(Q[0]),z(Q[1]),z(Q[2])];if(!(Math.max(...Z)<.36)){if(Math.min(...Z)<.36){const $=[];for(let nt=0;nt<3;nt++){const tt=(nt+1)%3,ct=Q[nt],Ct=Q[tt],At=Z[nt],R=Z[tt];if(At>=.36&&$.push(ct),At>=.36!=R>=.36){const M=(.36-At)/(R-At);$.push(ct.map((H,j)=>H+(Ct[j]-H)*M))}}for(let nt=1;nt<$.length-1;nt++)ot($[0],$[nt],$[nt+1],Q);return}ot(Q[0],Q[1],Q[2],Q)}}function ot(Q,Z,$,nt){const tt=pt(Q),ct=pt(Z),Ct=pt($);if(!tt||!ct||!Ct||Math.max(tt[0],ct[0],Ct[0])<0||Math.min(tt[0],ct[0],Ct[0])>v||Math.max(tt[1],ct[1],Ct[1])<0||Math.min(tt[1],ct[1],Ct[1])>S)return;const At=(ct[0]-tt[0])*(Ct[1]-tt[1])-(ct[1]-tt[1])*(Ct[0]-tt[0]);if(!nt[6]&&At>=0||Math.abs(At)<.3)return;const R=(tt[2]+ct[2]+Ct[2])/3,M=1-Math.exp(-Math.pow(R*.01,2)),H=nt[7]??0;let j=nt[3],et=nt[4],K=nt[5];const gt=H?.013*Math.sin(m*.062+(Q[2]+Z[2]+$[2])*.34):0;H&&(j+=gt*190,et+=gt*250,K+=gt*250);const ht=.1*Math.exp(-Math.max(0,(Q[1]+Z[1]+$[1])/3)*.51)*ye(8,40,R),mt=Math.min(.99,M+ht),Et=1-ye(-6,13,(Q[2]+Z[2]+$[2])/3),at=[38+Et*18,48-Et*6,56+Et*10];j=Math.round(j+(at[0]-j)*mt),et=Math.round(et+(at[1]-et)*mt),K=Math.round(K+(at[2]-K)*mt);const St=R>34?0:1;let Rt=null;nt[9]&&Q===nt[0]&&Z===nt[1]&&$===nt[2]&&(Rt=nt[9].map(Pt=>Pt.map((Tt,kt)=>nt[10]?Tt*(1-mt):(Tt+gt*180)*(1-mt)+at[kt]*mt))),!(nt[10]&&!Rt)&&I.push([R,tt,ct,Ct,j,et,K,St,nt[8],Rt,nt[10]])}function Ut(Q){const[,Z,$,nt,tt,ct,Ct,At,,R,M]=Q,H=[Z,$,nt],j=[0,1,2].sort((vt,It)=>H[vt][1]-H[It][1]),et=j.map(vt=>H[vt]),K=R&&j.map(vt=>R[vt]),[gt,ht,mt]=et,Et=Math.max(0,Math.ceil(gt[1]-.5)),at=Math.min(S-1,Math.floor(mt[1]-.5));if(Et>at||mt[1]-gt[1]<.04)return;const St=1/gt[2],Rt=1/ht[2],Pt=1/mt[2],Tt=1/(mt[1]-gt[1]),kt=Math.max(0,Math.min(255,ct)),V=255<<24|Math.max(0,Math.min(255,Ct))<<16|kt<<8|Math.max(0,Math.min(255,tt)),yt=255<<24|Math.max(0,Math.min(255,Ct+3))<<16|Math.max(0,Math.min(255,kt+4))<<8|Math.max(0,Math.min(255,tt+4));for(let vt=Et;vt<=at;vt++){const It=vt+.5,Mt=(It-gt[1])*Tt,lt=It>=ht[1],Ft=lt?ht:gt,Gt=lt?mt:ht,re=lt?Rt:St,jt=lt?Pt:Rt,Se=xn((It-Ft[1])/Math.max(1e-4,Gt[1]-Ft[1]),0,1);let xe=gt[0]+(mt[0]-gt[0])*Mt,un=St+(Pt-St)*Mt,ve=Ft[0]+(Gt[0]-Ft[0])*Se,hn=re+(jt-re)*Se;const Vn=xe>ve;Vn&&([xe,ve]=[ve,xe],[un,hn]=[hn,un]);const Ce=(hn-un)/Math.max(.001,ve-xe),Je=Math.max(0,Math.ceil(xe-.5)),xi=Math.min(v-1,Math.floor(ve-.5));let rn=un+(Je+.5-xe)*Ce,We=vt*v+Je;if(K){const Sn=K[0].map((_t,bt)=>_t+(K[2][bt]-_t)*Mt),Cr=K[lt?1:0],Gn=K[lt?2:1],vi=Cr.map((_t,bt)=>_t+(Gn[bt]-_t)*Se),Xe=Vn?vi:Sn,fn=Vn?Sn:vi,In=1/Math.max(.001,ve-xe),P=(Je+.5-xe)*In;let q=Xe[0]+(fn[0]-Xe[0])*P,T=Xe[1]+(fn[1]-Xe[1])*P,U=Xe[2]+(fn[2]-Xe[2])*P;const N=(fn[0]-Xe[0])*In,st=(fn[1]-Xe[1])*In,dt=(fn[2]-Xe[2])*In;for(let _t=Je;_t<=xi;_t++,We++,rn+=Ce,q+=N,T+=st,U+=dt)if(rn>=b[We])if(M){const bt=y[We],Ot=Math.min(255,(bt>>>16&255)+U)|0,Xt=Math.min(255,(bt>>>8&255)+T)|0,zt=Math.min(255,(bt&255)+q)|0;y[We]=255<<24|Ot<<16|Xt<<8|zt}else{b[We]=rn;const bt=At?(_t*17+vt*13&7)-3:0;y[We]=255<<24|(U+bt|0)<<16|(T+bt|0)<<8|(q+bt|0)}}else for(let Sn=Je;Sn<=xi;Sn++,We++,rn+=Ce)rn>=b[We]&&(b[We]=rn,y[We]=At&&(Sn*17+vt*13&7)<2?yt:V)}}function Nt(Q,Z,$){const nt=.5+.28*Math.sin(Q*.39+Z*.19)+.13*Math.cos(Q*.74-Z*.37),tt=.45+.3*Math.sin(Z*.11+Q*.15)+.25*Math.sin(Q*.32-Z*.27),ct=Math.min(de(Q,Z,Mn),de(Q,Z,Dn),de(Q,Z,Go),de(Q,Z,Bi)),Ct=Math.max(1-ye(14,22,Math.hypot((Q+1)*.85,Z-24)),1-ye(2,4,Math.abs(Q-15))*(1-ye(41,59,Math.abs(Z-17)))),At=(1-ye(1.15,3.8,ct))*.84,R=Math.max(0,Dt(Q,Z)-Dt(Q-.55,Z+.44)),M=Math.max(0,1-Math.min(Math.hypot(Q+1,Z-36),Math.hypot(Q+8,Z-26),Math.hypot(Q+15,Z-4),Math.hypot(Q-.5,Z+60))/7),H=.8+nt*.26+R*.19+M*.1;return[42-tt*18,54-tt*16,48-tt*8].map((et,K)=>((et*(1-Ct*.71)+[114,115,98][K]*Ct*.71)*(1-At)+[155,148,121][K]*At)*H+M*[24,12,2][K])}function F(Q,Z){const $=Q+","+Z;if(f.has($))return f.get($);const nt=Q*2,tt=Z*2,ct=[nt,Dt(nt,tt),tt],Ct=[nt+2,Dt(nt+2,tt),tt],At=[nt+2,Dt(nt+2,tt+2),tt+2],R=[nt,Dt(nt,tt+2),tt+2],M=Nt(nt+1,tt+1,ct[1]),H=Nt(ct[0],ct[2],ct[1]),j=Nt(Ct[0],Ct[2],Ct[1]),et=Nt(At[0],At[2],At[1]),K=Nt(R[0],R[2],R[1]),gt=[[ct,R,Ct,...M,!0,0,!1,[H,K,j]],[Ct,R,At,...M,!0,0,!1,[j,K,et]]];return f.set($,gt),gt}function Qt(Q,Z){const $=performance.now();if($-ft<31)return;ft=$,m++,D!==Q&&(D=Q,O=!1,u.clear(),L=[],B=[],W=[]),O||xt(Q),Q.updateMatrixWorld(!0),Z.updateMatrixWorld(!0),n.copy(Z.position),r.setFromMatrixColumn(Z.matrixWorld,0),s.setFromMatrixColumn(Z.matrixWorld,1),a.setFromMatrixColumn(Z.matrixWorld,2).negate(),x=w/Math.tan(Z.fov*Math.PI/360),J=n.x+a.x*13,ut=n.z+a.z*13,I=[];const nt=Math.floor(J/2),tt=Math.floor(ut/2);if(!Q.userData.train)for(let R=nt-28;R<=nt+28;R++)for(let M=tt-37;M<=tt+37;M++){const H=R*2-n.x,j=M*2-n.z,et=H*a.x+j*a.z;if(!(et<-10||et>77||Math.abs(H*r.x+j*r.z)>Math.max(15,et*1.17)))for(const K of F(R,M))Y(K)}if(!Q.userData.train)for(const R of d)Math.abs(R[0][2]-ut)<72&&Y(R);const ct=Math.floor(J/9),Ct=Math.floor(ut/9);for(let R=ct-7;R<=ct+7;R++)for(let M=Ct-8;M<=Ct+8;M++){const H=R*9+4.5-n.x,j=M*9+4.5-n.z,et=H*a.x+j*a.z;if(!(et<-11||et>80||Math.abs(H*r.x+j*r.z)>Math.max(14,et*1.11)))for(const K of u.get(R+","+M)??[]){if(!K.owner.visible)continue;const gt=K.x-n.x,ht=K.z-n.z,mt=gt*a.x+ht*a.z;if(!(!Q.userData.train&&(mt<-4||mt>76||K.grass&&mt>26||Math.abs(gt*r.x+ht*r.z)>Math.max(7,mt*1.1))))for(const Et of K.fs)Y(Et)}}t:for(const R of L){for(let M=R;M;M=M.parent)if(!M.visible)continue t;for(const M of it(R,R.matrixWorld,R.material.color))Y(M)}for(const R of Q.children)if(R.isMesh&&R.visible&&!R.userData.skipSoftware&&(R.geometry.type==="TorusGeometry"||R.geometry.type==="OctahedronGeometry"||R.userData.pickup)){const M=R.position.x-n.x,H=R.position.z-n.z;if(M*M+H*H<2400)for(const j of it(R,R.matrixWorld,R.material.color))Y(j)}y.set(E),b.fill(0),I.sort((R,M)=>R[0]-M[0]);for(const R of I)R[10]||Ut(R);for(const R of I)R[10]&&Ut(R);e.putImageData(C,0,0);for(const R of B){const{x:M,y:H,z:j}=R.position,et=R.geometry.parameters.width*.5,K=R.geometry.parameters.height*.5,gt=Math.cos(R.rotation.y),ht=Math.sin(R.rotation.y);if((n.z-j)*gt+(n.x-M)*ht<=0)continue;const mt=pt([M,H,j]),Et=pt([M-et*gt,H+K,j+et*ht]),at=pt([M+et*gt,H+K,j-et*ht]),St=pt([M-et*gt,H-K,j+et*ht]);if(!mt||!Et||!at||!St||mt[2]>53)continue;const Rt=Math.round(mt[0]),Pt=Math.round(mt[1]);Rt<0||Rt>=v||Pt<0||Pt>=S||b[Pt*v+Rt]>1/mt[2]+.0015||(e.save(),e.transform((at[0]-Et[0])/512,(at[1]-Et[1])/512,(St[0]-Et[0])/92,(St[1]-Et[1])/92,Et[0],Et[1]),e.drawImage(R.material.map.image,0,0,512,92),e.restore())}const At=new Set;for(const[R,M,H,j,et,K,gt,,ht]of I){if(!ht||R>40||et<150||K<95)continue;const mt=(M[0]+H[0]+j[0])/3,Et=(M[1]+H[1]+j[1])/3,at=Math.round(mt),St=Math.round(Et),Rt=(at>>3)+","+(St>>3);if(at<0||at>=v||St<0||St>=S||b[St*v+at]>1/R+.003||At.has(Rt))continue;At.add(Rt);const Pt=Math.max(3,Math.min(24,x/R*.3)),Tt=e.createRadialGradient(mt,Et,0,mt,Et,Pt);Tt.addColorStop(0,"rgba(249,183,105,.24)"),Tt.addColorStop(1,"rgba(249,183,105,0)"),e.fillStyle=Tt,e.fillRect(mt-Pt,Et-Pt,Pt*2,Pt*2)}}return{domElement:t,shadowMap:{},isSoftware:!0,setPixelRatio(Q){p=Math.min(.86,Q)},setSize:wt,render:Qt}}const Br=new k;function gn(i,t,e,n,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;Br.copy(t),Br[n]=0,Br.normalize();const c=.5*a/(a+o),h=1-Br.angleTo(i)/l;return Math.sign(Br[e])===1?h*c:o/(a+o)+c+c*(1-h)}class Xo extends ln{constructor(t=1,e=1,n=1,r=2,s=.1){const a=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new k,c=new k,h=new k(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,_=new k,m=.5/a;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*s,u[p+1]=h.y*Math.sign(l.y)+c.y*s,u[p+2]=h.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),d[v+0]=gn(_,c,"z","y",s,n),d[v+1]=1-gn(_,c,"y","z",s,e);break;case 1:_.set(-1,0,0),d[v+0]=1-gn(_,c,"z","y",s,n),d[v+1]=1-gn(_,c,"y","z",s,e);break;case 2:_.set(0,1,0),d[v+0]=1-gn(_,c,"x","z",s,t),d[v+1]=gn(_,c,"z","x",s,n);break;case 3:_.set(0,-1,0),d[v+0]=1-gn(_,c,"x","z",s,t),d[v+1]=1-gn(_,c,"z","x",s,n);break;case 4:_.set(0,0,1),d[v+0]=1-gn(_,c,"x","y",s,t),d[v+1]=1-gn(_,c,"y","x",s,e);break;case 5:_.set(0,0,-1),d[v+0]=gn(_,c,"x","y",s,t),d[v+1]=1-gn(_,c,"y","x",s,e);break}}static fromJSON(t){return new Xo(t.width,t.height,t.depth,t.segments,t.radius)}}function sr(i,t="#9eb4c4",e=2.2){const n=new qt(t);return i.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <dithering_fragment>",`
   float rim=pow(1.-max(dot(normalize(normal), normalize(vViewPosition)),0.),${e.toFixed(1)});
   gl_FragColor.rgb+=rim*vec3(${n.r.toFixed(3)},${n.g.toFixed(3)},${n.b.toFixed(3)})*.46;
   #include <dithering_fragment>`)},i.customProgramCacheKey=()=>`rim-${t}`,i}function dg(i){const t=new zn,e=new zn;i.add(t),t.add(e);const n=sr(new oe({color:"#6d7358",roughness:.86})),r=sr(new oe({color:"#4e5644",roughness:.9})),s=sr(new oe({color:"#7d8466",roughness:.82})),a=new oe({color:"#3a403c",roughness:.9}),o=new oe({color:"#4a3426",roughness:.55}),l=new oe({color:"#0e0d0c",roughness:.7}),c=new oe({color:"#c2a07e",roughness:.78}),h=sr(new oe({color:"#8d4630",roughness:.9}),"#e0a078",2.5),u=sr(new oe({color:"#5a4634",roughness:.88}),"#d2b48a",2.6),f=new oe({color:"#2e2822",roughness:.8}),d=new oe({color:"#2a2622",roughness:.76}),g=new oe({color:"#243f3c",roughness:.42,metalness:.34}),_=new oe({color:"#c4a066",roughness:.34,metalness:.48}),m=new oe({color:"#d5d2c8",roughness:.22,metalness:.72}),p=new me({color:"#66f0a5",toneMapped:!1}),v=new me({color:"#ffe2a8",toneMapped:!1}),S=sr(new oe({color:"#3a342e",roughness:.95})),x=new oe({color:"#6a5a48",roughness:.96}),A=(Z,$,nt,tt,ct,Ct=e)=>{const At=new Kt(Z,$);return At.position.set(nt,tt,ct),At.castShadow=!0,At.receiveShadow=!0,Ct.add(At),At},w=(Z,$,nt,tt,ct,Ct,At,R=e)=>A(new Xo(tt,ct,Ct,1,Math.min(tt,ct,Ct)*.21),At,Z,$,nt,R),C=(Z,$,nt,tt)=>{const ct=new zn;return ct.position.set(Z,$,nt),tt.add(ct),ct},E=C(0,.93,0,e);A(new ke(.15,12,10),a,0,.02,0,E).scale.set(1.25,.72,.9),w(0,.02,.01,.3,.16,.2,a,E);const y=C(0,.16,0,E);A(new Jn(.19,.36,6,12),n,0,.3,0,y).scale.set(1.28,1,.82),w(0,.08,.02,.48,.44,.3,n,y),w(0,.3,-.02,.36,.28,.24,s,y),w(0,.5,.01,.4,.12,.3,r,y),A(new Nn(.13,.038,8,18),r,0,.52,.02,y).rotation.x=Math.PI/2.15,w(0,.46,-.12,.22,.16,.08,r,y);const b=C(0,-.02,.02,y),D=new ze(.224,.275,.37,32,5,!0),X=D.attributes.position;for(let Z=0;Z<X.count;Z++){const $=Math.atan2(X.getX(Z),X.getZ(Z)),nt=.5-X.getY(Z)/.37,tt=1+(.011+.045*nt)*Math.sin(11*$+1.4*nt)+.028*Math.cos(23*$-nt);X.setXYZ(Z,X.getX(Z)*tt,X.getY(Z)+.016*nt*Math.cos($*5),X.getZ(Z)*.71*tt)}D.computeVertexNormals(),A(D,n,0,-.157,0,b),A(new ze(.24,.244,.065,24),f,0,-.047,0,b).scale.z=.76;const G=w(-.113,-.256,.151,.208,.2,.04,r,b),I=w(.113,-.256,.151,.208,.2,.04,n,b);for(const Z of[-1,1]){const $=C(Z*.232,-.179,.035,b);$.rotation.y=Z*1.14,w(0,0,0,.137,.151,.047,r,$),w(0,.054,.03,.145,.05,.024,s,$),w(0,.049,.048,.018,.018,.009,_,$)}const O=C(0,.615,-.02,y);A(new ke(.112,16,14),c,0,.02,-.02,O).scale.set(.9,1.06,.88),A(new ke(.028,8,6),c,0,.01,-.12,O).scale.set(.7,.8,1.1),w(0,.055,-.1,.09,.018,.02,r,O),A(new ke(.162,16,12),S,0,.08,.02,O).scale.set(1.16,.82,1.1),A(new ke(.178,14,12,0,Math.PI*2,0,Math.PI*.62),S,0,.036,.065,O).scale.set(.93,.8,.9);const L=A(new Jn(.048,.16,4,8),x,-.18,-.04,.02,O),W=A(new Jn(.048,.16,4,8),x,.18,-.04,.02,O);L.rotation.z=.12,W.rotation.z=-.12,O.scale.setScalar(.9),A(new ze(.181,.183,.068,20),x,0,.023,.02,O),A(new Nn(.164,.057,8,24),h,0,-.104,.022,O).rotation.x=1.42;for(let Z=0;Z<5;Z++){const $=Z*.23-.46;w(.18*Math.sin($),.024,.02+.184*Math.cos($),.018,.014,.008,Z===2?_:f,O)}w(0,.02,-.13,.16,.05,.06,x,O);const B=C(0,.5,.05,y);A(new Nn(.125,.04,8,18),h,0,0,0,B).rotation.x=Math.PI/2.15;const J=A(new ln(.11,.46,.04),h,.2,-.34,.16,B);J.rotation.z=.12;const ut=A(new ln(.09,.58,.036),h,-.18,-.28,.15,B);ut.rotation.z=-.14;const ft=C(0,.214,.256,y);w(0,.02,0,.34,.44,.2,u,ft),w(0,-.105,.12,.32,.137,.094,u,ft),w(0,-.058,.169,.31,.05,.024,f,ft),w(0,.159,.108,.352,.125,.043,u,ft),w(0,.092,.132,.308,.011,.014,_,ft),A(new ze(.07,.07,.36,12),new oe({color:"#7d6c4e",roughness:.92}),0,.286,.02,ft).rotation.z=Math.PI/2,w(0,.28,.02,.38,.04,.16,f,ft),w(-.16,.06,.13,.1,.16,.07,g,ft),w(-.16,.12,.17,.06,.03,.02,_,ft);const wt=A(new ke(.018,10,8),p,-.16,.02,.17,ft),Bt=A(new ze(.006,.008,.61,6),_,-.176,.409,.105,ft);Bt.rotation.z=-.08,w(-.16,.22,-.04,.055,.4,.045,f,y),w(.16,.22,-.04,.055,.4,.045,f,y),w(0,.4,-.16,.34,.04,.04,f,y);for(const Z of[-1,1])w(.116*Z,.02,.157,.025,.42,.019,f,ft),w(.116*Z,-.036,.172,.042,.054,.013,_,ft),w(.116*Z,-.036,.18,.025,.033,.01,f,ft),A(new Nn(.074,.011,5,16),f,.12*Z,.28,.02,ft).rotation.y=Math.PI/2;const Vt=document.createElement("canvas");Vt.width=128,Vt.height=96;const it=Vt.getContext("2d");it.fillStyle="#ffe0a2",it.textAlign="center",it.font="bold 80px monospace",it.fillText("54",64,76);const xt=new wr(Vt);xt.colorSpace=Te;const pt=A(new $e(.121,.088),new me({map:xt,transparent:!0}),0,.036,.151,ft);pt.userData.skipSoftware=!0;const z=new zn,Y=new Gh("#ffe2b0",0,26,.34,.72,1.2);Y.castShadow=typeof innerWidth=="number"&&innerWidth>=700,Y.shadow.mapSize.set(512,512),Y.shadow.bias=-3e-4;const ot=new Me,Ut=new Kt(new ts(.42,4.6,16,1,!0),new me({visible:!1}));Ut.visible=!1,Ut.userData.skipSoftware=!0;const Nt=[];for(const Z of[-1,1]){const $=C(.25*Z,.46,0,y);if(A(new ke(.07,10,8),n,.01*Z,0,0,$),A(new Jn(.079,.24,5,8),n,.015*Z,-.15,0,$),Z===-1)for(const M of[-.115,-.169])A(new ze(.065,.065,.028,12),_,-.015,M,0,$);const nt=C(0,-.32,0,$);A(new Jn(.066,.2,5,8),n,0,-.12,0,nt),A(new ze(.052,.048,.05,8),r,0,-.24,0,nt);const tt=A(new ke(.042,10,8),d,0,-.3,-.01,nt);tt.scale.set(.9,1.15,.8),$.rotation.z=-Z*(Z>0?.22:.1);const ct={a:Z,shoulder:$,elbow:nt,hand:tt};Nt.push(ct),Z>0&&(z.position.set(.12,-.28,-.1),z.rotation.z=-.55,z.rotation.x=.2,nt.add(z),A(new ze(.032,.038,.22,12),m,0,0,-.02,z).rotation.x=Math.PI/2,A(new ze(.042,.046,.034,12),v,0,0,-.15,z).rotation.x=Math.PI/2,A(new Nn(.03,.006,6,12),_,0,0,-.11,z),Y.position.set(0,0,-.14),ot.position.set(0,-.08,-7.2),z.add(Y,ot,Ut),Y.target=ot);const Ct=C(.115*Z,-.02,0,E);A(new Jn(.078,.3,5,8),a,0,-.18,0,Ct);const At=C(0,-.4,0,Ct);A(new Jn(.074,.26,5,8),a,0,-.15,0,At),A(new ze(.082,.074,.19,10),o,0,-.25,0,At),A(new ze(.086,.086,.036,10),f,0,-.172,0,At),w(.064*Z,-.218,.014,.054,.036,.064,_,At);const R=w(0,-.38,-.07,.14,.1,.26,o,At);w(0,-.435,-.07,.15,.035,.28,l,At),R.rotation.x=.04,ct.thigh=Ct,ct.shin=At}const F=new Kt(new Ys(.46,22).rotateX(-Math.PI/2),new me({color:"#0b0f14",transparent:!0,opacity:.34,depthWrite:!1}));F.userData.skipSoftware=!0,i.add(F);let Qt=!0;const Q={player:t,body:e,shadow:F,flash:z,beam:Y,cone:Ut,radioLamp:wt,limbs:Nt,flashlight:()=>Qt};return Q.setFlashlight=Z=>{Qt=Z,Y.intensity=Z?26:0,Ut.visible=!1,v.color.set(Z?"#ffe2a8":"#6a6254")},Q.setFlashlight(!0),Q.update=({dt:Z,elapsed:$,moving:nt,running:tt,heading:ct,x:Ct,y:At,z:R,using:M})=>{t.position.set(Ct,At,R);const H=Math.atan2(Math.sin(ct-t.rotation.y),Math.cos(ct-t.rotation.y));t.rotation.y=ct;const j=nt?1:0;Q._step=(Q._step||0)+Z*(tt?13.6:9.2)*j;const et=Q._step;for(const gt of Nt){const{a:ht,shoulder:mt,elbow:Et,thigh:at,shin:St}=gt,Rt=Math.sin(et)*ht;at.rotation.x=-Rt*.78*j*(tt?1.18:1),St.rotation.x=Math.max(0,Rt)*.95*j+(nt?.16:Math.sin($*1.6)*.02),mt.rotation.x=Rt*.7*j+(M&&ht>0?-1.05:0)+(tt?.12:0),Et.rotation.x=-(.22+Math.max(0,-Rt)*.55*j)+(M&&ht>0?-.55:0),mt.rotation.z=-ht*((ht>0?.24:.1)+Math.sin($*1.4)*.015),mt.rotation.y=M&&ht>0?.18:0}const K=Math.sin($*(nt?3.2:1.7))*.016;e.position.y=(nt?Math.abs(Math.sin(et))*.05:0)+K,E.rotation.x=nt?tt?.12:.04:0,E.rotation.z=nt?Math.sin(et)*.04:0,y.rotation.z=nh.clamp(-H*1.6,-.16,.16),y.rotation.x=tt&&nt?.08:0,y.rotation.y=Math.sin($*.65)*.05*(nt?0:1),O.rotation.y=Math.sin($*.5)*.16*(nt?.2:1)+(M?.22:0),O.rotation.x=M?.16:Math.sin($*1.6)*.025,b.rotation.z=Math.sin($*2.2+et)*.05,b.rotation.x=Math.sin(et)*.08*j+Math.sin($*1.7)*.03+(tt?.05:0),G.rotation.x=.08+Math.sin(et)*.12*j+Math.sin($*2.4)*.04,I.rotation.x=.08-Math.sin(et)*.12*j+Math.sin($*2.2)*.04,G.rotation.z=.06+Math.sin($*2.6)*.04,I.rotation.z=-.06-Math.sin($*2.5)*.04,B.rotation.z=Math.sin($*2.6)*.09,J.rotation.x=Math.sin($*3)*.22+j*.12+(tt?.1:0),J.rotation.z=.18+Math.sin($*2.1)*.12,ut.rotation.x=Math.sin($*2.6+.7)*.18,ut.rotation.z=-.2+Math.sin($*2.3)*.1,ft.rotation.x=Math.sin(et*1.02)*.04*j,ft.position.y=.28+Math.abs(Math.sin(et))*.012*j,Bt.rotation.z=-.08+Math.sin($*3.6)*.16,Bt.rotation.x=Math.sin($*2.8)*.1,wt.scale.setScalar(1+Math.sin($*5.2)*.18),z.rotation.x=M?-.35:nt?Math.sin(et)*.06:Math.sin($*1.3)*.02,F.position.set(Ct,At+.03,R)},Q}function pg(i,t,e,n,r=1){const s=new Kt(new ke(.16*r,10,8),new me({color:"#ffd7a0",transparent:!0,opacity:.2,depthWrite:!1,toneMapped:!1}));return s.position.set(t,e,n),s.userData.skipSoftware=!0,s.userData.lampGlow=!0,i.add(s),s}const Da={platform:{fog:"#526b85",density:.014,hemi:1.28,sun:.55,label:"НОВОКУЗНЕЦК · ОКРАИНА"},forest:{fog:"#476884",density:.018,hemi:1.12,sun:.42,label:"ЛЕСНОЙ ТРАКТ"},river:{fog:"#486d8e",density:.017,hemi:1.16,sun:.46,label:"ТОМЬ · МОСТ"},post:{fog:"#696380",density:.015,hemi:1.14,sun:.44,label:"ВОСТОЧНЫЙ БЕРЕГ · ДОРОЖНЫЙ ПОСТ"}};function Ql(i,t){return i>42&&t<-39?"post":Math.abs(t+20)<8&&Math.abs(i-Fe(-20))<16||i>32?"river":t<-3||t<14?"forest":"platform"}function mg(i,t){return Math.abs(t+20)<2.06&&Math.abs(i-Fe(-20))<9.5?"ТОМЬ · МОСТ":i>42&&t<-39?"ВОСТОЧНЫЙ БЕРЕГ · ДОРОЖНЫЙ ПОСТ":i>37&&t<-26&&t>-38?"ТОМЬ · СТАРЫЙ ПРИЧАЛ":t<-49?"ЛЕСНАЯ ВЫШКА":i>35?"ТОМЬ · ДРУГОЙ БЕРЕГ":t<-3?"ЛЕСНОЙ ТРАКТ":t<14?"ЗАПАСНАЯ ПЛАТФОРМА":"НОВОКУЗНЕЦК · ОКРАИНА"}function gg(i,t){return Math.abs(t+20)<2.2&&Math.abs(i-Fe(-20))<9.6?"bridge":t>16&&t<34&&i>-20&&i<16?"platform":t<-3?"forest":"gravel"}function _g(i){const t=Hn(41717),e=[],n=new we({transparent:!0,depthWrite:!1,side:en,fog:!1,uniforms:{time:{value:0},opacity:{value:.1},tint:{value:new qt("#9aafb4")}},vertexShader:`varying vec2 vUv; varying vec3 vW;
   void main(){vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec2 vUv; varying vec3 vW; uniform float time; uniform float opacity; uniform vec3 tint;
   float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float noise(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
   void main(){
    vec2 p=vUv*2.-1.;
    float d=dot(p,p);
    float n=noise(vUv*4.2+vec2(time*.025,time*.012))+.5*noise(vUv*9.-time*.02);
    float a=smoothstep(1.,.12,d)*opacity*(.45+.55*n);
    if(a<.012)discard;
    gl_FragColor=vec4(tint,a);
   }`});for(let w=0;w<9;w++){const C=new Kt(new $e(18+t()*12,10+t()*7),n.clone());C.rotation.x=-Math.PI/2,C.position.set((t()-.5)*30,.18+t()*.22,26-w*10),C.userData.skipSoftware=!0,C.renderOrder=4,i.add(C),e.push(C)}const r=520,s=new Float32Array(r*3),a=new Float32Array(r);for(let w=0;w<r;w++)s[w*3]=(t()-.5)*90,s[w*3+1]=t()*8+.4,s[w*3+2]=50-t()*130,a[w]=t();const o=new be;o.setAttribute("position",new nn(s,3)),o.setAttribute("seed",new nn(a,1));const l=new zl(o,new we({transparent:!0,depthWrite:!1,fog:!1,uniforms:{time:{value:0},color:{value:new qt("#e8c48a")}},vertexShader:`attribute float seed; uniform float time; varying float vA;
   void main(){
    vec3 p=position;
    p.x+=sin(time*.17+seed*12.)*.8;
    p.y+=sin(time*.4+seed*8.)*.25;
    p.z+=cos(time*.13+seed*9.)*.6;
    vA=.25+.55*seed;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_PointSize=clamp(18./-mv.z,1.2,4.2);
    gl_Position=projectionMatrix*mv;
   }`,fragmentShader:`uniform vec3 color; varying float vA;
   void main(){
    float d=length(gl_PointCoord-.5);
    if(d>.5)discard;
    gl_FragColor=vec4(color,(1.-d*2.)*vA*.55);
   }`}));l.userData.skipSoftware=!0,i.add(l);const c=[],h=z0(),u=or(new oe({color:"#9aafb2",roughness:.28,metalness:.34}),h,1.4);u.transparent=!0,u.opacity=.92;const f=new Kt(new $e(31.4,7.6,1,1).rotateX(-Math.PI/2),u);f.position.set(-3,Math.max(Dt(-3,29)+.048,.205),29.15),f.receiveShadow=!0,f.userData.skipSoftware=!0,i.add(f),c.push(f);const d=new Kt(new $e(31.4,7.6,24,10).rotateX(-Math.PI/2),new we({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:{value:0}},vertexShader:`varying vec2 vUv; varying vec3 vW;
   uniform float time;
   void main(){
    vUv=uv; vec3 p=position;
    p.y+=sin(p.x*3.4+time*1.6)*sin(p.z*2.8-time*1.3)*.006;
    vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz;
    gl_Position=projectionMatrix*viewMatrix*w;
   }`,fragmentShader:`varying vec2 vUv; varying vec3 vW; uniform float time;
   void main(){
    float puddle=smoothstep(.42,.78,sin(vW.x*.55+1.7)*sin(vW.z*.62)+.35*sin(vW.x*1.3-vW.z*.9));
    float wave=pow(.5+.5*sin(vW.x*14.+vW.z*11.-time*3.4),16.);
    float a=puddle*(.05+wave*.16);
    if(a<.02)discard;
    gl_FragColor=vec4(vec3(.78,.86,.90),a);
   }`}));d.position.copy(f.position),d.position.y+=.006,d.userData.skipSoftware=!0,d.renderOrder=3,i.add(d),c.push(d);const g=typeof innerWidth=="number"&&innerWidth<700?260:640,_=new Float32Array(g*6);for(let w=0;w<g;w++){const C=(t()-.5)*42,E=t()*9+.4,y=(t()-.5)*42;_[w*6]=C,_[w*6+1]=E,_[w*6+2]=y,_[w*6+3]=C+.03,_[w*6+4]=E-.55,_[w*6+5]=y+.02}const m=new be;m.setAttribute("position",new nn(_,3));const p=new Nh(m,new Ol({color:"#e7f0f2",transparent:!0,opacity:.46,depthWrite:!1,blending:gi}));p.userData.skipSoftware=!0,i.add(p);const v=[],S=new me({color:"#d5e4e6",transparent:!0,opacity:.28,depthWrite:!1,side:en});for(let w=0;w<7;w++){const C=new Kt(new Bo(.08,.12,18),S.clone());C.rotation.x=-Math.PI/2,C.position.set(-8+t()*16,Math.max(Dt(-3,34+t()*8)+.09,.22),33+t()*10),C.userData.skipSoftware=!0,C.userData.phase=t(),i.add(C),v.push(C)}const x={color:new qt(Da.platform.fog),density:Da.platform.density},A=new qt;return{dust:l,mist:e,puddles:c,fogNow:x,rain:p,update(w,C,E,y,b,D){const X=Da[Ql(E,y)];A.set(X.fog),x.color.lerp(A,1-Math.exp(-1.6*w)),x.density+=(X.density-x.density)*(1-Math.exp(-1.4*w)),b&&(b.color.copy(x.color),b.density=x.density),D?.uniforms?.fogColor&&(D.uniforms.fogColor.value.copy(x.color),D.uniforms.fogDensity.value=x.density,D.uniforms.time.value=C),l.material.uniforms.time.value=C,l.position.x=E*.08,l.position.z=y*.04,d.material.uniforms.time.value=C,p.position.set(E,0,y);const G=p.geometry.attributes.position;for(let I=0;I<g;I++){let O=G.getY(I*2)-w*8.2;O<.1&&(O=8+t()*1.6),G.setY(I*2,O),G.setY(I*2+1,O-.55)}G.needsUpdate=!0;for(const I of v){const O=(C*.7+I.userData.phase)%1,L=.4+O*2.4;I.scale.set(L,L,L),I.material.opacity=.32*(1-O)}for(let I=0;I<e.length;I++){const O=e[I];O.position.x=E+Math.sin(C*.07+I)*4.2+(I%2?5:-6),O.position.z=y-10+I*6+Math.cos(C*.05+I)*2,O.material.uniforms.time.value=C,O.material.uniforms.opacity.value=.055+.025*Math.sin(C*.3+I),O.rotation.z=C*.012*(I%2?1:-1)}return i.traverse(I=>{I.userData.lampVolume&&I.material?.uniforms?.time&&(I.material.uniforms.time.value=C)}),X}}}function xg(i){const t=[{id:"semaphore",x:9.6,z:31.5,radius:11,once:!0,title:"Эхо 04:17",text:"Семафор на мгновение вспыхивает зелёным, хотя состав так и не пришёл."},{id:"horn",x:15,z:8,radius:14,once:!0,title:"Эхо 04:17",text:"Далеко за путями звучит короткий гудок. Ответа нет."},{id:"static",x:-4,z:-62,radius:12,once:!0,title:"Эхо 04:17",text:"У вышки воздух щёлкает статикой. На секунду в тумане проступает чужой позывной."},{id:"bridge",x:34,z:-20,radius:10,once:!0,title:"Эхо 04:17",text:"Сигнальные огни моста мигают вразнобой, будто кто-то проверяет путь."}],e=new Set;return{events:t,seen:e,nearest(n,r){let s=null,a=1e9;for(const o of t){const l=Math.hypot(n-o.x,r-o.z);l<a&&(a=l,s=o)}return s?{event:s,dist:a}:null},tick(n,r){for(const s of t)if(!e.has(s.id)&&Math.hypot(n-s.x,r-s.z)<s.radius)return e.add(s.id),s;return null}}}function vg(){let i=null,t=null,e=!0,n=!1;const r={platform:null,forest:null,river:null,post:null};let s=null,a=null;function o(f=2){const d=i.createBuffer(1,i.sampleRate*f,i.sampleRate),g=d.getChannelData(0);for(let _=0;_<g.length;_++)g[_]=Math.random()*2-1;return d}function l(f,d,g="lowpass"){const _=i.createBufferSource();_.buffer=o(2.4),_.loop=!0;const m=i.createBiquadFilter();m.type=g,m.frequency.value=f;const p=i.createGain();return p.gain.value=0,_.connect(m).connect(p).connect(t),_.start(),{src:_,filter:m,gain:p,set(v){p.gain.setTargetAtTime(v,i.currentTime,.4)}}}async function c(){if(n)return;const f=window.AudioContext||window.webkitAudioContext;if(!f)return;i=new f,t=i.createGain(),t.gain.value=e?.22:0,t.connect(i.destination),r.platform=l(420),r.forest=l(900,0,"bandpass"),r.river=l(280),r.post=l(360),s=l(1800,.012,"highpass");const d=i.createOscillator();d.type="sine",d.frequency.value=54,a=i.createGain(),a.gain.value=0,d.connect(a).connect(t),d.start(),n=!0,i.state==="suspended"&&await i.resume()}function h(f,d=.12,g="sine",_=.08,m=0){if(!n||!e)return;const p=i.currentTime,v=i.createOscillator(),S=i.createGain();v.type=g,v.frequency.setValueAtTime(f,p),m&&v.frequency.exponentialRampToValueAtTime(Math.max(40,f+m),p+d),S.gain.setValueAtTime(_,p),S.gain.exponentialRampToValueAtTime(8e-4,p+d),v.connect(S).connect(t),v.start(p),v.stop(p+d+.02)}function u(f=.05){if(!n||!e)return;const d=i.currentTime,g=i.createBufferSource();g.buffer=o(.05);const _=i.createBiquadFilter();_.type="highpass",_.frequency.value=1200;const m=i.createGain();m.gain.setValueAtTime(f,d),m.gain.exponentialRampToValueAtTime(8e-4,d+.05),g.connect(_).connect(m).connect(t),g.start(d),g.stop(d+.06)}return{unlock:c,get enabled(){return e},setEnabled(f){e=f,t&&t.gain.setTargetAtTime(f?.22:0,i.currentTime,.08)},setZone(f){if(!n)return;const d={platform:.055,forest:.04,river:.05,post:.035};for(const[g,_]of Object.entries(r))_?.set(g===f?d[g]:0)},setHiss(f){s&&s.set(.008+f*.05)},setDrone(f){a&&a.gain.setTargetAtTime(f*.04,i.currentTime,.5)},foot(f,d){if(!n||!e)return;const g={platform:[180,.045],bridge:[140,.05],forest:[90,.035],gravel:[120,.04]},[_,m]=g[f]||g.gravel;h(_+(d?30:0),.07,"triangle",m*(d?1.15:1),-40),u(m*.5)},flash(){u(.07),h(880,.05,"square",.03)},ui(){h(420,.08,"sine",.04)},pickup(){h(620,.16,"sine",.06,80),h(930,.2,"triangle",.03)},radioTick(){h(240,.04,"square",.025)},locked(){h(540,.22,"sine",.05),h(810,.28,"triangle",.03)},horn(){h(110,.7,"sawtooth",.05,-20),h(164,.7,"sine",.03)},echo(){h(70,.5,"sine",.05),u(.04)}}}function Mg(i,t,e,n){let r=null;for(const c of n){const h=c.x-i,u=c.z-t,f=Math.hypot(h,u);(!r||f<r.dist)&&(r={...c,dist:f,dx:h,dz:u})}if(!r)return{strength:0,bearing:0,label:"Эфир пуст",target:null};const s=Math.max(0,Math.min(1,1-r.dist/28));let o=Math.atan2(-r.dx,-r.dz)-e;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;const l=s>.72?"Сильный след":s>.38?"Слабый след":s>.12?"Далёкий фон":"Эфир пуст";return{strength:s,bearing:o,label:l,target:r,dist:r.dist}}function il(i,t=54,e=.12){const n=Math.abs(i-t);return{delta:n,locked:n<=e,clarity:Math.max(0,1-n/1.6)}}const tu="sector54-world-02",Fi={x:1.9,z:40.6,battery:!1,log:!1,look:!1,signal:!1,ferry:!1,tuned:!1,choice:null,postNote:!1,postSignal:!1,car:null,tape:!1,trainEnd:null};function rl(i=globalThis.localStorage){try{const t=JSON.parse(i.getItem(tu));if(!t||!Number.isFinite(t.x)||!Number.isFinite(t.z))return{...Fi};const e=t.car&&Ia(t.car.x,t.car.z)?{x:t.car.x,z:t.car.z,yaw:Number.isFinite(t.car.yaw)?t.car.yaw:0}:null;return{...Fi,...t,car:e,tape:t.tape===!0,trainEnd:Object.hasOwn(ol,t.trainEnd)?t.trainEnd:null,x:xn(t.x,-60,57),z:xn(t.z,-81,55)}}catch{return{...Fi}}}function Sg(i,t,e=globalThis.localStorage){if(t)return!1;try{return e.setItem(tu,JSON.stringify(i)),!0}catch{return!1}}function sl(i){return i.x!==Fi.x||i.z!==Fi.z||i.battery||i.choice||i.postSignal||!!i.car||!!i.tape||!!i.trainEnd}function yg(){const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#efe4c8",t.beginPath(),t.arc(128,128,118,0,Math.PI*2),t.fill(),t.strokeStyle="#24302c",t.lineWidth=10,t.stroke(),t.fillStyle="#24302c";for(let s=0;s<12;s++){const a=s/12*Math.PI*2-Math.PI/2;t.fillRect(128+Math.cos(a)*96-3,128+Math.sin(a)*96-3,6,6)}const e=(4+17/60)/12*Math.PI*2-Math.PI/2,n=17/60*Math.PI*2-Math.PI/2;t.strokeStyle="#1c2422",t.lineCap="round",t.lineWidth=8,t.beginPath(),t.moveTo(128,128),t.lineTo(128+Math.cos(e)*56,128+Math.sin(e)*56),t.stroke(),t.lineWidth=5,t.beginPath(),t.moveTo(128,128),t.lineTo(128+Math.cos(n)*84,128+Math.sin(n)*84),t.stroke(),t.fillStyle="#8a4030",t.beginPath(),t.arc(128,128,5,0,Math.PI*2),t.fill();const r=new wr(i);return r.colorSpace=Te,r}function bg(i,t){const{box:e,add:n,beam:r,bench:s,barrier:a,pole:o}=t,l=Hn(54017);for(let v=-30;v<50;v+=.7){const S=Dt(15,v);e(15,S+.02,v,3.6,.08,.62,"#4a453c","conc"),Math.floor(v*2)%2===0&&e(15,S+.07,v,2.9,.08,.22,v%2?"#6a5640":"#5a4836","matte")}for(const v of[-.74,.74])for(let S=-30;S<50;S+=1.6){const x=Dt(15,S);e(15+v,x+.2,S,.08,.07,1.62,"#d5ddd8","metal"),e(15+v,x+.16,S,.16,.04,1.62,"#8d9690","metal")}for(let v=0;v<9;v++)for(let S=0;S<6;S++){const x=-14.4+v*2.55+S%2*.35,A=32.4+S*2.15;if(x>11.4&&x<18.8)continue;const w=Dt(x,A),C=2.15+v%3*.18,E=1.85+S%2*.2;e(x,w+.04,A,C,.065,E,(v+S)%2?"#5c6561":"#4a5452","conc",v%2?.04:-.03),(v+S)%2===0&&e(x+.2,w+.078,A-.15,C*.45,.012,.03,"#2a3230","matte",.4),(v+S)%3===0&&e(x-.25,w+.08,A+.18,.03,.012,E*.42,"#313836","matte",-.2)}for(let v=0;v<18;v++){const S=-16+v*1.7,x=31.4;e(S,Dt(S,x)+.08,x,1.55,.12,.22,"#6a716c","conc")}for(let v=0;v<110;v++){const S=-14+l()*28,x=31+l()*14;S>12.4&&S<18||n("stone","leaf",S,Dt(S,x)+.09,x,.18+l()*.14,.025,.11+l()*.08,v%3?"#c4a15a":v%2?"#d2b56a":"#a7843e",l()*6.28)}for(const[v,S,x]of[[-9.6,33.4,1],[-8.7,33.9,.86],[11.2,32.2,.9],[-4.2,36.8,.8]])e(v,Dt(v,S)+.28*x,S,.64*x,.52*x,.52*x,"#6d543c","matte",l()*.5),e(v,Dt(v,S)+.56*x,S,.66*x,.05,.54*x,"#4a3c30","matte",l()*.5);s(-2.4,34.6,Dt(-2.4,34.6)),s(6.2,35.2,Dt(6.2,35.2));const c=-7.4,h=37.6,u=Dt(c,h);e(c,u+1.15,h,.08,2.2,.08,"#4a5550","metal"),e(c,u+2.15,h+.04,1.55,.72,.06,"#1e4a52","enamel"),e(c,u+2.15,h+.08,1.35,.08,.02,"#e7dcc0","matte"),e(c,u+1.98,h+.08,.9,.06,.02,"#e7dcc0","matte");const f=8.6,d=39.4,g=Dt(f,d);e(f,g+1.05,d,.07,2,.07,"#5a564c","metal"),e(f,g+1.85,d,.62,.42,.05,"#c9b48a","enamel"),e(f,g+1.85,d+.03,.42,.08,.02,"#2a3330","matte"),o(6.4,42.7,4.6),o(-11.2,37.2,4.4);const _=[[-.9,36],[6.4,42.7],[8.7,19],[-11.2,37.2],[-7,12],[6.4,42.7]];for(let v=0;v<_.length-1;v++){const[S,x]=_[v],[A,w]=_[v+1],C=Dt(S,x)+4.35,E=Dt(A,w)+4.35,y=Math.min(C,E)-.7;r([S,C,x],[(S+A)/2,y,(x+w)/2],.022,"#242826"),r([(S+A)/2,y,(x+w)/2],[A,E,w],.022,"#242826")}const m=new Kt(new Ys(.4,28),new oe({map:yg(),roughness:.62})),p=Dt(-12,23)+4.5;m.position.set(-17.3,p,26.42),i.add(m)}function Eg(i){const t=new zn;t.userData.horizon=!0;const e=new me({color:"#1a2422",fog:!1}),n=new me({color:"#121a18",fog:!1}),r=new me({color:"#1c2428",fog:!1}),s=new me({color:"#161c1e",fog:!1}),a=new me({color:"#c9a066",fog:!1,toneMapped:!1}),o=new me({color:"#6d7c78",fog:!1,toneMapped:!1});for(let c=0;c<9;c++){const h=new Kt(new ke(16+c*1.6,12,8),e);h.scale.set(1.7,.38+c%3*.06,1.05),h.position.set(-62+c*15,2.4,-18-c%2*5),t.add(h)}for(let c=0;c<22;c++){const h=new Kt(new ts(1.6+c%3*.3,5.2+c%4,6),n);h.position.set(-58+c*5.4,4.2,-8-c%3*2),t.add(h)}for(let c=0;c<14;c++){const h=7+c*13%11,u=new Kt(new ln(3.4+c%3*.6,h,3.2),r);if(u.position.set(-40+c*6.1,h/2+2.2,-28),t.add(u),c%2===0){const f=new Kt(new ln(.42,.32,.08),c%4?a:o);f.position.set(u.position.x,h*.55+2.2,-26.3),t.add(f)}}const l=[];for(const[c,h]of[[-28,22],[-12,26],[6,20],[22,24],[36,18]]){const u=new Kt(new ze(.9,1.35,h,8),s);u.position.set(c,h/2+6.2,-22),t.add(u);const f=new Kt(new ke(.34,8,6),new me({color:"#ff4a38",fog:!1,toneMapped:!1}));f.position.set(c,h+6.6,-22),t.add(f),l.push(f)}for(const[c,h,u]of[[-46,-12,16],[42,-10,14],[-8,-40,12]]){const f=new Kt(new ln(.18,u,.18),s);f.position.set(c,u/2+2,h),t.add(f);const d=new Kt(new ke(.12,6,5),new me({color:"#ff6a4a",fog:!1,toneMapped:!1}));d.position.set(c,u+2.1,h),t.add(d),l.push(d)}return i.add(t),{update(c){for(let h=0;h<l.length;h++){const u=Math.sin(c*(1.5+h*.28)+h)>.15;l[h].material.color.set(u?"#ff4a38":"#4a1814")}}}}const rt=i=>document.getElementById(i),hr=new URLSearchParams(location.search).get("view"),La=Object.hasOwn(Yr,hr)?Yr[hr]:null,_n=La?{...An,button:La.button,flags:{car:{...La},tape:hr==="cab"}}:hr==="train"?{x:10.1,z:37.5,yaw:-Math.PI/2,button:"К вагону № 7"}:Object.hasOwn(el,hr)?el[hr]:null,So=()=>matchMedia("(pointer:coarse)").matches||innerWidth<700;async function Ag(){fr(12,"Лампа прогрева"),await zr();let i,t=null,e=!1;try{if(!rt("view").getContext("webgl2",{antialias:!So(),powerPreference:"high-performance",alpha:!0}))throw new Error("Нет WebGL 2");if(i=new L0({canvas:rt("view"),antialias:!So(),powerPreference:"high-performance"}),!i.getContext())throw new Error("WebGL недоступен")}catch{i=fg(rt("view")),e=!0;const n=document.createElement("span");n.className="graphics-note",n.textContent="Упрощённая графика",rt("world").append(n)}if(!e){fr(28,"Катушки текстур");const n=["ground","brick","concrete","wet","wood","enamel"];for(let r=0;r<n.length;r++)fr(28+r*4,"Катушки текстур"),await F0(n[r],zr);await k0(zr),await zr()}i&&await Tg(i,t,e)}async function Tg(i,t,e){const n=So();i.outputColorSpace=Te,i.toneMapping=Eo,i.toneMappingExposure=n?1.31:1.36,i.shadowMap&&(i.shadowMap.enabled=!e,i.shadowMap.type=n?bo:ll);let r=Math.min(window.devicePixelRatio||1,n?1.5:2);i.setPixelRatio(r);const s=new Fl;s.background=new qt("#0b0f14"),s.fog=new qs("#1a242c",.017);const a=W0(s),o=new tn(54,innerWidth/innerHeight,.12,280),l=new Vl("#cbdeff","#ad7c60",2.2);s.add(l);const c=new qh("#ffe4ba",1.6);s.add(c,c.target),c.castShadow=!e,c.shadow.mapSize.set(n?512:1024,n?512:1024),Object.assign(c.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:.5,far:140}),c.shadow.bias=-25e-5,c.shadow.normalBias=.03,fr(52,"Сборка перрона"),await zr();const h=H0(s),u=Zl(s,h);cg(s,u),hg(s,u),ug(s,u),lg(s,u),ag(s,u),bg(s,u),V0(s,u),e||Y0(u),u.flush();const f=Eg(s);if(!e)for(const T of s.children.filter(U=>U.isPointLight&&U.position.y>2.15&&U.intensity>=18))pg(s,T.position.x,T.position.y,T.position.z,T.position.y>4?1.2:.9);const d=q0(s,e),g=e?()=>{}:X0(s,n?4:7);g(8,38);const _=dg(s);let m=null,p=0,v=!1;const S=[],x=[];s.traverse(T=>{T.userData.beacon&&S.push(T),T.userData.beaconLight&&x.push(T)});const A=_g(s),w=xg(),C=vg();if(!e&&!n)try{t=new Q0(i),t.addPass(new tg(s,o));const T=n?.5:1,U=new yr(new Yt(innerWidth*T,innerHeight*T),n?.12:.18,.28,.92);t.addPass(U),t.addPass(new ng),t.setPixelRatio(r)}catch{t=null}let E=_n?{...Fi,x:_n.x,z:_n.z,..._n.flags}:rl(),y=!1,b=!1,D=!1,X=!1,G=null,I="",O=E.car?.yaw??_n?.yaw??-1.24,L=O,W=5.7,B=5.7,J=0,ut=0,ft=0,wt=!1,Bt=O,Vt=0,it=0,xt=52.4,pt="relay";const z=new Set,Y={x:0,y:0,id:null},ot=new k,Ut=new k(E.x,1.15,E.z-2.7);_.player.position.set(E.x,Zn(E.x,E.z),E.z);const Nt=Ds.map(T=>T.id),F=T=>T==="radio"?!!E.choice:!!E[T],Qt=new Map,Q=s.children.filter(T=>T.userData.part==="relay-roof"),Z=s.children.filter(T=>T.userData.part==="post-roof"),$=Ds.map(T=>{const U=new Kt(new Nn(.34,.03,6,24).rotateX(Math.PI/2),new me({color:"#e89b3c",transparent:!0,opacity:.55,toneMapped:!1}));U.position.set(T.x,Zn(T.x,T.z)+.09,T.z),U.userData.pickup=!0,s.add(U);const N=new Kt(new Ks(.13),new me({color:"#66f0a5",toneMapped:!1}));return N.position.set(T.x,Zn(T.x,T.z)+1.35,T.z),N.userData.pickup=!0,s.add(N),{item:U,glow:N,a:T}}),nt=rt("view"),tt=rt("joystick"),ct=()=>{E.car&&(E.car.yaw=O),Sg(E,_n)};function Ct(T,U=!1){D&&St(),b&&mt(!1),X&&kt(),j(),G=null,Gt=null,I="",p=0,E.car=U?{x:T.x,z:T.z,yaw:T.yaw}:null,U||(E.x=T.x,E.z=T.z,_.player.position.set(T.x,Zn(T.x,T.z),T.z),Ut.copy(_.player.position),Ut.y+=1.2),O=L=Bt=T.yaw??Math.PI/2,document.body.classList.toggle("aboard",U),R(),ct(),Rt(),rt("view").focus({preventScroll:!0})}const At=au({state:()=>E,entry:at,close:St,travel:Ct,tune:Tt,save:()=>{ct(),Rt()},audio:C});rt("leaveTrain").onclick=()=>Ct(An),rt("toStation").onclick=()=>Ct(Wr[0]),addEventListener("pagehide",ct),document.addEventListener("visibilitychange",()=>{document.hidden&&ct()});function R(){const T=innerWidth,U=innerHeight;o.aspect=T/U,o.fov=E.car?T<630?86:74:T<630?61:54,o.updateProjectionMatrix(),i.setSize(T,U,!1),t?.setSize(T,U)}addEventListener("resize",R),R();const M=(T,U)=>{T&&T.textContent!==U&&(T.textContent=U)};function H(T){M(rt("feedback"),T),ut=3.6}function j(){z.clear(),Y.x=Y.y=0,Y.id=null,tt.querySelector("i")&&(tt.querySelector("i").style.transform="")}const et=[rt("world").querySelector(".hud"),rt("mission"),rt("scanner"),rt("world").querySelector(".bottom"),tt,rt("use"),rt("touchActions")];function K(){const T=!y||b||D||X;document.body.classList.toggle("panel-open",b||D||X);for(const U of et)U&&(U.inert=T)}const gt=matchMedia("(pointer:coarse),(max-width:650px)");function ht(T){rt("objectiveToggle").setAttribute("aria-expanded",String(T)),rt("objectiveBody").hidden=!T}ht(!gt.matches),rt("objectiveToggle").onclick=()=>ht(rt("objectiveBody").hidden);function mt(T){T&&(!y||D||X)||(b=T,rt("mapbox").hidden=!T,rt("mapKey").setAttribute("aria-expanded",String(T)),K(),j(),T?(rt("mapTitle").textContent=E.car?Zs(E.car):"Окраина",rt("leaveTrain").hidden=!E.car,rt("toStation").hidden=!!E.car,rt("railNote").textContent=E.car?"Тамбур → купе 6 → купе 7 → купе 8 → кабина. Точка на карте показывает выход.":"Световые кольца связывают перрон, лес, мост и пост. Вагон № 7 стоит на юге, у семафора.",Et(),rt("closeMap").focus()):rt("mapKey").focus())}function Et(){const T=Nt.filter(F).length;M(rt("findCount"),`Находки: ${T} / ${Nt.length}`);const U=rt("hudCount");if(U){const N=U.querySelector("svg");U.replaceChildren(),N&&U.append(N),U.append(`${T}/${Nt.length}`)}for(const[N,st]of Qt)st.dot.setAttribute("fill",F(N)?"#ffcd87":st.secret?"#78948e":"#c3d7c8"),st.text.hidden=st.secret&&!F(N),st.text.style.display=st.text.hidden?"none":"",M(st.li,F(N)?st.name:st.secret?"Неизвестная находка":st.name+" · не осмотрено"),st.li.dataset.done=String(F(N))}function at(T,U,N,st=[],dt=""){rt("journal").dataset.art=dt,rt("closeEntry").textContent=dt?"Закрыть":"Продолжить путь",D=!0,K(),j(),rt("journal").hidden=!1,rt("entryKind").textContent=T,rt("entryTitle").textContent=U,rt("entryText").textContent=N,rt("entryActions").replaceChildren();for(const[_t,bt]of st){const Ot=document.createElement("button");Ot.textContent=_t,Ot.onclick=bt,rt("entryActions").append(Ot)}rt("closeEntry").focus()}function St(){D=!1,rt("journal").hidden=!0,K(),rt("mapKey").focus()}function Rt(){let T="Найди источник сигнала",U="Пройди вдоль путей к старому ретранслятору. По дороге осмотри станцию.";E.battery&&(T="Дойди до ретранслятора",U="Лесная тропа уходит на север. Журнал на запасной платформе может помочь с настройкой."),E.log&&!E.tuned&&(T="Настрой 54-й канал",U="Следуй по лесной дороге до вышки и войди в будку. Для пульта нужна батарея со станции."),E.tuned&&(T="Ответь на сигнал",U="Кто-то вышел в эфир. Теперь реши, стоит ли называть своё имя."),E.choice&&(T=E.postNote?"Передай отметку на посту":"Найди дорожный пост",U=E.postNote?"Войди в домик у шлагбаума и включи резервную рацию.":"Перейди Томь по мосту и сверни на север, к дорожному посту. Проверь журнал у шлагбаума."),E.postSignal&&(T="Кемерово услышало сигнал",U="Дорожный пост оставил ориентир на будущее. Этот маршрут завершён; остальные находки доступны."),E.car?[T,U]=su(E):!E.trainEnd&&!E.tuned&&!E.battery?(T="Загляни в вагон № 7",U="У янтарной двери на востоке нажми «Войти». Или исследуй станцию и ищи батарею у фасада."):E.trainEnd&&!E.battery&&(U=cl(E)+" Найди батарею у фасада станции."),M(rt("railStatus"),E.car?"Вагон № 7 · "+Zs(E.car):"Сектор 54"),M(rt("objective"),T),M(rt("lead"),U),Et()}function Pt(){return ri[pt]?il(xt,ri[pt][1],.04):il(xt)}function Tt(T){pt=T,X=!0,D=!1,rt("journal").hidden=!0,xt=T==="post"&&E.tuned?53.6:52.4,rt("freqSlider").value=String(Math.round(xt*10)),rt("radioDesk").hidden=!1,rt("radioTitle").textContent=T==="post"?"Резервная рация":"Пульт ретранслятора",rt("radioCopy").textContent=T==="post"?"Восточный пост слушает ту же частоту. Поймай 54.0 МГц и передай позывной.":"На шкале три привычных канала, но живой голос держится около 54.0 МГц.",ri[T]&&(rt("radioTitle").textContent=ri[T][0],xt=T==="lida"?53.6:T==="duty"?54:53.4,rt("freqSlider").value=String(Math.round(xt*10))),K(),j(),Gn(),rt("freqSlider").focus()}function kt(){X=!1,rt("radioDesk").hidden=!0,K(),C.setHiss(.1)}function V(){at("54-Й КАНАЛ","Живой голос","«Станция Кемерово. Я вижу свет у вышки. Если ты там, ответь»."+(E.ferry?" Ты сверяешься со схемой с причала: отмеченная на ней дорога ведёт к этой станции.":""),[["Ответить",()=>{E.choice="reply",ct(),Rt(),C.locked(),at("СВЯЗЬ УСТАНОВЛЕНА","Кто-то ответил","Ты называешься. После паузы голос отвечает: «Тогда я оставлю свет. Ищи нас за рекой».")}],["Оставить запись",()=>{E.choice="record",ct(),Rt(),C.locked(),at("ЗАПИСЬ СОХРАНЕНА","Следующему путнику","Ты оставляешь запись с координатами вышки. У двери на стене висит карта: через мост и дальше на север есть дорожный пост.")}]])}function yt(){if(!(!G||D||b||X||!y)){if(it=.45,C.ui(),E.car||G.id==="train"||G.id==="gate"){At.interact(G);return}switch(G.id){case"battery":E.battery=!0,ct(),C.pickup(),at(G.kind,"Батарея для рации","В чемодане осталась рабочая батарея. Забираешь её с собой: без неё старый пульт не включится.");break;case"signal":E.signal=!0,ct(),C.pickup(),at(G.kind,"Поезд не пришёл","«04:17. Семь раз дали зелёный. Состав так и не ответил. Если радио оживёт, спросите дежурного с другого берега».");break;case"ferry":E.ferry=!0,ct(),C.pickup(),at(G.kind,"Ключ от парома","Под лампой лежит ключ с биркой «Кемерово» и клочок схемы. Паром унесло течением, но на схеме отмечен старый путь в обход. Ты отмечаешь находку на карте.");break;case"log":E.log=!0,ct(),C.pickup(),at(G.kind,"Последняя запись","«04:17. Город пропал из эфира. Если нас будут искать, оставляем открытым 54-й канал».");break;case"look":E.look=!0,ct(),at(G.kind,"Огни на другом берегу","Мост цел. Вдали за долиной всё ещё горят несколько окон. Отсюда лучше видно вышку: она севернее, на западном берегу.");break;case"postNote":E.postNote||(E.postNote=!0,ct()),C.pickup(),at(G.kind,"Отметка в журнале","«Если эфир оборвётся, ищите резервную рацию в домике. Скажите: Восточный пост, мост цел. Это наш позывной»."+(E.ferry?" На обороте листа тот же знак, что на схеме с причала.":""));break;case"postSignal":{const T=Jl(E);if(T==="sent"){at(G.kind,"Отметка передана","Кемерово приняло сообщение. На карте остался дорожный пост. Сам город впереди.");break}if(T==="no-signal"){at(G.kind,"Частота закрыта","Сначала ответь на 54-м канале у лесного ретранслятора на западном берегу. По этому ответу дежурный поймёт, что ты не случайный голос.");break}if(T==="no-note"){at(G.kind,"Нужен позывной","Посмотри журнал на ящике у шлагбаума. Там записано, что передать на частоте 54.");break}Tt("post");break}case"radio":if(E.choice){at(G.kind,E.choice==="reply"?"Кто-то ответил":"Следующему путнику","Радиозапись сохранена. За мостом есть дорожный пост. Поищи его на карте.");break}if(!E.battery){at(G.kind,"Нет питания","Нужна батарея. Вернись к чемодану у фасада станции. Батарея видна как маленькая янтарная метка.");break}if(E.tuned){V();break}Tt("relay");break}Rt()}}function vt(T){document.body.classList.toggle("aboard",!!E.car),R(),O=L=Bt=E.car?.yaw??_n?.yaw??-1.24,Ut.copy(_.player.position),Ut.y+=1.18,y=!0,rt("intro").hidden=!0,document.body.classList.add("playing"),K(),I="",j(),Rt(),C.unlock(),H(T?"Экспедиция продолжается. Сканер ловит слабые следы.":"Удерживай WASD для ходьбы. F — фонарь, сканер подскажет направление."),gt.matches&&H("Двигайся джойстиком. Проведи по сцене, чтобы повернуть камеру.")}rt("boardNow").hidden=!!_n,rt("boardNow").onclick=()=>{vt(!0),Ct(Yr.wagon,!0),H("Иди вперёд до второго проёма справа. Возвращайся на перрон через карту.")},_n?(rt("start").textContent=_n.button,rt("previewNote").hidden=!1,rt("returnGame").hidden=!1,rt("continue").hidden=!0):sl(E)&&(rt("continue").hidden=!1),rt("start").onclick=()=>{!_n&&sl(rl())&&!confirm("Начать заново? Текущее сохранение будет перезаписано после первых шагов.")||(_n||(E={...Fi},ct()),_.player.position.set(E.x,Zn(E.x,E.z),E.z),vt(!1))},rt("continue").onclick=()=>vt(!0),rt("mapKey").onclick=()=>mt(!b),rt("closeMap").onclick=()=>mt(!1),rt("closeEntry").onclick=St,rt("use").onclick=yt,rt("touchUse").onclick=yt,rt("touchMap").onclick=()=>mt(!b);const It=()=>{rt("soundKey").setAttribute("aria-pressed",String(C.enabled)),rt("soundKey").setAttribute("aria-label",C.enabled?"Выключить звук":"Включить звук"),rt("soundKey").classList.toggle("is-off",!C.enabled);const T=rt("soundKey").querySelector(".hud-label");T&&(T.textContent=C.enabled?"Звук":"Тишина")};rt("soundKey").onclick=()=>{C.unlock(),C.setEnabled(!C.enabled),It()};const Mt=()=>{_.setFlashlight(!_.flashlight()),C.flash(),M(rt("flashState"),_.flashlight()?"Фонарь · вкл":"Фонарь · выкл"),rt("touchFlash").classList.toggle("is-on",_.flashlight()),rt("touchFlash").setAttribute("aria-pressed",String(_.flashlight()))};rt("touchFlash").classList.add("is-on"),rt("touchFlash").setAttribute("aria-pressed","true"),rt("touchFlash").onclick=Mt,rt("zoomView").onclick=()=>{const T=v=!v;B=T?10.2:5.7,M(rt("zoomView"),T?"Ближе":"Сверху")},rt("freqSlider").oninput=()=>{xt=Number(rt("freqSlider").value)/10,C.radioTick(),Gn()},rt("radioClose").onclick=kt;for(const[T,U]of[["tuneLess",-1],["tuneMore",1]])rt(T).onclick=()=>{const N=rt("freqSlider");N.value=String(Number(N.value)+U),N.oninput()};rt("radioLock").onclick=()=>{const T=Pt();if(ri[pt]){if(!T.locked){C.radioTick(),rt("radioCopy").textContent="Пока слышен только шум. "+ri[pt][2];return}C.locked(),kt(),At.receive(pt);return}if(!T.locked){rt("radioCopy").textContent="Шум не уходит. Подведи стрелку ближе к 54.0 МГц.",C.setHiss(1-T.clarity);return}C.locked(),C.setHiss(.05),pt==="relay"?(E.tuned=!0,ct(),Rt(),kt(),V()):(kt(),at("ВОСТОЧНЫЙ ПОСТ",E.choice==="reply"?"Голос с вышки":"Своя же запись",E.choice==="reply"?"Ты узнаёшь голос с вышки. На этот раз помех почти нет.":"Из динамика звучит твоя же запись. Кто-то на другом конце повторяет координаты.",[["Передать: мост цел",()=>{E=sg(E),ct(),Rt(),C.locked(),at("ГЛАВА ЗАВЕРШЕНА","Кемерово на связи","«Восточный пост, услышали. До города держись старого тракта. Мы оставим свет». На этом заканчивается первый маршрут.")}]]))};const lt=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","KeyQ","KeyR"]);addEventListener("keydown",T=>{if(!(T.ctrlKey||T.altKey||T.metaKey)){if(C.unlock(),T.code==="Tab"&&(!y||D||b||X)){const N=[...rt(X?"radioDesk":D?"journal":b?"mapbox":"intro").querySelectorAll("button,a,summary,input")].filter(dt=>dt.getClientRects().length),st=N.indexOf(document.activeElement);N.length&&(st<0||T.shiftKey&&st===0||!T.shiftKey&&st===N.length-1)&&(T.preventDefault(),N[T.shiftKey?N.length-1:0].focus());return}if(T.code==="Escape"){X?kt():D?St():b&&mt(!1);return}if(X){(T.code==="ArrowLeft"||T.code==="ArrowRight")&&(T.preventDefault(),xt=xn(xt+(T.code==="ArrowRight"?.1:-.1),52,56),rt("freqSlider").value=String(Math.round(xt*10)),Gn());return}!y||D||(T.code==="KeyM"&&!T.repeat&&(T.preventDefault(),mt(!b)),!b&&(T.code==="KeyE"&&!T.repeat&&(T.preventDefault(),yt()),T.code==="KeyF"&&!T.repeat&&(T.preventDefault(),Mt()),lt.has(T.code)&&(T.preventDefault(),z.add(T.code))))}}),addEventListener("keyup",T=>z.delete(T.code)),addEventListener("blur",j),addEventListener("pointerdown",()=>C.unlock(),{once:!0});function Ft(T){const U=tt.getBoundingClientRect(),N=T.clientX-U.left-U.width/2,st=T.clientY-U.top-U.height/2,dt=Math.hypot(N,st),_t=U.width*.32,bt=Math.min(dt,_t);Y.x=dt?N/dt*bt/_t:0,Y.y=dt?st/dt*bt/_t:0,tt.querySelector("i").style.transform=`translate(${Y.x*_t}px,${Y.y*_t}px)`}tt.onpointerdown=T=>{!y||D||b||X||(Y.id=T.pointerId,tt.setPointerCapture(T.pointerId),Ft(T))},tt.onpointermove=T=>{Y.id===T.pointerId&&Ft(T)},tt.onlostpointercapture=tt.onpointercancel=tt.onpointerup=T=>{Y.id===T.pointerId&&(Y.id=null,Y.x=Y.y=0,tt.querySelector("i").style.transform="")};let Gt=null;nt.onpointerdown=T=>{!y||D||b||X||(Gt={id:T.pointerId,x:T.clientX,y:T.clientY},nt.setPointerCapture(T.pointerId))},nt.onpointermove=T=>{Gt?.id===T.pointerId&&(L-=(T.clientX-Gt.x)*.006,p=xn(p-(T.clientY-Gt.y)*.004,-.82,.48),Gt.x=T.clientX,Gt.y=T.clientY)},nt.onpointerup=nt.onpointercancel=nt.onlostpointercapture=()=>{Gt=null},nt.addEventListener("wheel",T=>{y&&!D&&!X&&(T.preventDefault(),B=xn(B+T.deltaY*.012,4.8,13.5))},{passive:!1});const re="http://www.w3.org/2000/svg",jt=T=>89+T*1.78,Se=T=>145+T*1.57;function xe(T,U,N){const st=document.createElementNS(re,U);for(const[dt,_t]of Object.entries(N))st.setAttribute(dt,_t);return T.append(st),st}const un=rt("mapTerrain"),ve=rt("mapRoutes"),hn=["#243236","#2c3d40","#35484a","#415450","#53645c"],Vn=hn.map(()=>[]);for(let T=-92;T<59;T+=4)for(let U=-52;U<62;U+=4){const N=Dt(U+2,T+2),st=xn(Math.round(N*.49+1.6+.56*Math.sin(U*.2+T*.15)),0,hn.length-1);Vn[st].push(`M${jt(U).toFixed(2)} ${Se(T).toFixed(2)}h7.14v6.30h-7.14Z`)}for(let T=0;T<hn.length;T++)xe(un,"path",{d:Vn[T].join(""),fill:hn[T]});const Ce=(T,U,N,st,dt,_t)=>xe(T,"polyline",{points:U.map(([bt,Ot])=>`${jt(bt).toFixed(1)},${Se(Ot).toFixed(1)}`).join(" "),fill:"none",stroke:N,"stroke-width":st,"stroke-dasharray":dt||"none","stroke-linejoin":"round","stroke-linecap":"round",opacity:_t??1}),Je=Array.from({length:41},(T,U)=>{const N=-95+3.7*U;return[Fe(N),N]});Ce(un,Je,"#8eaeae",19),Ce(un,Je,"#2d5564",17),Ce(un,Je,"#92bec5",1,"1 3",.48),Ce(ve,Mn,"#202d2d",5),Ce(ve,Mn,"#deb88b",2.2),Ce(ve,Dn,"#202d2d",4),Ce(ve,Dn,"#bfaa89",1.8),Ce(ve,Bi,"#202d2d",4),Ce(ve,Bi,"#d4b68a",1.8),Ce(ve,Go,"#ddc399",1.6,"3 3"),Ce(ve,[[41,-20],[43,-32]],"#ddc399",1.3,"2 3"),Ce(ve,[[14.8,58],[14.8,-35]],"#a3b6b1",1.3,"3 2");for(const T of Wr)xe(rt("mapPins"),"circle",{cx:jt(T.x),cy:Se(T.z),r:5,stroke:"#74ffe0",fill:"none","stroke-width":1.4});const xi=xe(rt("mapPins"),"text",{x:jt(15),y:Se(47)});xi.textContent="Вагон 7";const rn={battery:[-6,9],signal:[4,10],log:[-4,-6],look:[1,10],ferry:[0,-8],radio:[5,-7],postNote:[1,10],postSignal:[1,-8]};for(const T of Ds){const U=document.createElementNS(re,"circle"),N=document.createElementNS(re,"text"),st=document.createElement("li"),[dt,_t]=rn[T.id],bt=T.id==="ferry"||T.id==="signal";U.setAttribute("cx",jt(T.x)),U.setAttribute("cy",Se(T.z)),U.setAttribute("r",bt?"2.2":"3.2"),N.setAttribute("x",jt(T.x)+dt),N.setAttribute("y",Se(T.z)+_t),N.setAttribute("text-anchor",T.id==="look"||T.id==="ferry"||T.id.startsWith("post")?"end":"middle"),N.textContent=T.map,rt("mapPins").append(U,N),rt("findList").append(st),Qt.set(T.id,{dot:U,text:N,li:st,name:T.name,secret:bt})}Et();const We=rt("scope").getContext("2d"),Sn=rt("radioScope").getContext("2d");function Cr(T,U){const N=We,st=rt("scope").width,dt=rt("scope").height;N.fillStyle="#07110e",N.fillRect(0,0,st,dt),N.strokeStyle="#66f0a555",N.beginPath();for(let _t=0;_t<st;_t++){const bt=Math.sin(_t*.18+J*7)*(.18+T*.7)+Math.sin(_t*.51-J*11)*T*.25,Ot=dt/2+bt*dt*.38;_t?N.lineTo(_t,Ot):N.moveTo(_t,Ot)}N.stroke(),M(rt("scanLabel"),T>.12?Math.abs(U)<.4?"След впереди":U<0?"След левее":"След правее":"Эфир пуст"),rt("scanFill").style.width=`${Math.round(T*100)}%`,rt("scanNeedle").style.left=`${50+xn(U,-1.2,1.2)/1.2*46}%`}function Gn(){const T=Pt();M(rt("freqValue"),xt.toFixed(1));const U=Sn,N=rt("radioScope").width,st=rt("radioScope").height;U.fillStyle="#07110e",U.fillRect(0,0,N,st),U.strokeStyle=T.locked?"#66f0a5":"#8fbf9a",U.beginPath();for(let dt=0;dt<N;dt++){const _t=T.clarity,bt=(1-_t)*Math.sin(dt*.7+J*20)*.7+_t*Math.sin(dt*.09+J*3)*.45,Ot=st/2+bt*st*.4;dt?U.lineTo(dt,Ot):U.moveTo(dt,Ot)}U.stroke(),C.setHiss(1-T.clarity),ri[pt]?M(rt("radioCopy"),T.locked?"Сигнал чистый. Зафиксируй частоту.":ri[pt][2]):T.locked&&M(rt("radioCopy"),"Шипение почти исчезло — можно фиксировать канал.")}const vi=(T,U)=>og(T,U,u.solids);let Xe=performance.now(),fn=0,In=0;function P(T){if(!y||document.hidden){Xe=T,requestAnimationFrame(P);return}const U=Math.min(e?.112:.05,Math.max(0,(T-Xe)/1e3));Xe=T,J+=U,it=Math.max(0,it-U);const N=y&&!D&&!b&&!X;L+=N?(+z.has("KeyR")-+z.has("KeyQ"))*U*1.67:0,O=cr(O,L,1-Math.exp(-11*U)),W=cr(W,B,1-Math.exp(-9*U));const st=N?+(z.has("KeyD")||z.has("ArrowRight"))-+(z.has("KeyA")||z.has("ArrowLeft"))+Y.x:0,dt=N?+(z.has("KeyS")||z.has("ArrowDown"))-+(z.has("KeyW")||z.has("ArrowUp"))+Y.y:0,_t=Math.hypot(st,dt),bt=_t>1?1/_t:1,Ot=Math.cos(O),Xt=Math.sin(O),zt=z.has("ShiftLeft")||z.has("ShiftRight"),$t=E.car?zt?4.8:2.55:zt?9.4:5.4,ae=(st*Ot+dt*Xt)*bt,pe=(dt*Ot-st*Xt)*bt;let ce=!1,ie=!1;if(E.car){m||(m=G0(e?{}:h),m.scene.userData.train=!0);const Ht=E.car;if(_t>.05){const yn=Ht.x+ae*$t*U,pn=Ht.z+pe*$t*U;Ia(yn,Ht.z)&&(Ht.x=yn,ie=!0),Ia(Ht.x,pn)&&(Ht.z=pn,ie=!0),wt=!0;const Si=Math.floor(J*(zt?3.5:2.4));Si!==Vt&&ie&&(Vt=Si,C.foot("bridge",zt))}wt&&T-ft>660&&(wt=!1,ft=T,ct()),G=ru(Ht,E);const Ae=Zs(Ht);M(rt("railStatus"),Ae),M(rt("bearing"),Ae),rt("use").hidden=!G||!N,rt("target").hidden=!0,G&&M(rt("use").lastElementChild,G.name),rt("touchUse").classList.toggle("is-ready",!!G&&N),b&&(rt("mapPlayer").setAttribute("cx",jt(An.x)),rt("mapPlayer").setAttribute("cy",Se(An.z))),o.position.set(Ht.x,1.58+(ie?.027*Math.sin(J*10):0),Ht.z),o.rotation.set(p-.085,O,0,"YXZ"),m.torch.position.copy(o.position),m.torch.intensity=_.flashlight()?1.37:0,X?Gn():C.setHiss(.085),(ut-=U)<=0&&M(rt("feedback"),""),i.render(m.scene,o),requestAnimationFrame(P);return}if(_t>.05){const Ht=E.x+ae*$t*U,Ae=E.z+pe*$t*U;if(vi(Ht,E.z)&&(E.x=Ht,ce=!0),vi(E.x,Ae)&&(E.z=Ae,ce=!0),ce){ie=!0;const yn=Math.atan2(-ae,-pe);Bt+=Math.atan2(Math.sin(yn-Bt),Math.cos(yn-Bt))*(1-Math.exp(-18*U)),wt=!0;const pn=Math.floor(J*(zt?3.4:2.3));pn!==Vt&&(Vt=pn,C.foot(gg(E.x,E.z),zt))}}wt&&performance.now()-ft>660&&(wt=!1,ft=performance.now(),ct());const Wt=Math.abs(E.x+4)<3.75&&E.z<-61.5&&E.z>-69;for(const Ht of Q)Ht.visible=!Wt;for(const Ht of Z)Ht.visible=!rg(E.x,E.z);const ge=cr(_.player.position.y,Zn(E.x,E.z),1-Math.exp(-15*U));_.update({dt:U,elapsed:J,moving:ie,running:zt,heading:Bt,x:E.x,y:ge,z:E.z,using:it>0}),u.windTime&&(u.windTime.value=J);const ne=A.update(U,J,E.x,E.z,s.fog,h.waterMat);l.intensity=cr(l.intensity,ne.hemi*1.93,1-Math.exp(-1.5*U)),c.intensity=cr(c.intensity,ne.sun*3.1,1-Math.exp(-1.5*U)),C.setZone(Ql(E.x,E.z));const Oe=y&&N?w.tick(E.x,E.z):null;Oe?(H(Oe.text),C.echo(),Oe.id==="horn"&&C.horn(),C.setDrone(.8)):w.seen.size&&C.setDrone(.25);const ii=[...E.trainEnd?[]:[An],...Ds.filter(Ht=>!F(Ht.id)).map(Ht=>({...Ht,kind:"find"})),...w.events.filter(Ht=>!w.seen.has(Ht.id)).map(Ht=>({...Ht,kind:"echo"}))],Pe=Mg(E.x,E.z,Bt,ii);y&&Cr(Pe.strength,Pe.bearing),C.setHiss(X?1-Pt().clarity:.08+Pe.strength*.35),X&&Gn();let dn=W;const _e=v?1.35:xn(.24-p,.025,1.4);for(let Ht=.65;Ht<dn;Ht+=.23){const Ae=E.x+Math.sin(O)*Ht,yn=E.z+Math.cos(O)*Ht;if(u.solids.some(([pn,Si,ns,eu])=>Math.abs(Ae-pn)<ns+.12&&Math.abs(yn-Si)<eu+.12)){dn=Math.max(1.45,Ht-.18);break}}_.body.visible=dn>2.32;const Qe=dn*_e+.48;ot.set(E.x-.85*Math.sin(O+.28),_.player.position.y+1.08,E.z-.85*Math.cos(O+.28)),Ut.lerp(ot,1-Math.exp(-8*U)),o.position.set(Ut.x+Math.sin(O)*dn,Ut.y+Qe,Ut.z+Math.cos(O)*dn),o.lookAt(Ut),d(J,O),g(E.x,E.z),a.position.copy(o.position),a.material.uniforms?.time&&(a.material.uniforms.time.value=J),c.position.set(E.x-26,38,E.z+18),c.target.position.set(E.x,0,E.z);const qe=Math.sin(J*4.2)>.15;for(const Ht of S)Ht.material.color.set(qe?"#ff4a38":"#4a1814");for(const Ht of x)Ht.intensity=qe?18:1.2;f.update(J);let De=null,Le=2.8;for(const{a:Ht,item:Ae,glow:yn}of $){const pn=Math.hypot(E.x-Ht.x,E.z-Ht.z),Si=F(Ht.id),ns=Ht.id==="ferry"||Ht.id==="signal";yn.visible=!Si&&(!ns||pn<8||Pe.strength>.45),Ae.visible=!ns||pn<8||Pe.strength>.4,Ae.material.opacity=Si?.14:.48+Math.sin(J*2.4)*.2,yn.rotation.y=J*1.15,yn.position.y=Zn(Ht.x,Ht.z)+1.22+Math.sin(J*2.1)*.12,pn<Le&&(De=Ht,Le=pn)}for(const Ht of[An,...Wr]){const Ae=Math.hypot(E.x-Ht.x,E.z-Ht.z);Ae<Le&&Ae<(Ht===An?2.55:1.95)&&(De=Ht===An?An:{...Ht,id:"gate",name:"Перейти через разлом",place:Ht},Le=Ae)}if(G=De,rt("use").hidden=!G||!N,rt("touchUse").classList.toggle("is-ready",!!(G&&N)),G&&N){M(rt("use").lastElementChild,G.name),ot.set(G.x,Zn(G.x,G.z)+1.7,G.z).project(o);const Ht=innerWidth*(ot.x+1)/2,Ae=innerHeight*(1-ot.y)/2;rt("target").hidden=ot.z>1||Ht<74||Ht>innerWidth-74||Ae<95||Ae>innerHeight-65,rt("target").style.left=Ht+"px",rt("target").style.top=Ae+"px",M(rt("target"),G.name)}else rt("target").hidden=!0;const Mi=mg(E.x,E.z);if(y&&I!==Mi){I=Mi,M(rt("district"),Mi);const Ht=rt("districtLabel");Ht.getAnimations().forEach(Ae=>Ae.cancel()),matchMedia("(prefers-reduced-motion: reduce)").matches||Ht.animate([{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.76},{opacity:0}],{duration:2700,fill:"both"})}const Wn=["С","СЗ","З","ЮЗ","Ю","ЮВ","В","СВ"];M(rt("bearing"),Wn[(Math.round(O/(Math.PI/4))%8+8)%8]),b&&(rt("mapPlayer").setAttribute("cx",jt(E.x)),rt("mapPlayer").setAttribute("cy",Se(E.z))),ut-=U,ut<=0&&rt("feedback").textContent&&(rt("feedback").textContent=""),t&&J>.05?t.render():i.render(s,o),T-In>1e3?(In&&fn<(n?16:20)&&r>(n?1:1.25)&&(r=Math.max(n?1:1.25,r-.15),i.setPixelRatio(r),t?.setPixelRatio(r),R()),In=T,fn=0):fn++,requestAnimationFrame(P)}const q="Семь лет назад на этом перроне пропала твоя сестра. Сегодня она машет тебе из окна седьмого вагона.";if(rt("teletype").textContent=q,!matchMedia("(prefers-reduced-motion: reduce)").matches){rt("teletype").textContent="";let T=0;const U=()=>{T<=q.length&&(rt("teletype").textContent=q.slice(0,T++),setTimeout(U,12))};U()}K(),Rt(),document.getElementById("start").disabled=!1,fr(92,"Прогрев ламп"),fr(100,"Эфир открыт"),requestAnimationFrame(T=>{P(T),nu()})}export{Ag as boot};
