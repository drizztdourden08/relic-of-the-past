/* @layer shared-game @kind logic */
import { countClassOf } from './count-class-of';
import type { ItemKey } from '../../world/item-ids';

const classTally = (items: Iterable<ItemKey>): Map<string, number> => {
  const tally = new Map<string, number>();
  for (const item of items) {
    const countClass = countClassOf(item);
    if (countClass !== undefined) tally.set(countClass, (tally.get(countClass) ?? 0) + 1);
  }
  return tally;
};

export { classTally };
