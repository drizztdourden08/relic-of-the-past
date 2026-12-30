/* @layer shared-game @kind constants */
import type { ItemPool } from '../../pool/item-pool.type';

const NO_POOL: ItemPool = {
  pool: [], progression: [], useful: [], filler: [], promotedHeartContainers: 0, dungeonItems: new Map(), prizes: [], startInventory: [],
};

export { NO_POOL };
