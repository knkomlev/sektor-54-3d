import {test} from 'node:test';
import assert from 'node:assert/strict';
import {railClear,room,insideTarget,cabinViews,endings,entrance} from '../src/rail.js';
import {railway,stations} from '../src/expedition.js';
import {readSave,writeSave,defaults} from '../src/save.js';
import {tuneLock} from '../src/scanner.js';

test('continuous walking from vestibule past each compartment to the controls',()=>{
 for(const p of Object.values(cabinViews))assert.ok(railClear(p.x,p.z));
 for(let z=76;z>=-81;z--)assert.ok(railClear(-1.22,z/10));
 for(const z of [4,0,-4]){
  for(let i=-12;i<=10;i++)assert.ok(railClear(i/10,z));
  assert.equal(railClear(.8,z+1),false);
  assert.equal(railClear(-.43,z-1),false);
  assert.equal(railClear(1.7,z),false);
  assert.equal(room({x:.5,z}),'Купе № '+(7-z/4));
 }
 assert.equal(insideTarget(cabinViews.cab,{}).id,'console');
 assert.equal(insideTarget(cabinViews.wagon,{}).id,'exit');
});
test('train state survives reload, old saves work and preview cannot overwrite a game',()=>{
 let data=JSON.stringify({x:4,z:38,choice:'reply'});
 const store={setItem:(_,v)=>data=v,getItem:()=>data};
 const old=readSave(store);
 assert.equal(old.choice,'reply');assert.equal(old.car,null);
 const next={...old,car:cabinViews.cab,trainEnd:'departure',tape:true};
 assert.equal(writeSave(next,true,store),false);
 assert.deepEqual(readSave(store),old);
 assert.ok(writeSave(next,false,store));
 assert.equal(readSave(store).car.z,-7.9);
 assert.equal(readSave(store).trainEnd,'departure');
 assert.equal(readSave(store).choice,'reply');
 writeSave({...next,car:{x:.8,z:1}},false,store);
 assert.equal(readSave(store).car,null);
});
for(const key of Object.keys(endings))test('collect tape and reach '+key,()=>{
 const s={...defaults,choice:'record'};
 let actions,title,location,tuning;
 const rail=railway({state:()=>s,save(){},audio:{pickup(){},horn(){}},
  entry:(k,t,b,a)=>{actions=a;title=t},travel:p=>location=p,tune:k=>tuning=k});
 const click=i=>actions[i][1]();
 const tune=(k,f)=>{assert.equal(tuning,k);assert.ok(tuneLock(f,stations[k][1],.04).locked);rail.receive(k)};
 rail.interact({id:'console'});assert.equal(title,'Пустое гнездо');
 rail.interact(insideTarget(cabinViews.coupe,s));rail.interact(insideTarget(location,s));assert.equal(s.tape,true);
 rail.interact({id:'console'});click(0);tune('lida',54);click(0);tune('duty',53.4);
 click(['exchange','departure','rescue'].indexOf(key));
 if(key==='rescue'){tune('emergency',54.2);click(0)}
 assert.equal(s.trainEnd,key);assert.equal(s.choice,'record');click(0);assert.equal(location,entrance);
});
