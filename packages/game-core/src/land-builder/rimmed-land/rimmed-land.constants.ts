/* @layer bridge-wasm @kind constants */
import { TILE_PX } from '../../shadow-casting/area-tiles';

const RIM_TILES = 12;
const GROWS_OVER = 3;
const PICTURE_CHANNELS = 4;
const GUESS_SHARE = 0.34;
const SAME_LEVEL = 8;
const RIM_PX = RIM_TILES * TILE_PX;

export { RIM_PX, GUESS_SHARE, GROWS_OVER, PICTURE_CHANNELS, RIM_TILES, SAME_LEVEL };
