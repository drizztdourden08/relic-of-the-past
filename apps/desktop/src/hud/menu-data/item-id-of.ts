/* @layer renderer-hud @kind logic */
import { ITEM_IDS, MUSHROOM, MUSHROOM_VALUE, POWDER_ITEM } from './menu-data.constants';

const itemIdOf = (hudItem: number, saved: number): string => {
  if (hudItem === POWDER_ITEM && saved === MUSHROOM_VALUE) return MUSHROOM;
  return ITEM_IDS[hudItem - 1] ?? '';
};

export { itemIdOf };
