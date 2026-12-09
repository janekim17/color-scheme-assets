import {paletteEditions} from './palette-editions.mjs?v=20261209-palette';
export const paletteNotes=Object.fromEntries(Object.entries(paletteEditions).map(([slug,data])=>[slug,[data.heading,data.intro]]));
