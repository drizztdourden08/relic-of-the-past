/* @layer renderer-hud @kind logic */
import { BOTTLE_SLOT, FIRST_SEPARATE_BOTTLE } from '../HudView.constants';
import type { BoxedItem } from '../HudView.type';
import type { ChosenItem } from './boxed-item.type';

const boxedItem = ({ equippedY, items, bottles }: ChosenItem): BoxedItem => {
  if (equippedY >= FIRST_SEPARATE_BOTTLE) {
    return { itemId: BOTTLE_SLOT, itemValue: bottles[equippedY - FIRST_SEPARATE_BOTTLE] ?? 0 };
  }
  const saved = items[equippedY - 1] ?? 0;
  return { itemId: equippedY, itemValue: equippedY === BOTTLE_SLOT ? bottles[saved - 1] ?? 0 : saved };
};

export { boxedItem };
