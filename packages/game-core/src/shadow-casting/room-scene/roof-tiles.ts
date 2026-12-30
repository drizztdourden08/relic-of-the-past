/* @layer bridge-wasm @kind logic */
import { FILLER_SHARE, TILE_NUMBER, WALL_TILES } from './room-scene.constants';

const roofTiles = (words: Uint16Array, depths: Uint8Array): Uint8Array => {
  const counts = new Map<number, number>();
  let deep = 0;
  for (const [cell, depth] of depths.entries()) {
    if (depth <= WALL_TILES) continue;
    const tile = (words[cell] ?? 0) & TILE_NUMBER;
    counts.set(tile, (counts.get(tile) ?? 0) + 1);
    deep += 1;
  }
  const isFiller = (cell: number): boolean => (counts.get((words[cell] ?? 0) & TILE_NUMBER) ?? 0) > deep * FILLER_SHARE;
  return Uint8Array.from(depths, (depth, cell) => (depth > WALL_TILES && isFiller(cell) ? 1 : 0));
};

export { roofTiles };
