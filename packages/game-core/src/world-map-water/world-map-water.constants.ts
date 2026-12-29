/* @layer bridge-wasm @kind constants */
const TICKS_PER_SECOND = 10;

const LOOP_TICKS = 320;

const WATER_KIND = { still: 0, river: 1, lake: 2, fall: 3 } as const;

const TILE_PX = 8;

const LANE_COUNT = 32;

export { LANE_COUNT, LOOP_TICKS, TICKS_PER_SECOND, TILE_PX, WATER_KIND };
