/* @layer renderer-app @kind logic */
import { flyStage } from './fly-stage';
import { FLY_STAGES } from './fly-stages.constants';
import { SETTLE_FRAMES } from './fly.constants';
import type { FlyRun, FlyStep } from './fly.type';
import { stepFlight } from './step-flight';

const fly = async (run: FlyRun): Promise<FlyStep> => {
  for (;;) {
    const stage = flyStage(run.core);
    const stop = await FLY_STAGES[stage](run);
    if (stop) return stop;
    if (stage === 'lands') {
      await stepFlight(run, 0, SETTLE_FRAMES);
      return null;
    }
  }
};

export { fly };
