/* @layer bridge-wasm @kind constants */
import type { FrameLayers, FrameMask, LightFrame, ShadowQuality } from './renderer.type';

const LIGHT_SCALE: Readonly<Record<ShadowQuality, number>> = { high: 2, low: 1 };
const CAST_SCALE: Readonly<Record<ShadowQuality, number>> = { high: 3, low: 1 };
const DUST_COUNT = 34;
const SLOT_COUNT = 2;
const NO_LAYERS: FrameLayers = {
  casts: null, shades: null, moreShades: null, live: null, paint: null, relief: null, sky: null, lit: null,
  small: null, softAcross: null, soft: null, glowAcross: null, glow: null,
};
const LAMP_LIMIT = 40;
const CAST_LIMIT = 48;
const WIDEST_CAST_TURN = 0.72;
const CAST_REACH = 1.6;
const FAINTEST_CAST = 0.05;
const LONGEST_CAST_SLOPE = 0.5;
const SHORTEST_CAST_SLOPE = 1.5;
const WAY_STEPS = 14;
const CHANNELS = 4;
const LIVE_LIMIT = 20;
const STAY_BONUS = 1.35;
const SHADOW_FADE_MS = 180;
const CASTS_PER_BODY: Readonly<Record<ShadowQuality, number>> = { high: 3, low: 2 };
const SHADOW_LIGHTS: Readonly<Record<ShadowQuality, number>> = { high: 8, low: 4 };
const LIVE_SCALE: Readonly<Record<ShadowQuality, number>> = { high: 2, low: 1 };
const SKY_SCALE = 0.5;
const LIT_SCALE = 0.5;
const NO_MASK: FrameMask = { data: new Uint8Array(4), width: 1, height: 1 };
const DEGREES = Math.PI / 180;

const STILL_FRAME: Pick<LightFrame, 'lights' | 'glows' | 'weather' | 'clock'> = {
  lights: [], glows: [], weather: { area: -1, isRaining: false, isMisty: false, isUndimmed: false }, clock: { hour: 12, night: 0 },
};
const UNIT_BOX = [0, 0, 1, 1] as const;

const AWAY_LIGHT = [0.8, 0.81, 0.87] as const;
const FULL_LIGHT = [1, 1, 1] as const;

export {
  AWAY_LIGHT, FULL_LIGHT,
  CASTS_PER_BODY, CAST_LIMIT, CAST_REACH, CAST_SCALE, CHANNELS, DEGREES, DUST_COUNT, FAINTEST_CAST, LAMP_LIMIT, LIGHT_SCALE,
  LIT_SCALE, LIVE_LIMIT, LIVE_SCALE, LONGEST_CAST_SLOPE, NO_LAYERS, NO_MASK, SHADOW_FADE_MS, SHADOW_LIGHTS, SHORTEST_CAST_SLOPE, SKY_SCALE, SLOT_COUNT, STAY_BONUS, STILL_FRAME, UNIT_BOX,
  WAY_STEPS, WIDEST_CAST_TURN,
};
