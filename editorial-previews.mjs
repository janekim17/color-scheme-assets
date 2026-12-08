import {foreground,luminance} from './color-roles.mjs';

const supported = new Set(['winter-tranquil','vintage-collected','vintage-tender','autumn-composed','summer-audacious','vintage-poised','winter-clear','summer-dynamic','summer-radiant','winter-electric','vintage-serene','autumn-refined','summer-sunlit','autumn-vibrant','autumn-rust','winter-blue','autumn-amber','vintage-neutral','winter-frosted'].map(s=>s+'-color-palette'));
const block=(background,body,extra='')=>`<div class="edition-sample" style="background:${background};color:${foreground(background,['#18232a','#ffffff'])};${extra}">${body}</div>`;
const band=(color,width)=>`<i style="background:${color};flex:${width||1}"></i>`;
const caption=text=>`<figcaption>${text}</figcaption>`;
const frame=(heading,intro,title,body)=>`<div class="journal-body rose-simple"><section id="palette-notes" class="rose-palette-notes" aria-label="About this palette"><h2>${heading}</h2><p>${intro}</p></section><section id="finished-example" class="rose-use-preview edition-preview"><div class="rose-use-heading"><h2>${title}</h2></div>${body}</section><aside class="rose-learn-link">Explore colour fundamentals, perception and workflows in <a href="color-101.html">Color 101 →</a></aside></div>`;

