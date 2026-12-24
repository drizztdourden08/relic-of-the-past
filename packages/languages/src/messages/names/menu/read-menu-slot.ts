/* @layer shared-game @kind logic */
import type { NameTable, PauseLabelKey } from '../../types';
import { menuSlotRef } from './menu-slot';

const readMenuSlot = (names: NameTable, slot: string): string | null => {
  const ref = menuSlotRef(slot);
  if (ref.table === 'bottles') return names.bottles[ref.content] ?? null;
  if (ref.table === 'labels') {
    const labels: Partial<Record<PauseLabelKey, string>> = names.labels;
    return labels[ref.key] ?? null;
  }
  return names.items[ref.key] ?? null;
};

export { readMenuSlot };
