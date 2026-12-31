/* @layer bridge-wasm @kind constants */
import type { FireShape, FireSpot } from './real-fire.type';

const TILE_PX = 8;
const TALL: FireShape = { halfWidth: 4.9, height: 18, smoke: 0.25, sparks: 1, cover: 'none' };
const SMALL: FireShape = { halfWidth: 4.5, height: 14, smoke: 0.25, sparks: 1, cover: 'none' };
const WALL: FireShape = { halfWidth: 2.7, height: 9.2, smoke: 0, sparks: 0, cover: 'none' };
const HEARTH: FireShape = { halfWidth: 5.4, height: 12.5, smoke: 0, sparks: 1, cover: 'grate' };
const FORGE: FireShape = { halfWidth: 5, height: 7.5, smoke: 0, sparks: 1, cover: 'none' };
const CANDLE: FireShape = { halfWidth: 1.6, height: 4.8, smoke: 0, sparks: 0, cover: 'none' };
const CAMP: FireShape = { halfWidth: 5.4, height: 20, smoke: 1, sparks: 1, cover: 'wood' };
const MOST_PLACES = 3;
const NO_FIRES: readonly FireSpot[] = [];
const GROW_MS = 320;
const FADE_MS = 260;
const LONGEST_STEP_MS = 100;
const PALETTE_COLORS = 16;
const HOT_ENTRY = 6;
const WARM_ENTRY = 7;

export { CAMP, CANDLE, FADE_MS, FORGE, GROW_MS, HEARTH, HOT_ENTRY, LONGEST_STEP_MS, MOST_PLACES, NO_FIRES, PALETTE_COLORS, SMALL, TALL, TILE_PX, WALL, WARM_ENTRY };
