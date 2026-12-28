/* @layer bridge-wasm @kind logic */
import type { AcquiredSight } from './acquired-items.type';

const nextAcquired = (known: readonly string[], { owned, settle }: AcquiredSight): readonly string[] => {
  const kept = settle ? known.filter((id) => owned.includes(id)) : known;
  const fresh = owned.filter((id) => !kept.includes(id));
  return fresh.length === 0 && kept.length === known.length ? known : [...kept, ...fresh];
};

export { nextAcquired };
