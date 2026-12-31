/* @layer bridge-wasm @kind logic */
import type { PhysicalPlan } from '@rotp/randomizer';
import { onSaveSwap } from '../randomizer-client/file-in-play';
import { LOOK_EVERY_MS } from './missing-items.constants';
import type { ReturnRound } from './missing-items.type';
import { returnStep } from './return-step';

const followMissingItems = (plan: PhysicalPlan): (() => void) => {
  let timer: ReturnType<typeof setInterval> | undefined;
  const begin = (): void => {
    clearInterval(timer);
    const round: ReturnRound = { calmLooks: 0, most: null, given: [] };
    timer = setInterval(() => {
      if (returnStep(round, plan)) clearInterval(timer);
    }, LOOK_EVERY_MS);
  };
  begin();
  const stopSwaps = onSaveSwap(begin);
  return () => {
    clearInterval(timer);
    stopSwaps();
  };
};

export { followMissingItems };
