/* @layer bridge-wasm @kind constants */
import type { FrameMask, Layers, ShadowQuality } from './renderer.type';

const LIGHT_SCALE: Readonly<Record<ShadowQuality, number>> = { high: 2, low: 1 };
const CAST_SCALE: Readonly<Record<ShadowQuality, number>> = { high: 3, low: 1 };
const DUST_COUNT = 34;
const EMPTY_LAYERS: Layers = {
  raw: null, light: null, shade: null, lamps: null, casts: null, small: null, softAcross: null, soft: null, glowAcross: null, glow: null,
};
const LAMP_LIMIT = 24;
const CAST_LIMIT = 48;
const WIDEST_CAST_TURN = 0.72;
const CAST_REACH = 1.6;
const NO_MASK: FrameMask = { data: new Uint8Array(4), width: 1, height: 1 };
const DEGREES = Math.PI / 180;

const UNIT_BOX = [0, 0, 1, 1] as const;

export {
  CAST_LIMIT, CAST_REACH, CAST_SCALE, DEGREES, DUST_COUNT, EMPTY_LAYERS, LAMP_LIMIT, LIGHT_SCALE, NO_MASK, UNIT_BOX, WIDEST_CAST_TURN,
};
