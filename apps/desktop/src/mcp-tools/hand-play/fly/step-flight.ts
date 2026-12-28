/* @layer renderer-app @kind logic */
import { CORE_STOPPED } from '../hand-play.constants';
import type { FlyRun } from './fly.type';

const stepFlight = async (run: FlyRun, mask: number, frames: number): Promise<void> => {
  if (!(await run.pad.hold(mask, frames))) throw new Error(CORE_STOPPED);
  run.frames += frames;
};

export { stepFlight };
