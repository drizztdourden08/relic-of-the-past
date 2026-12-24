/* @layer renderer-widgets @kind hook */
import { useCallback } from 'react';
import { cheatSetDungeonItem, cheatSetInventorySlot, deliverItem } from '@app/game';
import type { SlotWrite } from '@app/compounds/InventoryEditor';
import { CHEAT_SOURCE, PROGRESS_SLOT } from '../ItemsTab.constants';

const useSlotWrite = () => useCallback((write: SlotWrite): void => {
  if (write.op === 'give') {
    deliverItem({ itemId: write.receiveItemId, message: write.label, source: CHEAT_SOURCE });
    return;
  }
  if (write.op === 'progress') {
    cheatSetInventorySlot(PROGRESS_SLOT[write.kind], write.value);
    return;
  }
  if (write.op === 'dungeon') {
    cheatSetDungeonItem(write.kind, write.palaceIndex, write.on);
    return;
  }
  cheatSetInventorySlot(write.slot, write.value);
}, []);

export { useSlotWrite };
