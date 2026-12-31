/* @layer shared-game @kind logic */
import type { ItemKey } from '../world/item-ids';
import { FIRST_HEART_PIECES, HEART_ITEMS, MOST_HEART_PIECES } from './kept-items.constants';
import type { KeptHoldings, OwedItems } from './kept-items.type';
import { takeWithin } from './take-within';

const piecesOf = (item: ItemKey): number => HEART_ITEMS.get(item) ?? 0;

const missingHearts = ({ opened, others }: OwedItems, { heartPieces }: KeptHoldings): ItemKey[] => {
  const owed = [...others, ...opened].reduce((sum, item) => sum + piecesOf(item), FIRST_HEART_PIECES);
  return takeWithin(opened, Math.min(MOST_HEART_PIECES, owed) - heartPieces, piecesOf);
};

export { missingHearts };
