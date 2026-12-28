/* @layer shared-storage @kind logic */
import type { CellSource } from '@rotp/asset-extraction';
import { FIRST_PAGE_SHEET, ITEM_SHEET } from '@rotp/game-core';
import type { TableSlot } from './build-table.type';

const tableSlotOf = (source: CellSource): TableSlot | null => {
  if (source.from === 'sheet') return { sheet: source.sheet, tile: source.tile };
  if (source.from === 'receipt') return { sheet: ITEM_SHEET, tile: source.tile };
  return source.from === 'common' ? { sheet: FIRST_PAGE_SHEET, tile: source.tile } : null;
};

export { tableSlotOf };
