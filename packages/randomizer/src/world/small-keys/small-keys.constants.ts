/* @layer shared-game @kind constants */
import { DUNGEON_ORDER } from '../fill/dungeon-order.constants';
import { worldDungeonOf } from '../world-dungeon';
import { KEY_RING_OF_DUNGEON } from '@rotp/game-data';
import type { ItemId } from '@rotp/game-data';

const MOST_KEYS_ASKED = 8;

const SMALL_KEY_ITEMS: readonly ItemId[] = DUNGEON_ORDER
  .map((id) => worldDungeonOf(id).smallKey)
  .filter((id): id is ItemId => id !== null);

const KEY_RING_BY_SMALL_KEY: ReadonlyMap<ItemId, ItemId> = new Map(DUNGEON_ORDER.flatMap((id) => {
  const ring = KEY_RING_OF_DUNGEON[id];
  const { smallKey } = worldDungeonOf(id);
  return ring === undefined || smallKey === null ? [] : [[smallKey, ring] as const];
}));

export { KEY_RING_BY_SMALL_KEY, MOST_KEYS_ASKED, SMALL_KEY_ITEMS };
