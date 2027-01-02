/* @layer bridge-wasm @kind constants */
import { TILE_PX } from '../../shadow-casting/area-tiles';

const RIM_TILES = 12;
const GROWS_OVER = 3;
const PICTURE_CHANNELS = 4;
const GUESS_SHARE = 0.34;
const SAME_LEVEL = 8;
const LONGEST_RAMP = 10;
const MEET_PX = 32;
const MOST_MEET = 24;
const RIM_PX = RIM_TILES * TILE_PX;
const COVERED_TREE = { cols: 8, rows: 8, reach: 8, leastShown: 4, leastBesideWay: 12, mostOther: 0.5 } as const;

export { COVERED_TREE, LONGEST_RAMP, MEET_PX, MOST_MEET, RIM_PX, GUESS_SHARE, GROWS_OVER, PICTURE_CHANNELS, RIM_TILES, SAME_LEVEL };
