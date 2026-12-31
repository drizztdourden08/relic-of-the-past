/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { INK, KIND, PEBBLE_INK } from './ground-kinds.constants';

const isRock = (ink: number | undefined): boolean => ink === INK.rockDark || ink === INK.rock;

const pebbleKinds = (entries: Uint8Array, count: (...inks: number[]) => number): Uint8Array | null => {
  const dark = count(INK.rockDark, INK.rock);
  if (dark < PEBBLE_INK.least || dark > PEBBLE_INK.most || dark + count(INK.soilDark, INK.soil) !== entries.length) return null;
  const kinds = new Uint8Array(entries.length).fill(KIND.dirt);
  for (let col = 0; col < TILE_PX; col += 1) {
    const column = Array.from({ length: TILE_PX }, (_, row) => entries[row * TILE_PX + col]);
    const top = column.findIndex((ink) => ink !== INK.soil), foot = column.map(isRock).lastIndexOf(true);
    if (top < 0) continue;
    for (let row = top; row <= foot; row += 1) kinds[row * TILE_PX + col] = KIND.detail;
  }
  return kinds;
};

export { pebbleKinds };
