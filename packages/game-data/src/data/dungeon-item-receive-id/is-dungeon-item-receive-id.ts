/* @layer shared-game @kind logic */
import {
  DUNGEON_ITEM_KIND_SHIFT, DUNGEON_ITEM_PALACE_COUNT, DUNGEON_ITEM_PALACE_MASK, DUNGEON_ITEM_VIRT_FIRST, DUNGEON_ITEM_VIRT_LAST,
  KEYLESS_PALACE_INDEX, KEY_KIND_COUNT,
} from './dungeon-item-receive-id.constants';

const isDungeonItemReceiveId = (id: number): boolean => {
  if (!Number.isInteger(id) || id < DUNGEON_ITEM_VIRT_FIRST || id > DUNGEON_ITEM_VIRT_LAST) return false;
  const palace = id & DUNGEON_ITEM_PALACE_MASK;
  const block = (id - DUNGEON_ITEM_VIRT_FIRST) >> DUNGEON_ITEM_KIND_SHIFT;
  return palace < DUNGEON_ITEM_PALACE_COUNT || (palace === KEYLESS_PALACE_INDEX && block < KEY_KIND_COUNT);
};

export { isDungeonItemReceiveId };
