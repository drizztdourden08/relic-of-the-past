/* @layer shared-game @kind constants */
import type { DungeonId, ItemId } from '../types';

const KEY_RING_OF_DUNGEON: Readonly<Partial<Record<DungeonId, ItemId>>> = {
  'dungeon-001': 'item-190',
  'dungeon-002': 'item-191',
  'dungeon-003': 'item-192',
  'dungeon-004': 'item-193',
  'dungeon-005': 'item-194',
  'dungeon-006': 'item-195',
  'dungeon-007': 'item-196',
  'dungeon-008': 'item-197',
  'dungeon-009': 'item-198',
  'dungeon-010': 'item-199',
  'dungeon-011': 'item-200',
  'dungeon-012': 'item-201',
  'dungeon-013': 'item-202',
};

const SKELETON_KEY: ItemId = 'item-203';
const BIG_SKELETON_KEY: ItemId = 'item-204';
const UNIVERSAL_KEY: ItemId = 'item-163';

const KEY_RING_VIRT_FIRST = 0xa0;

const SHARED_KEY_VIRT_ID: Readonly<Partial<Record<ItemId, number>>> = {
  [SKELETON_KEY]: 0xce,
  [BIG_SKELETON_KEY]: 0xde,
  [UNIVERSAL_KEY]: 0xcf,
};

export { BIG_SKELETON_KEY, KEY_RING_OF_DUNGEON, KEY_RING_VIRT_FIRST, SHARED_KEY_VIRT_ID, SKELETON_KEY, UNIVERSAL_KEY };
