/* @layer renderer-hud @kind logic */
import type { FileSelectFrame, NameCell, NameGrid } from '@rotp/game-core';
import { LETTER_KIND, PAGE_ROWS } from './file-select.constants';
import { placedColumns } from './placed-columns';
import type { LetterCell, LetterPage } from './file-select.type';

const isSameEnd = (last: LetterCell | undefined, cell: NameCell, x: number): last is LetterCell => (
  last !== undefined && cell.kind === 'end' && last.kind === LETTER_KIND.end && last.x + last.wide === x
);

const letterPage = (grid: NameGrid, { gridColumn, gridRow }: Pick<FileSelectFrame, 'gridColumn' | 'gridRow'>): LetterPage => {
  const page = Math.floor(gridRow / PAGE_ROWS);
  const rows = Array.from({ length: PAGE_ROWS }, (_, y) => page * PAGE_ROWS + y);
  const { columns, wide } = placedColumns(grid, rows);
  const cells = rows.flatMap((row, y) => columns.reduce<LetterCell[]>((line, { column, x, wide: cellWide }) => {
    const cell = grid.cells[row * grid.columns + column];
    const isHere = row === gridRow && column === gridColumn;
    if (!cell || (cell.kind === 'none' && !isHere)) return line;
    const last = line.at(-1);
    if (isSameEnd(last, cell, x)) return [...line.slice(0, -1), { ...last, wide: last.wide + cellWide, isHere: last.isHere || isHere }];
    return [...line, { kind: LETTER_KIND[cell.kind === 'none' ? 'blank' : cell.kind], word: cell.word, row, column, x, y, wide: cellWide, isHere }];
  }, []));
  return { cells, wide, tall: PAGE_ROWS, page, pages: Math.ceil(grid.rows / PAGE_ROWS) };
};

export { letterPage };
