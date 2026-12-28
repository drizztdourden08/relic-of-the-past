/* @layer shared-asset-extraction @kind logic */
import type { SongState } from './tone-source.type';

const readLength = (state: SongState): number => {
  const first = state.next();
  return first & 0x80 ? ((first & 0x7f) << 8) | state.next() : first;
};

export { readLength };
