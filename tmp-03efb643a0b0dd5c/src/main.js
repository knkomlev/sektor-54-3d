import {setLoadProgress} from './loader.js';
setLoadProgress(6,'Шкала питания');
requestAnimationFrame(()=>{
 import('./game.js').then(({boot})=>boot()).catch(err=>{
  console.error(err);
  setLoadProgress(0,'Не удалось запустить экспедицию');
  const retry=document.createElement('button');retry.textContent='Попробовать снова';
  retry.onclick=()=>location.reload();document.querySelector('.loader-card').append(retry);
 });
});
