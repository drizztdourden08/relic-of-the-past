/* @layer renderer-hud @kind logic */
import { FRAME_MS, STEP_FRAMES } from './run-step.constants';

const ROUND = STEP_FRAMES.reduce((all, frames) => all + frames, 0);

const runStep = (now: number): number => {
  const frame = Math.floor(now / FRAME_MS) % ROUND;
  let end = 0;
  return STEP_FRAMES.findIndex((frames) => {
    end += frames;
    return frame < end;
  });
};

export { runStep };
