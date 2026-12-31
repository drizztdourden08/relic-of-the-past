/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { getSlotSprite } from '../../../composites/PauseItemSlot';
import type { PauseMenuData } from '../../../hooks/hooks.type';
import { useGameUIStore } from '../../../stores/game-ui-store';
import { BOTTLE_ITEM_SLOT } from '../PauseMenuView.constants';
import type { MenuSelection } from '../PauseMenuView.type';
import { apartCells } from './apart-cells';
import { chosenCell } from './chosen-cell';
import { derivedAbilityFlags } from './derived-ability-flags';
import { displayItemsOf } from './display-items';
import { itemNameKeyForSlot } from './item-name-key';
import { useLocalizedNames } from './useLocalizedNames';
import { wrapItemName } from './wrap-item-name';

const useMenuSelection = (data: PauseMenuData, isApart: boolean): MenuSelection => {
  const inventory = useGameUIStore((s) => s.inventory);
  const apart = useMemo(() => (isApart ? apartCells(inventory) : undefined), [inventory, isApart]);
  const bottleSlot = data.items[BOTTLE_ITEM_SLOT] ?? 0;
  const { index, slot, value, isBottle } = chosenCell(data, apart);

  const { itemName, bottleName } = useLocalizedNames();
  const nameLines = useMemo(() => {
    if (isBottle) return wrapItemName(isApart && value === 0 ? '' : bottleName(value));
    const key = itemNameKeyForSlot(slot, value);
    return wrapItemName(key ? itemName(key.recordId, key.tier) : '');
  }, [bottleName, isApart, isBottle, itemName, slot, value]);

  return {
    displayItems: displayItemsOf(data, bottleSlot),
    apart,
    selectedIndex: index,
    isBottleSelected: isBottle && !isApart,
    bottleSlot,
    nameLines,
    itemSprite: slot < 0 ? null : getSlotSprite(slot, value),
    abilityFlags: derivedAbilityFlags(data),
  };
};

export { useMenuSelection };
