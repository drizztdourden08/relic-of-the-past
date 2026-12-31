/* @layer bridge-wasm @kind constants */
import type { FreePart, Opening } from './snow-things.type';

const CAPPED = /rock|boulder|mound|crag|heavy stones|pale stone|figure|sign|skull|jar|pot\b|statue|demon|pillar|stone ball|letter box|cactus|weathercock|totem|wedge|turtle head|turtle paw|owl|flower|lotus|ribs|peg|post in|bridge post|spine|tablet|barrel/i;
const BUILDINGS = /house|shop|hut|gate|palace/i;
const PLATEAUS = /stump/i;
const LYING = /bones/i;
const TERRACED = /mountain tower/i;
const AROUND = { step: 3, before: 1, above: 2, behind: 1 } as const;
const CAP = { share: 0.36, least: 2.4, perHalf: 0.46, most: 10, thickest: 4.4, thinLeast: 1.6, perHalfThick: 0.19 } as const;
const ROUND = { squash: 0.96, edge: 0.42, middle: 0.58, thickEdge: 0.4, thickMiddle: 0.6, from: -0.6, to: 2.4, lift: 0.4 } as const;
const WANDER = { size: 5, turn: 61, share: 2.6 } as const;
const EVEN = { reach: 3, deepest: 0.45 } as const;
const DEEPEST_ON = 0.6;
const PLATEAU = { share: 0.72, depth: 3.4 } as const;
const LEDGE = { below: 3, above: 2, light: 0.12, step: 0.035, slack: 0.01, size: 6, turn: 62, least: 0.6, depth: 1.1 } as const;
const BONE = { light: 0.55, size: 5, turn: 63, least: 0.55, depth: 1.1 } as const;
const TERRACE = { rows: 8, inset: 3, wallFrom: 15, wallTo: 11, wallLight: 0.34, size: 6, turn: 64, depth: 3, start: 1.2, perRow: 0.7 } as const;
const OPENINGS: ReadonlyMap<string, Opening> = new Map([
  ['hollow-stump', { x: 15, y: 5, width: 34, height: 35, isRound: true }],
  ['grave-open', { x: 6, y: 15, width: 20, height: 24, isRound: false }],
  ['dw-pyramid-hole', { x: 0, y: 0, width: 48, height: 48, isRound: false, darkest: 0.12 }],
]);
const FREE_LINE = 0x59;
const WING_INKS: ReadonlySet<number> = new Set([0x5a, 0x5c, 0x5d]);
const GEM_INKS: ReadonlySet<number> = new Set([0x5c, 0x5d, 0x5e, 0x5f]);
const FOOT_INKS: ReadonlySet<number> = new Set([0x5a, 0x5b, 0x5c, 0x5d]);
const FREE_PARTS: ReadonlyMap<string, readonly FreePart[]> = new Map([
  ['object-67', [
    { x: 48, y: 17, width: 32, height: 11, inks: WING_INKS }, { x: 61, y: 18, width: 6, height: 10, inks: GEM_INKS },
    { x: 57, y: 28, width: 14, height: 8, inks: FOOT_INKS }, { x: 59, y: 36, width: 10, height: 3, inks: FOOT_INKS },
  ]],
]);
const VEIL = { most: 1.2, least: 0.3, perPixel: 0.28 } as const;

export { AROUND, BONE, BUILDINGS, CAP, CAPPED, DEEPEST_ON, EVEN, FREE_LINE, FREE_PARTS, LEDGE, LYING, OPENINGS, PLATEAU, PLATEAUS, ROUND, TERRACE, TERRACED, VEIL, WANDER };
