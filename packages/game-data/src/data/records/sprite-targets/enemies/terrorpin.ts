/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const TERRORPIN: CharacterTargetSpec = {
  id: 'target-terrorpin',
  name: 'Terrorpin',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x8e },
  ],
  cells: [
    { from: 'sheet', sheet: 42, palette: 'row5', tiles: [0x0e, 0x0f, 0x1e, 0x1f, 0x2e, 0x2f, 0x3e, 0x3f] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 70, count: 7, at: 1 } },
  ],
  poses: [
    [['s42-0e', 0, 0, 16]],
    [['s42-2e', 0, 0, 16]],
  ],
  animations: [
    [[0, 8], [1, 8]],
  ],
  screens: ['screen-321', 'screen-322', 'screen-331', 'screen-352', 'screen-384'],
};

export { TERRORPIN };
