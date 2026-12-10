import {paletteEdition,paletteEditions} from './palette-editions.mjs?v=20261210-daily';
import {paletteComparisons} from './palette-comparisons.mjs?v=20261210-daily';
import {paletteDepth} from './palette-depth.mjs?v=20261210-daily';
export function revisePost(post){const edition=paletteEditions[post.slug],depth=paletteDepth[post.slug];if(!edition||!depth)throw Error('Missing palette introduction '+post.slug);return {...post,dateModified:post.dateModified>'2026-12-09'?post.dateModified:'2026-12-09',deck:post.palette.map(([name])=>name).join(', ')+'. Explore five colours and copy their HEX values.',sections:[[edition.heading,depth.lead],[depth.heading,depth.colour],[depth.reasonHeading,depth.reason.join('\n\n')],['Compare the example',paletteComparisons[post.slug].note]]};}
export const practicalGuide=paletteEdition;
