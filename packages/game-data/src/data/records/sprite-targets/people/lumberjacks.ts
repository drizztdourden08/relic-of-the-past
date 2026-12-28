/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const LUMBERJACKS: CharacterTargetSpec = {
  id: 'target-lumberjacks',
  name: 'Lumberjacks',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x2c },
    { by: 'scene', scene: 'credits', entry: 8 },
  ],
  cells: [
    { from: 'sheet', sheet: 15, palette: 'row5', tiles: [0x0e, 0x0f, 0x1e, 0x1f] },
    { from: 'sheet', sheet: 74, palette: 'row5', tiles: [
      0x24, 0x25, 0x26, 0x27, 0x28, 0x29, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39,
    ] },
    { from: 'sheet', sheet: 74, palette: 'row4', tiles: [0x3e, 0x3f] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    [
      ['s74-3e', -19, 5, 8], ['s74-3f', -11, 5, 8], ['s74-3f', -3, 5, 8], ['s74-3f', 5, 5, 8], ['s74-3f', 13, 5, 8],
      ['s74-3f', 21, 5, 8], ['s74-3e', 29, 5, 8, 'x'], ['s74-28', -31, -8, 16, 'x'], ['s74-24', -32, 4, 16, 'x'],
      ['s74-28', 31, -8, 16], ['s74-26', 31, 4, 16],
    ],
    [
      ['s74-3e', -23, 5, 8], ['s74-3f', -15, 5, 8], ['s74-3f', -7, 5, 8], ['s74-3f', 1, 5, 8], ['s74-3f', 9, 5, 8],
      ['s74-3f', 17, 5, 8], ['s74-3e', 25, 5, 8, 'x'], ['s74-28', -32, -8, 16, 'x'], ['s74-26', -32, 4, 16, 'x'],
      ['s74-28', 30, -8, 16], ['s74-24', 31, 4, 16],
    ],
    [
      ['s74-3e', 13, 13, 8], ['s74-3f', 21, 13, 8], ['s74-3f', 29, 13, 8], ['s74-3f', 37, 13, 8], ['s74-3f', 45, 13, 8],
      ['s74-3f', 53, 13, 8], ['s74-3e', 61, 13, 8, 'x'], ['s15-0e', 0, 0, 16, 'x'], ['s74-24', 0, 12, 16, 'x'],
      ['s15-0e', 64, 0, 16], ['s74-26', 63, 12, 16],
    ],
  ],
  animations: [
    [[0, 32], [1, 32]],
  ],
  screens: ['screen-051'],
};

export { LUMBERJACKS };
