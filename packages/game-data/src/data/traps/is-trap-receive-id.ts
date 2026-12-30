/* @layer shared-game @kind logic */
import { TRAP_ITEM_IDS, TRAP_VIRT_FIRST } from './traps.constants';

const isTrapReceiveId = (id: number): boolean => id >= TRAP_VIRT_FIRST && id < TRAP_VIRT_FIRST + TRAP_ITEM_IDS.length;

export { isTrapReceiveId };
