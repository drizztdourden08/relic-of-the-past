/* @layer shared-game @kind data */
import { sheetCells } from '../../sprite-targets/sheet-cells';
import type { SpriteTargetRecord } from '../../sprite-targets/types';

const BLACKSMITHS: SpriteTargetRecord = {
  id: 'target-blacksmiths',
  name: 'Blacksmiths',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x1a },
  ],
  cells: [
    ...sheetCells(77, 'row4', { big: [0x140, 0x142, 0x144, 0x160, 0x162, 0x164] }),
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    { id: 'pose-0', label: 'Pose 1', parts: [
      { cell: 's77-00', x: 1, y: 0, size: 16, flipX: true },
      { cell: 's77-20', x: -11, y: -10, size: 16, flipX: true },
    ] },
    { id: 'pose-1', label: 'Pose 2', parts: [
      { cell: 's77-00', x: -1, y: 0, size: 16 },
      { cell: 's77-20', x: 11, y: -10, size: 16 },
    ] },
    { id: 'pose-2', label: 'Pose 3', parts: [
      { cell: 's77-00', x: 1, y: 0, size: 16, flipX: true },
      { cell: 's77-04', x: -3, y: -14, size: 16, flipX: true },
    ] },
    { id: 'pose-3', label: 'Pose 4', parts: [
      { cell: 's77-00', x: -1, y: 0, size: 16 },
      { cell: 's77-04', x: 3, y: -14, size: 16 },
    ] },
    { id: 'pose-4', label: 'Pose 5', parts: [
      { cell: 's77-02', x: 1, y: 0, size: 16, flipX: true },
      { cell: 's77-20', x: 11, y: -10, size: 16 },
    ] },
    { id: 'pose-5', label: 'Pose 6', parts: [
      { cell: 's77-02', x: -1, y: 0, size: 16 },
      { cell: 's77-20', x: -11, y: -10, size: 16, flipX: true },
    ] },
    { id: 'pose-6', label: 'Pose 7', parts: [
      { cell: 's77-02', x: 1, y: 0, size: 16, flipX: true },
      { cell: 's77-22', x: 13, y: 2, size: 16, flipX: true },
    ] },
    { id: 'pose-7', label: 'Pose 8', parts: [
      { cell: 's77-02', x: -1, y: 0, size: 16 },
      { cell: 's77-22', x: -13, y: 2, size: 16 },
    ] },
    { id: 'pose-8', label: 'Pose 9', parts: [
      { cell: 's77-24', x: 0, y: 0, size: 16, flipX: true },
      { cell: 's77-22', x: 0, y: 0, size: 16, flipX: true },
    ] },
    { id: 'pose-9', label: 'Pose 10', parts: [
      { cell: 's77-24', x: 0, y: 0, size: 16 },
    ] },
  ],
  animations: [],
  screens: ['screen-223'],
};

export { BLACKSMITHS };
