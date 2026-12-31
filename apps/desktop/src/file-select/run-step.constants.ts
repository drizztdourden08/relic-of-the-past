/* @layer renderer-hud @kind constants */

const STEP_FRAMES: readonly number[] = [2, 3, 2, 2, 2, 3, 2, 1];
const ROUND = STEP_FRAMES.reduce((all, frames) => all + frames, 0);
const FRAME_MS = 1000 / 60;

export { FRAME_MS, ROUND, STEP_FRAMES };
