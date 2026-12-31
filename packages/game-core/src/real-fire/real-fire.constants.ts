/* @layer bridge-wasm @kind constants */
import type { FireShape, FireSpot } from './real-fire.type';

const TILE_PX = 8;
const TALL: FireShape = { halfWidth: 5, height: 19, below: 5.4, cover: 'cage' };
const SMALL: FireShape = { halfWidth: 4.7, height: 14.5, cover: 'cage' };
const WALL: FireShape = { halfWidth: 2.5, height: 9, cover: 'none' };
const HEARTH: FireShape = { halfWidth: 6.6, height: 4.4, cover: 'pot' };
const FORGE: FireShape = { halfWidth: 9, height: 17, cover: 'coals' };
const LICK: FireShape = { halfWidth: 2.3, height: 7, cover: 'none' };
const CANDLE: FireShape = { halfWidth: 1.5, height: 5, cover: 'none' };
const CAMP: FireShape = { halfWidth: 6.4, height: 23, cover: 'wood' };
const MOST_PLACES = 12;
const NO_FIRES: readonly FireSpot[] = [];
const GROW_MS = 320;
const FADE_MS = 260;
const LONGEST_STEP_MS = 100;
const PALETTE_COLORS = 16;
const HOT_ENTRY = 6;
const WARM_ENTRY = 7;

export { CAMP, CANDLE, FADE_MS, FORGE, GROW_MS, HEARTH, HOT_ENTRY, LICK, LONGEST_STEP_MS, MOST_PLACES, NO_FIRES, PALETTE_COLORS, SMALL, TALL, TILE_PX, WALL, WARM_ENTRY };
