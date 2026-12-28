/* @layer renderer-app @kind logic */
import { FLY_ON, STEP_FRAMES } from './fly.constants';
import type { FlyRun, FlyStep } from './fly.type';
import { stepFlight } from './step-flight';

const waitForFlight = async (run: FlyRun, done: () => boolean, limit: number, late: string): Promise<FlyStep> => {
  for (let waited = 0; waited < limit; waited += STEP_FRAMES) {
    if (done()) return null;
    if (run.pad.isOutOfTime()) return { error: FLY_ON, partial: true };
    await stepFlight(run, 0, STEP_FRAMES);
  }
  return done() ? null : { error: late };
};

export { waitForFlight };
