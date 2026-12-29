/* @layer shared-game @kind logic */
import { BIG_SKELETON_KEY, SKELETON_KEY } from '@rotp/game-data';
import type { DungeonKeySetting } from '../../dungeon-keys';
import type { ItemKey } from '../../item-ids';

const skeletonKeysOf = ({ skeleton, bigSkeleton }: DungeonKeySetting): ItemKey[] =>
  [...(skeleton ? [SKELETON_KEY] : []), ...(bigSkeleton ? [BIG_SKELETON_KEY] : [])];

export { skeletonKeysOf };
