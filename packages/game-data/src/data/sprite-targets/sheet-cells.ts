/* @layer shared-game @kind logic */
import { sheetCellId } from './sheet-cell-id';
import type { SheetChars } from './sheet-cells.type';
import { BIG_TILE_STEPS, SMALL_TILE_STEPS, TILE_MASK } from './sprite-target-cells.constants';
import type { TargetCell } from './types';

const tilesOf = (chars: readonly number[], steps: readonly number[]): number[] =>
  chars.flatMap((char) => steps.map((step) => ((char & TILE_MASK) + step) & TILE_MASK));

const sheetCells = (sheet: number, palette: string, chars: SheetChars): TargetCell[] => {
  const tiles = new Set([...tilesOf(chars.big ?? [], BIG_TILE_STEPS), ...tilesOf(chars.small ?? [], SMALL_TILE_STEPS)]);
  return [...tiles]
    .sort((left, right) => left - right)
    .map((tile) => ({ id: sheetCellId(sheet, tile), source: { from: 'sheet', sheet, tile }, palette }));
};

export { sheetCells };
