/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { SURFACE_BYTES } from '../ground-surfaces';
import { CELL_ROWS_PER_STEP, PEBBLE_SIDES } from './ground-kinds.constants';
import type { KindsDraft, KindsStep } from './ground-kinds.type';

const kindsAt = ({ looks, cols, rows }: KindsDraft, col: number, row: number): Uint8Array | undefined => {
  const look = looks[row * cols + col];
  if (!look?.asPebble) return look?.kinds;
  const isSoilAt = (x: number, y: number): boolean => x < 0 || y < 0 || x >= cols || y >= rows || looks[y * cols + x]?.isSoil === true;
  const sides = [isSoilAt(col - 1, row), isSoilAt(col + 1, row), isSoilAt(col, row - 1), isSoilAt(col, row + 1)].filter(Boolean);
  return sides.length >= PEBBLE_SIDES ? look.asPebble : look.kinds;
};

const layLooks = (draft: KindsDraft): KindsStep => {
  const { looks, cols, rows, width, kinds, entries, clean, wallInks, surface: { bytes } } = draft;
  const layTile = (col: number, row: number): void => {
    const own = kindsAt(draft, col, row), { entries: inks, clean: ground, marks } = looks[row * cols + col] ?? {};
    if (!own || !inks || !ground) return;
    for (let line = 0; line < TILE_PX; line += 1) {
      const to = (row * TILE_PX + line) * width + col * TILE_PX, from = line * TILE_PX;
      kinds.set(own.subarray(from, from + TILE_PX), to);
      entries.set(inks.subarray(from, from + TILE_PX), to);
      clean.set(ground.subarray(from, from + TILE_PX), to);
      if (wallInks !== entries) wallInks.set(ground.subarray(from, from + TILE_PX), to);
      if (marks) bytes.set(marks.subarray(from * SURFACE_BYTES, (from + TILE_PX) * SURFACE_BYTES), to * SURFACE_BYTES);
    }
  };
  let row = 0;
  return () => {
    for (const end = Math.min(rows, row + CELL_ROWS_PER_STEP); row < end; row += 1) {
      for (let col = 0; col < cols; col += 1) layTile(col, row);
    }
    return row >= rows;
  };
};

export { layLooks };
