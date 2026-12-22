import {setLoadProgress} from './loader.js';

setLoadProgress(6,'Шкала питания');
requestAnimationFrame(()=>{
 import('./game.js').then(({boot})=>boot());
});
