/* @layer shared-game @kind logic */
import type { ItemKey } from '../item-ids';
import type { FillWorld } from './fill-world.type';

const ownItemsOf = ({ pool, lockedVanilla, lockedDrops }: FillWorld): ItemKey[] => [
  ...pool.pool,
  ...[...pool.dungeonItems.values()].flat(),
  ...pool.prizes,
  ...(pool.uncleWeapon === undefined ? [] : [pool.uncleWeapon]),
  ...[...lockedVanilla].flatMap(([location, item]) => (lockedDrops.has(location) ? [] : [item])),
];

export { ownItemsOf };
