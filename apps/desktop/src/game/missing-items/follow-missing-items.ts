/* @layer bridge-wasm @kind logic */
import type { PhysicalPlan } from '@rotp/randomizer';
import { setSeedTableActive } from '../item-power';
import { onSaveSwap } from '../randomizer-client/file-in-play';
import { forgetTold } from './forget-told';
import { LOOK_EVERY_MS } from './missing-items.constants';
import type { ReturnRound } from './missing-items.type';
import { returnStep } from './return-step';

const followMissingItems = (plan: PhysicalPlan): (() => void) => {
  let timer: ReturnType<typeof setInterval> | undefined;
  const rest = (): void => {
    clearInterval(timer);
    setSeedTableActive('handed-back', false);
  };
  const begin = (): void => {
    rest();
    forgetTold();
    const round: ReturnRound = { calmLooks: 0, most: null, isOpen: false, given: [] };
    timer = setInterval(() => {
      if (returnStep(round, plan)) rest();
    }, LOOK_EVERY_MS);
  };
  begin();
  const stopSwaps = onSaveSwap(begin);
  return () => {
    rest();
    forgetTold();
    stopSwaps();
  };
};

export { followMissingItems };
