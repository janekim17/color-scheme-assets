import {paletteEvidence} from './palette-evidence.mjs';
import {paletteEdition,paletteEditions} from './palette-editions.mjs?v=20261229-editorial';
import {paletteComparisons} from './palette-comparisons.mjs?v=20261229-editorial';
import {paletteDepth} from './palette-depth.mjs?v=20261229-editorial';
export function revisePost(post){const edition=paletteEditions[post.slug],depth=paletteDepth[post.slug];if(!edition||!depth)throw Error('Missing palette introduction '+post.slug);return {...post,dateModified:post.dateModified>'2026-12-11'?post.dateModified:'2026-12-11',deck:depth.lead.match(/^.*?[.!?](?:\s|$)/)?.[0].trim()||depth.lead,sections:[[edition.heading,depth.lead],[depth.heading,depth.colour],[depth.reasonHeading,depth.reason.join('\n\n')],['Compare the example',paletteComparisons[post.slug].note],[paletteEvidence[post.slug.replace(/-color-palette$/,'')][3],paletteEvidence[post.slug.replace(/-color-palette$/,'')][4]]]};}
export const practicalGuide=paletteEdition;
