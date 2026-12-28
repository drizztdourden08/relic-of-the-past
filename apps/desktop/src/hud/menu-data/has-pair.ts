/* @layer renderer-hud @kind logic */
import { PAIR_BITS } from './shared-entries.constants';

const hasPair = (hudItem: number, shared: number): boolean => {
  const both = PAIR_BITS[hudItem] ?? 0;
  return both !== 0 && (shared & both) === both;
};

export { hasPair };
