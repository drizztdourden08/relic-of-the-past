/* @layer bridge-wasm @kind logic */
import type { Spot } from '@rotp/play-modes';
import { CHECK_EVERY_MS, STANDS_AFTER_MS } from '../hide-and-seek.constants';

const createStandWatch = () => {
  let seenAt = '';
  let stoodSince = 0;
  let checkedAt = -Infinity;
  let isChecked = false;

  return {
    checked: (at: number): void => {
      checkedAt = at;
      isChecked = true;
    },
    isDue: ({ place, x, y }: Spot, at: number): boolean => {
      const here = `${place.world}:${place.screen}:${x}:${y}`;
      if (here !== seenAt) {
        seenAt = here;
        stoodSince = at;
        isChecked = false;
      }
      return !isChecked && place.firm && at - stoodSince >= STANDS_AFTER_MS && at - checkedAt >= CHECK_EVERY_MS;
    },
  };
};

export { createStandWatch };
