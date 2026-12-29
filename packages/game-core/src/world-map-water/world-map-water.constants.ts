/* @layer bridge-wasm @kind constants */
import type { Landing } from './world-map-water.type';

const TICKS_PER_SECOND = 10;

const LOOP_TICKS = 320;

const WATER_KIND = { still: 0, river: 1, lake: 2, fall: 3 } as const;

const TILE_PX = 8;

const TILE_LINES: readonly number[] = Array.from({ length: TILE_PX }, (_, line) => line);

const FULL_STEP = 254;

const SEEN_STEP = 90;

const MOST_REACH = 2.6;

const TURN = Math.PI * 2;

const LAKE = { depth: 7, pondCells: 260, glintTicks: 6, glintShare: 0.985, share: 0.4 } as const;

const RIVER = { courseLoop: 128, dashStep: 16, bridgeCells: 14, unreached: 0xffff, straight: 5, slanted: 7, lanes: 32, leastCells: 24 } as const;

const NO_LANDING: Landing = { at: -1, from: -1, gap: RIVER.bridgeCells + 1 };

const FALL = { lights: 20, water: 40, tilesPerLoop: 24 } as const;

export { FALL, FULL_STEP, LAKE, LOOP_TICKS, MOST_REACH, NO_LANDING, RIVER, SEEN_STEP, TICKS_PER_SECOND, TILE_LINES, TILE_PX, TURN, WATER_KIND };
