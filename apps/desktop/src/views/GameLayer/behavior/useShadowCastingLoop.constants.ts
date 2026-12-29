/* @layer renderer-components @kind constants */
import type { ShadowQuality } from '@rotp/game-core';

interface PictureStep {
  quality: ShadowQuality;
  longestSide: number;
}

const PICTURE_STEPS: readonly PictureStep[] = [
  { quality: 'high', longestSide: 3840 },
  { quality: 'high', longestSide: 1920 },
  { quality: 'low', longestSide: 1280 },
  { quality: 'low', longestSide: 852 },
];
const PACE_FRAMES = 90;
const SLOW_FRAME_MS = 24;
const SLOW_SHARE = 0.5;

export { PACE_FRAMES, PICTURE_STEPS, SLOW_FRAME_MS, SLOW_SHARE };
