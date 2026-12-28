/* @layer shared-game @kind data */
import { sheetCells } from '../../sprite-targets/sheet-cells';
import type { SpriteTargetRecord } from '../../sprite-targets/types';

const FORTUNE_TELLER: SpriteTargetRecord = {
  id: 'target-fortune-teller',
  name: 'Fortune Teller',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x31 },
  ],
  cells: [
    ...sheetCells(75, 'row6', { big: [0x10a, 0x10c], small: [0x12a, 0x12c] }),
    ...sheetCells(77, 'row6', { big: [0x166, 0x168] }),
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 119, count: 7, at: 1 } },
  ],
  poses: [
    { id: 'pose-0', label: 'Pose 1', parts: [
      { cell: 's75-0c', x: 0, y: -48, size: 16 },
      { cell: 's75-2c', x: 0, y: -32, size: 8 },
      { cell: 's75-2c', x: 8, y: -32, size: 8, flipX: true },
    ] },
    { id: 'pose-1', label: 'Pose 2', parts: [
      { cell: 's75-0a', x: 0, y: -48, size: 16 },
      { cell: 's75-2a', x: 0, y: -32, size: 8 },
      { cell: 's75-2a', x: 8, y: -32, size: 8, flipX: true },
    ] },
    { id: 'pose-2', label: 'Pose 3', parts: [
      { cell: 's77-26', x: -4, y: -40, size: 16 },
      { cell: 's77-26', x: 4, y: -40, size: 16, flipX: true },
    ] },
    { id: 'pose-3', label: 'Pose 4', parts: [
      { cell: 's77-28', x: -4, y: -40, size: 16 },
      { cell: 's77-28', x: 4, y: -40, size: 16, flipX: true },
    ] },
  ],
  animations: [],
  screens: ['screen-183', 'screen-480'],
};

export { FORTUNE_TELLER };
