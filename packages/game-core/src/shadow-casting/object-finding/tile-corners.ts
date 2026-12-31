/* @layer bridge-wasm @kind logic */
import type { ShadowObject } from '../../shadow-casting-types';
import type { TileIndex } from './object-finding.type';

type TileCorner = readonly [col: number, row: number];

const tileCorners = ({ tiles, cols }: ShadowObject, index: TileIndex, areaCols: number, least: number): readonly TileCorner[] => {
  const hits = new Map<number, number>(), wide = areaCols + 2 * cols;
  for (const [cell, tile] of tiles.entries()) {
    for (const place of (tile === null ? undefined : index.get(tile)) ?? []) {
      const col = (place % areaCols) - (cell % cols), row = Math.floor(place / areaCols) - Math.floor(cell / cols), key = (row + cols) * wide + col + cols;
      hits.set(key, (hits.get(key) ?? 0) + 1);
    }
  }
  return [...hits].flatMap(([key, count]): TileCorner[] => (count >= least ? [[(key % wide) - cols, Math.floor(key / wide) - cols]] : []));
};

export { tileCorners };
