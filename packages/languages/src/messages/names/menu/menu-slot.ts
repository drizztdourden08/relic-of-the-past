/* @layer shared-game @kind logic */
import type { PauseLabelKey } from '../../types';
import { BOTTLE_PREFIX, LABEL_PREFIX } from '../../variables/variables.constants';
import type { MenuSlotRef } from './menu-slot.type';

const menuSlotRef = (slot: string): MenuSlotRef => {
  if (slot.startsWith(BOTTLE_PREFIX)) return { table: 'bottles', content: Number(slot.slice(BOTTLE_PREFIX.length)) };
  if (slot.startsWith(LABEL_PREFIX)) return { table: 'labels', key: slot.slice(LABEL_PREFIX.length) as PauseLabelKey };
  return { table: 'items', key: slot };
};

export { menuSlotRef };
