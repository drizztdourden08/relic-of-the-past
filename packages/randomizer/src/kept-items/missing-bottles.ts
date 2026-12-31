/* @layer shared-game @kind logic */
import type { ItemKey } from '../world/item-ids';
import { BOTTLES, MOST_BOTTLES } from './kept-items.constants';
import type { KeptHoldings, OwedItems } from './kept-items.type';

const missingBottles = ({ opened, others }: OwedItems, { bottles }: KeptHoldings): ItemKey[] => {
  const found = opened.filter((item) => BOTTLES.has(item));
  const owed = Math.min(MOST_BOTTLES, found.length + others.filter((item) => BOTTLES.has(item)).length);
  return found.slice(0, Math.max(0, owed - bottles));
};

export { missingBottles };
