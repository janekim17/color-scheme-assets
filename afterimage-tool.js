for(const demo of document.querySelectorAll('[data-afterimage-demo]')){
 const disk=demo.querySelector('.afterimage-disk'),status=demo.querySelector('[data-afterimage-status]'),count=demo.querySelector('[data-afterimage-count]'),start=demo.querySelector('[data-afterimage-start]');let interval=null,deadline=0;
 const blank=()=>{clearInterval(interval);interval=null;disk.hidden=true;start.disabled=false;count.textContent='';status.textContent='Blank phase. The field is white; no coloured ghost has been drawn.';};
 start.addEventListener('click',()=>{clearInterval(interval);disk.hidden=false;start.disabled=true;deadline=Date.now()+20000;status.textContent='Colour phase. Look comfortably near the cross; the disk will be removed once.';const tick=()=>{const remaining=Math.ceil((deadline-Date.now())/1000);if(remaining<=0)blank();else count.textContent=remaining+' seconds until the blank field';};tick();interval=setInterval(tick,250);});
 demo.querySelector('[data-afterimage-blank]').addEventListener('click',blank);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&interval)blank();});
}
