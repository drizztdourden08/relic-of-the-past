/* @layer shared-game @kind data */
import { sheetCells } from '../../sprite-targets/sheet-cells';
import type { SpriteTargetRecord } from '../../sprite-targets/types';

const SICK_KID: SpriteTargetRecord = {
  id: 'target-sick-kid',
  name: 'Sick Kid',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x1f },
  ],
  cells: [
    ...sheetCells(81, 'row4', { big: [0x10e, 0x12e], small: [0x127] }),
    ...sheetCells(81, 'row6', { big: [0x10a] }),
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 7, count: 7, at: 1 } },
  ],
  poses: [
    { id: 'pose-0', label: 'Pose 1', parts: [
      { cell: 's81-27', x: 4, y: 0, size: 8 },
      { cell: 's81-0e', x: 0, y: -5, size: 16 },
      { cell: 's81-0a', x: -8, y: 6, size: 16 },
      { cell: 's81-0a', x: 8, y: 6, size: 16, flipX: true },
      { cell: 's81-0a', x: -8, y: 14, size: 16, flipY: true },
      { cell: 's81-0a', x: 8, y: 14, size: 16, flipX: true, flipY: true },
    ] },
    { id: 'pose-1', label: 'Pose 2', parts: [
      { cell: 's81-0e', x: 0, y: -5, size: 16 },
      { cell: 's81-0a', x: -8, y: 6, size: 16 },
      { cell: 's81-0a', x: 8, y: 6, size: 16, flipX: true },
      { cell: 's81-0a', x: -8, y: 14, size: 16, flipY: true },
      { cell: 's81-0a', x: 8, y: 14, size: 16, flipX: true, flipY: true },
    ] },
    { id: 'pose-2', label: 'Pose 3', parts: [
      { cell: 's81-2e', x: 0, y: -5, size: 16 },
      { cell: 's81-0a', x: -8, y: 7, size: 16 },
      { cell: 's81-0a', x: 8, y: 7, size: 16, flipX: true },
      { cell: 's81-0a', x: -8, y: 14, size: 16, flipY: true },
      { cell: 's81-0a', x: 8, y: 14, size: 16, flipX: true, flipY: true },
    ] },
  ],
  animations: [],
  screens: ['screen-201'],
};

export { SICK_KID };
