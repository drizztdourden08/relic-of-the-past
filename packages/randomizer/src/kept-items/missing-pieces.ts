/* @layer shared-game @kind logic */
import type { ItemKey } from '../world/item-ids';
import { MOST_PIECES, TRIFORCE_PIECE } from './kept-items.constants';
import type { KeptHoldings, OwedItems } from './kept-items.type';

const missingPieces = ({ opened, others }: OwedItems, { goalPieces }: KeptHoldings): ItemKey[] => {
  const found = opened.filter((item) => item === TRIFORCE_PIECE);
  const owed = Math.min(MOST_PIECES, found.length + others.filter((item) => item === TRIFORCE_PIECE).length);
  return found.slice(0, Math.max(0, owed - goalPieces));
};

export { missingPieces };
