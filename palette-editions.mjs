import {exuberantEdition} from './exuberant-palette.mjs';
import {livelyEdition} from './lively-palette.mjs';
import {electricEdition} from './electric-palette.mjs';
import {cheerfulEdition} from './cheerful-palette.mjs';
import {weekendPalettes} from './weekend-palettes.mjs';
import {roseSageEdition} from './rose-sage-palette.mjs';
import {expressiveEdition} from './expressive-palette.mjs';
import {breezyEdition} from './breezy-palette.mjs';
import {assuredEdition} from './assured-palette.mjs';
import {buoyantEdition} from './dec15-palette.mjs';
import {luminousEdition} from './dec14-palette.mjs';
import {confidentEdition} from './dec11-palette.mjs';
import {joyfulEdition} from './dec10-palette.mjs';
import first from './palette-editions-01.mjs';
import second from './palette-editions-11.mjs';
import third from './palette-editions-21.mjs';
import fourth from './palette-editions-31.mjs';
import {contrast} from './color-roles.mjs';
import {paletteComparisons} from './palette-comparisons.mjs?v=20261231-palette';
import {plainPaletteText as plain} from './palette-plain-language.mjs';
import {paletteDepth} from './palette-depth.mjs?v=20261231-palette';
import {paletteEvidence} from './palette-evidence.mjs';
import {paletteEditorialReview} from './palette-editorial-review.mjs';
export const paletteEditions=Object.fromEntries(Object.entries({...first,'summer-exuberant':exuberantEdition,'autumn-lively':livelyEdition,'summer-electric':electricEdition,'spring-cheerful':cheerfulEdition,...second,...third,...fourth,'summer-joyful':joyfulEdition,'winter-confident':confidentEdition,'winter-luminous':luminousEdition,'summer-buoyant':buoyantEdition,'winter-assured':assuredEdition,'vintage-spirited':weekendPalettes['vintage-spirited'].edition,'summer-intense':weekendPalettes['summer-intense'].edition,'vintage-grounded':weekendPalettes['vintage-grounded'].edition,'spring-composed':roseSageEdition,'summer-expressive':expressiveEdition,'summer-breezy':breezyEdition}).map(([slug,data])=>[slug+'-color-palette',{...data,heading:plain(data.heading),intro:plain(data.intro),caption:plain(data.caption)}]));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function paletteArtwork(post,version='original'){
 const edition=paletteEditions[post.slug],choice=paletteComparisons[post.slug];
 if(!edition||!choice)throw Error('Missing comparison '+post.slug);
 const indices=[0,1,2,3,4];if(version==='variation'&&choice.swap){const [a,b]=choice.swap;[indices[a],indices[b]]=[indices[b],indices[a]];}
 const original=post.palette.map(([,hex])=>'#'+hex.toUpperCase()),c=indices.map(i=>original[i]),addedInk=new Set();
 const ink=bg=>{const chosen=[...original].sort((a,b)=>contrast(b,bg)-contrast(a,bg))[0];if(contrast(chosen,bg)>=4.5)return chosen;const fallback=contrast('#18232A',bg)>=4.5?'#18232A':contrast('#000000',bg)>=4.5?'#000000':'#FFFFFF';addedInk.add(fallback);return fallback;};
 const s=(i,body,style='')=>{const foreground=ink(c[i]);return `<div class="pe-surface" data-pe-surface="${indices[i]}" data-pe-ink="${foreground}" style="background:${c[i]};color:${foreground};${style}">${body}</div>`;};
 const b=(i,style='')=>`<div class="pe-colour-detail" aria-hidden="true" data-pe-detail="${indices[i]}" style="background:${c[i]};${style}"></div>`;
 const t=(text,style='')=>`<strong class="pe-title" style="${style}">${text}</strong>`;
 const k=text=>`<span class="pe-kicker">${text}</span>`;
 let art=edition.art({s,b,t,k,c});
 if(version==='variation')for(const [before,after]of choice.replace||[]){if(!art.includes(before))throw Error('Comparison edit missing '+post.slug+': '+before);art=art.replace(before,after);}
 const variables=c.map((hex,i)=>`--p${i}:${hex}`).join(';');
 return {art,variables,addedInk:[...addedInk],indices};
}
export function paletteEdition(post){
 const edition=paletteEditions[post.slug],depth=paletteDepth[post.slug],choice=paletteComparisons[post.slug];
 if(!edition||!depth||!choice)throw Error('Missing individual palette article '+post.slug);
 const original=paletteArtwork(post),variation=paletteArtwork(post,'variation');
 const review=paletteEditorialReview[post.slug.replace(/-color-palette$/,'')];
 if(!review||review.paragraphs.length!==2)throw Error('Missing individual editorial review '+post.slug);
 const editorial=`<div class="pe-editorial-depth"><h3>${esc(review.heading)}</h3>${review.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}</div>`;
 const stage=(drawing,version)=>`<div data-pe-view="${version}"${version==='variation'?' hidden':''}><div class="pe-stage"><div class="pe-design" style="${drawing.variables}" role="group" aria-label="${esc(edition.title+' — '+choice[version==='original'?'original':'variation'])}">${drawing.art}</div></div></div>`;
 const controls=`<div class="pe-compare-toolbar"><span>Compare the example</span><div role="group" aria-label="Choose an example version"><button type="button" data-pe-version="original" aria-pressed="true">${esc(choice.original)}</button><button type="button" data-pe-version="variation" aria-pressed="false">${esc(choice.variation)}</button></div></div>`;
 const comparison=`<figure class="pe-comparison" data-pe-comparison="${post.slug}">${controls}${stage(original,'original')}${stage(variation,'variation')}<figcaption aria-live="polite" aria-atomic="true"><span data-pe-view="original">${esc(edition.caption)}</span><span data-pe-view="variation" hidden>${esc(choice.note)}</span></figcaption><p class="pe-compare-help">Same five colours. Switch the example to compare the arrangement.</p></figure>`;
 const lead=depth.lead.replace(/^.*?[.!?]\s+/,'');
 return `<div class="journal-body rose-simple palette-edition" data-palette-edition="${post.slug}" data-palette-body="20261229-editorial"><section id="palette-notes" class="rose-palette-notes" aria-label="About this palette"><h2>${esc(edition.heading)}</h2><p>${esc(lead||depth.lead)}</p><div class="pe-colour-context"><h3>${esc(depth.heading)}</h3><p>${esc(depth.colour)}</p></div></section><section id="finished-example" class="rose-use-preview pe-preview"><div class="rose-use-heading"><h2>${esc(edition.title)}</h2></div>${comparison}${original.addedInk.length||variation.addedInk.length?'<p class="pe-ink-note">Additional neutral ink is used for readable wording. The five palette colours remain the colour scheme.</p>':''}<div class="pe-placement-notes"><p class="pe-original-label">About the original version</p><h3>${esc(depth.reasonHeading)}</h3>${depth.reason.map(p=>`<p>${esc(p)}</p>`).join('')}</div>${editorial}${readingEvidence(post)}</section><aside class="rose-learn-link">Explore colour fundamentals, perception and workflows in <a href="color-101.html">Color 101 →</a></aside></div>`;
}

