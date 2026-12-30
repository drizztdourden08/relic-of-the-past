/* @layer shared-game @kind logic */
import { USEFUL_ITEMS } from '../item-classes.constants';
import { isSpareUnder } from './is-spare-under';
import { PRIZE_ITEMS } from '../prize-items.constants';
import { PROMOTED_HEART_CONTAINERS } from './build-item-pool.constants';
import type { ItemPool } from '../item-pool.type';
import type { ClassifiedPoolInput } from './build-item-pool.type';

const classifiedPoolOf = ({ pool, isProgression, dungeonItems, uncleWeapon }: ClassifiedPoolInput): ItemPool => ({
  pool,
  progression: pool.filter(isProgression),
  useful: pool.filter((item) => USEFUL_ITEMS.has(item) && !isProgression(item)),
  filler: pool.filter(isSpareUnder(isProgression)),
  ...(uncleWeapon !== undefined ? { uncleWeapon } : {}),
  promotedHeartContainers: PROMOTED_HEART_CONTAINERS,
  dungeonItems,
  prizes: PRIZE_ITEMS,
  startInventory: [],
});

export { classifiedPoolOf };
