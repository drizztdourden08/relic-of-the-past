/* @layer bridge-wasm @kind logic */
import type { GridPos, WalkCell } from '@rotp/game-core';
import { GRID, NEIGHBOUR_STEPS } from '../hand-play.constants';
import { FLOORS } from './exits.constants';
import type { ExitPass } from './exits.type';

const takeCluster = (start: GridPos, take: (cell: GridPos) => boolean): GridPos[] => {
  const cluster: GridPos[] = [];
  const queue = [start];
  for (const cell of queue) {
    if (!take(cell)) continue;
    cluster.push(cell);
    queue.push(...NEIGHBOUR_STEPS.map(([down, right]) => ({ row: cell.row + down, col: cell.col + right })));
  }
  return cluster;
};

const cellClusters = ({ ground: { field }, base, indoors }: ExitPass, wanted: WalkCell): GridPos[][] =>
  (indoors ? FLOORS : FLOORS.slice(0, 1)).flatMap((floor) => {
    const seen = new Set<number>();
    const take = ({ row, col }: GridPos): boolean => {
      const isWanted = row >= 0 && col >= 0 && row < GRID && col < GRID
        && !seen.has(row * GRID + col) && field.cellAt(floor, base.row + row, base.col + col) === wanted;
      if (isWanted) seen.add(row * GRID + col);
      return isWanted;
    };
    return Array.from({ length: GRID * GRID }, (_unused, at) => takeCluster({ row: Math.floor(at / GRID), col: at % GRID }, take))
      .filter((cluster) => cluster.length > 0);
  });

export { cellClusters };
