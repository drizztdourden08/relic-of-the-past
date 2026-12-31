/* @layer renderer-hud @kind logic */
import type { PauseMenuData } from '../../../hooks/hooks.type';
import { BOTTLE_ITEM_SLOT } from '../PauseMenuView.constants';
import type { ApartCell, ChosenCell } from '../PauseMenuView.type';

const chosenCell = (data: PauseMenuData, apart: readonly ApartCell[] | undefined): ChosenCell => {
  if (apart) {
    const index = apart.findIndex(({ hudItem }) => hudItem === data.equippedY);
    const cell = apart[index];
    const slot = cell?.slot ?? -1;
    return { index, slot, value: cell?.value ?? 0, isBottle: slot === BOTTLE_ITEM_SLOT };
  }
  const slot = data.equippedY > 0 ? data.equippedY - 1 : -1;
  const saved = data.items[slot] ?? 0;
  const isBottle = slot === BOTTLE_ITEM_SLOT && saved > 0;
  return { index: slot, slot, value: isBottle ? data.bottles[saved - 1] ?? 0 : saved, isBottle };
};

export { chosenCell };
