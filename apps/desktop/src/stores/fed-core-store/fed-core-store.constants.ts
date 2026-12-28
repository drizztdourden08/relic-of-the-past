/* @layer renderer-stores @kind constants */
import type { FedCore } from './fed-core-store.type';

const NOTHING_FED: FedCore = {
  extraArmorPct: 0,
  menuState: 0,
  wantedItem: 0,
  ownedMax: [],
  prizeShuffle: false,
  playMinutes: 0,
};

export { NOTHING_FED };
