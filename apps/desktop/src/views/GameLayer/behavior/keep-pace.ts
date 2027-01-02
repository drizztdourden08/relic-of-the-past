/* @layer renderer-components @kind logic */
import { CALM_SHARE, PACE_FRAMES, PICTURE_STEPS, SLOW_FRAME_MS, SLOW_SHARE } from './useShadowCastingLoop.constants';
import type { LitPace } from './useShadowCastingLoop.type';

const stepDown = (pace: LitPace): void => {
  if (pace.isTrying) pace.patience *= 2;
  pace.isTrying = false;
  pace.step = Math.min(PICTURE_STEPS.length - 1, pace.step + 1);
  pace.calmRounds = 0;
};

const stayCalm = (pace: LitPace): void => {
  if (pace.slowFrames > PACE_FRAMES * CALM_SHARE) {
    pace.calmRounds = 0;
    return;
  }
  pace.calmRounds += 1;
  if (pace.step === 0 || pace.calmRounds < pace.patience) return;
  pace.step -= 1;
  pace.isTrying = true;
  pace.calmRounds = 0;
};

const keepPace = (pace: LitPace, time: number): void => {
  if (pace.lastTime > 0 && time - pace.lastTime > SLOW_FRAME_MS) pace.slowFrames += 1;
  pace.lastTime = time;
  pace.frames += 1;
  if (pace.frames < PACE_FRAMES) return;
  if (pace.slowFrames > PACE_FRAMES * SLOW_SHARE) stepDown(pace);
  else stayCalm(pace);
  pace.frames = 0;
  pace.slowFrames = 0;
};

export { keepPace };
