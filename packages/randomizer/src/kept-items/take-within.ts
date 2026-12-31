/* @layer shared-game @kind logic */
import type { ItemKey } from '../world/item-ids';

const takeWithin = (items: readonly ItemKey[], short: number, sizeOf: (item: ItemKey) => number): ItemKey[] => {
  let left = short;
  return items.filter((item) => sizeOf(item) > 0).sort((first, second) => sizeOf(second) - sizeOf(first)).filter((item) => {
    if (sizeOf(item) > left) return false;
    left -= sizeOf(item);
    return true;
  });
};

export { takeWithin };
