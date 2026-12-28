/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SOLDIERS_SPEAR: CharacterTargetSpec = {
  id: 'target-soldiers-spear',
  name: 'Soldiers\' Spear',
  kind: 'object',
  partOf: ['target-red-spear-soldier', 'target-javelin-soldier', 'target-bush-javelin-soldier'],
  cast: [
    { by: 'sprite', spriteType: 0x43 },
    { by: 'sprite', spriteType: 0x45 },
    { by: 'sprite', spriteType: 0x48 },
    { by: 'sprite', spriteType: 0x49 },
    { by: 'sprite', spriteType: 0x1b },
    { by: 'scene', scene: 'intro', entry: 3 },
    { by: 'scene', scene: 'intro', entry: 4 },
  ],
  cells: [
    { from: 'sheet', sheet: 73, palette: 'row3', tiles: [0x2b, 0x2c, 0x3b, 0x3c] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s73-3b', 12, -2, 8], ['s73-2b', 12, -10, 8]],
    [['s73-3c', 13, 8, 8, 'x'], ['s73-2c', 21, 8, 8, 'x']],
    [['s73-3c', -3, 8, 8], ['s73-2c', -11, 8, 8]],
    [['s73-2b', -4, 19, 8, 'y'], ['s73-3b', -4, 11, 8, 'y']],
    [['s73-3b', 13, 0, 8, 'y'], ['s73-2b', 13, 8, 8, 'y']],
    [['s73-2b', 0, 0, 8, 'y'], ['s73-3b', 0, -8, 8]],
    [['s73-3c', 8, 0, 8, 'x'], ['s73-2c', 0, 0, 8]],
    [['s73-2c', 0, 0, 8, 'x'], ['s73-3c', -8, 0, 8]],
    [['s73-3c', 16, 6, 8, 'x'], ['s73-2c', -488, 6, 8, 'x']],
  ],
  animations: [
    [[1, 16], [2, 16]],
    [[3, 16], [0, 16]],
    [[0, 32], [1, 17]],
    [[0, 32], [2, 32]],
    [[3, 32], [1, 16]],
  ],
  screens: [
    'screen-146', 'screen-077', 'screen-054', 'screen-031', 'screen-062', 'screen-086', 'screen-093', 'screen-078',
    'screen-079', 'screen-048', 'screen-080', 'screen-088',
  ],
};

export { SOLDIERS_SPEAR };
