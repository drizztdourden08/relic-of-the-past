/* @layer shared-game @kind logic */
import { itemAt } from '../../checked-access';
import type { Rng } from '../../rng';
import type { PrizePlan } from '../dungeon-prizes';
import type { FillWorld } from './fill-world.type';

const placePrizes = ({ world }: FillWorld, { fixed, groups }: PrizePlan, rng: Rng): void => {
  for (const [slot, prize] of fixed) world.placedItems.set(slot, prize);
  for (const { slots, items } of groups) {
    rng.shuffle([...slots]).forEach((slot, index) => world.placedItems.set(slot, itemAt(items, index)));
  }
};

export { placePrizes };
