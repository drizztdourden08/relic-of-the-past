/* @layer shared-game @kind logic */
import { buildItemPool } from '../../pool/build-item-pool';
import { NO_POOL } from './pool-of-world.constants';
import type { ItemPool } from '../../pool/item-pool.type';
import type { PoolLocks } from '../../pool/build-item-pool/build-item-pool.type';
import type { World } from '../../world.type';
import type { FillWorldOptions } from '../fill-world.type';

const poolOfWorld = (world: World, locks: PoolLocks, options: FillWorldOptions): ItemPool => {
  const { isFinished, pickBottle, pickWeapon, pickFiller } = options;
  return isFinished === true ? NO_POOL : buildItemPool(world, locks, { pickBottle, pickWeapon, pickFiller });
};

export { poolOfWorld };
