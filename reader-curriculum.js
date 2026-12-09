for(const c of document.querySelectorAll('[data-ra-range],[data-ra-choice]')){
 const key=c.dataset.raRange||c.dataset.raChoice,scope=c.closest('[data-ra-demo]');
 if(!scope)continue;
 const update=()=>{const value=c.dataset.value??c.value;scope.style.setProperty('--'+key,value+(c.dataset.unit||''));const out=scope.querySelector(`[data-ra-output="${key}"]`);if(out)out.textContent=value+(c.dataset.unit||'');if(c.dataset.raChoice)for(const b of scope.querySelectorAll(`[data-ra-choice="${key}"]`))b.setAttribute('aria-pressed',String(b===c));};
 c.addEventListener(c.dataset.raChoice?'click':'input',update);
}
