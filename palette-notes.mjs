import {paletteEditions} from './palette-editions.mjs?v=20261223-tiffany';
export const paletteNotes=Object.fromEntries(Object.entries(paletteEditions).map(([slug,data])=>[slug,[data.heading,data.intro]]));
