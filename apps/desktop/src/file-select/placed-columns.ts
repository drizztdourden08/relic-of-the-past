/* @layer renderer-hud @kind logic */
import type { NameCellKind, NameGrid } from '@rotp/game-core';
import { EDGE_WIDTH, GAP_WIDTH, GRID_START, NOTHING, SPACES, SPACE_WIDTH } from './file-select.constants';
import type { LetterColumn } from './file-select.type';

const spread = (empty: readonly number[], x: number, room: number): LetterColumn[] => empty.map((column, i) => ({
  column, x: x + (i * room) / empty.length, wide: room / empty.length,
}));

const placedColumns = (grid: NameGrid, rows: readonly number[]): { columns: LetterColumn[]; wide: number } => {
  const holdsOnly = (column: number, kinds: readonly NameCellKind[]): boolean => (
    rows.every((row) => kinds.includes(grid.cells[row * grid.columns + column]?.kind ?? 'none'))
  );
  const order = Array.from({ length: grid.columns }, (_, i) => (i + GRID_START) % grid.columns);
  const first = Math.max(0, order.findIndex((column) => !holdsOnly(column, NOTHING)));
  const columns: LetterColumn[] = [];
  let x = 0;
  let empty: number[] = [];
  for (const column of [...order.slice(first), ...order.slice(0, first)]) {
    if (holdsOnly(column, NOTHING)) {
      empty.push(column);
      continue;
    }
    columns.push(...spread(empty, x, GAP_WIDTH));
    x += empty.length > 0 ? GAP_WIDTH : 0;
    empty = [];
    const wide = holdsOnly(column, SPACES) ? SPACE_WIDTH : 1;
    columns.push({ column, x, wide });
    x += wide;
  }
  return { columns: [...columns, ...spread(empty, x, EDGE_WIDTH)], wide: x };
};

export { placedColumns };
