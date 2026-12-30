/* @layer shared-game @kind logic */
import { TRAP_ITEM_IDS } from './traps.constants';

const isTrapItem = (item: string): boolean => TRAP_ITEM_IDS.some((trap) => trap === item);

export { isTrapItem };
