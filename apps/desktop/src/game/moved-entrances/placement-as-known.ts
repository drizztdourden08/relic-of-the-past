/* @layer bridge-wasm @kind logic */
import type { Placement } from '@rotp/randomizer';
import { usedDoorsNow } from './used-doors-now';

const variants = new WeakMap<Placement, Map<string, Placement>>();

const placementAsKnown = (placement: Placement): Placement => {
  const { entrances } = placement;
  if (entrances === undefined) return placement;
  const used = usedDoorsNow();
  const unknown = entrances.filter(({ door }) => !used.has(door));
  if (unknown.length === 0) return placement;
  const held = variants.get(placement) ?? new Map<string, Placement>();
  variants.set(placement, held);
  const key = unknown.map(({ door }) => door).join();
  const made = held.get(key) ?? {
    ...placement, entrances: entrances.map((moved) => (unknown.includes(moved) ? { ...moved, isUnknown: true } : moved)),
  };
  held.set(key, made);
  return made;
};

export { placementAsKnown };
