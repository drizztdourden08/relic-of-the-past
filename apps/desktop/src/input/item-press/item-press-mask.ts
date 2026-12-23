/* @layer renderer-lib @kind logic */
import { setActiveItem } from '@rotp/game-core';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { ITEM_BIT, ITEM_PRESS_MS } from './item-press.constants';
import { itemPressState } from './item-press-state';

const itemPressMask = (): number => {
  if (itemPressState.hudItem === 0) return 0;
  const now = performance.now();
  if (itemPressState.downUntil === 0) {
    if (now > itemPressState.waitUntil) itemPressState.hudItem = 0;
    if (itemPressState.hudItem === 0 || useGameUIStore.getState().mode !== 'gameplay') return 0;
    setActiveItem(itemPressState.hudItem);
    itemPressState.downUntil = now + ITEM_PRESS_MS;
  }
  if (now < itemPressState.downUntil) return ITEM_BIT;
  itemPressState.hudItem = 0;
  return 0;
};

export { itemPressMask };
