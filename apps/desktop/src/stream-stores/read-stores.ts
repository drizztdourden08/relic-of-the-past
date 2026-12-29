/* @layer renderer-lib @kind logic */
import type { StoreSnapshots } from '@rotp/stream-views';
import { MIRRORED_STORES } from './mirrored-stores.constants';
import type { MirrorGroup } from './stream-stores.type';

const readStores = (group: MirrorGroup): StoreSnapshots =>
  Object.fromEntries(MIRRORED_STORES[group].map((store) => [store.name, store.read()]));

export { readStores };
