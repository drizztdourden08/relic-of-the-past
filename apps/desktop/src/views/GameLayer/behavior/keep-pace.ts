/* @layer renderer-components @kind logic */
import { PACE_FRAMES, PICTURE_STEPS, SLOW_FRAME_MS, SLOW_SHARE } from './useShadowCastingLoop.constants';
import type { LitPace } from './useShadowCastingLoop.type';

const keepPace = (pace: LitPace, time: number): void => {
  if (pace.lastTime > 0 && time - pace.lastTime > SLOW_FRAME_MS) pace.slowFrames += 1;
  pace.lastTime = time;
  pace.frames += 1;
  if (pace.frames < PACE_FRAMES) return;
  if (pace.slowFrames > PACE_FRAMES * SLOW_SHARE) pace.step = Math.min(PICTURE_STEPS.length, pace.step + 1);
  pace.frames = 0;
  pace.slowFrames = 0;
};

export { keepPace };
