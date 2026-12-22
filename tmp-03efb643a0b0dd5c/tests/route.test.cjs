const {readFileSync}=require('node:fs');
const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const source=readFileSync('public/game.js','utf8');
class Element {
 constructor(){this.style={};this.children=[];this.classList={toggle(){}}}
 setAttribute(){}
 focus(){}
 getBoundingClientRect(){return {top:10}}
 replaceChildren(...v){this.children=v}
 append(...v){this.children.push(...v)}
 addEventListener(_,fn){this.onclick=fn}
}
function boot(storage=new Map()){
 const elements=new Map();const get=id=>{if(!elements.has(id))elements.set(id,new Element);return elements.get(id)};
 vm.runInNewContext(source,{setTimeout,clearTimeout,document:{getElementById:get,createElement:()=>new Element,createElementNS:()=>new Element,addEventListener(){}},Image:class{},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},innerWidth:1000,confirm:()=>true});
 return {storage,get,act(label){const b=get('actions').children.find(e=>e.textContent===label);assert.ok(b,label);b.onclick()},heading:()=>get('heading').textContent};
}
function tuned(t){
 t.act('Осмотреть локацию');t.act('Взять батарею из чемодана');t.act('Свернуть к платформе');t.act('Прочитать журнал смены');t.act('Идти к ретранслятору');t.act('Настроить канал 21');assert.match(t.get('report').textContent,/Только шум/);t.act('Настроить канал 54');t.act('Идти в Кемерово');
}
test('полный маршрут с подсказкой и восстановлением',()=>{
 const t=boot();t.get('trail').children[3].onclick();assert.match(t.get('report').textContent,/нет прямого/);t.get('trail').children[0].onclick();tuned(t);const reloaded=boot(t.storage);assert.equal(reloaded.heading(),'Кемерово');reloaded.act('Ответить на вызов');assert.equal(reloaded.heading(),'Голос вернулся');assert.equal(boot(t.storage).heading(),'Голос вернулся');
});
test('тихая развязка и сброс',()=>{const t=boot();tuned(t);t.act('Оставить запись, не отвечая');assert.equal(t.heading(),'Тихая смена');t.get('reset').onclick();assert.equal(t.heading(),'Новокузнецк');assert.match(t.get('finds').textContent,/^0/);});
test('короткий маршрут без предметов',()=>{const t=boot();t.act('Осмотреть локацию');t.act('Идти к ретранслятору');t.act('Настроить канал 54');assert.match(t.get('report').textContent,/Нужна батарея/);t.act('Идти в Кемерово');t.act('Оставить свой маршрут');assert.equal(t.heading(),'Последняя отметка');});
