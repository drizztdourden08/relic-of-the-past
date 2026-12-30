/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { AreaPixels } from '../../shadow-casting/area-tiles';

const openPixels = ({ width, height, cols }: AreaPixels, open: Uint8Array): Uint8Array => {
  const out = new Uint8Array(width * height);
  for (const [cell, isOpen] of open.entries()) {
    if (!isOpen) continue;
    const start = Math.floor(cell / cols) * TILE_PX * width + (cell % cols) * TILE_PX;
    for (let row = 0; row < TILE_PX; row += 1) out.fill(1, start + row * width, start + row * width + TILE_PX);
  }
  return out;
};

export { openPixels };
