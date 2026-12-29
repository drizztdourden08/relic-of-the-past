/* @layer shared-game @kind logic */
import { DUNGEON_ITEM_KIND_SHIFT, DUNGEON_ITEM_VIRT_FIRST, KEYLESS_KIND_BY_ID } from './dungeon-item-receive-id.constants';
import { isDungeonItemReceiveId } from './is-dungeon-item-receive-id';

const dungeonItemKindOfReceiveId = (id: number): number | undefined => {
  if (!isDungeonItemReceiveId(id)) return undefined;
  return KEYLESS_KIND_BY_ID.get(id) ?? (id - DUNGEON_ITEM_VIRT_FIRST) >> DUNGEON_ITEM_KIND_SHIFT;
};

export { dungeonItemKindOfReceiveId };
