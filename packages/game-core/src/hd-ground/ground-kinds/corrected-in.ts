/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { correctedPictures } from './corrected-pictures';
import type { CellBox } from './ground-kinds.type';

const correctedIn = (tiles: AreaTiles, { left, top, right, bottom }: CellBox): AreaTiles['corrected'] => {
  const { corrected, cols } = tiles;
  if (!corrected) return null;
  const places = correctedPictures(tiles).places.flatMap(([cell, picture]) => {
    const col = cell % cols, row = Math.floor(cell / cols);
    return col >= left && col < right && row >= top && row < bottom ? [(row - top) * (right - left) + col - left, picture] : [];
  });
  return { ...corrected, places: Uint16Array.from(places) };
};

export { correctedIn };
