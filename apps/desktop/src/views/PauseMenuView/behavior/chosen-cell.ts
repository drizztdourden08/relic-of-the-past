/* @layer renderer-hud @kind logic */
import type { PauseMenuData } from '../../../hooks/hooks.type';
import { BOTTLE_ITEM_SLOT } from '../PauseMenuView.constants';
import type { ApartCell, ChosenCell } from '../PauseMenuView.type';

const chosenApart = (equippedY: number, apart: readonly ApartCell[]): ChosenCell => {
  const index = apart.findIndex(({ hudItem }) => hudItem === equippedY);
  const { slot, value } = apart[index] ?? { slot: -1, value: 0 };
  return { index, slot, value, isBottle: slot === BOTTLE_ITEM_SLOT };
};

const chosenUsual = ({ equippedY, items, bottles }: PauseMenuData): ChosenCell => {
  const slot = equippedY > 0 ? equippedY - 1 : -1;
  const saved = items[slot] ?? 0;
  const isBottle = slot === BOTTLE_ITEM_SLOT && saved > 0;
  return { index: slot, slot, value: isBottle ? bottles[saved - 1] ?? 0 : saved, isBottle };
};

const chosenCell = (data: PauseMenuData, apart: readonly ApartCell[] | undefined): ChosenCell =>
  (apart ? chosenApart(data.equippedY, apart) : chosenUsual(data));

export { chosenCell };
