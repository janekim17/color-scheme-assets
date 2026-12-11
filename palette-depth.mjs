import {confidentDepth} from './dec11-palette.mjs';
import {joyfulDepth} from './dec10-palette.mjs';
import a from './palette-depth-01.mjs';
import b from './palette-depth-11.mjs';
import c from './palette-depth-21.mjs';
import d from './palette-depth-31.mjs';
import {paletteLeads} from './palette-leads.mjs';
import {plainPaletteText as plain} from './palette-plain-language.mjs';
export const paletteDepth=Object.fromEntries(Object.entries({...a,...b,...c,...d,'summer-joyful':joyfulDepth,'winter-confident':confidentDepth}).map(([slug,body])=>{const lead=paletteLeads[slug]||body.lead;if(!lead)throw Error('Missing lead '+slug);return [slug+'-color-palette',{heading:plain(body.heading),colour:plain(body.colour),reasonHeading:plain(body.reasonHeading),reason:body.reason.map(p=>plain(p.split(/(?<=[.!?])\s+/).filter(sentence=>!/\bwould\b/.test(sentence)).join(' '))),lead:plain(lead)}]}));
