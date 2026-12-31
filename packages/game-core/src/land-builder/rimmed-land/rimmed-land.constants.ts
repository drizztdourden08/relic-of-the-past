/* @layer bridge-wasm @kind constants */
const RIM_TILES = 12;
const GROWS_OVER = 3;
const PICTURE_CHANNELS = 4;
const GUESS_SHARE = 0.34;
const SAME_LEVEL = 8;
const COVERED_TREE = { cols: 8, rows: 8, reach: 8, leastShown: 4, leastBesideWay: 12, mostOther: 0.5 } as const;

export { COVERED_TREE, GUESS_SHARE, GROWS_OVER, PICTURE_CHANNELS, RIM_TILES, SAME_LEVEL };
