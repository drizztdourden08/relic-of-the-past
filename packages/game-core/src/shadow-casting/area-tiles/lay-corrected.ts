/* @layer bridge-wasm @kind logic */
import { TILE_PIXELS, TILE_PX } from './area-tiles.constants';
import type { AreaPixels, AreaTiles } from './area-tiles.type';

const layCorrected = ({ corrected, withoutShadows }: AreaTiles, { cols, width, entries }: AreaPixels): void => {
  if (!corrected) return;
  const { places } = corrected, pictures = withoutShadows ? corrected.bare : corrected.drawn;
  for (let at = 0; at + 1 < places.length; at += 2) {
    const cell = places[at] ?? 0, from = (places[at + 1] ?? 0) * TILE_PIXELS;
    const left = (cell % cols) * TILE_PX, top = Math.floor(cell / cols) * TILE_PX;
    for (let line = 0; line < TILE_PX; line += 1) entries.set(pictures.subarray(from + line * TILE_PX, from + (line + 1) * TILE_PX), (top + line) * width + left);
  }
};

export { layCorrected };
