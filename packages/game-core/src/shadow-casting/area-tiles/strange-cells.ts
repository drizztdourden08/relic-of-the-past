/* @layer bridge-wasm @kind logic */
import { strangeGroundOf } from '@rotp/game-data/light-data';

const strangeCells = (hashes: Uint32Array): Map<number, readonly number[]> => {
  const known = new Map<number, readonly number[] | null>(), found = new Map<number, readonly number[]>();
  for (const [cell, hash] of hashes.entries()) {
    const before = known.get(hash), rows = before === undefined ? strangeGroundOf(hash) : before;
    if (before === undefined) known.set(hash, rows);
    if (rows) found.set(cell, rows);
  }
  return found;
};

export { strangeCells };
