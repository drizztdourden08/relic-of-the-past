/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { getSlotSprite } from '../../../composites/PauseItemSlot';
import type { PauseMenuData } from '../../../hooks/hooks.type';
import { BOTTLE_ITEM_SLOT } from '../PauseMenuView.constants';
import type { MenuSelection } from '../PauseMenuView.type';
import { derivedAbilityFlags } from './derived-ability-flags';
import { itemNameKeyForSlot } from './item-name-key';
import { pauseCells } from './pause-cells';
import { useLocalizedNames } from './useLocalizedNames';
import { wrapItemName } from './wrap-item-name';

const useMenuSelection = (data: PauseMenuData): MenuSelection => {
  const { items, equippedY, separateBottles } = data;
  const cells = pauseCells(data);
  const { slot, value } = cells[equippedY - 1] ?? { slot: -1, value: 0 };
  const isBottle = slot === BOTTLE_ITEM_SLOT && value > 0;

  const { itemName, bottleName } = useLocalizedNames();
  const selectedItemName = useMemo(() => {
    if (isBottle) return bottleName(value);
    const key = itemNameKeyForSlot(slot, items.map((held, at) => (at === slot ? value : held)));
    return key ? itemName(key.recordId, key.tier) : '';
  }, [isBottle, bottleName, itemName, items, slot, value]);
  const nameLines = useMemo(() => wrapItemName(selectedItemName), [selectedItemName]);

  return {
    cells,
    selectedIndex: equippedY - 1,
    isBottleSelected: isBottle && !separateBottles,
    bottleSlot: items[BOTTLE_ITEM_SLOT] ?? 0,
    nameLines,
    itemSprite: getSlotSprite(slot, value),
    abilityFlags: derivedAbilityFlags(data),
  };
};

export { useMenuSelection };
