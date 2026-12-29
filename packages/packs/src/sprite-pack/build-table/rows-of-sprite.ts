/* @layer shared-storage @kind logic */
import { PALETTE_ROWS } from '@rotp/game-core';
import type { TargetPalette } from '@rotp/game-data';
import { hexWord } from '../check/hex-word';
import type { CheckedSprite } from '../check/sprite-check.type';
import type { SpriteRows, SpriteRowsInput } from './build-table.type';
import { colorsOfPalette } from './colors-of-palette';
import { rowsOfCell } from './rows-of-cell';

const rowsOf = ({ row, everyRow }: TargetPalette): number[] =>
  (everyRow ? Array.from({ length: PALETTE_ROWS }, (_, at) => at) : [row]);

const rowsOfSprite = ({ target: record, replacement }: CheckedSprite, { shown, gameCells, target }: SpriteRowsInput): SpriteRows => {
  const known = new Map(record.cells.map((cell) => [cell.id, cell]));
  const rows = shown.flatMap(({ id, pixels }) => {
    const cell = known.get(id);
    return cell ? [rowsOfCell(cell, { pixels, game: gameCells(record.id, id), target })] : [];
  });
  return {
    cells: rows.flatMap(({ cells }) => cells),
    streamed: rows.flatMap(({ streamed }) => streamed),
    palettes: record.palettes.flatMap((palette) => {
      const colors = colorsOfPalette(record, replacement, palette)?.map(hexWord);
      return colors ? rowsOf(palette).map((row) => ({ target, row, followsGame: palette.followsGame, colors })) : [];
    }),
  };
};

export { rowsOfSprite };
