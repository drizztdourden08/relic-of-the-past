/* @layer shared-game @kind constants */
import type { ItemId } from '../types';

const TRAP_ITEMS = {
  bees: 'item-128',
  bomb: 'item-205',
  pain: 'item-206',
  bunny: 'item-207',
  dizzy: 'item-208',
  thief: 'item-209',
  magic: 'item-210',
  bag: 'item-211',
} as const satisfies Record<string, ItemId>;

const TRAP_ITEM_IDS: readonly ItemId[] = Object.values(TRAP_ITEMS);

const TRAP_VIRT_FIRST = 0x91;

export { TRAP_ITEMS, TRAP_ITEM_IDS, TRAP_VIRT_FIRST };
