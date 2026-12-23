/* @layer shared-game @kind logic */
import type { NameTable, PauseLabelKey } from '../../types';
import { BOTTLE_PREFIX, LABEL_PREFIX } from '../../variables/variables.constants';

type MenuSlotRef =
  | { table: 'items'; key: string }
  | { table: 'bottles'; content: number }
  | { table: 'labels'; key: PauseLabelKey };

const menuSlotRef = (slot: string): MenuSlotRef => {
  if (slot.startsWith(BOTTLE_PREFIX)) return { table: 'bottles', content: Number(slot.slice(BOTTLE_PREFIX.length)) };
  if (slot.startsWith(LABEL_PREFIX)) return { table: 'labels', key: slot.slice(LABEL_PREFIX.length) as PauseLabelKey };
  return { table: 'items', key: slot };
};

const readMenuSlot = (names: NameTable, slot: string): string | null => {
  const ref = menuSlotRef(slot);
  if (ref.table === 'bottles') return names.bottles[ref.content] ?? null;
  if (ref.table === 'labels') return names.labels[ref.key] ?? null;
  return names.items[ref.key] ?? null;
};

const writeMenuSlot = (names: NameTable, slot: string, text: string): void => {
  const ref = menuSlotRef(slot);
  if (ref.table === 'bottles') names.bottles[ref.content] = text;
  else if (ref.table === 'labels') names.labels[ref.key] = text;
  else names.items[ref.key] = text;
};

export { menuSlotRef, readMenuSlot, writeMenuSlot };
export type { MenuSlotRef };
