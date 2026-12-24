/* @layer renderer-app @kind logic */
import { CORE_STOPPED } from './hand-play.constants';
import type { Pad } from './hand-play.type';
import { HOLD_CHUNK_FRAMES } from './time-budget.constants';

const holdWhileTime = async (pad: Pad, mask: number, frames: number): Promise<number> => {
  let ran = 0;
  while (ran < frames && !pad.isOutOfTime()) {
    const chunk = Math.min(frames - ran, HOLD_CHUNK_FRAMES);
    if (!(await pad.hold(mask, chunk))) throw new Error(CORE_STOPPED);
    ran += chunk;
  }
  return ran;
};

export { holdWhileTime };
