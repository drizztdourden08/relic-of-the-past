/* @layer shared-game @kind constants */
import { ITEM_SLOTS } from '../pack-set/names-from-screens.constants';
import type { ItemSlot } from '../pack-set/names-from-screens.type';

const NAMED_ENTRIES: readonly ItemSlot[] = [
  ...ITEM_SLOTS,
  { table: 'items', entry: 0, key: 'item-012-1' },
  { table: 'bow', entry: 0, key: 'item-012-1' },
  { table: 'bow', entry: 1, key: 'item-012-1' },
  { table: 'bow', entry: 2, key: 'item-012-2' },
  { table: 'items', entry: 1, key: 'item-013-1' },
  { table: 'items', entry: 13, key: 'item-034-1' },
  { table: 'flute', entry: 1, key: 'item-021-1' },
];

export { NAMED_ENTRIES };
