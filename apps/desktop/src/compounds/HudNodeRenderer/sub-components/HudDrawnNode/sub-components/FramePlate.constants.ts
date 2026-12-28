/* @layer renderer-hud @kind constants */
import { TILE } from '@rotp/hud';

const BORDER_TILE = TILE / 2;
const TILE_STEPS: readonly number[] = [0, -1, 1, -2, 2];
const UNEVEN_EVERY = 8;
const UNEVEN_REST = 4;

export { BORDER_TILE, TILE_STEPS, UNEVEN_EVERY, UNEVEN_REST };
