/* @layer shared-game @kind logic */
import type { ItemKey } from '../world/item-ids';
import { COVERED_BY, SINGLE_ITEMS } from './kept-items.constants';
import type { KeptHoldings, OwedItems } from './kept-items.type';

const missingSingles = ({ opened }: OwedItems, { items }: KeptHoldings): ItemKey[] => {
  const isHeld = (item: ItemKey): boolean => {
    const better = COVERED_BY[item];
    return items.has(item) || (better !== undefined && items.has(better));
  };
  return [...new Set(opened)].filter((item) => SINGLE_ITEMS.has(item) && !isHeld(item));
};

export { missingSingles };
