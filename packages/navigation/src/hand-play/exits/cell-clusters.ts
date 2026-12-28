/* @layer bridge-wasm @kind logic */
import type { GridPos, WalkCell } from '@rotp/game-core';
import { GRID, NEIGHBOUR_STEPS } from '../hand-play.constants';
import { FLOORS } from './exits.constants';
import type { ExitPass } from './exits.type';

const cellClusters = ({ ground: { field }, base, indoors }: ExitPass, wanted: WalkCell): GridPos[][] => {
  const seen = new Set<string>();
  const clusters: GridPos[][] = [];
  for (const floor of indoors ? FLOORS : FLOORS.slice(0, 1)) {
    const isWanted = ({ row, col }: GridPos): boolean => row >= 0 && col >= 0 && row < GRID && col < GRID
      && !seen.has(`${floor}:${row}:${col}`) && field.cellAt(floor, base.row + row, base.col + col) === wanted;
    for (let at = 0; at < GRID * GRID; at += 1) {
      const start = { row: Math.floor(at / GRID), col: at % GRID };
      if (!isWanted(start)) continue;
      const cluster: GridPos[] = [];
      const queue = [start];
      for (const cell of queue) {
        if (!isWanted(cell)) continue;
        seen.add(`${floor}:${cell.row}:${cell.col}`);
        cluster.push(cell);
        queue.push(...NEIGHBOUR_STEPS.map(([down, right]) => ({ row: cell.row + down, col: cell.col + right })));
      }
      clusters.push(cluster);
    }
  }
  return clusters;
};

export { cellClusters };
