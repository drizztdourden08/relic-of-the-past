/* @layer shared-game @kind logic */
import { countInPool } from '../../difficulty/count-in-pool';
import { balanceFiller } from '../balance-filler';
import { poolPartsOf } from './pool-parts-of';
import type { ItemKey } from '../../item-ids';
import type { World } from '../../world.type';

const takeStartGear = (pool: ItemKey[], { options: { startGear } }: World): void => {
  if (startGear === undefined || startGear.extra) return;
  for (const item of startGear.items) {
    const parts = poolPartsOf(item).find((each) => each.every((part) => countInPool(pool, part) >= each.length)) ?? [];
    for (const part of parts) pool.splice(pool.indexOf(part), 1);
    balanceFiller(pool, -parts.length);
  }
};

export { takeStartGear };
