/* @layer shared-game @kind logic */
import { balanceFiller } from '../balance-filler';
import type { ItemKey } from '../../item-ids';
import type { World } from '../../world.type';

const takeStartGear = (pool: ItemKey[], { options: { startGear } }: World): void => {
  if (startGear === undefined || startGear.extra) return;
  for (const item of startGear.items) {
    const index = pool.indexOf(item);
    if (index === -1) continue;
    pool.splice(index, 1);
    balanceFiller(pool, -1);
  }
};

export { takeStartGear };
