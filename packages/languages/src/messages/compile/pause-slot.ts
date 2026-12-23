/* @layer shared-game @kind logic */
import type { PauseTable } from '@rotp/asset-extraction';
import { menuSlotRef } from '../names/menu/menu-slot';
import {
  BOTTLE_COUNT, FIRST_BOTTLE_CONTENT, FIRST_BOTTLE_ENTRY, ITEM_SLOTS,
} from '../pack-set/names-from-screens.constants';

type PauseSlot = { table: PauseTable; entry: number };

const pauseSlotOf = (slot: string): PauseSlot | null => {
  const ref = menuSlotRef(slot);
  if (ref.table === 'labels') return null;
  if (ref.table === 'items') {
    const found = ITEM_SLOTS.find((item) => item.key === ref.key);
    return found ? { table: found.table, entry: found.entry } : null;
  }
  const offset = ref.content - FIRST_BOTTLE_CONTENT;
  if (!Number.isInteger(offset) || offset < 0 || offset >= BOTTLE_COUNT) return null;
  return { table: 'bottles', entry: FIRST_BOTTLE_ENTRY + offset };
};

export { pauseSlotOf };
export type { PauseSlot };
