/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { COMMON_GROUND, LOWEST_CLIFF } from './height-scene.constants';
import type { CliffSides, LevelCell } from './height-scene.type';

const groundEntries = ({ cols, width, entries }: AreaPixels, tiles: readonly LevelCell[], { low, high }: CliffSides, known: ReadonlySet<number>): Set<number> => {
  const onGround = new Uint32Array(256), onFaces = new Uint32Array(256);
  const count = (cell: number, into: Uint32Array): void => {
    const start = Math.floor(cell / cols) * TILE_PX * width + (cell % cols) * TILE_PX;
    for (let row = 0; row < TILE_PX; row += 1) for (const entry of entries.subarray(start + row * width, start + row * width + TILE_PX)) into[entry] = (into[entry] ?? 0) + 1;
  };
  const isInside = (cell: number): boolean => [cell - 1, cell + 1, cell - cols, cell + cols].every((next) => tiles[next] === 'cliff');
  let plain = 1, faces = 1;
  for (const [cell, tile] of tiles.entries()) {
    if (typeof tile === 'number') {
      count(cell, onGround);
      plain += TILE_PX * TILE_PX;
    } else if (tile === 'cliff' && (high[cell] ?? 0) - (low[cell] ?? 0) >= LOWEST_CLIFF && isInside(cell)) {
      count(cell, onFaces);
      faces += TILE_PX * TILE_PX;
    }
  }
  const found = new Set(known);
  for (const [entry, amount] of onGround.entries()) if (amount / plain > Math.max(COMMON_GROUND, (onFaces[entry] ?? 0) / faces)) found.add(entry);
  return found;
};

export { groundEntries };
