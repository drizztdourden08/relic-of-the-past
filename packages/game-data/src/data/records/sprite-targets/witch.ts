/* @layer shared-game @kind data */
import { sheetCells } from '../../sprite-targets/sheet-cells';
import type { SpriteTargetRecord } from '../../sprite-targets/types';

const WITCH: SpriteTargetRecord = {
  id: 'target-witch',
  name: 'Witch',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x36 },
  ],
  cells: [
    ...sheetCells(76, 'row4', { big: [0x180, 0x182, 0x184], small: [0x1ae, 0x1af, 0x1be, 0x1bf] }),
    ...sheetCells(76, 'row6', { big: [0x186] }),
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 70, count: 7, at: 1 } },
  ],
  poses: [
    { id: 'pose-0', label: 'Pose 1', parts: [
      { cell: 's76-2e', x: -3, y: 8, size: 8 },
      { cell: 's76-3e', x: -3, y: 16, size: 8 },
      { cell: 's76-00', x: 0, y: -4, size: 16 },
      { cell: 's76-06', x: -11, y: 15, size: 16 },
      { cell: 's76-06', x: -3, y: 15, size: 16, flipX: true },
      { cell: 's76-04', x: 0, y: 4, size: 16 },
    ] },
    { id: 'pose-1', label: 'Pose 2', parts: [
      { cell: 's76-2e', x: -2, y: 8, size: 8 },
      { cell: 's76-3e', x: -2, y: 16, size: 8 },
      { cell: 's76-00', x: 0, y: -4, size: 16 },
      { cell: 's76-06', x: -11, y: 15, size: 16 },
      { cell: 's76-06', x: -3, y: 15, size: 16, flipX: true },
      { cell: 's76-04', x: 0, y: 4, size: 16 },
    ] },
    { id: 'pose-2', label: 'Pose 3', parts: [
      { cell: 's76-2f', x: -1, y: 8, size: 8 },
      { cell: 's76-3f', x: -1, y: 16, size: 8 },
      { cell: 's76-00', x: 0, y: -4, size: 16 },
      { cell: 's76-06', x: -11, y: 15, size: 16 },
      { cell: 's76-06', x: -3, y: 15, size: 16, flipX: true },
      { cell: 's76-04', x: 0, y: 4, size: 16 },
    ] },
    { id: 'pose-3', label: 'Pose 4', parts: [
      { cell: 's76-2f', x: 0, y: 9, size: 8 },
      { cell: 's76-3f', x: 0, y: 17, size: 8 },
      { cell: 's76-00', x: 0, y: -4, size: 16 },
      { cell: 's76-06', x: -11, y: 15, size: 16 },
      { cell: 's76-06', x: -3, y: 15, size: 16, flipX: true },
      { cell: 's76-02', x: 0, y: 4, size: 16 },
    ] },
    { id: 'pose-4', label: 'Pose 5', parts: [
      { cell: 's76-2f', x: 1, y: 10, size: 8 },
      { cell: 's76-3f', x: 1, y: 18, size: 8 },
      { cell: 's76-00', x: 0, y: -4, size: 16 },
      { cell: 's76-06', x: -11, y: 15, size: 16 },
      { cell: 's76-06', x: -3, y: 15, size: 16, flipX: true },
      { cell: 's76-02', x: 0, y: 4, size: 16 },
    ] },
    { id: 'pose-5', label: 'Pose 6', parts: [
      { cell: 's76-2f', x: 0, y: 11, size: 8 },
      { cell: 's76-3f', x: 0, y: 18, size: 8 },
      { cell: 's76-00', x: 0, y: -4, size: 16 },
      { cell: 's76-06', x: -11, y: 15, size: 16 },
      { cell: 's76-06', x: -3, y: 15, size: 16, flipX: true },
      { cell: 's76-02', x: 0, y: 4, size: 16 },
    ] },
    { id: 'pose-6', label: 'Pose 7', parts: [
      { cell: 's76-2e', x: -1, y: 10, size: 8 },
      { cell: 's76-3e', x: -1, y: 18, size: 8 },
      { cell: 's76-00', x: 0, y: -4, size: 16 },
      { cell: 's76-06', x: -11, y: 15, size: 16 },
      { cell: 's76-06', x: -3, y: 15, size: 16, flipX: true },
      { cell: 's76-04', x: 0, y: 4, size: 16 },
    ] },
    { id: 'pose-7', label: 'Pose 8', parts: [
      { cell: 's76-2e', x: -3, y: 9, size: 8 },
      { cell: 's76-3e', x: -3, y: 17, size: 8 },
      { cell: 's76-00', x: 0, y: -4, size: 16 },
      { cell: 's76-06', x: -11, y: 15, size: 16 },
      { cell: 's76-06', x: -3, y: 15, size: 16, flipX: true },
      { cell: 's76-04', x: 0, y: 4, size: 16 },
    ] },
  ],
  animations: [],
  screens: ['screen-085'],
};

export { WITCH };
