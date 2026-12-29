/* @layer bridge-wasm @kind logic */
import { FALL, TILE_LINES, TILE_PX } from '../world-map-water.constants';

const fallCells = (water: Uint8Array, isLight: Uint8Array, size: number): Set<number> => {
  const falls = new Set<number>();
  for (let top = 0; top < size; top += TILE_PX) {
    for (let left = 0; left < size; left += TILE_PX) {
      const cells = TILE_LINES.flatMap((y) => TILE_LINES.map((x) => (top + y) * size + left + x)).filter((at) => water[at]);
      const lights = cells.filter((at) => isLight[at]).length;
      if (cells.length >= FALL.water && lights >= FALL.lights) cells.forEach((at) => falls.add(at));
    }
  }
  return falls;
};

export { fallCells };
