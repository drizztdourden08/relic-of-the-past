/* @layer shared-storage @kind logic */
import { FIRST_PAGE_SHEET } from '@rotp/game-core';
import type { SpriteTableCell, SpriteTablePalette } from '@rotp/game-core';
import { hexWord } from '../check/hex-word';
import type { CheckedSprite } from '../check/sprite-check.type';
import { planarCell } from './planar-cell';

type SpriteRows = { cells: SpriteTableCell[]; palettes: SpriteTablePalette[] };

const rowsOfSprite = ({ target: record, cells, replacement }: CheckedSprite, target: number): SpriteRows => ({
  cells: cells.flatMap(({ id, pixels }) => {
    const source = record.cells.find((cell) => cell.id === id)?.source;
    if (source?.from === 'sheet') return [{ target, sheet: source.sheet, tile: source.tile, pixels: planarCell(pixels) }];
    return source?.from === 'common' ? [{ target, sheet: FIRST_PAGE_SHEET, tile: source.tile, pixels: planarCell(pixels) }] : [];
  }),
  palettes: record.palettes.flatMap(({ id, row, followsGame }) => {
    const colors = replacement.palettes[id];
    return colors ? [{ target, row, followsGame, colors: colors.map(hexWord) }] : [];
  }),
});

export { rowsOfSprite };
