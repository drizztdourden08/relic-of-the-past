/* @layer shared-game @kind logic */
import { GRID_COLUMNS, GRID_START, TILE_CELLS, US_CELLS } from './name-grid.constants';
import type { SetCell } from './japanese-layout.type';

const isTileGrid = (grid: Uint8Array): boolean => grid.includes(TILE_CELLS.end) && !grid.includes(US_CELLS.none);

const gridCellsOf = (grid: Uint8Array): SetCell[] => {
  const isTiles = isTileGrid(grid);
  const codes = isTiles ? TILE_CELLS : US_CELLS;
  return [...grid].map((cell, i) => {
    const kind = (Object.keys(codes) as (keyof typeof US_CELLS)[]).find((name) => codes[name] === cell) ?? 'letter';
    return {
      kind,
      tile: isTiles ? cell : ((cell & 0xf0) << 1) | (cell & 0xf),
      row: Math.floor(i / GRID_COLUMNS),
      column: ((i % GRID_COLUMNS) - GRID_START + GRID_COLUMNS) % GRID_COLUMNS,
    };
  });
};

export { gridCellsOf };
