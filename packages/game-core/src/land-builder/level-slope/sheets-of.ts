/* @layer bridge-wasm @kind logic */
import { besideCells } from './beside-cells';
import { FACE_TILES, MOST_SHEETS, SHEET_APART } from './level-slope.constants';
import type { WideLevels } from './level-slope.type';

const sheetsOf = ({ size, cells, isSolved }: WideLevels): ReadonlyMap<number, readonly number[]> => {
  const sheets = new Map<number, number[]>(), levelAt = (cell: number): number => Number(cells[cell] ?? 0), waiting: (readonly [cell: number, sheet: number, steps: number])[] = [];
  const reach = (cell: number, sheet: number, steps: number): void => {
    const own = sheets.get(cell) ?? [];
    if (isSolved[cell] === 1 || own.length === MOST_SHEETS || own.some((one) => Math.abs(levelAt(one) - levelAt(sheet)) < SHEET_APART)) return;
    sheets.set(cell, [...own, sheet].sort((one, other) => levelAt(other) - levelAt(one)));
    waiting.push([cell, sheet, steps]);
  };
  for (const [cell, solved] of isSolved.entries()) if (solved === 1) for (const next of besideCells(cell, size)) reach(next, cell, 1);
  for (const [cell, sheet, steps] of waiting) if (steps < FACE_TILES) for (const next of besideCells(cell, size)) reach(next, sheet, steps + 1);
  return sheets;
};

export { sheetsOf };
