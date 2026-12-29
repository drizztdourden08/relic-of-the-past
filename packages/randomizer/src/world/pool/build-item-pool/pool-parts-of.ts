/* @layer shared-game @kind logic */
import { PIECES_PER_HEART } from '../../difficulty/difficulty';
import { BOTTLE_ITEMS } from '../../item-groups';
import { ITEM } from '../../item-ids';
import type { ItemId } from '@rotp/game-data';
import type { ItemKey } from '../../item-ids';

const poolPartsOf = (item: ItemKey): readonly (readonly ItemKey[])[] => {
  if (item === ITEM.bossHeartContainer) {
    return [[item], [ITEM.sanctuaryHeartContainer], Array<ItemKey>(PIECES_PER_HEART).fill(ITEM.pieceOfHeart)];
  }
  return BOTTLE_ITEMS.includes(item as ItemId) ? [[item], ...BOTTLE_ITEMS.map((bottle) => [bottle])] : [[item]];
};

export { poolPartsOf };
