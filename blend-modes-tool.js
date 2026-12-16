import {overlapSVG,blendRGB,hexRGB,rgbHEX,baseBlue,topCoral} from './blend-modes-lesson.mjs';
for(const demo of document.querySelectorAll('[data-blend-demo]')){
 let mode='normal';const range=demo.querySelector('[data-blend-opacity]');
 const update=()=>{const weight=Number(range.value)/100;demo.querySelector('[data-blend-art]').innerHTML=overlapSVG(mode,weight,'interactive-blend');demo.querySelector('[data-blend-output]').textContent=range.value+'%';demo.querySelector('[data-blend-result]').textContent=mode[0].toUpperCase()+mode.slice(1)+' · overlap '+rgbHEX(blendRGB(hexRGB(baseBlue),hexRGB(topCoral),mode,weight));for(const b of demo.querySelectorAll('[data-blend-mode]'))b.setAttribute('aria-pressed',String(b.dataset.blendMode===mode));};
 for(const button of demo.querySelectorAll('[data-blend-mode]'))button.addEventListener('click',()=>{mode=button.dataset.blendMode;update();});range.addEventListener('input',update);demo.querySelector('[data-blend-reset]').addEventListener('click',()=>{mode='normal';range.value=100;update();});
}
