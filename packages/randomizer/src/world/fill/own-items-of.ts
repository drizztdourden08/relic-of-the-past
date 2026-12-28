/* @layer shared-game @kind logic */
import { KEY_DROP_LOCATIONS } from '../scope-tables';
import type { ItemKey } from '../item-ids';
import type { FillWorld } from './fill-world.type';

const ownItemsOf = ({ pool, lockedVanilla, keyDropShuffle }: FillWorld): ItemKey[] => [
  ...pool.pool,
  ...[...pool.dungeonItems.values()].flat(),
  ...pool.prizes,
  ...(pool.uncleWeapon === undefined ? [] : [pool.uncleWeapon]),
  ...[...lockedVanilla].flatMap(([location, item]) => (!keyDropShuffle && KEY_DROP_LOCATIONS.has(location) ? [] : [item])),
];

export { ownItemsOf };
