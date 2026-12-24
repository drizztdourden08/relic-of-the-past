/* @layer bridge-wasm @kind logic */
import type { GridPos, ReachState } from '@rotp/game-core';
import { isReached } from './is-reached';

const nearestReached = (reachable: readonly ReachState[][], tile: GridPos, ring: number): GridPos | null => {
  let best: GridPos | null = null;
  let bestGap = Number.POSITIVE_INFINITY;
  for (let row = tile.row - ring; row <= tile.row + ring; row++) {
    for (let col = tile.col - ring; col <= tile.col + ring; col++) {
      if (!isReached(reachable, row, col)) continue;
      const gap = Math.abs(row - tile.row) + Math.abs(col - tile.col);
      if (gap < bestGap) {
        bestGap = gap;
        best = { row, col };
      }
    }
  }
  return best;
};

export { nearestReached };
