/* @layer bridge-wasm @kind logic */
import { FACE_TILES, MOST_SHEETS, SHEET_APART } from './level-slope.constants';
import type { WideLevels } from './level-slope.type';

const sheetsOf = ({ size, cells, isSolved }: WideLevels): ReadonlyMap<number, readonly number[]> => {
  const sheets = new Map<number, number[]>(), levelAt = (cell: number): number => Number(cells[cell] ?? 0), waiting: (readonly [cell: number, sheet: number, steps: number])[] = [];
  const beside = (cell: number): readonly number[] => [
    ...(cell % size > 0 ? [cell - 1] : []), ...(cell % size < size - 1 ? [cell + 1] : []), ...(cell >= size ? [cell - size] : []), ...(cell < size * (size - 1) ? [cell + size] : []),
  ];
  const reach = (cell: number, sheet: number, steps: number): void => {
    const own = sheets.get(cell) ?? [];
    if (isSolved[cell] === 1 || own.length === MOST_SHEETS || own.some((one) => Math.abs(levelAt(one) - levelAt(sheet)) < SHEET_APART)) return;
    sheets.set(cell, [...own, sheet].sort((one, other) => levelAt(other) - levelAt(one)));
    waiting.push([cell, sheet, steps]);
  };
  for (let cell = 0; cell < isSolved.length; cell += 1) if (isSolved[cell] === 1) for (const next of beside(cell)) reach(next, cell, 1);
  for (let at = 0; at < waiting.length; at += 1) {
    const [cell, sheet, steps] = waiting[at] ?? [0, 0, FACE_TILES];
    if (steps < FACE_TILES) for (const next of beside(cell)) reach(next, sheet, steps + 1);
  }
  return sheets;
};

export { sheetsOf };
