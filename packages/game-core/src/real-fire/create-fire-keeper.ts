/* @layer bridge-wasm @kind logic */
import { FADE_MS, GROW_MS, LONGEST_STEP_MS } from './real-fire.constants';
import type { BurningFire, FireSpot } from './real-fire.type';

interface FireKeeper {
  light: (spots: readonly FireSpot[], isAtOnce: boolean) => void;
  tick: (time: number) => readonly BurningFire[];
}

const createFireKeeper = (): FireKeeper => {
  const fires = new Map<string, BurningFire & { isWanted: boolean }>();
  let last = 0;
  return {
    light: (spots, isAtOnce) => {
      if (isAtOnce) fires.clear();
      for (const fire of fires.values()) fire.isWanted = false;
      for (const spot of spots) fires.set(spot.id, { spot, size: fires.get(spot.id)?.size ?? (isAtOnce ? 1 : 0), isWanted: true });
    },
    tick: (time) => {
      const step = Math.min(LONGEST_STEP_MS, Math.max(0, time - last));
      last = time;
      for (const [id, fire] of fires) {
        fire.size = Math.min(1, Math.max(0, fire.size + (fire.isWanted ? step / GROW_MS : -step / FADE_MS)));
        if (fire.size === 0 && !fire.isWanted) fires.delete(id);
      }
      return [...fires.values()];
    },
  };
};

export { createFireKeeper };
export type { FireKeeper };
