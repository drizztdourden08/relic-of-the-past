/* @layer renderer-hud @kind logic */
import { BOOMERANG_ITEM, BOW_ITEM, ITEM_IDS, MUSHROOM, POWDER_ITEM } from './menu-data.constants';

const hudItemOf = (list: string, entry: string): number => {
  if (list === 'bows' || entry === 'bow') return BOW_ITEM;
  if (list === 'boomerangs') return BOOMERANG_ITEM;
  if (entry === MUSHROOM) return POWDER_ITEM;
  return ITEM_IDS.indexOf(entry) + 1;
};

export { hudItemOf };
