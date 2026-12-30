/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { COMMON_GROUND, LOWEST_CLIFF } from './height-scene.constants';
import type { CliffSides, LevelCell } from './height-scene.type';

const groundEntries = ({ cols, width, entries, palette, isInk }: AreaPixels, tiles: readonly LevelCell[], { low, high }: CliffSides, known: ReadonlySet<number>): Set<number> => {
  const onGround = new Map<number, number>(), onFaces = new Map<number, number>();
  const count = (cell: number, into: Map<number, number>): void => {
    const start = Math.floor(cell / cols) * TILE_PX * width + (cell % cols) * TILE_PX;
    for (let row = start; row < start + TILE_PX * width; row += width) {
      for (const entry of entries.subarray(row, row + TILE_PX)) into.set(palette[entry] ?? 0, (into.get(palette[entry] ?? 0) ?? 0) + 1);
    }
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
  const isGround = (color: number): boolean => (onGround.get(color) ?? 0) / plain > Math.max(COMMON_GROUND, (onFaces.get(color) ?? 0) / faces);
  return new Set([...known, ...Array.from(palette.keys()).filter((entry) => entry > 0 && isInk[entry] !== 1 && isGround(palette[entry] ?? 0))]);
};

export { groundEntries };
