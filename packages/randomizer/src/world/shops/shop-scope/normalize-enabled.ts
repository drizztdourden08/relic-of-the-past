/* @layer shared-game @kind logic */
import { CANONICAL_SLOTS } from '../shop-slot-facts';

const normalizeEnabled = (enabled: Iterable<number>): number[] =>
  [...new Set(enabled)]
    .filter((index) => Number.isInteger(index) && index >= 0 && index < CANONICAL_SLOTS.length)
    .sort((a, b) => a - b);

export { normalizeEnabled };
