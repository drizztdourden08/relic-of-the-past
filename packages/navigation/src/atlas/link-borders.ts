/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceRecord } from '@rotp/game-data/world-atlas';
import type { AtlasEdgeList, AtlasPlace } from './atlas-graph.type';
import { BORDER_COST, BORDER_REACH, CELL_PX, STEPS } from './atlas.constants';
import type { WorldGrid } from './world-grid';

interface BorderLinks {
  grid: WorldGrid;
  edges: AtlasEdgeList;
  placeAt: readonly number[];
}

const linkBorders = (record: AtlasPlaceRecord, own: AtlasPlace, { grid, edges, placeAt }: BorderLinks): void => {
  const { nodes, span, origin: [x, y], isDarkWorld } = own;
  for (const [direction, line, first, last] of record.borders ?? []) {
    const [down, right] = STEPS[direction] ?? [0, 0];
    const passage = edges.passageOf({ kind: 'border', way: null });
    for (let along = first; along <= last; along += 1) {
      const [row, column] = down === 0 ? [along, line] : [line, along];
      const node = nodes[row * span + column] ?? -1;
      if (node < 0) continue;
      for (let reach = 1; reach <= BORDER_REACH; reach += 1) {
        const far = grid.at(isDarkWorld, y / CELL_PX + row + down * reach, x / CELL_PX + column + right * reach);
        if (far < 0 || placeAt[far] === placeAt[node]) continue;
        edges.add(node, far, BORDER_COST, 0, passage);
        break;
      }
    }
  }
};

export { linkBorders };
export type { BorderLinks };
