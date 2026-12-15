import {mixRGB,mixHex} from './linear-rgb-lesson.mjs';
for(const demo of document.querySelectorAll('[data-linear-demo]')){
 const range=demo.querySelector('[data-linear-weight]');
 const update=()=>{const w=Number(range.value);demo.querySelector('[data-linear-output]').textContent=w+'%';for(const space of ['srgb','srgb-linear']){const colour=mixHex(mixRGB([0,0,0],[255,255,255],w,space==='srgb-linear')),svg=demo.querySelector(`[data-linear-preview="${space}"] svg`),circle=svg.querySelector('circle');circle.setAttribute('fill',colour);circle.style.fill=`color-mix(in ${space}, black ${100-w}%, white ${w}%)`;svg.setAttribute('aria-label','A flat circular colour sample: '+colour);demo.querySelector(`[data-linear-code="${space}"]`).textContent=colour;}};
 range.addEventListener('input',update);demo.querySelector('[data-linear-reset]').addEventListener('click',()=>{range.value=50;update();});
}
