/* @layer shared-game @kind constants */
import type { DungeonKeySetting } from './dungeon-keys.type';

const PLAIN_DUNGEON_KEYS: DungeonKeySetting = {
  rings: new Set(), start: new Map(), skeleton: false, bigSkeleton: false,
};

export { PLAIN_DUNGEON_KEYS };
