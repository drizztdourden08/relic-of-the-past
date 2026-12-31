/* @layer bridge-wasm @kind logic */
import { firstFreeTarget } from './first-free-target';
import { ITEM_SHEET, PALETTE_ROW_COLORS, PALETTE_ROWS } from './sprite-replace.constants';
import type { PersonCells, SpriteTable } from './sprite-replace.type';

const withItems = (table: SpriteTable, items: readonly PersonCells[]): SpriteTable => {
  const first = firstFreeTarget(table);
  const rows = Array.from({ length: PALETTE_ROWS }, (_, row) => row);
  return {
    ...table,
    casts: [...table.casts, ...items.map(({ number }, index) => ({ kind: 'item' as const, id: number, target: first + index }))],
    cells: [...table.cells, ...items.flatMap(({ tiles }, index) => tiles.map(({ tile, pixels }) => ({ target: first + index, sheet: ITEM_SHEET, tile, pixels })))],
    palettes: [...table.palettes, ...items.flatMap(({ colours }, index) => rows.map((row) => ({
      target: first + index, row, followsGame: true, colors: Array.from({ length: PALETTE_ROW_COLORS }, (_, at) => colours[at] ?? 0),
    })))],
  };
};

export { withItems };
