/* @layer shared-game @kind logic */
import { menuSlotRef } from '../names/menu/menu-slot';
import { BOTTLE_COUNT, FIRST_BOTTLE_CONTENT, FIRST_BOTTLE_ENTRY } from '../pack-set/names-from-screens.constants';
import { NAMED_ENTRIES } from './pause-slot.constants';
import type { PauseSlot } from './pause-slot.type';

const pauseSlotsOf = (slot: string): PauseSlot[] => {
  const ref = menuSlotRef(slot);
  if (ref.table === 'labels') return [];
  if (ref.table === 'items') {
    return NAMED_ENTRIES.filter((item) => item.key === ref.key).map(({ table, entry }) => ({ table, entry }));
  }
  const offset = ref.content - FIRST_BOTTLE_CONTENT;
  if (!Number.isInteger(offset) || offset < 0 || offset >= BOTTLE_COUNT) return [];
  return [{ table: 'bottles', entry: FIRST_BOTTLE_ENTRY + offset }];
};

export { pauseSlotsOf };