export function readingEvidence(post){
 const key=post.slug.replace(/-color-palette$/,''),entry=paletteEvidence[key];if(!entry)throw Error('Missing evidence '+key);
 const [first,bg,second,heading,copy]=entry;
 const ratios=post.palette.flatMap((a,i)=>post.palette.slice(i+1).map(b=>contrast('#'+a[1],'#'+b[1]))),highest=Math.max(...ratios);
 const specimen=i=>{const [name,hex]=post.palette[i],[backName,backHex]=post.palette[bg],ratio=contrast('#'+hex,'#'+backHex);return `<figure class="pe-reading-pair"><div class="pe-reading-sample" aria-hidden="true" style="background:#${backHex};color:#${hex}"><strong>Aa</strong><span>A small reading note</span></div><figcaption><span>${esc(name)} on ${esc(backName)}</span><code>#${hex} / #${backHex}</code><span>Text contrast ${ratio.toFixed(2)}:1 · ${ratio>=4.5?'Meets':'Below'} 4.5:1</span></figcaption></figure>`;};
 const additional=highest<4.5?`<p>Across all ten distinct pairs within these five colours, the highest text contrast is ${highest.toFixed(2)}:1, below 4.5:1. The example therefore uses an additional neutral ink for small wording. For comparison, #18232A on ${esc(post.palette[bg][0])} gives ${contrast('#18232A','#'+post.palette[bg][1]).toFixed(2)}:1.</p><figure class="pe-reading-pair pe-additional-ink"><div class="pe-reading-sample" aria-hidden="true" style="background:#${post.palette[bg][1]};color:#18232A"><strong>Aa</strong><span>A small reading note</span></div><figcaption>Additional neutral ink #18232A · not one of the five swatches</figcaption></figure>`:'';
 return `<details class="pe-evidence"><summary>Check two reading pairs</summary><h3>${esc(heading)}</h3><p>${esc(copy)}</p><div class="pe-reading-grid">${specimen(first)}${specimen(second)}</div>${additional}<p class="pe-evidence-method">Solid sRGB pairs only. Normal text AA: 4.5:1. <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html">How text contrast is assessed</a>.</p></details>`;
}
