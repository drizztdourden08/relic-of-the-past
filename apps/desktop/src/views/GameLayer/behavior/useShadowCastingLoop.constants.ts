/* @layer renderer-components @kind constants */
import type { ClockSetting } from '@rotp/game-core';
import type { PictureStep } from './useShadowCastingLoop.type';

const PICTURE_STEPS: readonly PictureStep[] = [
  { quality: 'high', longestSide: 3840 },
  { quality: 'low', longestSide: 1920 },
  { quality: 'low', longestSide: 1280 },
  { quality: 'low', longestSide: 852 },
];
const FIRST_GROUND_ROW = 1;
const PACE_FRAMES = 90;
const SLOW_FRAME_MS = 24;
const CALM_SHARE = 0.1;
const SLOW_SHARE = 0.5;
const FIRST_PATIENCE = 5;
const SWORD_USER = 'sword';
const FIRE_USER = 'fire';
const STORY_CLOCK: ClockSetting = { mode: 'story', hour: 12, dayMinutes: 24 };

export { CALM_SHARE, FIRE_USER, FIRST_GROUND_ROW, FIRST_PATIENCE, PACE_FRAMES, PICTURE_STEPS, SLOW_FRAME_MS, SLOW_SHARE, STORY_CLOCK, SWORD_USER };
