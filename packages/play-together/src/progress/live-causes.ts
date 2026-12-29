/* @layer shared-together @kind logic */
import { LOADED, NO_PLACE } from './progress.constants';
import { wordAt } from './word-at';

const liveCauses = (before: Uint8Array, now: Uint8Array): { at: number; bits: number }[] => {
  const at = wordAt(now, LOADED.room);
  if (at === NO_PLACE || at !== wordAt(before, LOADED.room)) return [];
  const added = wordAt(now, LOADED.roomFlags) & ~wordAt(before, LOADED.roomFlags);
  return [{ at, bits: added & 0xff }, { at: at + 1, bits: added >> 8 }];
};

export { liveCauses };
