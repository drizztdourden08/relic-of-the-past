/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const MAZE_LADY: CharacterTargetSpec = {
  id: 'target-maze-lady',
  name: 'Maze Race Lady',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x2f },
  ],
  cells: [
    { from: 'sheet', sheet: 80, palette: 'row3', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x10, 0x11, 0x12, 0x13, 0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x26, 0x27, 0x28, 0x29, 0x30, 0x31,
      0x32, 0x33, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39,
    ] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
  ],
  poses: [
    [['s80-00', 0, -8, 16], ['s80-02', 0, 0, 16]],
    [['s80-22', 0, -8, 16], ['s80-24', 0, 0, 16]],
    [['s80-20', 0, -8, 16], ['s80-28', 0, 0, 16]],
    [['s80-22', 0, -8, 16, 'x'], ['s80-24', 0, 0, 16, 'x']],
    [['s80-22', 0, -7, 16, 'x'], ['s80-26', 0, 1, 16, 'x']],
  ],
  animations: [
    [[2, 25], [1, 120]],
    [[0, 64], [1, 64]],
    [[0, 120], [2, 24], [3, 120]],
  ],
  screens: ['screen-033'],
};

export { MAZE_LADY };
