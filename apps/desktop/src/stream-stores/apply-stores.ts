/* @layer renderer-lib @kind logic */
import type { StoreSnapshots } from '@rotp/stream-views';
import { MIRRORED_STORES } from './mirrored-stores.constants';
import type { MirrorGroup } from './stream-stores.type';

const applied = new Map<string, string>();

const applyStores = (group: MirrorGroup, snapshots: StoreSnapshots): void => {
  for (const store of MIRRORED_STORES[group]) {
    const packed = snapshots[store.name];
    const text = JSON.stringify(packed);
    if (packed === undefined || applied.get(store.name) === text) continue;
    applied.set(store.name, text);
    store.write(packed);
  }
};

export { applyStores };
