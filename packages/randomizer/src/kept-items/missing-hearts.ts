/* @layer shared-game @kind logic */
import type { ItemKey } from '../world/item-ids';
import { FIRST_HEART_PIECES, HEART_ITEMS, MOST_HEART_PIECES } from './kept-items.constants';
import type { KeptHoldings, OwedItems } from './kept-items.type';

const piecesOf = (item: ItemKey): number => HEART_ITEMS.get(item) ?? 0;

const missingHearts = ({ opened, others }: OwedItems, { heartPieces }: KeptHoldings): ItemKey[] => {
  const all = [...others, ...opened].reduce((sum, item) => sum + piecesOf(item), FIRST_HEART_PIECES);
  let short = Math.min(MOST_HEART_PIECES, all) - heartPieces;
  const found = opened.filter((item) => HEART_ITEMS.has(item)).sort((left, right) => piecesOf(right) - piecesOf(left));
  return found.filter((item) => {
    if (piecesOf(item) > short) return false;
    short -= piecesOf(item);
    return true;
  });
};

export { missingHearts };
