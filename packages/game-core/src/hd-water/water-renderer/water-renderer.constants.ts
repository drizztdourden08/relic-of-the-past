/* @layer bridge-wasm @kind constants */
import type { WaterGlow } from './water-renderer.type';

const KEPT_FIELDS = 4;
const LIGHT_LIMIT = 8;
const LIGHT_PARTS = 4;
const NO_GLOW: WaterGlow = { moon: [0, 0], lights: new Float32Array(LIGHT_LIMIT * LIGHT_PARTS) };
const MOON_PLACE = 0.62;
const STEPS_AT_ONCE = 2;
const NO_SHIFT = [0, 0] as const;

export { KEPT_FIELDS, LIGHT_LIMIT, LIGHT_PARTS, MOON_PLACE, NO_GLOW, NO_SHIFT, STEPS_AT_ONCE };
