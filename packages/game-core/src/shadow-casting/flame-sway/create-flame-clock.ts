/* @layer bridge-wasm @kind logic */
import { LONGEST_FLAME_STEP_MS } from './flame-sway.constants';
import type { FlameNow, FlameWish } from './flame-sway.type';

const createFlameClock = (): { tick: (wish: FlameWish, time: number) => FlameNow } => {
  let passed = 0, lastTime = 0;
  return {
    tick: ({ amount, isStill }, time) => {
      if (!isStill) passed += Math.min(LONGEST_FLAME_STEP_MS, Math.max(0, time - lastTime));
      lastTime = time;
      return { amount, time: passed / 1000 };
    },
  };
};

export { createFlameClock };
