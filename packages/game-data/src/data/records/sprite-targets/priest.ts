/* @layer shared-game @kind data */
import { sheetCells } from '../../sprite-targets/sheet-cells';
import type { SpriteTargetRecord } from '../../sprite-targets/types';

const PRIEST: SpriteTargetRecord = {
  id: 'target-priest',
  name: 'Priest',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x73, when: { subtype: 1 } },
  ],
  cells: [
    ...sheetCells(71, 'row4', { big: [0x10a, 0x10c, 0x10e, 0x120, 0x122] }),
    ...sheetCells(71, 'row4', { big: [0x124, 0x126, 0x128, 0x12a] }),
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    { id: 'pose-0', label: 'Pose 1', parts: [
      { cell: 's71-20', x: 0, y: -8, size: 16 },
      { cell: 's71-26', x: 0, y: 0, size: 16 },
    ] },
    { id: 'pose-1', label: 'Pose 2', parts: [
      { cell: 's71-20', x: 0, y: -8, size: 16 },
      { cell: 's71-26', x: 0, y: 0, size: 16, flipX: true },
    ] },
    { id: 'pose-2', label: 'Pose 3', parts: [
      { cell: 's71-0e', x: 0, y: -8, size: 16 },
      { cell: 's71-24', x: 0, y: 0, size: 16 },
    ] },
    { id: 'pose-3', label: 'Pose 4', parts: [
      { cell: 's71-0e', x: 0, y: -8, size: 16 },
      { cell: 's71-24', x: 0, y: 0, size: 16 },
    ] },
    { id: 'pose-4', label: 'Pose 5', parts: [
      { cell: 's71-22', x: 0, y: -8, size: 16 },
      { cell: 's71-28', x: 0, y: 0, size: 16 },
    ] },
    { id: 'pose-5', label: 'Pose 6', parts: [
      { cell: 's71-22', x: 0, y: -8, size: 16 },
      { cell: 's71-2a', x: 0, y: 0, size: 16 },
    ] },
    { id: 'pose-6', label: 'Pose 7', parts: [
      { cell: 's71-22', x: 0, y: -8, size: 16, flipX: true },
      { cell: 's71-28', x: 0, y: 0, size: 16, flipX: true },
    ] },
    { id: 'pose-7', label: 'Pose 8', parts: [
      { cell: 's71-22', x: 0, y: -8, size: 16, flipX: true },
      { cell: 's71-2a', x: 0, y: 0, size: 16, flipX: true },
    ] },
    { id: 'pose-8', label: 'Pose 9', parts: [
      { cell: 's71-0a', x: -7, y: 1, size: 16 },
      { cell: 's71-0c', x: 3, y: 3, size: 16 },
    ] },
    { id: 'pose-9', label: 'Pose 10', parts: [
      { cell: 's71-0a', x: -7, y: 1, size: 16 },
      { cell: 's71-0c', x: 3, y: 3, size: 16 },
    ] },
  ],
  animations: [],
  screens: ['screen-103'],
};

export { PRIEST };
