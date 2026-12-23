/* @layer bridge-wasm @kind logic */
import { clearDungeon } from './clear-dungeon';
import { collectCheck } from './collect-check';
import { grantItem } from './grant-item';
import type { PresetStep, PresetWork } from './preset.type';

/** Applies the steps of a plan to the working copy, in order. */
const runSteps = (work: PresetWork, steps: readonly PresetStep[]): void => {
  for (const step of steps) {
    if ('check' in step) collectCheck(work, step.check);
    else if ('itemId' in step) grantItem(work.scratch, step.itemId);
    else clearDungeon(work, step.dungeon);
  }
};

export { runSteps };
