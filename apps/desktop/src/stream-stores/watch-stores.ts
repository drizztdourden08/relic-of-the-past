/* @layer renderer-lib @kind logic */
import { MIRRORED_STORES } from './mirrored-stores.constants';
import type { MirrorGroup } from './stream-stores.type';

const watchStores = (group: MirrorGroup) => (listener: () => void): (() => void) => {
  const stops = MIRRORED_STORES[group].map((store) => store.watch(listener));
  return () => stops.forEach((stop) => stop());
};

export { watchStores };
