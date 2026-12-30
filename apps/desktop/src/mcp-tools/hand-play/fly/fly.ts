/* @layer renderer-app @kind logic */
import { flyStage } from './fly-stage';
import { FLY_STAGES } from './fly-stages.constants';
import { CHOOSING, SETTLE_FRAMES } from './fly.constants';
import type { FlyRun, FlyStep } from './fly.type';
import { placeNotOffered } from './place-not-offered';
import { stepFlight } from './step-flight';

const fly = async (run: FlyRun): Promise<FlyStep> => {
  for (;;) {
    const stage = flyStage(run.core);
    const refusal = CHOOSING.has(stage) ? placeNotOffered(run) : null;
    if (refusal) return { error: refusal };
    const stop = await FLY_STAGES[stage](run);
    if (stop) return stop;
    if (stage === 'lands') {
      await stepFlight(run, 0, SETTLE_FRAMES);
      return null;
    }
  }
};

export { fly };