export function editorialPreview(post,notes) {
  if(!supported.has(post.slug)) return '';
  const colors=post.palette.map(([,h])=>'#'+h);
  const [a,b,c,d,e]=colors;
  let title,body;
  switch(post.slug) {
case 'winter-tranquil-color-palette':
 title='A warm cover with three cooler tabs';
 body=`<figure>${block(a,`<small>STUDIO JOURNAL</small><strong>Room to<br>pause.</strong><div class="edition-tabs">${band(b)}${band(c)}${band(d)}</div>`,`color:${e}`)}${caption('Rose carries charcoal wording. Mauve, silver and slate make three separate tabs, keeping the quieter colour changes visible.')}</figure>`;break;
case 'vintage-collected-color-palette':
 title='A bronze invitation with a sage inset';
 body=`<figure>${block(e,`<small style="color:${a}">AN INVITATION</small><strong style="color:${a}">A considered<br>gathering.</strong><div style="background:${b};padding:16px"><div class="edition-bands edition-tall">${band(c)}${band(d)}</div></div>`)}${caption('Bronze holds cream lettering. The sage inset surrounds olive and gold bands; the related middle colours stay free of small words.')}</figure>`;break;
case 'vintage-tender-color-palette':
 title='A split label with three rose layers';
 body=`<figure><div class="edition-ticket">${block(e,`<small>STUDIO COLLECTION</small><strong>Something<br>gentle.</strong>`,`color:${a}`)}<div style="background:${b};padding:18px"><div style="width:100%;display:grid;gap:9px"><div style="height:58px;background:${c}"></div><div style="height:58px;background:${d}"></div></div></div></div>${caption('Porcelain wording sits on cocoa. Blush frames two rose panels, so each step in the pink range has its own area.')}</figure>`;break;
    case 'autumn-composed-color-palette':
      title='An ivory note inside a copper edge';
      body=`<figure>${block(a,`<div style="height:12px;background:${b};margin-bottom:22px"></div><small>A LITTLE CORRESPONDENCE</small><strong style="color:${e}">With warm<br>regards.</strong><div style="background:${c};height:54px;margin-top:22px"></div>`,`color:${e};border:6px solid ${d}`)}${caption('Ivory holds umber lettering. Copper makes the outer edge, linen marks the top and taupe fills the lower panel. The three middle tones have space to read as separate surfaces.')}</figure>`;
      break;
    case 'summer-audacious-color-palette':
      title='A lime cover with a violet spine';
      body=`<figure>${block(b,`<div class="edition-cover"><div style="background:${d};border-right:4px solid ${a}"></div><div><small>STUDIO EDITION</small><strong>Make<br>an entrance.</strong><div style="height:34px;background:${c};border-bottom:4px solid ${a}"></div></div></div>`,`color:${e}`)}${caption('Charcoal words sit on lime. A mist divider separates the violet spine, and a chartreuse block closes the lower edge. All five colours keep their own visible area.')}</figure>`;
      break;
    case 'vintage-poised-color-palette':
      title='A dark olive label with a blush margin';
      body=`<figure><div class="edition-ticket">${block(e,`<small>STUDIO COLLECTION</small><strong>Softly<br>grounded.</strong>`,`color:${b}`)}<div style="background:${b};padding:22px"><div class="edition-bands edition-tall">${band(a)}${band(c)}${band(d)}</div></div></div>${caption('Deep olive holds blush lettering. The blush side panel contains silver, muted rose and warm olive strips, so every colour remains visible.')}</figure>`;
      break;
    case 'winter-clear-color-palette':
      title='Three blue steps on a pale card';
      body=`<figure>${block(a,`<small>STUDIO NOTES</small><strong>Clear<br>thinking.</strong><div class="edition-bands edition-tall">${band(b,3)}${band(c,2)}${band(d,1)}</div>`,`color:${e};border-top:6px solid ${e}`)}${caption('Cobalt carries the title and top edge on ice. Sky, azure and royal blue form three bands, with the lighter band taking the most space.')}</figure>`;
      break;
    case 'summer-dynamic-color-palette':
      title='A compact editorial cover';
      body=`<figure>${block(a,`<div class="edition-cover"><div style="background:${c}"></div><div><small>STUDIO JOURNAL</small><strong>Clear<br>direction.</strong><div class="edition-bands">${band(b,2)}${band(d,1)}</div></div></div>`,`color:${e}`)}${caption('Blue holds the open field. Red marks its edge. Copper and gray share the lower strip, with espresso for the title.')}</figure>`;
      break;
    case 'summer-radiant-color-palette':
      title='A bright timetable on navy';
      body=`<figure>${block(e,`<small style="color:${a}">STUDIO OPEN DAY</small><strong style="color:${a}">An open<br>afternoon.</strong><div class="edition-rule" style="background:${c}"></div><p style="color:${c}">Join us at the studio</p><div class="edition-bands">${band(b,1)}${band(d,2)}</div>`)}${caption('Navy creates the field, yellow carries the title, and cyan makes the rule. Gold and clear blue finish the lower edge.')}</figure>`;
      break;
    case 'winter-electric-color-palette':
      title='Vivid shapes with room for the title';
      body=`<figure>${block(e,`<small style="color:${a}">STUDIO EDITION</small><strong style="color:${a}">After<br>hours.</strong><div class="edition-circles" aria-hidden="true"><i style="background:${b}"></i><i style="background:${d}"></i><b style="background:${c}"></b></div>`)}${caption('Black holds the composition. Blush carries the wording, with violet, green and mauve kept as separate graphic shapes.')}</figure>`;
      break;
    case 'vintage-serene-color-palette':
      title='A small piece of stationery';
      body=`<figure>${block(a,`<div class="edition-note" style="background:${b};color:${e};border-bottom:4px solid ${d}"><small>A NOTE FOR YOU</small><strong>Stay<br>awhile.</strong></div><div class="edition-bands">${band(c,1)}${band(a,1)}</div>`)}${caption('Rose becomes the card face. Evergreen carries the lettering, teal defines its lower edge, and silver and blue divide the margin.')}</figure>`;
      break;
    case 'autumn-refined-color-palette':
      title='One label, three quiet surfaces';
      body=`<figure>${block(a,`<small>THE STUDIO COLLECTION</small><strong style="color:${e}">Considered<br>essentials.</strong><div class="edition-bands edition-tall">${band(b)}${band(c)}</div><div class="edition-rule" style="background:${d};height:14px;margin-bottom:0"></div>`,`color:${e}`)}${caption('Ecru carries black lettering. Warm gray and sage make the lower blocks, with burgundy forming an uninterrupted band.')}</figure>`;
      break;
    case 'summer-sunlit-color-palette':
      title='A warm invitation with a teal frame';
      body=`<figure>${block(a,`<small style="color:#18232a">YOU ARE INVITED</small><strong style="color:${e}">A little<br>gathering.</strong><div class="edition-arches" aria-hidden="true"><i style="background:${b}"></i><i style="background:${d}"></i><i style="background:${c}"></i></div>`,`color:${e};border:9px solid ${e}`)}${caption('Apricot holds a deep teal title and matching frame. Dark ink carries the small label. Orange, soft teal and terracotta stay together in the three curved details.')}</figure>`;
      break;
    case 'autumn-vibrant-color-palette':
      title='A ticket with a violet second panel';
      body=`<figure><div class="edition-ticket">${block(a,`<small>STUDIO EXHIBITION</small><strong>New<br>perspectives.</strong>`,`color:${e}`)}<div style="background:${d};padding:22px"><div class="edition-bands edition-tall">${band(c)}${band(b)}</div></div></div>${caption('Citron carries olive wording. The deep violet panel holds two plain colour bands, one soft violet and one muted gold.')}</figure>`;
      break;
    case 'autumn-rust-color-palette':
      title='Warm neutrals on a small package label';
      body=`<figure>${block(a,`<div class="edition-cover"><div style="background:${d}"></div><div><small>STUDIO COLLECTION</small><strong>Quietly<br>made.</strong><div class="edition-bands">${band(b)}${band(c)}</div></div></div>`,`color:${e}`)}${caption('Stone and umber keep the wording distinct. Putty and taupe form the lower bands, while rust gives the label one saturated edge.')}</figure>`;
      break;
    default: {
      const sorted=colors.toSorted((x,y)=>luminance(x)-luminance(y));
      const [dark,...rest]=sorted;
      const light=rest.at(-1),middle=rest.slice(0,-1);
      if(post.slug==='winter-blue-color-palette') {
        title='The same middle colours on light and dark';
        body=`<div class="edition-pair">${[light,dark].map((bg,i)=>`<figure>${block(bg,`<strong>Winter<br>notes.</strong><div class="edition-bands edition-tall">${middle.map(x=>band(x)).join('')}</div>`,`color:${i?light:dark}`)}${caption(i?'The darkest shade expands around the same three middle colours.':'The lightest shade leaves an open edge around the middle colours.')}</figure>`).join('')}</div>`;
      } else if(post.slug==='autumn-amber-color-palette') {
        title='A clear title above three colour tabs';
        body=`<figure>${block(light,`<small>READING ROOM</small><strong>Collected<br>stories.</strong><div class="edition-tabs">${middle.map(x=>band(x)).join('')}</div>`,`color:${dark};border-bottom:8px solid ${dark}`)}${caption('The lightest and darkest palette colours carry the reading. The three middle shades remain visible as unlabelled tabs.')}</figure>`;
      } else if(post.slug==='vintage-neutral-color-palette') {
        title='Let space separate the quieter colours';
        body=`<figure>${block(light,`<small>STUDIO INDEX</small><strong>Everyday<br>observations.</strong><div class="edition-grid">${middle.map(x=>band(x)).join('')}</div>`,`color:${dark}`)}${caption('The three middle colours keep their own spaces in the lower grid. A light field and dark lettering give the quieter blocks a readable frame.')}</figure>`;
      } else {
        title='A pale card with a layered edge';
        body=`<figure>${block(light,`<small>A WINTER NOTE</small><strong>A quieter<br>moment.</strong><div class="edition-bands">${middle.map((x,i)=>band(x,i+1)).join('')}</div>`,`color:${dark};border:8px solid ${dark}`)}${caption('The darkest shade frames the lightest field and carries the wording. The remaining colours form a layered lower margin.')}</figure>`;
      }
    }
  }
  return frame(notes[0],notes[1],title,body);
}

