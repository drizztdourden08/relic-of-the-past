/* @layer renderer-lib @kind logic */
import { ownsHudItem } from '../item-ownership';
import { ITEM_WAIT_MS } from './item-press.constants';
import { itemPressState } from './item-press-state';

const pressItemOnce = (hudItem: number): void => {
  if (!ownsHudItem(hudItem)) return;
  itemPressState.hudItem = hudItem;
  itemPressState.waitUntil = performance.now() + ITEM_WAIT_MS;
  itemPressState.downUntil = 0;
};

export { pressItemOnce };
