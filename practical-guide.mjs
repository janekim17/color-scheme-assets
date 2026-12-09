import {paletteEdition,paletteEditions} from './palette-editions.mjs?v=20261209-palette';
export function revisePost(post){const edition=paletteEditions[post.slug];if(!edition)throw Error('Missing palette introduction '+post.slug);return {...post,dateModified:'2026-12-09',deck:post.palette.map(([name])=>name).join(', ')+'. Explore five colours and copy their HEX values.',sections:[[edition.heading,edition.intro]]};}
export const practicalGuide=paletteEdition;
