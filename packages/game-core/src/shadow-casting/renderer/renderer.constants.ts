/* @layer bridge-wasm @kind constants */
import type { FrameLayers, FrameMask, ShadowQuality } from './renderer.type';

const LIGHT_SCALE: Readonly<Record<ShadowQuality, number>> = { high: 2, low: 1 };
const CAST_SCALE: Readonly<Record<ShadowQuality, number>> = { high: 3, low: 1 };
const DUST_COUNT = 34;
const SLOT_COUNT = 2;
const NO_LAYERS: FrameLayers = {
  casts: null, small: null, softAcross: null, soft: null, glowAcross: null, glow: null,
};
const LAMP_LIMIT = 40;
const CAST_LIMIT = 48;
const WIDEST_CAST_TURN = 0.72;
const CAST_REACH = 1.6;
const FAINTEST_CAST = 0.05;
const LONGEST_CAST_SLOPE = 0.5;
const SHORTEST_CAST_SLOPE = 1.5;
const WAY_STEPS = 14;
const NO_MASK: FrameMask = { data: new Uint8Array(4), width: 1, height: 1 };
const DEGREES = Math.PI / 180;

const UNIT_BOX = [0, 0, 1, 1] as const;

export {
  CAST_LIMIT, CAST_REACH, CAST_SCALE, DEGREES, DUST_COUNT, FAINTEST_CAST, LAMP_LIMIT, LIGHT_SCALE, LONGEST_CAST_SLOPE, NO_LAYERS, NO_MASK,
  SHORTEST_CAST_SLOPE, SLOT_COUNT, UNIT_BOX, WAY_STEPS, WIDEST_CAST_TURN,
};
