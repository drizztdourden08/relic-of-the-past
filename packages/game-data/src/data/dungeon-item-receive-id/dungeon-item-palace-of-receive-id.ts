/* @layer shared-game @kind logic */
import { DUNGEON_ITEM_PALACE_MASK, KEYLESS_KIND_BY_ID, KEYLESS_PALACE_INDEX } from './dungeon-item-receive-id.constants';
import { isDungeonItemReceiveId } from './is-dungeon-item-receive-id';

const dungeonItemPalaceOfReceiveId = (id: number): number | undefined => {
  if (!isDungeonItemReceiveId(id)) return undefined;
  return KEYLESS_KIND_BY_ID.has(id) ? KEYLESS_PALACE_INDEX : id & DUNGEON_ITEM_PALACE_MASK;
};

export { dungeonItemPalaceOfReceiveId };
