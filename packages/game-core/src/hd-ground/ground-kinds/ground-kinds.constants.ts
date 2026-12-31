/* @layer bridge-wasm @kind constants */
import { DRY_INK } from '../ground-surfaces/ground-surfaces.constants';

const KIND = { none: 0, grass: 1, dirt: 2, tall: 3, solid: 4, edge: 5, shade: 6, detail: 7, bush: 9, ledge: 10, paved: 12, stub: 13 } as const;
const INK = {
  rockLine: 0x21, rockDark: 0x22, rock: 0x23, soilDark: 0x24, edge: 0x25, grass: 0x26, soil: 0x27,
  leafDark: 0x55, line: 0x61, blade: 0x65, bladeGap: 0x66, bladeLight: 0x67,
} as const;
const SOILS: readonly number[] = [INK.soil, INK.soilDark];
const SOILS_DRY: readonly number[] = [...SOILS, DRY_INK.soil, DRY_INK.dark];
const RIMS: readonly number[] = [INK.soil];
const RIMS_DRY: readonly number[] = [...RIMS, DRY_INK.soil];
const EDGES: readonly number[] = [INK.edge];
const EDGES_DRY: readonly number[] = [...EDGES, DRY_INK.edge];
const SHADE_INKS: ReadonlySet<number> = new Set([0x4d, 0x4e, 0x4f, 0x5d, 0x6d]);
const ROW_COLORS = 16;
const WORD_SPAN = 0x10000;
const INKS_PER_ROW = 16;
const CLIFF_ROW = 2;
const FRINGE_INK = 5;
const GRASS_INK = 6;
const LIP_INK = 7;
const LIP_INK_IN_TREE = 6;
const FRINGE_INKS_IN_TREE: ReadonlySet<number> = new Set([13, 15]);
const GROUND_INKS = 128;
const WATER_ROW = 7;
const PEBBLE_INK = { least: 3, most: 24 } as const;
const PEBBLE_SIDES = 3;
const SMALL_THING_PX = 36;
const DOT = { first: 0x7a, last: 0x7c, most: 14 } as const;
const LEAST_CUT_PX = 40;
const PATCH_RIM = 2;
const PATCH_AROUND = 8;
const CELL_ROWS_PER_STEP = 16;
const CLEAN_CELLS_PER_STEP = 40;
const LOOKS_PER_STEP = 200;
const PIXELS_PER_STEP = 24000;

export {
  CELL_ROWS_PER_STEP, CLEAN_CELLS_PER_STEP, CLIFF_ROW, DOT, EDGES, EDGES_DRY, FRINGE_INK, FRINGE_INKS_IN_TREE, GRASS_INK, GROUND_INKS, INK, INKS_PER_ROW, KIND, LEAST_CUT_PX, LIP_INK, LIP_INK_IN_TREE, LOOKS_PER_STEP, PATCH_AROUND, PATCH_RIM, PEBBLE_INK, PEBBLE_SIDES,
  PIXELS_PER_STEP, RIMS, RIMS_DRY, ROW_COLORS, SHADE_INKS, SMALL_THING_PX, SOILS, SOILS_DRY, WATER_ROW, WORD_SPAN,
};
