/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { ITEM_SLOT_COUNT, buildItemCells } from '@rotp/game-data';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useLocalizedNames } from '../../PauseMenuView/behavior/useLocalizedNames';
import { wrapItemName } from '../../PauseMenuView/behavior/wrap-item-name';
import type { PauseNameKey } from '@rotp/game-data';
import type { ItemsSection } from '../../../compounds/PauseItemsScreen';
import type { ItemModel } from '../EnhancedPauseView.type';

const indexOf = (section: ItemsSection, cursor: number): number =>
  (section === 'bottles' ? ITEM_SLOT_COUNT + cursor : cursor);

const useItemModel = (section: ItemsSection, cursor: number): ItemModel => {
  const items = useGameUIStore((s) => s.inventory.items);
  const bottles = useGameUIStore((s) => s.inventory.bottles);
  const shared = useGameUIStore((s) => s.inventory.shared);
  const { itemName, bottleName } = useLocalizedNames();

  const cells = useMemo(() => buildItemCells(items, bottles, shared), [bottles, items, shared]);

  const nameOf = (key: PauseNameKey | undefined): string => {
    if (!key) return '';
    return key.kind === 'bottle' ? bottleName(key.value) : itemName(key.recordId, key.tier);
  };

  const nameLines = wrapItemName(nameOf(cells[indexOf(section, cursor)]?.nameKey));

  return {
    cells,
    items: cells.slice(0, ITEM_SLOT_COUNT),
    bottles: cells.slice(ITEM_SLOT_COUNT),
    nameLines,
  };
};

export { useItemModel };
