/* @layer renderer-hud @kind logic */
import type { FileSelectFrame, NameCell, NameCellKind, NameGrid } from '@rotp/game-core';
import { GAP_WIDTH, GRID_START, LETTER_KIND, NOTHING, PAGE_ROWS, SPACES, SPACE_WIDTH } from './file-select.constants';
import type { LetterCell, LetterColumn, LetterPage } from './file-select.type';

const placedColumns = (grid: NameGrid, rows: readonly number[]): { columns: LetterColumn[]; wide: number } => {
  const holdsOnly = (column: number, kinds: readonly NameCellKind[]): boolean => (
    rows.every((row) => kinds.includes(grid.cells[row * grid.columns + column]?.kind ?? 'none'))
  );
  const order = Array.from({ length: grid.columns }, (_, i) => (i + GRID_START) % grid.columns);
  const columns: LetterColumn[] = [];
  let x = 0;
  let gap = 0;
  for (const column of order) {
    if (holdsOnly(column, NOTHING)) {
      gap = columns.length > 0 ? GAP_WIDTH : 0;
      continue;
    }
    x += gap;
    gap = 0;
    const wide = holdsOnly(column, SPACES) ? SPACE_WIDTH : 1;
    columns.push({ column, x, wide });
    x += wide;
  }
  return { columns, wide: x };
};

const isSameEnd = (last: LetterCell | undefined, cell: NameCell, x: number): last is LetterCell => (
  last !== undefined && cell.kind === 'end' && last.kind === LETTER_KIND.end && last.x + last.wide === x
);

const letterPage = (grid: NameGrid, { gridColumn, gridRow }: Pick<FileSelectFrame, 'gridColumn' | 'gridRow'>): LetterPage => {
  const page = Math.floor(gridRow / PAGE_ROWS);
  const rows = Array.from({ length: PAGE_ROWS }, (_, y) => page * PAGE_ROWS + y);
  const { columns, wide } = placedColumns(grid, rows);
  const cells = rows.flatMap((row, y) => columns.reduce<LetterCell[]>((line, { column, x, wide: cellWide }) => {
    const cell = grid.cells[row * grid.columns + column];
    if (!cell || cell.kind === 'none') return line;
    const isHere = row === gridRow && column === gridColumn;
    const last = line.at(-1);
    if (isSameEnd(last, cell, x)) return [...line.slice(0, -1), { ...last, wide: last.wide + cellWide, isHere: last.isHere || isHere }];
    return [...line, { kind: LETTER_KIND[cell.kind], word: cell.word, row, column, x, y, wide: cellWide, isHere }];
  }, []));
  return { cells, wide, tall: PAGE_ROWS, page, pages: Math.ceil(grid.rows / PAGE_ROWS) };
};

export { letterPage };
