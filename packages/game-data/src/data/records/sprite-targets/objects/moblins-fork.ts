/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const MOBLINS_FORK: CharacterTargetSpec = {
  id: 'target-moblins-fork',
  name: 'Moblin\'s Fork',
  kind: 'object',
  partOf: ['target-moblin'],
  cast: [
    { by: 'sprite', spriteType: 0x12 },
    { by: 'sprite', spriteType: 0x1b },
  ],
  cells: [
    { from: 'sheet', sheet: 23, palette: 'row4', tiles: [0x00, 0x01, 0x10, 0x11] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s23-00', 17, 6, 8, 'x'], ['s23-01', 9, 6, 8, 'x']],
    [['s23-10', 11, -5, 8], ['s23-11', 11, 3, 8]],
    [['s23-11', -2, 3, 8, 'y'], ['s23-10', -2, 11, 8, 'y']],
    [['s23-00', -9, 6, 8], ['s23-01', -1, 6, 8]],
    [['s23-11', 0, 8, 8], ['s23-10', 0, 0, 8]],
    [['s23-01', 8, 0, 8], ['s23-00', 0, 0, 8]],
    [['s23-00', -495, 6, 8, 'x'], ['s23-01', 9, 6, 8, 'x']],
  ],
  animations: [
    [[0, 36], [2, 13]],
    [[0, 32], [1, 34]],
    [[3, 32], [1, 31]],
    [[3, 32], [2, 32]],
  ],
  screens: [
    'screen-269', 'screen-271', 'screen-270', 'screen-246', 'screen-263', 'screen-279', 'screen-247', 'screen-272',
    'screen-280', 'screen-296', 'screen-304', 'screen-297',
  ],
};

export { MOBLINS_FORK };
