for(const control of document.querySelectorAll('[data-v-range],[data-v-choice]')){
 const key=control.dataset.vRange||control.dataset.vChoice;
 const scope=control.closest('[class$="-demo"]')||control.closest('.vc-chapter');
 const update=()=>{
  const value=control.dataset.value??control.value;
  scope.style.setProperty('--'+key,value+(control.dataset.unit||''));
  const output=scope.querySelector(`[data-v-output="${key}"]`);if(output)output.textContent=value+(control.dataset.unit||'');
  if(control.dataset.vChoice)for(const button of scope.querySelectorAll(`[data-v-choice="${key}"]`))button.setAttribute('aria-pressed',String(button===control));
 };
 control.addEventListener(control.dataset.vChoice?'click':'input',update);
}
