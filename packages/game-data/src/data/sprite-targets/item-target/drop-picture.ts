/* @layer shared-game @kind logic */
import type { PosePart, TargetCell, TargetPose } from '../types';
import { CELL_SIZE, HEX, ITEM_PALETTE, TILE_ROW } from './item-target.constants';
import type { ItemDropSpec } from './item-target.type';

const dropPicture = ({ size, narrow, tiles }: ItemDropSpec, number: number): { cells: TargetCell[]; pose: TargetPose } => {
  const [first = 0, ...frames] = tiles;
  const rows = size / CELL_SIZE;
  const columns = narrow ? 1 : rows;
  const cells: TargetCell[] = [];
  const parts: PosePart[] = [];
  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const step = column + row * TILE_ROW;
      const tile = first + step;
      const id = `ground-${tile.toString(HEX).padStart(2, '0')}`;
      cells.push({ id, source: { from: 'common', tile }, palette: ITEM_PALETTE, also: frames.map((frame) => ({ from: 'common', tile: frame + step })) });
      parts.push({ cell: id, x: column * CELL_SIZE, y: row * CELL_SIZE, size: 8 });
    }
  }
  return { cells, pose: { id: `ground-${number}`, label: 'On the ground', parts } };
};

export { dropPicture };
