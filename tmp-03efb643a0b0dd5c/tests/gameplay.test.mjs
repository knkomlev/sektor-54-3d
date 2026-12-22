import {test} from 'node:test';
import assert from 'node:assert/strict';
import {scanSignal,tuneLock} from '../src/scanner.js';
import {defaults,hasProgress,readSave,writeSave,KEY} from '../src/save.js';
import {zoneAt,surfaceAt,districtName} from '../src/atmosphere.js';
import {views} from '../src/frontier.js';

test('scanner grows stronger and points toward a nearby finding',()=>{
 const far=scanSignal(0,40,0,[{id:'battery',x:-6,z:27}]);
 const near=scanSignal(-6,28.2,0,[{id:'battery',x:-6,z:27}]);
 assert.ok(near.strength>far.strength);
 assert.ok(near.strength>.7);
 assert.ok(Math.abs(near.bearing)<.4);
});

test('radio lock accepts 54.0 MHz and rejects distant noise',()=>{
 assert.equal(tuneLock(54).locked,true);
 assert.equal(tuneLock(53.95).locked,true);
 assert.equal(tuneLock(52.4).locked,false);
 assert.ok(tuneLock(54).clarity>tuneLock(52.4).clarity);
});

test('preview writes never touch the main save',()=>{
 const store=new Map();
 const storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};
 writeSave({...defaults,x:9,z:9,battery:true},false,storage);
 assert.equal(JSON.parse(store.get(KEY)).battery,true);
 writeSave({...defaults,x:views.platform.x,z:views.platform.z},true,storage);
 assert.equal(JSON.parse(store.get(KEY)).x,9);
 const restored=readSave(storage);
 assert.equal(restored.battery,true);
 assert.equal(hasProgress(defaults),false);
 assert.equal(hasProgress(restored),true);
});

test('zones and surfaces follow the walking route',()=>{
 assert.equal(zoneAt(1.9,40.6),'platform');
 assert.equal(zoneAt(4.7,-3.8),'forest');
 assert.equal(zoneAt(24,-20),'river');
 assert.equal(zoneAt(48,-40.7),'post');
 assert.equal(surfaceAt(-2,28),'platform');
 assert.equal(surfaceAt(34,-20),'bridge');
 assert.match(districtName(1.9,40.6),/НОВОКУЗНЕЦК/);
});
