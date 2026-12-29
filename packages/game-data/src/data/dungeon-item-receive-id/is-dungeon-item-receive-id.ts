/* @layer shared-game @kind logic */
import {
  DUNGEON_ITEM_PALACE_COUNT, DUNGEON_ITEM_PALACE_MASK, DUNGEON_ITEM_VIRT_FIRST, DUNGEON_ITEM_VIRT_LAST, KEYLESS_KIND_BY_ID,
} from './dungeon-item-receive-id.constants';

const isDungeonItemReceiveId = (id: number): boolean => {
  if (!Number.isInteger(id) || id < DUNGEON_ITEM_VIRT_FIRST || id > DUNGEON_ITEM_VIRT_LAST) return false;
  return (id & DUNGEON_ITEM_PALACE_MASK) < DUNGEON_ITEM_PALACE_COUNT || KEYLESS_KIND_BY_ID.has(id);
};

export { isDungeonItemReceiveId };
