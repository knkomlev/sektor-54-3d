import {railClear,endings} from './rail.js';
import {clamp} from './land.js';

export const KEY='sector54-world-02';
export const defaults={x:1.9,z:40.6,battery:false,log:false,look:false,signal:false,ferry:false,tuned:false,choice:null,postNote:false,postSignal:false,car:null,tape:false,trainEnd:null};

export function readSave(storage=globalThis.localStorage){
 try{
  const d=JSON.parse(storage.getItem(KEY));
  if(!d||!Number.isFinite(d.x)||!Number.isFinite(d.z))return {...defaults};
  const car=d.car&&railClear(d.car.x,d.car.z)?{x:d.car.x,z:d.car.z,yaw:Number.isFinite(d.car.yaw)?d.car.yaw:0}:null;
  return {...defaults,...d,car,tape:d.tape===true,trainEnd:Object.hasOwn(endings,d.trainEnd)?d.trainEnd:null,x:clamp(d.x,-60,57),z:clamp(d.z,-81,55)};
 }catch{
  return {...defaults};
 }
}

export function writeSave(state,preview,storage=globalThis.localStorage){
 if(preview)return false;
 try{storage.setItem(KEY,JSON.stringify(state));return true}catch{return false}
}

export function hasProgress(state){
 return state.x!==defaults.x||state.z!==defaults.z||state.battery||state.choice||state.postSignal||!!state.car||!!state.tape||!!state.trainEnd;
}
