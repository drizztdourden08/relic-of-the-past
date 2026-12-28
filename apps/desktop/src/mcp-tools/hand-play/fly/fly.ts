/* @layer renderer-app @kind logic */
import { devMemory, devTeleport, readBirdMap, TELEPORT_CODE } from '@rotp/game-core';
import { buttonMask } from '../direction-mask';
import { CORE_STOPPED } from '../hand-play.constants';
import { selectItem } from '../select-item';
import { flyRefusal } from './fly-refusal';
import { flyStage } from './fly-stage';
import {
  FLUTE, FLUTE_ASLEEP, FLUTE_FRAMES, FLUTE_RAM, FLY_ON, LAND_WAIT_FRAMES, LANDINGS, LOST, MAP_WAIT_FRAMES, NO_BIRD, NOT_ACTIVE, PICK_TAPS, PRESS_FRAMES,
  SETTLE_FRAMES, SOUND_FRAMES, STEP_FRAMES, Y_ITEM_BUSY,
  Y_ITEM_RAM,
} from './fly.constants';
import type { FlyRun, FlyStage, FlyStep } from './fly.type';

const step = async (run: FlyRun, mask: number, frames: number): Promise<void> => {
  if (!(await run.pad.hold(mask, frames))) throw new Error(CORE_STOPPED);
  run.frames += frames;
};

const waitFor = async (run: FlyRun, done: () => boolean, limit: number, late: string): Promise<FlyStep> => {
  for (let waited = 0; waited < limit; waited += STEP_FRAMES) {
    if (done()) return null;
    if (run.pad.isOutOfTime()) return { error: FLY_ON, partial: true };
    await step(run, 0, STEP_FRAMES);
  }
  return done() ? null : { error: late };
};

const callBird = async (run: FlyRun): Promise<FlyStep> => {
  const { core, pad } = run;
  const refusal = flyRefusal(core, devTeleport.playState(core)) ?? await selectItem(core, pad, FLUTE);
  if (refusal) return { error: refusal };
  const stillPlays = await waitFor(run, () => (devMemory.read(core, 'ram', Y_ITEM_RAM) & Y_ITEM_BUSY) === 0, FLUTE_FRAMES, NO_BIRD);
  if (stillPlays) return stillPlays;
  await step(run, buttonMask('Y'), PRESS_FRAMES);
  const late = devMemory.read(core, 'ram', FLUTE_RAM) === FLUTE_ASLEEP ? NOT_ACTIVE : NO_BIRD;
  return waitFor(run, () => flyStage(core) !== 'ground', SOUND_FRAMES, late);
};

const pickLanding = async (run: FlyRun): Promise<FlyStep> => {
  const { core, landing } = run;
  for (let moves = 0; moves <= LANDINGS; moves += 1) {
    const selected = readBirdMap(core)?.selected;
    if (selected === undefined) return { error: LOST };
    if (selected === landing) break;
    const ahead = (landing - selected + LANDINGS) % LANDINGS;
    await step(run, buttonMask(ahead <= LANDINGS / 2 ? 'Right' : 'Left'), PRESS_FRAMES);
    await step(run, 0, PRESS_FRAMES);
  }
  for (let taps = 0; taps < PICK_TAPS && flyStage(core) === 'map'; taps += 1) {
    await step(run, buttonMask('A'), PRESS_FRAMES);
    await step(run, 0, PRESS_FRAMES);
  }
  return flyStage(core) === 'map' ? { error: LOST } : null;
};

const isLanded = ({ core }: FlyRun): boolean =>
  flyStage(core) === 'ground' && devTeleport.playState(core).code === TELEPORT_CODE.ok;

const STAGES: Readonly<Record<FlyStage, (run: FlyRun) => Promise<FlyStep>>> = {
  'ground': callBird,
  'bird': (run) => waitFor(run, () => flyStage(run.core) !== 'bird', MAP_WAIT_FRAMES, LOST),
  'map-opens': (run) => waitFor(run, () => flyStage(run.core) !== 'map-opens', MAP_WAIT_FRAMES, LOST),
  'map': pickLanding,
  'lands': (run) => waitFor(run, () => isLanded(run), LAND_WAIT_FRAMES, LOST),
};

const fly = async (run: FlyRun): Promise<FlyStep> => {
  for (;;) {
    const stage = flyStage(run.core);
    const stop = await STAGES[stage](run);
    if (stop) return stop;
    if (stage === 'lands') {
      await step(run, 0, SETTLE_FRAMES);
      return null;
    }
  }
};

export { fly };
