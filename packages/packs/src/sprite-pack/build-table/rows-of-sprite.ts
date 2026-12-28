/* @layer shared-storage @kind logic */
import { PALETTE_ROWS } from '@rotp/game-core';
import type { TargetPalette } from '@rotp/game-data';
import { hexWord } from '../check/hex-word';
import type { CheckedCell, CheckedSprite } from '../check/sprite-check.type';
import { planarCell } from './planar-cell';
import { tableSlotOf } from './table-slot-of';
import type { SpriteRows } from './build-table.type';

const rowsOf = ({ row, everyRow }: TargetPalette): number[] =>
  (everyRow ? Array.from({ length: PALETTE_ROWS }, (_, at) => at) : [row]);

const rowsOfSprite = ({ target: record, replacement }: CheckedSprite, shown: readonly CheckedCell[], target: number): SpriteRows => ({
  cells: shown.flatMap(({ id, pixels }) => {
    const cell = record.cells.find((known) => known.id === id);
    if (!cell) return [];
    const planar = planarCell(pixels);
    return [cell.source, ...(cell.also ?? [])].flatMap((source) => {
      const slot = tableSlotOf(source);
      return slot ? [{ target, ...slot, pixels: planar }] : [];
    });
  }),
  palettes: record.palettes.flatMap((palette) => {
    const colors = replacement.palettes[palette.id]?.map(hexWord);
    return colors ? rowsOf(palette).map((row) => ({ target, row, followsGame: palette.followsGame, colors })) : [];
  }),
});

export { rowsOfSprite };
