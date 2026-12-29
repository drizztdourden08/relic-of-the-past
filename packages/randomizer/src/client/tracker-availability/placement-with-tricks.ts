/* @layer bridge-wasm @kind logic */
import type { Placement } from '../../world/fill/placement.type';
import type { LogicTrickId } from '../../world/tricks';

const variants = new WeakMap<Placement, Map<string, Placement>>();

const placementWithTricks = (placement: Placement, tricks: readonly LogicTrickId[]): Placement => {
  const known = variants.get(placement) ?? new Map<string, Placement>();
  variants.set(placement, known);
  const key = tricks.join(',');
  const made = known.get(key) ?? { ...placement, tricks: tricks.length > 0 ? tricks : undefined };
  known.set(key, made);
  return made;
};

export { placementWithTricks };
