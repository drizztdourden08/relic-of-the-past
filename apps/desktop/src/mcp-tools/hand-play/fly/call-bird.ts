/* @layer renderer-app @kind logic */
import { devMemory, devTeleport } from '@rotp/game-core';
import { buttonMask } from '../direction-mask';
import { selectItem } from '../select-item';
import { flyRefusal } from './fly-refusal';
import { flyStage } from './fly-stage';
import {
  FLUTE, FLUTE_ASLEEP, FLUTE_FRAMES, FLUTE_RAM, NO_BIRD, NOT_ACTIVE, PRESS_FRAMES, SOUND_FRAMES, Y_ITEM_BUSY, Y_ITEM_RAM,
} from './fly.constants';
import type { FlyRun, FlyStep } from './fly.type';
import { stepFlight } from './step-flight';
import { waitForFlight } from './wait-for-flight';

const callBird = async (run: FlyRun): Promise<FlyStep> => {
  const { core, pad } = run;
  const refusal = flyRefusal(core, devTeleport.playState(core)) ?? await selectItem(core, pad, FLUTE);
  if (refusal) return { error: refusal };
  const isIdle = (): boolean => (devMemory.read(core, 'ram', Y_ITEM_RAM) & Y_ITEM_BUSY) === 0;
  const stillPlays = await waitForFlight(run, isIdle, FLUTE_FRAMES, NO_BIRD);
  if (stillPlays) return stillPlays;
  await stepFlight(run, buttonMask('Y'), PRESS_FRAMES);
  const late = devMemory.read(core, 'ram', FLUTE_RAM) === FLUTE_ASLEEP ? NOT_ACTIVE : NO_BIRD;
  return waitForFlight(run, () => flyStage(core) !== 'ground', SOUND_FRAMES, late);
};

export { callBird };
