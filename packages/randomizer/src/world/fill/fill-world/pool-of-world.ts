/* @layer shared-game @kind logic */
import { buildItemPool } from '../../pool/build-item-pool';
import type { ItemPool } from '../../pool/item-pool.type';
import type { PoolLocks } from '../../pool/build-item-pool/build-item-pool.type';
import type { World } from '../../world.type';
import type { FillWorldOptions } from '../fill-world.type';

const NO_POOL: ItemPool = {
  pool: [], progression: [], useful: [], filler: [], promotedHeartContainers: 0, dungeonItems: new Map(), prizes: [], startInventory: [],
};

// A finished seed names the item of every place, so whoever only reads it needs no pool.
const poolOfWorld = (world: World, locks: PoolLocks, options: FillWorldOptions): ItemPool => {
  const { isFinished, pickBottle, pickWeapon, pickFiller } = options;
  return isFinished === true ? NO_POOL : buildItemPool(world, locks, { pickBottle, pickWeapon, pickFiller });
};

export { poolOfWorld };
