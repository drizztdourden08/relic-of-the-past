/* @layer bridge-wasm @kind constants */
import type { FireShape, FireSpot } from './real-fire.type';

const TILE_PX = 8;
const TALL: FireShape = { halfWidth: 5.4, height: 16.5, smoke: 0, sparks: 1, isBehind: false };
const SMALL: FireShape = { halfWidth: 5.2, height: 17, smoke: 0.25, sparks: 1, isBehind: false };
const WALL: FireShape = { halfWidth: 2.9, height: 10.5, smoke: 0, sparks: 0, isBehind: false };
const HEARTH: FireShape = { halfWidth: 6, height: 11, smoke: 0, sparks: 1, isBehind: true };
const FORGE: FireShape = { halfWidth: 6.2, height: 8.5, smoke: 0, sparks: 1, isBehind: false };
const CANDLE: FireShape = { halfWidth: 1.7, height: 5.5, smoke: 0, sparks: 0, isBehind: false };
const CAMP: FireShape = { halfWidth: 5.6, height: 19, smoke: 1, sparks: 1, isBehind: false };
const MOST_PLACES = 3;
const NO_FIRES: readonly FireSpot[] = [];
const GROW_MS = 320;
const FADE_MS = 260;
const LONGEST_STEP_MS = 100;
const PALETTE_COLORS = 16;
const HOT_ENTRY = 6;
const WARM_ENTRY = 7;

export { CAMP, CANDLE, FADE_MS, FORGE, GROW_MS, HEARTH, HOT_ENTRY, LONGEST_STEP_MS, MOST_PLACES, NO_FIRES, PALETTE_COLORS, SMALL, TALL, TILE_PX, WALL, WARM_ENTRY };
