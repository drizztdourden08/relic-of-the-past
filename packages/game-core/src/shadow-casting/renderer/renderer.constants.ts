/* @layer bridge-wasm @kind constants */
import type { ShadowMood } from '../../shadow-casting-types';
import { NO_FLAME } from '../flame-sway';
import type { GlPass } from '../gl-passes';
import type { FrameLayers, FrameMask, LightFrame, ShadowQuality, SunLight } from './renderer.type';

const LIGHT_SCALE: Readonly<Record<ShadowQuality, number>> = { high: 2, low: 1 };
const CAST_SCALE: Readonly<Record<ShadowQuality, number>> = { high: 3, low: 1 };
const DUST_COUNT = 34;
const DUST_DRIFT = { x: 5, y: 1.6 } as const;
const SLOT_COUNT = 3;
const LONG_SHOWN = Number.NEGATIVE_INFINITY;
const NO_LAYERS: FrameLayers = {
  casts: null, tints: null, shades: null, moreShades: null, live: null, paint: null, relief: null, sky: null, lit: null,
  small: null, softAcross: null, soft: null, glowAcross: null, glow: null,
};
const LAMP_LIMIT = 40;
const CAST_LIMIT = 48;
const PLAIN_LIGHT_SHARE = 0.75;
const LAMP_STEPS = 8;
const WINDOW_POWER = { core: 0.58, coreAtNight: 0.12, halo: 0.6, haloAtNight: 0.35, haloWhenWet: 0.5 } as const;
const GLINT = 0.5;
const DOORSTEP_PX = 8;
const NO_TOP = [-100, 1] as const;
const TOP_SOFTNESS = 6;
const ON_BODY = { window: 0.35, door: 0.1 } as const;
const WAY_POWER = { lit: 1, added: 0.16 } as const;
const BEYOND_PX = 40;
const OWN_LAMP_SHARE = 0.4;
const THINNEST_BODY = 2.5;
const BODY_DEPTH = 0.5;
const FOOT_DEPTH = 1.5;
const THICKEST_BODY = 7;
const FAINTEST_CAST = 0.05;
const CAST_DROP = 16;
const LONGEST_CAST = 170;
const WAY_STEPS = 14;
const NEAR_SIDE_PX = 9;
const CHANNELS = 4;
const LIVE_LIMIT = 28;
const HAND_STEPS = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1] as const;
const HAND_BACK_PX = 5;
const HAND_DOWN_PX = [3, 6, 9, 12, 15] as const;
const HIGHEST_STEP = 10;
const FIRE_LIMIT = 24;
const STAY_BONUS = 1.35;
const SHADOW_FADE_MS = 180;
const CASTS_PER_BODY: Readonly<Record<ShadowQuality, number>> = { high: 3, low: 2 };
const SHADOW_LIGHTS: Readonly<Record<ShadowQuality, number>> = { high: 8, low: 4 };
const LIVE_SCALE: Readonly<Record<ShadowQuality, number>> = { high: 2, low: 1 };
const SKY_SCALE = 2;
const SOFTEN_REACH = 8;
const FLASH_SOFTNESS = 0.3;
const ROOM_SKY: SunLight = { flat: [-0.5, -0.866, 2.4], vector: [-0.19, -0.33, 0.92], softness: 2.4 };
const LIT_SCALE = 0.5;
const NO_MASK: FrameMask = { data: new Uint8Array(4), width: 1, height: 1 };
const DEGREES = Math.PI / 180;

const STILL_FRAME: Pick<LightFrame, 'lights' | 'glows' | 'weather' | 'clock' | 'flame'> = {
  lights: [], glows: [], weather: { area: -1, isRaining: false, isMisty: false, isUndimmed: false }, clock: { hour: 12, night: 0 }, flame: NO_FLAME,
};
const NO_PASS: GlPass = { run: () => undefined, dispose: () => undefined };
const UNIT_BOX = [0, 0, 1, 1] as const;
const NO_AIR: ShadowMood['air'] = { shafts: 0, clouds: 0, dust: 0, bloom: 0, depth: 0, sparkle: 0 };

const CROSSING_MS = 260;
const BEAM_REACH = { ahead: 200, behind: 60 };
const BEAM_SIDE = 280;
const SUN_FACES = { from: 0.12, full: 0.62, widest: 1.4, steepest: 1.1 };
const SEAM_STEPS = 12;
const NO_GAP = { floats: { u_gap: 0 }, vectors: { u_other: [0, 0, 0, 0] } } as const;

const DECK_NEAR_PX = 6;
const BESIDE_COVER = [-24, 0, 24] as const;
const NO_CIRCLE = [0, 0, 0, 0] as const;

export {
  BESIDE_COVER, DECK_NEAR_PX,
  HAND_BACK_PX, HAND_DOWN_PX, HAND_STEPS, HIGHEST_STEP,
  BEAM_REACH, BEAM_SIDE, BEYOND_PX, BODY_DEPTH, CASTS_PER_BODY, CAST_DROP, CAST_LIMIT, CAST_SCALE, CHANNELS, CROSSING_MS, DEGREES, DUST_COUNT, DUST_DRIFT, FAINTEST_CAST,
  FLASH_SOFTNESS, FOOT_DEPTH, GLINT, LAMP_LIMIT, LAMP_STEPS, LIGHT_SCALE, LIT_SCALE, LIVE_LIMIT, LIVE_SCALE, LONGEST_CAST, LONG_SHOWN, NEAR_SIDE_PX, NO_AIR, NO_CIRCLE, NO_GAP, SEAM_STEPS, NO_LAYERS, NO_MASK, NO_PASS,
  DOORSTEP_PX, FIRE_LIMIT, NO_TOP, ON_BODY, OWN_LAMP_SHARE, PLAIN_LIGHT_SHARE, ROOM_SKY, SHADOW_FADE_MS, SHADOW_LIGHTS, SKY_SCALE, SLOT_COUNT, SOFTEN_REACH, STAY_BONUS, STILL_FRAME, SUN_FACES, TOP_SOFTNESS, UNIT_BOX, WAY_POWER, WINDOW_POWER,
  THICKEST_BODY, THINNEST_BODY, WAY_STEPS,
};
