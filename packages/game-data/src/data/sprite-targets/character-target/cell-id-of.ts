/* @layer shared-game @kind logic */
import type { CommonCellSource, SheetCellSource, StreamedCellSource } from '@rotp/asset-extraction';
import { CELL_ID_RADIX } from '../sprite-target-cells.constants';

const tileText = (tile: number): string => tile.toString(CELL_ID_RADIX).padStart(2, '0');

const cellIdOf = (source: SheetCellSource | StreamedCellSource | CommonCellSource): string => {
  if (source.from === 'common') return `c-${tileText(source.tile)}`;
  if (source.from === 'sheet') return `s${source.sheet}-${tileText(source.tile)}`;
  return `${source.high ? 'h' : 'v'}${source.sheet}-${tileText(source.tile)}`;
};

export { cellIdOf };
