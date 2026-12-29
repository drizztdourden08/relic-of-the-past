/* @layer shared-game @kind logic */
import { settingOfPlace, settingOfValues } from '../setting-pattern';
import { DUNGEON_KEY_BLOCK } from './dungeon-key-block.constants';
import { isUniversalKeys } from '../universal-keys/is-universal-keys';
import { UNIVERSAL_KEY_BLOCK } from '../universal-keys/universal-key-block.constants';
import { DUNGEON_KEY_PLACES } from './dungeon-key-places.constants';
import { PLAIN_DUNGEON_KEYS } from './plain-dungeon-keys.constants';
import type { PartialOptionValues } from '../options.type';
import type { DungeonKeySetting } from './dungeon-keys.type';

const dungeonKeysOf = (values: PartialOptionValues): DungeonKeySetting => {
  if (isUniversalKeys(values)) {
    return { ...PLAIN_DUNGEON_KEYS, bigSkeleton: settingOfValues(UNIVERSAL_KEY_BLOCK, values).common.big_skeleton };
  }
  const setting = settingOfValues(DUNGEON_KEY_BLOCK, values);
  const places = DUNGEON_KEY_PLACES.map(([id, dungeon]) => ({ dungeon, ...settingOfPlace(setting, id) }));
  return {
    rings: new Set(places.filter(({ small }) => small === 'ring').map(({ dungeon }) => dungeon)),
    start: new Map(places.filter(({ small, start }) => small !== 'ring' && start > 0).map(({ dungeon, start }) => [dungeon, start])),
    skeleton: setting.common.skeleton,
    bigSkeleton: setting.common.big_skeleton,
  };
};

export { dungeonKeysOf };
