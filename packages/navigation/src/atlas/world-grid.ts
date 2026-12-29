/* @layer bridge-wasm @kind logic */
import { CELL_PX, WORLD_AREAS, WORLD_CELLS } from './atlas.constants';
import type { AtlasPlace } from './atlas-graph.type';
import { valueAt } from './value-at';
import type { WorldGrid } from './world-grid.type';

const isOutside = (row: number, column: number): boolean => row < 0 || column < 0 || row >= WORLD_CELLS || column >= WORLD_CELLS;

const worldGrid = (places: readonly AtlasPlace[]): WorldGrid => {
  const light = new Int32Array(WORLD_CELLS * WORLD_CELLS).fill(-1);
  const dark = light.slice();
  for (const { indoors, index, isDarkWorld, nodes, span, origin: [x, y] } of places) {
    if (indoors || index >= WORLD_AREAS) continue;
    const grid = isDarkWorld ? dark : light;
    for (let cell = 0; cell < span * span; cell += 1) {
      const row = Math.floor(cell / span) + y / CELL_PX;
      const column = (cell % span) + x / CELL_PX;
      if (!isOutside(row, column)) grid[row * WORLD_CELLS + column] = valueAt(nodes, cell, -1);
    }
  }
  return {
    light,
    dark,
    at: (isDark, row, column) => (isOutside(row, column) ? -1 : valueAt(isDark ? dark : light, row * WORLD_CELLS + column, -1)),
  };
};

export { worldGrid };
