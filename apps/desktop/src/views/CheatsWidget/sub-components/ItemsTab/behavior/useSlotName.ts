/* @layer renderer-widgets @kind hook */
import { useCallback } from 'react';
import { getSlotSprite } from '@app/composites/PauseItemSlot';
import { isSlotOwned, slotValueOf } from '@app/compounds/InventoryEditor';
import type { SlotName, SlotSpec } from '@app/compounds/InventoryEditor';
import { BOTTLE_SLOT_INDEX, EMPTY_BOTTLE, EMPTY_NAME } from '@app/compounds/InventoryEditor/InventoryEditor.constants';
import { useLocalizedNames } from '@app/views/PauseMenuView/behavior/useLocalizedNames';
import { itemNameKeyForSlot } from '@app/views/PauseMenuView/behavior/item-name-key';
import { wrapName } from '@app/views/PauseMenuView/behavior/wrap-name';
import type { NamedView } from '../ItemsTab.type';

/** The name panel's text for a hovered slot, read from the inventory the caller shows. */
const useSlotName = (specs: Map<number, SlotSpec>, view: NamedView) => {
  const { items, bottles, equipment } = view;
  const { itemName, bottleName } = useLocalizedNames();

  const gridName = useCallback((slot: number): SlotName => {
    const held = items[slot] ?? 0;
    const owned = held > 0;
    const probe = items.map((value, i) => (i === slot && !owned ? 1 : value));
    const key = itemNameKeyForSlot(slot, probe);
    const keyName = key ? itemName(key.recordId, key.tier) : '';
    if (slot === BOTTLE_SLOT_INDEX) {
      const content = owned ? (bottles[held - 1] ?? 0) : EMPTY_BOTTLE;
      const name = owned ? bottleName(content) : keyName;
      return { lines: wrapName(name), sprite: getSlotSprite(slot, content), owned };
    }
    return { lines: wrapName(keyName), sprite: getSlotSprite(slot, probe[slot] ?? 1), owned };
  }, [items, bottles, itemName, bottleName]);

  const equipName = useCallback((spec: SlotSpec): SlotName => {
    const value = slotValueOf(spec, { items, equipment });
    const owned = isSlotOwned(spec, value);
    const shown = owned ? spec.tiers.find((t) => t.value === value) : spec.tiers.find((t) => t.value > 0);
    if (!shown) return EMPTY_NAME;
    return { lines: wrapName(shown.label), sprite: shown.sprite, owned };
  }, [items, equipment]);

  return useCallback((slot: number | null): SlotName => {
    if (slot === null) return EMPTY_NAME;
    const spec = specs.get(slot);
    if (!spec) return EMPTY_NAME;
    return spec.place === 'grid' ? gridName(slot) : equipName(spec);
  }, [specs, gridName, equipName]);
};

export { useSlotName };
