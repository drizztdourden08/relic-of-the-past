/* @layer shared-game @kind logic */
import type { ItemRecord } from '../types';
import { TRAP_ITEM_IDS, TRAP_VIRT_FIRST } from './traps.constants';

const trapReceiveIdOfRecord = (record: ItemRecord | undefined): number | undefined => {
  const kind = record === undefined ? -1 : TRAP_ITEM_IDS.indexOf(record.id);
  return kind === -1 ? undefined : TRAP_VIRT_FIRST + kind;
};

export { trapReceiveIdOfRecord };
