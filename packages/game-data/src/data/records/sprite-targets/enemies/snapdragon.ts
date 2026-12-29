/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SNAPDRAGON: CharacterTargetSpec = {
  id: 'target-snapdragon',
  name: 'Snapdragon',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x0e },
  ],
  cells: [
    { from: 'sheet', sheet: 22, palette: 'row4', tiles: [
      0x28, 0x29, 0x2a, 0x2b, 0x38, 0x39, 0x3a, 0x3b, 0x3c, 0x3d, 0x3e, 0x3f,
    ] },
    { from: 'sheet', sheet: 23, palette: 'row4', tiles: [
      0x0c, 0x0d, 0x0e, 0x0f, 0x1c, 0x1d, 0x1e, 0x1f, 0x2a, 0x2b, 0x2c, 0x2d, 0x2e, 0x2f, 0x3a, 0x3b, 0x3c, 0x3d, 0x3e, 0x3f,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s22-3b', -4, -8, 8, 'x'], ['s22-2b', 4, -8, 8, 'x'], ['s22-29', -4, 0, 16, 'x'], ['s22-28', 4, 0, 16, 'x']],
    [['s22-3e', -4, -8, 8], ['s22-3f', 4, -8, 8], ['s23-2d', -4, 0, 16], ['s23-2e', 4, 0, 16]],
    [['s22-3f', 4, -8, 8, 'x'], ['s22-3e', 12, -8, 8, 'x'], ['s23-2e', -4, 0, 16, 'x'], ['s23-2d', 4, 0, 16, 'x']],
    [['s22-2b', 4, -8, 8], ['s22-3b', 12, -8, 8], ['s22-28', -4, 0, 16], ['s22-29', 4, 0, 16]],
    [['s22-3c', -4, -8, 8], ['s22-3d', 4, -8, 8], ['s23-2a', -4, 0, 16], ['s23-2b', 4, 0, 16]],
    [['s23-1f', -4, -8, 8, 'x'], ['s23-0f', 4, -8, 8, 'x'], ['s23-0d', -4, 0, 16, 'x'], ['s23-0c', 4, 0, 16, 'x']],
    [['s22-3d', 4, -8, 8, 'x'], ['s22-3c', 12, -8, 8, 'x'], ['s23-2b', -4, 0, 16, 'x'], ['s23-2a', 4, 0, 16, 'x']],
    [['s23-0f', 4, -8, 8], ['s23-1f', 12, -8, 8], ['s23-0c', -4, 0, 16], ['s23-0d', 4, 0, 16]],
  ],
  animations: [
    [[0, 26], [5, 8]],
    [[4, 8], [1, 32]],
    [[6, 8], [2, 24]],
    [[3, 26], [7, 8]],
    [[3, 1], [2, 1]],
  ],
  screens: ['screen-244', 'screen-269', 'screen-279', 'screen-280', 'screen-296', 'screen-304', 'screen-290', 'screen-314'],
};

export { SNAPDRAGON };
