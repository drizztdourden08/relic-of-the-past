/* @layer shared-game @kind logic */
import type { NameTable } from '../../types';
import { menuSlotRef } from './menu-slot';

const writeMenuSlot = (names: NameTable, slot: string, text: string): void => {
  const ref = menuSlotRef(slot);
  if (ref.table === 'bottles') names.bottles[ref.content] = text;
  else if (ref.table === 'labels') names.labels[ref.key] = text;
  else names.items[ref.key] = text;
};

export { writeMenuSlot };
