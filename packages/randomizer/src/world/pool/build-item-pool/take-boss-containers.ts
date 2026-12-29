/* @layer shared-game @kind logic */
import { ITEM } from '../../item-ids';
import { balanceFiller } from '../balance-filler';
import type { ItemKey } from '../../item-ids';
import type { LocationKey } from '../../location-key';
import type { World } from '../../world.type';
import type { FillerPicker } from '../pool.type';

const takeBossContainers = (
  pool: ItemKey[], { options }: World, lockedScope: ReadonlySet<LocationKey>, pickFiller: FillerPicker | undefined,
): void => {
  const held = (options.bossSpots?.containers ?? []).filter((location) => !lockedScope.has(location));
  for (let left = held.length; left > 0; left -= 1) {
    const index = pool.lastIndexOf(ITEM.bossHeartContainer);
    if (index === -1) balanceFiller(pool, 1, pickFiller);
    else pool.splice(index, 1);
  }
};

export { takeBossContainers };
