/* @layer shared-game @kind logic */
import {
  DUNGEON_ITEM_KIND_SHIFT, DUNGEON_ITEM_NATIVE_IDS, DUNGEON_ITEM_VIRT_FIRST, KEYLESS_PALACE_INDEX, KEY_KIND_COUNT,
} from './dungeon-item-receive-id.constants';
import { isDungeonItemReceiveId } from './is-dungeon-item-receive-id';

const dungeonItemReceiveIdOf = (kind: number, palaceIndex: number): number | undefined => {
  if (kind < 0 || kind >= DUNGEON_ITEM_NATIVE_IDS.length || palaceIndex < 0 || palaceIndex > KEYLESS_PALACE_INDEX) return undefined;
  const block = palaceIndex === KEYLESS_PALACE_INDEX ? kind - KEY_KIND_COUNT : kind;
  const id = DUNGEON_ITEM_VIRT_FIRST | (block << DUNGEON_ITEM_KIND_SHIFT) | palaceIndex;
  return block >= 0 && isDungeonItemReceiveId(id) ? id : undefined;
};

export { dungeonItemReceiveIdOf };
