import {hslRGB,hsvRGB,rgbHex} from './hsl-hsv-lesson.mjs';
for(const demo of document.querySelectorAll('[data-model-level-demo]')){
 const range=demo.querySelector('[data-model-level]');
 const update=()=>{const n=Number(range.value);demo.querySelector('[data-model-output]').textContent=n+'%';for(const model of ['hsl','hsv']){const color=rgbHex((model==='hsl'?hslRGB:hsvRGB)(210,100,n));const svg=demo.querySelector(`[data-model-preview="${model}"] svg`);for(const e of svg.querySelectorAll('[fill]'))if(/^#[0-9a-f]{6}$/i.test(e.getAttribute('fill'))&&!['#f8f6f0'].includes(e.getAttribute('fill')))e.setAttribute('fill',color);svg.querySelector('ellipse[stroke]').setAttribute('stroke',color);svg.setAttribute('aria-label','The same illustrated mug with body colour '+color);demo.querySelector(`[data-model-label="${model}"]`).textContent=`${model.toUpperCase()} · H 210° · S 100% · ${model==='hsl'?'L':'V'} ${n}%`;demo.querySelector(`[data-model-code="${model}"]`).textContent=color;}};
 range.addEventListener('input',update);demo.querySelector('[data-model-reset]').addEventListener('click',()=>{range.value=50;update();});
}
