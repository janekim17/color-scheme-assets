import first from './palette-editions-01.mjs';
import second from './palette-editions-11.mjs';
import third from './palette-editions-21.mjs';
import fourth from './palette-editions-31.mjs';
import {contrast} from './color-roles.mjs';
import {paletteDepth} from './palette-depth.mjs';
export const paletteEditions=Object.fromEntries(Object.entries({...first,...second,...third,...fourth}).map(([slug,data])=>[slug+'-color-palette',data]));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function paletteEdition(post){
 const edition=paletteEditions[post.slug],depth=paletteDepth[post.slug];if(!edition||!depth)throw Error('Missing individual palette edition: '+post.slug);
 const c=post.palette.map(([,hex])=>'#'+hex.toUpperCase()),addedInk=new Set();
 const ink=bg=>{const chosen=[...c].sort((a,b)=>contrast(b,bg)-contrast(a,bg))[0];if(contrast(chosen,bg)>=4.5)return chosen;const fallback=contrast('#18232A',bg)>=4.5?'#18232A':contrast('#000000',bg)>=4.5?'#000000':'#FFFFFF';addedInk.add(fallback);return fallback;};
 const s=(i,body,style='')=>{const foreground=ink(c[i]);return `<div class="pe-surface" data-pe-surface="${i}" data-pe-ink="${foreground}" style="background:${c[i]};color:${foreground};${style}">${body}</div>`;};
 const b=(i,style='')=>`<div class="pe-colour-detail" aria-hidden="true" data-pe-detail="${i}" style="background:${c[i]};${style}"></div>`;
 const t=(text,style='')=>`<strong class="pe-title" style="${style}">${text}</strong>`;
 const k=text=>`<span class="pe-kicker">${text}</span>`;
 const art=edition.art({s,b,t,k,c});
 const variables=c.map((hex,i)=>`--p${i}:${hex}`).join(';');
 return `<div class="journal-body rose-simple palette-edition" data-palette-edition="${post.slug}" data-palette-body="20261209-depth"><section id="palette-notes" class="rose-palette-notes" aria-label="About this palette"><h2>${esc(edition.heading)}</h2><p>${esc(depth.lead)}</p><div class="pe-colour-context"><h3>${esc(depth.heading)}</h3><p>${esc(depth.colour)}</p></div></section><section id="finished-example" class="rose-use-preview pe-preview"><div class="rose-use-heading"><h2>${esc(edition.title)}</h2></div><figure><div class="pe-stage"><div class="pe-design" style="${variables}" role="group" aria-label="${esc(edition.title)}">${art}</div></div><figcaption>${esc(edition.caption)}</figcaption></figure>${addedInk.size?'<p class="pe-ink-note">Additional neutral ink is used for readable wording. The five palette colours remain the colour scheme.</p>':''}<div class="pe-placement-notes"><h3>${esc(depth.reasonHeading)}</h3>${depth.reason.map(p=>`<p>${esc(p)}</p>`).join('')}</div></section><aside class="rose-learn-link">Explore colour fundamentals, perception and workflows in <a href="color-101.html">Color 101 →</a></aside></div>`;
}

