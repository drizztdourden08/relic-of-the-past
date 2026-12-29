/* @layer shared-storage @kind logic */
import { SPRITE_SHEET_COLUMNS } from '@rotp/hub-contracts';
import { HEX, NUMBERED_CELL } from './cell-beside.constants';
import type { CellStep } from './picture.type';

const cellBeside = (cell: string, { column, row }: CellStep): string => {
  const [, group, tile] = NUMBERED_CELL.exec(cell) ?? [];
  if (group === undefined || tile === undefined) return cell;
  const next = parseInt(tile, HEX) + column + row * SPRITE_SHEET_COLUMNS;
  return `${group}${next.toString(HEX).padStart(2, '0')}`;
};

export { cellBeside };
