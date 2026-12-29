/* @layer bridge-wasm @kind logic */
import { LADDER_PLACE } from '@rotp/play-together';
import { isRandomOrder, PROGRESSIVE_FAMILIES } from '@rotp/randomizer';
import type { ProgressiveModeSetting } from '@rotp/randomizer';

const createSeedLadders = () => {
  let places: readonly number[] = [];

  return {
    arm: (modes: ProgressiveModeSetting): void => {
      const climbing = PROGRESSIVE_FAMILIES.filter(({ id }) => !isRandomOrder(modes, id));
      places = [...climbing.map(({ id }) => LADDER_PLACE[id]), LADDER_PLACE.magic];
    },
    disarm: (): void => { places = []; },
    now: (): readonly number[] => places,
  };
};

const seedLadders = createSeedLadders();

export { seedLadders };
