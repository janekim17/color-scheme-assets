export function parseHex(value){const h=String(value).trim().replace(/^#/,'');return /^[\da-f]{6}$/i.test(h)?'#'+h.toUpperCase():null;}
export function readPalette(value){const a=String(value||'').split('-').map(parseHex);return a.length===5&&a.every(Boolean)?a:null;}
export const paletteQuery=colors=>colors.map(h=>parseHex(h).slice(1)).join('-');
function hsl(hex){let [r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255),hi=Math.max(r,g,b),lo=Math.min(r,g,b),d=hi-lo,l=(hi+lo)/2;let h=0;if(d)h=hi===r?((g-b)/d)%6:hi===g?(b-r)/d+2:(r-g)/d+4;return [((h*60)%360+360)%360,d?d/(1-Math.abs(2*l-1)):0,l];}
function fromHsl(h,s,l){h=((h%360)+360)%360;const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;const v=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return '#'+v.map(n=>Math.round((n+m)*255).toString(16).padStart(2,'0')).join('').toUpperCase();}
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const distance=(a,b)=>Math.hypot(...[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)-parseInt(b.slice(i,i+2),16)));
export function generatePalette({base,colors=[],locked=[true,false,false,false,false],mode='balanced',random=Math.random}){
 base=parseHex(base);if(!base)throw Error('Enter a six-digit HEX color.');
 const [h,s,l]=hsl(base),turn=random()<.5?-1:1,plans={balanced:[0,28*turn,160*turn,185*turn,-22*turn],nearby:[0,22*turn,43*turn,-25*turn,-44*turn],single:[0,0,0,0,0]};
 const plan=plans[mode]||plans.balanced,out=Array(5),kept=colors.map(parseHex);
 for(let i=0;i<5;i++)if(locked[i]&&kept[i])out[i]=kept[i];
 // Keep locked values exact. Every unlocked slot is rebuilt, including the former base slot.
 for(let i=0;i<5;i++)if(!out[i]){let candidate;for(let tries=0;tries<30;tries++){
   const levels=[clamp(l,.27,.7),.89,.64,.42,.22],level=levels[i]+(random()-.5)*.11;
   const saturation=clamp((s<.06?.08:s)*([1,.35,.72,.85,.55][i])+(random()-.5)*.1,.025,.86);
   candidate=fromHsl(h+plan[i]+(mode==='single'?0:(random()-.5)*14),saturation,clamp(level,.12,.94));
   if(out.every(v=>!v||distance(v,candidate)>28)&&(!kept[i]||distance(kept[i],candidate)>10))break;
 }out[i]=candidate;}return out;
}
