/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const PIG_SOLDIERS_FORK: CharacterTargetSpec = {
  id: 'target-pig-soldiers-fork',
  name: 'Pig Soldiers\' Fork',
  kind: 'object',
  partOf: ['target-red-pig-soldier'],
  cast: [
    { by: 'sprite', spriteType: 0x43 },
    { by: 'sprite', spriteType: 0x45 },
  ],
  cells: [
    { from: 'sheet', sheet: 13, palette: 'row3', tiles: [0x2b, 0x2c, 0x3b, 0x3c] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
  ],
  poses: [
    [['s13-2b', -4, 19, 8, 'y'], ['s13-3b', -4, 11, 8, 'y']],
    [['s13-3b', 12, -8, 8], ['s13-2b', 12, -16, 8]],
    [['s13-3c', -3, 8, 8], ['s13-2c', -11, 8, 8]],
    [['s13-3c', 13, 8, 8, 'x'], ['s13-2c', 21, 8, 8, 'x']],
    [['s13-3c', 16, 6, 8, 'x'], ['s13-2c', -488, 6, 8, 'x']],
  ],
  animations: [
    [[0, 32], [1, 32]],
    [[3, 32], [2, 16]],
    [[0, 35], [2, 62]],
    [[0, 120], [3, 11]],
    [[1, 92], [2, 32]],
  ],
  screens: ['screen-403', 'screen-417', 'screen-263'],
};

export { PIG_SOLDIERS_FORK };
