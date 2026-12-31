/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import type { LevelCell } from './height-scene.type';

const cellsBehind = ({ behind, cols, width }: AreaPixels): number[] => {
  const cells = new Set<number>();
  for (const [at, mark] of (behind ?? []).entries()) if (mark !== 0) cells.add(Math.floor(at / width / TILE_PX) * cols + Math.floor((at % width) / TILE_PX));
  return [...cells].sort((one, other) => one - other);
};

const cliffBehind = (levels: readonly LevelCell[], area: AreaPixels): LevelCell[] => {
  const { cols, attributes } = area, out = [...levels];
  const isUnderCliff = (cell: number): boolean => typeof out[cell] === 'number' && out[cell - cols] === 'cliff';
  const isBesideCliff = (cell: number): boolean => typeof out[cell] === 'number' && out[cell + cols] !== 'cliff' && (out[cell - 1] === 'cliff' || out[cell + 1] === 'cliff');
  const spread = (from: number, step: number): void => {
    const row = Math.floor(from / cols);
    for (let cell = from + step; Math.floor(cell / cols) === row && isUnderCliff(cell) && attributes[cell] !== 0; cell += step) out[cell] = 'cliff';
  };
  for (const cell of cellsBehind(area)) {
    const isUnder = isUnderCliff(cell);
    if (!isUnder && !isBesideCliff(cell)) continue;
    out[cell] = 'cliff';
    if (!isUnder) continue;
    spread(cell, -1);
    spread(cell, 1);
  }
  return out;
};

export { cliffBehind };
