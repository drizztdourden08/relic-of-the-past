/* @layer renderer-app @kind logic */
import { readBirdMap } from '@rotp/game-core';
import { buttonMask } from '../direction-mask';
import { flyStage } from './fly-stage';
import { LANDINGS, LOST, PICK_TAPS, PRESS_FRAMES } from './fly.constants';
import type { FlyRun, FlyStep } from './fly.type';
import { stepFlight } from './step-flight';

const pickLanding = async (run: FlyRun): Promise<FlyStep> => {
  const { core, landing } = run;
  for (let moves = 0; moves <= LANDINGS; moves += 1) {
    const selected = readBirdMap(core)?.selected;
    if (selected === undefined) return { error: LOST };
    if (selected === landing) break;
    const ahead = (landing - selected + LANDINGS) % LANDINGS;
    await stepFlight(run, buttonMask(ahead <= LANDINGS / 2 ? 'Right' : 'Left'), PRESS_FRAMES);
    await stepFlight(run, 0, PRESS_FRAMES);
  }
  for (let taps = 0; taps < PICK_TAPS && flyStage(core) === 'map'; taps += 1) {
    await stepFlight(run, buttonMask('A'), PRESS_FRAMES);
    await stepFlight(run, 0, PRESS_FRAMES);
  }
  return flyStage(core) === 'map' ? { error: LOST } : null;
};

export { pickLanding };
