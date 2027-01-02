/* @layer bridge-wasm @kind constants */
import { KIND } from '../../hd-ground/ground-kinds/ground-kinds.constants';

const SORT = { none: 0, ground: 1, raised: 2, leaves: 3, standing: 4 } as const;
const SOIL = { meadow: 0, dirt: 1, paved: 2, tall: 3, free: 9 } as const;
const ROAD_SOILS: ReadonlySet<number> = new Set([SOIL.dirt, SOIL.paved]);
const SURFACE = { channels: 4, rise: 0, height: 1, across: 2, down: 3 } as const;
const HOLD = { channels: 4, depth: 0, order: 1, late: 2, sort: 3 } as const;
const LOOK = { channels: 4, soil: 0, joint: 1, wall: 2, shade: 3 } as const;
const MARKS = { channels: 4, leaves: 0, water: 2, sky: 3, isLeaf: 90 } as const;
const PLAN = { channels: 4, crownTop: 2 } as const;
const GRASS_INK = 0x26;
const WOODS_INKS: ReadonlySet<number> = new Set([0x4d, 0x4e, 0x4f]);
const WOODS_SHARE = 0.05;
const AIR = { none: 0, sky: 1, gorge: 2, face: 3, foot: 4, ladder: 5, post: 6 } as const;
const CLOUD_INKS: ReadonlySet<number> = new Set([0x31, 0x33, 0x36, 0x4a, 0x4b, 0x4c, 0x4d, 0x4e, 0x4f, 0x75, 0x76, 0x77]);
const GORGE: { areas: ReadonlySet<number>; below: number; foot: number } = { areas: new Set([0x03, 0x05, 0x43, 0x45]), below: 100, foot: 2 };
const LADDER = { attribute: 0x22, widest: 5, depth: 2, bright: 0.8, head: 2 } as const;
const LIGHT_SHARES = { red: 0.3, green: 0.55, blue: 0.15, full: 31 } as const;
const BLUER = { red: 6, green: 2 } as const;
const HOLE = { darker: 0.09, pixels: 50 } as const;
const FLOOR = { spread: 0.19, lightest: 0.15 } as const;
const WATER_ATTRIBUTES: ReadonlySet<number> = new Set([0x08, 0x09]);
const SOLID_ATTRIBUTES: ReadonlySet<number> = new Set([0x01, 0x02, 0x03, 0x26, 0x43, 0x50, 0x51, 0x52, 0x53, 0x54, 0x55, 0x56, 0x57]);
const CROWN = { high: 14, wide: 16, capFrom: 0.3, down: 0.55 } as const;
const LEAF_UP = { from: 0.12, to: 0.5, wide: 9, small: 4, wideShare: 0.95, smallShare: 0.5, fine: 3, fineShare: 0.3, turn: 11, fineTurn: 12 } as const;
const CLUMP = { downFrom: 0.3, from: 0.55, to: 0.68, size: 6, slant: 1.7, share: 0.7, fine: 4, fineSlant: 1.6, fineShare: 0.3, most: 0.8, turn: 13, fineTurn: 14 } as const;
const WILD = { from: 0.36, to: 0.52, size: 9, slant: 1.4, turn: 15, share: 0.6, fine: 4, fineTurn: 16 } as const;
const FLAT_UP = { from: 0.3, to: 0.58, down: 0.25 } as const;
const LEAST_UP = 0.02;
const GAP_RISE = { least: 0, most: 40 } as const;
const RISE_EDGE = 0.5;
const CROWN_BREAK = { above: 11, below: 20, slant: 0.3, stretch: 1.25, size: 9, share: 0.55, fine: 4, fineStretch: 1.2, fineShare: 0.45, from: -0.05, to: 0.09, least: 0.36, perRow: 0.017, below1: 0.85, seen: 0.05 } as const;
const WINDOW_SEEN = 128;
const CREST_ROWS = 4;
const EDGE = { far: 9, step: 5 } as const;
const WALL = { far: 14, rise: 3, fall: -1 } as const;
const NEIGHBOURS: readonly (readonly [x: number, y: number])[] = [[-1, 0], [1, 0], [0, -1], [0, 1]];

const AROUND = [-1, 0, 1] as const;

const PAVED_KINDS: ReadonlySet<number> = new Set([KIND.solid, KIND.none, KIND.shade]);

const LOOSE_KINDS: ReadonlySet<number> = new Set([KIND.shade, KIND.detail]);

const EARTH_KINDS: ReadonlySet<number> = new Set([KIND.grass, KIND.dirt]);

const WINDOW_CHANNELS = 4;

const THING_KINDS: ReadonlySet<number> = new Set([KIND.solid, KIND.bush, KIND.ledge]);

export {
  AIR, AROUND, BLUER, CLOUD_INKS, CLUMP, CREST_ROWS, CROWN, CROWN_BREAK, EARTH_KINDS, EDGE, FLAT_UP, FLOOR, GAP_RISE, GORGE, GRASS_INK, HOLD, HOLE, LADDER, LEAF_UP, LEAST_UP, LIGHT_SHARES, LOOK, LOOSE_KINDS, MARKS,
  NEIGHBOURS, PAVED_KINDS, PLAN, RISE_EDGE, ROAD_SOILS, SOIL, SOLID_ATTRIBUTES, SORT, SURFACE, THING_KINDS, WALL, WATER_ATTRIBUTES, WILD, WINDOW_CHANNELS, WINDOW_SEEN, WOODS_INKS, WOODS_SHARE,
};
