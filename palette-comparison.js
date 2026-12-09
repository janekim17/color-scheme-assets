document.addEventListener('click',event=>{
 const button=event.target.closest('[data-pe-version]');if(!button)return;
 const figure=button.closest('[data-pe-comparison]');if(!figure)return;
 const version=button.dataset.peVersion;
 figure.querySelectorAll('[data-pe-version]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 figure.querySelectorAll('[data-pe-view]').forEach(panel=>{panel.hidden=panel.dataset.peView!==version;});
});
