/* @layer shared-game @kind data */
import { sheetCells } from '../../sprite-targets/sheet-cells';
import type { SpriteTargetRecord } from '../../sprite-targets/types';

const UNCLE: SpriteTargetRecord = {
  id: 'target-uncle',
  name: 'Uncle',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x73, when: { subtype: 0 } },
  ],
  cells: [
    ...sheetCells(81, 'row4', { big: [0x100, 0x102, 0x108] }),
    ...sheetCells(81, 'row5', { big: [0x104, 0x106, 0x120, 0x123, 0x125] }),
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    { id: 'pose-0', label: 'Pose 1', parts: [
      { cell: 's81-00', x: 0, y: -10, size: 16 },
      { cell: 's81-06', x: 0, y: 0, size: 16 },
    ] },
    { id: 'pose-1', label: 'Pose 2', parts: [
      { cell: 's81-02', x: 0, y: -10, size: 16 },
      { cell: 's81-06', x: 0, y: 0, size: 16 },
    ] },
    { id: 'pose-2', label: 'Pose 3', parts: [
      { cell: 's81-00', x: 0, y: -10, size: 16 },
      { cell: 's81-04', x: 0, y: 0, size: 16 },
    ] },
    { id: 'pose-3', label: 'Pose 4', parts: [
      { cell: 's81-00', x: 0, y: -9, size: 16 },
      { cell: 's81-04', x: 0, y: 1, size: 16, flipX: true },
    ] },
    { id: 'pose-4', label: 'Pose 5', parts: [
      { cell: 's81-02', x: 0, y: -10, size: 16 },
      { cell: 's81-23', x: 0, y: 0, size: 16 },
    ] },
    { id: 'pose-5', label: 'Pose 6', parts: [
      { cell: 's81-02', x: 0, y: -9, size: 16 },
      { cell: 's81-25', x: 0, y: 1, size: 16 },
    ] },
    { id: 'pose-6', label: 'Pose 7', parts: [
      { cell: 's81-08', x: 0, y: -28, size: 16 },
      { cell: 's81-20', x: -8, y: -19, size: 16 },
      { cell: 's81-20', x: 8, y: -19, size: 16, flipX: true },
    ] },
    { id: 'pose-7', label: 'Pose 8', parts: [
      { cell: 's81-08', x: 0, y: -28, size: 16 },
      { cell: 's81-20', x: -8, y: -19, size: 16 },
      { cell: 's81-20', x: 8, y: -19, size: 16, flipX: true },
    ] },
  ],
  animations: [],
  screens: ['screen-171', 'screen-227', 'screen-204', 'screen-205'],
};

export { UNCLE };
