/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const DARK_CUCCO: CharacterTargetSpec = {
  id: 'target-dark-cucco',
  name: 'Dark World Cucco',
  kind: 'animal',
  cast: [
    { by: 'sprite', spriteType: 0x0b },
  ],
  cells: [
    { from: 'sheet', sheet: 21, palette: 'row4', tiles: [0x2a, 0x2b, 0x2c, 0x2d, 0x3a, 0x3b, 0x3c, 0x3d] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s21-2a', 0, 0, 16]],
    [['s21-2a', 0, 0, 16, 'x']],
    [['s21-2c', 0, 0, 16]],
    [['s21-2c', 0, 0, 16, 'x']],
  ],
  animations: [
    [[0, 4], [2, 4]],
    [[1, 4], [3, 4]],
  ],
  screens: ['screen-246', 'screen-247', 'screen-273'],
};

export { DARK_CUCCO };
