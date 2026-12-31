/* @layer bridge-wasm @kind logic */
import { PALETTE_ROW_COLORS, PERSON_ROW, PERSON_SHEET } from './sprite-replace.constants';
import type { PersonCells, SpriteTable } from './sprite-replace.type';

const firstFreeTarget = ({ casts, cells, streamed, palettes }: SpriteTable): number =>
  [...casts, ...cells, ...streamed, ...palettes].reduce((most, { target }) => Math.max(most, target + 1), 0);

const withPeople = (table: SpriteTable, people: readonly PersonCells[]): SpriteTable => {
  const first = firstFreeTarget(table);
  return {
    ...table,
    casts: [...table.casts, ...people.map(({ number }, index) => ({ kind: 'person' as const, id: number, target: first + index }))],
    cells: [...table.cells, ...people.flatMap(({ tiles }, index) => tiles.map(({ tile, pixels }) => ({ target: first + index, sheet: PERSON_SHEET, tile, pixels })))],
    palettes: [...table.palettes, ...people.map(({ colours }, index) => ({
      target: first + index, row: PERSON_ROW, followsGame: true, colors: Array.from({ length: PALETTE_ROW_COLORS }, (_, at) => colours[at] ?? 0),
    }))],
  };
};

export { withPeople };
