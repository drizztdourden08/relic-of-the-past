/* @layer bridge-wasm @kind logic */
import { CELL_PX, WORLD_AREAS, WORLD_CELLS } from './atlas.constants';
import type { AtlasPlace } from './atlas-graph.type';

interface WorldGrid {
  light: Int32Array;
  dark: Int32Array;
  at: (isDark: boolean, row: number, column: number) => number;
}

const worldGrid = (places: readonly AtlasPlace[]): WorldGrid => {
  const light = new Int32Array(WORLD_CELLS * WORLD_CELLS).fill(-1);
  const dark = light.slice();
  for (const { indoors, index, isDarkWorld, nodes, span, origin: [x, y] } of places) {
    if (indoors || index >= WORLD_AREAS) continue;
    const grid = isDarkWorld ? dark : light;
    for (let cell = 0; cell < span * span; cell += 1) {
      const row = Math.floor(cell / span) + y / CELL_PX;
      const column = (cell % span) + x / CELL_PX;
      if (row < WORLD_CELLS && column < WORLD_CELLS) grid[row * WORLD_CELLS + column] = nodes[cell] ?? -1;
    }
  }
  return {
    light,
    dark,
    at: (isDark, row, column) => (row < 0 || column < 0 || row >= WORLD_CELLS || column >= WORLD_CELLS
      ? -1
      : (isDark ? dark : light)[row * WORLD_CELLS + column] ?? -1),
  };
};

export { worldGrid };
export type { WorldGrid };
