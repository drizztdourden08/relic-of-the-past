/* @layer bridge-wasm @kind logic */
import type { AreaSize, CliffSides, LevelCell } from './height-scene.type';
import { SIDE_LOOK } from './height-scene.constants';

const commonSides = ({ cols, rows }: AreaSize, tiles: readonly LevelCell[], { low, high }: CliffSides): CliffSides => {
  const nearWalls = (cell: number): number[] => {
    const col = cell % cols, row = Math.floor(cell / cols), near: number[] = [];
    for (let y = Math.max(0, row - SIDE_LOOK); y <= Math.min(rows - 1, row + SIDE_LOOK); y += 1) {
      for (let x = Math.max(0, col - SIDE_LOOK); x <= Math.min(cols - 1, col + SIDE_LOOK); x += 1) {
        if (tiles[y * cols + x] === 'cliff') near.push(y * cols + x);
      }
    }
    return near;
  };
  const isSame = (a: number, b: number): boolean => low[a] === low[b] && high[a] === high[b];
  const mostCommon = (cell: number): number => {
    const near = nearWalls(cell).sort((a, b) => (low[a] ?? 0) - (low[b] ?? 0) || (high[a] ?? 0) - (high[b] ?? 0));
    let best = cell, most = 0, run = 0;
    for (const [at, wall] of near.entries()) {
      run = at > 0 && isSame(wall, near[at - 1] ?? wall) ? run + 1 : 1;
      if (run < most || (run === most && !isSame(wall, cell))) continue;
      best = wall;
      most = run;
    }
    return best;
  };
  const taken = Int32Array.from(tiles, (tile, cell) => (tile === 'cliff' ? mostCommon(cell) : cell));
  return { low: low.map((_, cell) => low[taken[cell] ?? cell] ?? 0), high: high.map((_, cell) => high[taken[cell] ?? cell] ?? 0) };
};

export { commonSides };
