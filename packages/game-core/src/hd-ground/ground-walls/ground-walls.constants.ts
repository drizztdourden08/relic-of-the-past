/* @layer bridge-wasm @kind constants */
import { ROLE } from '../ground-surfaces/ground-surfaces.constants';
import caveTiles from '../../../data/cave-tiles.json';
import cliffTiles from '../../../data/cliff-tiles.json';

const WALL = { none: 0, plain: 1, still: 2, round: 3, rung: 4 } as const;
const CLIFF_TILES: ReadonlyMap<string, number> = new Map(Object.entries(cliffTiles));
const CAVE_TILES: ReadonlyMap<string, number> = new Map(Object.entries(caveTiles));
const ROCK_INKS = { first: 0x21, last: 0x24, lip: 0x27 } as const;
const LIT_INKS: ReadonlySet<number> = new Set([0x24, 0x27]);
const CLIFF_ROLES: ReadonlySet<number> = new Set([ROLE.rock, ROLE.rockStill, ROLE.round, ROLE.roundLit]);
const ROOM_WALL = { first: 0x29, last: 0x2d } as const;
const FOOT_INKS: ReadonlySet<number> = new Set([0x39, 0x3d, 0x3e, 0x3f, 0x49, 0x4d, 0x4e, 0x4f]);
const FLOOR_FILL_INK = 0x7c;
const LEAST_CAVE_PX = 2500;
const STONE_PX = { least: 4, faced: 14, most: 260 } as const;
const STONE_CODE = { plain: 1, darker: 1, lighter: 2, low: 3, crown: 6 } as const;
const BLOCK_CODE = { wide: 1, small: 2, left: 3, plain: 4, darker: 5, lighter: 6 } as const;
const STONE_SHARES = { darker: 0.24, lighter: 0.8, low: 0.34, crown: 0.72, slant: 0.6 } as const;
const BLOCK_SHARES = { darker: 0.24, lighter: 0.8 } as const;
const DICE_SPAN = 1 << 24;
const SCAN_PER_STEP = 200000;
const WALL_ROWS_PER_STEP = 8;

export {
  BLOCK_CODE, BLOCK_SHARES, CAVE_TILES, CLIFF_ROLES, CLIFF_TILES, DICE_SPAN, FLOOR_FILL_INK, FOOT_INKS, LEAST_CAVE_PX, LIT_INKS, ROCK_INKS, ROOM_WALL, SCAN_PER_STEP, STONE_CODE,
  STONE_PX, STONE_SHARES, WALL, WALL_ROWS_PER_STEP,
};
