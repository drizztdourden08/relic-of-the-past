/* @layer shared-game @kind data */
import { sheetCells } from '../../sprite-targets/sheet-cells';
import type { SpriteTargetRecord } from '../../sprite-targets/types';

const SAHASRAHLA: SpriteTargetRecord = {
  id: 'target-sahasrahla',
  name: 'Sahasrahla',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x16, when: { screen: ['screen-209'] } },
  ],
  cells: [
    ...sheetCells(76, 'row6', { big: [0x1a0, 0x1a2, 0x1a4] }),
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 70, count: 7, at: 1 } },
  ],
  poses: [
    { id: 'pose-0', label: 'Pose 1', parts: [
      { cell: 's76-20', x: 0, y: -9, size: 16 },
      { cell: 's76-22', x: 0, y: 0, size: 16 },
    ] },
    { id: 'pose-1', label: 'Pose 2', parts: [
      { cell: 's76-20', x: 0, y: -8, size: 16 },
      { cell: 's76-24', x: 0, y: 0, size: 16, flipX: true },
    ] },
  ],
  animations: [],
  screens: ['screen-209'],
};

export { SAHASRAHLA };
