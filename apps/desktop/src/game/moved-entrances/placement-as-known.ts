/* @layer bridge-wasm @kind logic */
import type { Placement } from '@rotp/randomizer';
import { knownEntrancesOf } from './known-entrances-of';

const variants = new WeakMap<Placement, Map<string, Placement>>();

const placementAsKnown = (placement: Placement): Placement => {
  if (placement.entrances === undefined) return placement;
  const entrances = knownEntrancesOf(placement.entrances);
  const key = entrances.filter(({ isUnknown }) => isUnknown === true).map(({ door }) => door).join();
  if (key === '') return placement;
  const held = variants.get(placement) ?? new Map<string, Placement>();
  variants.set(placement, held);
  const made = held.get(key) ?? { ...placement, entrances };
  held.set(key, made);
  return made;
};

export { placementAsKnown };
