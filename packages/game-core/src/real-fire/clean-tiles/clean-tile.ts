/* @layer bridge-wasm @kind logic */
import { KEEP, TILE_WORDS } from './clean-tiles.constants';

const planesOf = (digits: string, plane: number): { set: number; kept: number } => {
  let set = 0, kept = 0;
  for (const [at, digit] of Array.from(digits).entries()) {
    const bit = 0x80 >> at;
    if (digit === KEEP) kept |= bit;
    else if (Number.parseInt(digit, 16) >> plane & 1) set |= bit;
  }
  return { set, kept };
};

const cleanTile = (vram: Uint16Array, start: number, rows: string): void => {
  for (const [row, digits] of rows.split(' ').entries()) {
    for (const half of [0, 1]) {
      const at = start + half * (TILE_WORDS / 2) + row, word = vram[at] ?? 0;
      const low = planesOf(digits, half * 2), high = planesOf(digits, half * 2 + 1);
      vram[at] = (word & (low.kept | high.kept << 8)) | low.set | high.set << 8;
    }
  }
};

export { cleanTile };
