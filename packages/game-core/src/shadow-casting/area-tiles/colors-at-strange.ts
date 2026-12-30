/* @layer bridge-wasm @kind logic */
import { TILE_PX } from './area-tiles.constants';
import type { AreaPixels } from './area-tiles.type';

const colorsAtStrange = ({ width, height, entries, palette, isInk }: AreaPixels, isStrange: (x: number, y: number) => boolean, { left, top }: { left: number; top: number }): Map<number, number> => {
  const counts = new Map<number, number>();
  const count = (x: number, y: number): void => {
    if (x < 0 || y < 0 || x >= width || y >= height || isStrange(x, y)) return;
    const entry = entries[y * width + x] ?? 0, color = palette[entry] ?? 0;
    if (isInk[entry] !== 1) counts.set(color, (counts.get(color) ?? 0) + 1);
  };
  for (let y = top; y < top + TILE_PX; y += 1) {
    for (let x = left; x < left + TILE_PX; x += 1) {
      if (!isStrange(x, y)) continue;
      count(x - 1, y);
      count(x + 1, y);
      count(x, y - 1);
      count(x, y + 1);
    }
  }
  return counts;
};

export { colorsAtStrange };
