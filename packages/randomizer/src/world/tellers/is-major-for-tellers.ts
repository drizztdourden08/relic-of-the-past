/* @layer shared-game @kind logic */
import { isProgressionUnder } from '../pool/progression-class';
import type { CapacityProfile } from '../capacity';
import type { ItemKey } from '../item-ids';
import type { SeedTellers } from './teller.type';

const isMajorForTellers = ({ majorItems }: SeedTellers, capacity: CapacityProfile): (item: ItemKey) => boolean => {
  if (majorItems === undefined) return isProgressionUnder(capacity);
  const chosen = new Set(majorItems);
  return (item) => chosen.has(item);
};

export { isMajorForTellers };
