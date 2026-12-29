/* @layer shared-game @kind logic */
import { KEY_RING_BY_SMALL_KEY } from '../../small-keys';
import type { DungeonKeySetting } from '../../dungeon-keys';
import type { ItemKey } from '../../item-ids';
import type { WorldDungeon } from '../../region.type';

const bundledKeysOf = (items: readonly ItemKey[], { id, smallKey }: WorldDungeon, { rings }: DungeonKeySetting): ItemKey[] => {
  const ring = smallKey === null ? undefined : KEY_RING_BY_SMALL_KEY.get(smallKey);
  if (smallKey === null || ring === undefined || !rings.has(id) || !items.includes(smallKey)) return [...items];
  return [ring, ...items.filter((item) => item !== smallKey)];
};

export { bundledKeysOf };
