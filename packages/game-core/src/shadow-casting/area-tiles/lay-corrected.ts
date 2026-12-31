/* @layer bridge-wasm @kind logic */
import { BEHIND_BIT, TILE_PIXELS, TILE_PX } from './area-tiles.constants';
import type { AreaPixels, AreaTiles } from './area-tiles.type';

const layCorrected = ({ corrected, withoutShadows }: AreaTiles, out: AreaPixels): void => {
  if (!corrected) return;
  const { places } = corrected, { cols, width, entries } = out, pictures = withoutShadows ? corrected.bare : corrected.drawn;
  const behind = new Uint8Array(entries.length);
  for (let at = 0; at + 1 < places.length; at += 2) {
    const cell = places[at] ?? 0, from = (places[at + 1] ?? 0) * TILE_PIXELS, start = Math.floor(cell / cols) * TILE_PX * width + (cell % cols) * TILE_PX;
    for (let pixel = 0; pixel < TILE_PIXELS; pixel += 1) {
      const value = pictures[from + pixel] ?? 0, to = start + Math.floor(pixel / TILE_PX) * width + (pixel % TILE_PX);
      entries[to] = value & ~BEHIND_BIT;
      behind[to] = value & BEHIND_BIT;
    }
  }
  out.behind = behind;
};

export { layCorrected };
