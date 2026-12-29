/* @layer shared-game @kind logic */
import {
  DUNGEON_ITEM_KIND_SHIFT, DUNGEON_ITEM_NATIVE_IDS, DUNGEON_ITEM_VIRT_FIRST, KEYLESS_ID_BY_KIND, KEYLESS_PALACE_INDEX,
} from './dungeon-item-receive-id.constants';
import { isDungeonItemReceiveId } from './is-dungeon-item-receive-id';

const dungeonItemReceiveIdOf = (kind: number, palaceIndex: number): number | undefined => {
  if (palaceIndex === KEYLESS_PALACE_INDEX) return KEYLESS_ID_BY_KIND.get(kind);
  if (kind < 0 || kind >= DUNGEON_ITEM_NATIVE_IDS.length || palaceIndex < 0 || palaceIndex > KEYLESS_PALACE_INDEX) return undefined;
  const id = DUNGEON_ITEM_VIRT_FIRST | (kind << DUNGEON_ITEM_KIND_SHIFT) | palaceIndex;
  return isDungeonItemReceiveId(id) ? id : undefined;
};

export { dungeonItemReceiveIdOf };
