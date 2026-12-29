/* @layer shared-game @kind logic */
import {
  DUNGEON_ITEM_KIND_SHIFT, DUNGEON_ITEM_PALACE_MASK, DUNGEON_ITEM_VIRT_FIRST, KEYLESS_PALACE_INDEX, KEY_KIND_COUNT,
} from './dungeon-item-receive-id.constants';
import { isDungeonItemReceiveId } from './is-dungeon-item-receive-id';

const dungeonItemKindOfReceiveId = (id: number): number | undefined => {
  if (!isDungeonItemReceiveId(id)) return undefined;
  const block = (id - DUNGEON_ITEM_VIRT_FIRST) >> DUNGEON_ITEM_KIND_SHIFT;
  return (id & DUNGEON_ITEM_PALACE_MASK) === KEYLESS_PALACE_INDEX ? block + KEY_KIND_COUNT : block;
};

export { dungeonItemKindOfReceiveId };
