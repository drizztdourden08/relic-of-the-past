/* @layer bridge-wasm @kind logic */
import { BLACK_PICTURE, FILLER_SHARE, WALL_TILES } from './room-scene.constants';

const roofTiles = (pictures: readonly string[], depths: Uint8Array): Uint8Array => {
  const counts = new Map<string, number>();
  let deep = 0;
  for (const [cell, depth] of depths.entries()) {
    if (depth <= WALL_TILES) continue;
    const tile = pictures[cell] ?? BLACK_PICTURE;
    counts.set(tile, (counts.get(tile) ?? 0) + 1);
    deep += 1;
  }
  const isFiller = (cell: number): boolean => (counts.get(pictures[cell] ?? BLACK_PICTURE) ?? 0) > deep * FILLER_SHARE;
  return Uint8Array.from(depths, (depth, cell) => (depth > 0 && isFiller(cell) ? 1 : 0));
};

export { roofTiles };
