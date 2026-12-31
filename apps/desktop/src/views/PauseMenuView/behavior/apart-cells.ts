/* @layer renderer-hud @kind logic */
import { SHARED_SLOT } from '@rotp/game-data';
import type { GameUIState } from '@rotp/game-data';
import {
  APART_ORDER, BOTTLE_COUNT, BOTTLE_ITEM_SLOT, FIRST_BOTTLE_ITEM, FLUTE_ITEM, FLUTE_SLOT, FLUTE_VALUE, SHOVEL_ITEM, SHOVEL_VALUE,
} from '../PauseMenuView.constants';
import type { ApartCell } from '../PauseMenuView.type';

const ownOrder = (order: readonly number[]): readonly number[] => {
  const bottles = order.filter((item) => item >= FIRST_BOTTLE_ITEM).length;
  return order[0] !== 0 && bottles === BOTTLE_COUNT ? order : APART_ORDER;
};

const splitValue = (hudItem: number, saved: number, shared: number): number => {
  const isShovel = hudItem === SHOVEL_ITEM;
  const isSaved = isShovel ? saved === SHOVEL_VALUE : saved >= FLUTE_VALUE;
  const isHeld = shared === 0 ? isSaved : (shared & (isShovel ? SHARED_SLOT.shovel : SHARED_SLOT.flute)) !== 0;
  if (!isHeld) return 0;
  return isShovel ? SHOVEL_VALUE : Math.max(FLUTE_VALUE, saved);
};

const cellOf = (hudItem: number, { items, bottles, shared }: GameUIState['inventory']): ApartCell => {
  if (hudItem >= FIRST_BOTTLE_ITEM) {
    return { hudItem, slot: BOTTLE_ITEM_SLOT, value: bottles[hudItem - FIRST_BOTTLE_ITEM] ?? 0 };
  }
  if (hudItem === SHOVEL_ITEM || hudItem === FLUTE_ITEM) {
    return { hudItem, slot: FLUTE_SLOT, value: splitValue(hudItem, items[FLUTE_SLOT] ?? 0, shared) };
  }
  return { hudItem, slot: hudItem - 1, value: items[hudItem - 1] ?? 0 };
};

const apartCells = (inventory: GameUIState['inventory']): ApartCell[] =>
  ownOrder(inventory.order).map((hudItem) => cellOf(hudItem, inventory));

export { apartCells };
