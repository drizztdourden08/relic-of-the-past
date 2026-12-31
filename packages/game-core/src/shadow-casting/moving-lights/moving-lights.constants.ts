/* @layer bridge-wasm @kind constants */
import type { FoundLights } from './moving-lights.type';

const MOVING_LIMIT = 18;
const STAY_SHARE = 1.3;
const LIGHT_FADE_MS = 200;
const LONGEST_MIX_STEP_MS = 100;
const DARK_ROOM_REACH = 22;
const LINK_CAST = 16;
const LINK_LIGHT = 'lamp';
const HAND_AHEAD_PX = 6;
const SWING_MS = 110;
const FOLLOW_MS = 90;
const WHOLE_TURN = Math.PI * 2;
const FACING_ANGLES: readonly number[] = [-Math.PI / 2, Math.PI / 2, Math.PI, 0];
const NO_LIGHTS: FoundLights = { lights: [], glows: [] };

export {
  DARK_ROOM_REACH, FACING_ANGLES, FOLLOW_MS, HAND_AHEAD_PX, LIGHT_FADE_MS, LINK_CAST, LINK_LIGHT, LONGEST_MIX_STEP_MS, MOVING_LIMIT, NO_LIGHTS, STAY_SHARE, SWING_MS, WHOLE_TURN,
};
