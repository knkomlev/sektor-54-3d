const fill=()=>document.getElementById('loadFill');
const label=()=>document.getElementById('loadLabel');
const root=()=>document.getElementById('loader');

export function setLoadProgress(value, text){
 const pct=Math.max(0,Math.min(100,Math.round(value)));
 if(fill())fill().style.width=pct+'%';
 const needle=document.getElementById('loadNeedle');
 if(needle)needle.style.transform=`rotate(${-62+pct*1.18}deg)`;
 if(label()&&text)label().textContent=text;
 const meter=document.getElementById('loadMeter');
 if(meter)meter.setAttribute('aria-valuenow',String(pct));
}

export function hideLoader(){
 const node=root();
 if(!node)return;
 node.classList.add('is-done');
 setTimeout(()=>node.remove(),420);
}

export function nextFrame(){
 return new Promise(resolve=>requestAnimationFrame(()=>resolve()));
}
