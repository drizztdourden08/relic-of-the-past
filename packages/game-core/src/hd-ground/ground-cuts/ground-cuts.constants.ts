/* @layer bridge-wasm @kind constants */
const SPOT_PX = 16;
const MIDDLE = SPOT_PX / 2;
const PROBES = [[2, 2], [5, 9], [9, 5], [13, 13]] as const;
const PARTS = 4;
const MOST_CUTS = 12;
const CHIPS_FLY_MS = 1600;

export { CHIPS_FLY_MS, MIDDLE, MOST_CUTS, PARTS, PROBES, SPOT_PX };
