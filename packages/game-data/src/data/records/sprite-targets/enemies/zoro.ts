/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ZORO: CharacterTargetSpec = {
  id: 'target-zoro',
  name: 'Zoro',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x9c },
  ],
  cells: [
    { from: 'sheet', sheet: 32, palette: 'row5', tiles: [0x2b, 0x2c, 0x2d, 0x3b, 0x3c, 0x3d] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 28, count: 7, at: 1 } },
  ],
  poses: [
    [['s32-2c', -8, 0, 16, 'x'], ['s32-2b', 0, 0, 16, 'x']],
    [['s32-2c', -8, 0, 16, 'xy'], ['s32-2b', 0, 0, 16, 'xy']],
  ],
  animations: [],
  screens: ['screen-356'],
};

export { ZORO };
