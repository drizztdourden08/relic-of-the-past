/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const PIG_SOLDIERS_MACE: CharacterTargetSpec = {
  id: 'target-pig-soldiers-mace',
  name: 'Pig Soldiers\' Mace',
  kind: 'object',
  partOf: ['target-blue-pig-soldier'],
  cast: [
    { by: 'sprite', spriteType: 0x41 },
  ],
  cells: [
    { from: 'sheet', sheet: 13, palette: 'row4', tiles: [0x2e, 0x2f, 0x3e, 0x3f] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s13-2e', -4, 18, 8, 'y'], ['s13-3e', -4, 10, 8, 'y']],
    [['s13-3e', 12, -1, 8], ['s13-2e', 12, -9, 8]],
    [['s13-3f', 13, 8, 8, 'x'], ['s13-2f', 21, 8, 8, 'x']],
    [['s13-3f', -3, 8, 8], ['s13-2f', -11, 8, 8]],
    [['s13-3f', 13, 8, 8, 'x'], ['s13-2f', -491, 8, 8, 'x']],
  ],
  animations: [
    [[2, 32], [3, 32]],
    [[1, 60], [2, 32]],
    [[1, 32], [3, 32]],
    [[0, 32], [1, 64]],
    [[0, 64], [2, 32]],
  ],
  screens: [
    'screen-417', 'screen-271', 'screen-247', 'screen-296', 'screen-298', 'screen-306', 'screen-275', 'screen-299',
    'screen-292',
  ],
};

export { PIG_SOLDIERS_MACE };
