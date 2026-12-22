import {trainOutside} from '../src/coach.js';
import {gates,entrance} from '../src/rail.js';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {frontier, views} from '../src/frontier.js';
import {makePost,postState,sendPostSignal,insidePost} from '../src/post.js';
import {platform} from '../src/platform.js';
import {details} from '../src/detail.js';
import {models,riverX} from '../src/land.js';
import {createPlaces,places,floor,isWalkable} from '../src/places.js';

global.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
const scene=new T.Scene(),m=models(scene,{brick:null,concrete:null});
createPlaces(scene,m);details(scene,m);platform(scene,m);frontier(scene,m);makePost(scene,m);trainOutside(scene,m);
const ok=(x,z)=>isWalkable(x,z,m.solids);

test('water blocks the player except on the continuous bridge deck',()=>{
 const x=riverX(-20);
 for(let a=x-9;a<x+9;a+=.25){assert.ok(ok(a,-20));assert.ok(floor(a,-20)>=.74)}
 assert.equal(ok(riverX(-12),-12),false);
});

test('solid station facade and relay walls reject movement; the actual doorway admits',()=>{
 assert.equal(ok(-12,23),false);
 assert.equal(ok(-1.68,-61.63),false);
 assert.equal(ok(-4,-61.63),true);
 assert.equal(ok(-4,-63.5),true);
});

test('the spawn can physically reach inspection range of all eight findings without teleport',()=>{
 const seen=new Set(), queue=[[2,41]];
 const key=(x,z)=>x+','+z;
 seen.add(key(2,41));
 for(let k=0;k<queue.length;k++){
  const [x,z]=queue[k];
  for(const [a,b] of [[x+1,z],[x-1,z],[x,z+1],[x,z-1]])if(!seen.has(key(a,b))&&ok(a,b)){seen.add(key(a,b));queue.push([a,b])}
 }
 for(const target of [...places,entrance,...gates])assert.ok(queue.some(([x,z])=>Math.hypot(target.x-x,target.z-z)<2.7),target.name);
});

test('ferry shelter has a walkable open front and a solid back',()=>{
 assert.ok(ok(43,-30.7)); assert.equal(ok(43,-33.3),false); assert.ok(ok(42.12,-31.52));
});

test('inspection modes spawn on the same navigable map',()=>{
 for(const v of [...Object.values(views),...gates,entrance])assert.ok(ok(v.x,v.z),v.button);
});

test('the eastern cabin has a real walkable door, with no passage through the wall',()=>{
 assert.ok(ok(49,-50.82));assert.ok(ok(49,-53.9));assert.equal(ok(51.5,-50.83),false);assert.ok(insidePost(49,-53.9));
});

test('second signal is unlocked only after the relay and note, idempotent on reload',()=>{
 for(const choice of ['reply','record']){
  const old={x:49,z:-54,choice};
  const notYet={...old,choice:null,postNote:true};
  assert.equal(postState(notYet),'no-signal');assert.strictEqual(sendPostSignal(notYet),notYet);
  assert.equal(postState(old),'no-note');assert.strictEqual(sendPostSignal(old),old);
  const ready={...old,postNote:true},done=sendPostSignal(ready);
  assert.equal(postState(ready),'ready');assert.equal(done.choice,choice);assert.equal(done.postSignal,true);
  const restored=JSON.parse(JSON.stringify(done));assert.equal(postState(restored),'sent');assert.strictEqual(sendPostSignal(restored),restored);
 }
});
