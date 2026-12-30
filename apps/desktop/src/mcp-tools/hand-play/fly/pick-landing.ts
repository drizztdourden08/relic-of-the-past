/* @layer renderer-app @kind logic */
import { readBirdMap } from '@rotp/game-core';
import { buttonMask } from '../direction-mask';
import { flyStage } from './fly-stage';
import { LOST, PICK_MOVES, PICK_TAPS, PRESS_FRAMES } from './fly.constants';
import type { FlyRun, FlyStep } from './fly.type';
import { pickButton } from './pick-button';
import { stepFlight } from './step-flight';

const tap = async (run: FlyRun, button: string): Promise<void> => {
  await stepFlight(run, buttonMask(button), PRESS_FRAMES);
  await stepFlight(run, 0, PRESS_FRAMES);
};

const pickLanding = async (run: FlyRun): Promise<FlyStep> => {
  const { core } = run;
  for (let moves = 0; moves <= PICK_MOVES; moves += 1) {
    const map = readBirdMap(core);
    if (map === null) return { error: LOST };
    const button = pickButton(core, map, run);
    if (button === null) break;
    await tap(run, button);
  }
  for (let taps = 0; taps < PICK_TAPS && flyStage(core) !== 'lands'; taps += 1) await tap(run, 'A');
  return flyStage(core) === 'lands' ? null : { error: LOST };
};

export { pickLanding };
