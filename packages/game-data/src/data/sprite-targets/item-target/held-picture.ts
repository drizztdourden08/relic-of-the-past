/* @layer shared-game @kind logic */
import type { CellSource } from '@rotp/asset-extraction';
import type { TargetCell, TargetPose } from '../types';
import { CELL_SIZE, HELD_COLUMNS, HELD_POSE, ITEM_PALETTE, NARROW_QUARTERS, SHOP_SHEET, TILE_ROW, WIDE_QUARTERS } from './item-target.constants';
import type { ItemPictureSpec } from './item-target.type';

const placesOf = ({ tiles = [], shopTile }: ItemPictureSpec, step: number): CellSource[] => [
  ...tiles.map((first) => ({ from: 'common' as const, tile: first + step })),
  ...(shopTile === undefined ? [] : [{ from: 'sheet' as const, sheet: SHOP_SHEET, tile: shopTile + step }]),
];

const heldPicture = (spec: ItemPictureSpec): { cells: TargetCell[]; pose: TargetPose } => {
  const [receiptId = 0] = spec.receipts;
  const quarters = spec.narrow ? NARROW_QUARTERS : WIDE_QUARTERS;
  const placeOf = (quarter: number) => ({ column: quarter % HELD_COLUMNS, row: Math.floor(quarter / HELD_COLUMNS) });
  const cells = quarters.map((quarter): TargetCell => {
    const { column, row } = placeOf(quarter);
    return {
      id: `held-${quarter}`,
      source: { from: 'receipt', receiptId, tile: quarter },
      palette: ITEM_PALETTE,
      also: placesOf(spec, column + row * TILE_ROW),
    };
  });
  const parts = quarters.map((quarter) => {
    const { column, row } = placeOf(quarter);
    return { cell: `held-${quarter}`, x: column * CELL_SIZE, y: row * CELL_SIZE, size: 8 as const };
  });
  return { cells, pose: { id: HELD_POSE, label: 'Held up', parts } };
};

export { heldPicture };
