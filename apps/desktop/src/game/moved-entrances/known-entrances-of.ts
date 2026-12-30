/* @layer bridge-wasm @kind logic */
import type { SeedEntrances } from '@rotp/randomizer';
import { usedDoorsNow } from './used-doors-now';

const knownEntrancesOf = (entrances: SeedEntrances): SeedEntrances => {
  if (entrances.length === 0) return entrances;
  const used = usedDoorsNow();
  return entrances.map((moved) => (used.has(moved.door) ? moved : { ...moved, isUnknown: true }));
};

export { knownEntrancesOf };
