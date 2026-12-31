/* @layer bridge-wasm @kind logic */
import { createFireKeeper } from './create-fire-keeper';
import { MOST_PLACES } from './real-fire.constants';
import type { BurningFire, FireKeeper, FireSpot } from './real-fire.type';

const createFireKeepers = (): { of: (place: number, spots: readonly FireSpot[], time: number) => readonly BurningFire[] } => {
  const known = new Map<number, { keeper: FireKeeper; spots: readonly FireSpot[] }>();
  return {
    of: (place, spots, time) => {
      const before = known.get(place), keeper = before?.keeper ?? createFireKeeper();
      if (before?.spots !== spots) {
        keeper.light(spots, !before);
        known.delete(place);
        known.set(place, { keeper, spots });
        for (const old of [...known.keys()].slice(0, -MOST_PLACES)) known.delete(old);
      }
      return keeper.tick(time);
    },
  };
};

export { createFireKeepers };
