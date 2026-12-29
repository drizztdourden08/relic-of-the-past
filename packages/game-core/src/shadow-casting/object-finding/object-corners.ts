/* @layer bridge-wasm @kind logic */
import type { ShadowObject } from '../../shadow-casting-types';
import { COMMON_TILE_PLACES, CORNER_SHIFT } from './object-finding.constants';
import type { TileIndex } from './object-finding.type';

const objectCorners = ({ tiles, cols }: ShadowObject, index: TileIndex, areaCols: number): [col: number, row: number][] => {
  const corners = new Set<number>();
  for (const [cell, tile] of tiles.entries()) {
    const places = tile === null ? undefined : index.get(tile);
    if (!places || places.length > COMMON_TILE_PLACES) continue;
    for (const place of places) {
      const col = (place % areaCols) - (cell % cols), row = Math.floor(place / areaCols) - Math.floor(cell / cols);
      corners.add((row + CORNER_SHIFT) * CORNER_SHIFT * 2 + col + CORNER_SHIFT);
    }
  }
  return [...corners].map((corner) => [
    (corner % (CORNER_SHIFT * 2)) - CORNER_SHIFT, Math.floor(corner / (CORNER_SHIFT * 2)) - CORNER_SHIFT,
  ]);
};

export { objectCorners };
