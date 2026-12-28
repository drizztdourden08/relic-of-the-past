/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const FREEZOR: CharacterTargetSpec = {
  id: 'target-freezor',
  name: 'Freezor',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0xa1 },
  ],
  cells: [
    { from: 'sheet', sheet: 31, palette: 'row6', tiles: [
      0x08, 0x09, 0x0a, 0x0b, 0x0e, 0x0f, 0x18, 0x19, 0x1a, 0x1b, 0x1e, 0x1f,
    ] },
    { from: 'sheet', sheet: 32, palette: 'row6', tiles: [0x00] },
    { from: 'sheet', sheet: 38, palette: 'row7', tiles: [0x02] },
    { from: 'sheet', sheet: 38, palette: 'row6', tiles: [
      0x20, 0x21, 0x22, 0x23, 0x24, 0x26, 0x27, 0x28, 0x29, 0x2a, 0x2b, 0x2c, 0x2d, 0x2e, 0x2f, 0x30, 0x31, 0x32, 0x33, 0x34,
      0x36, 0x37, 0x38, 0x39, 0x3a, 0x3b, 0x3c, 0x3d, 0x3e, 0x3f,
    ] },
    { from: 'sheet', sheet: 82, palette: 'row2', tiles: [0x3e, 0x3f] },
    { from: 'sheet', sheet: 83, palette: 'row2', tiles: [0x3e, 0x3f] },
  ],
  palettes: [
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 84, count: 7, at: 1 } },
    { id: 'row7', row: 7, label: 'Row 7', followsGame: true, source: { table: 'armor', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['s38-26', -8, 0, 16], ['s38-26', 8, 0, 16, 'x'], ['s38-2b', 0, 11, 8], ['s38-2b', 8, 11, 8, 'x']],
    [['s38-28', -8, 0, 16], ['s38-2c', 8, 0, 16, 'x'], ['s38-3b', 0, 11, 8, 'x'], ['s38-3a', 8, 11, 8, 'x']],
    [['s38-2c', -8, 0, 16], ['s38-28', 8, 0, 16, 'x'], ['s38-3a', 0, 11, 8], ['s38-3b', 8, 11, 8]],
    [['s38-2e', 0, 2, 8], ['s38-2e', 8, 2, 8, 'x'], ['s38-3e', 0, 10, 8], ['s38-3e', 8, 10, 8, 'x']],
    [['s38-2f', 0, 4, 8], ['s38-2f', 8, 4, 8, 'x'], ['s38-3f', 0, 12, 8], ['s38-3f', 8, 12, 8, 'x']],
    [['s38-2a', 0, 8, 8], ['s38-2a', 8, 8, 8, 'x']],
    [['s38-21', -4, 1, 16, 'x'], ['s38-20', 4, 1, 16, 'x'], ['s31-0e', 0, -8, 16], ['s38-23', -4, 0, 16]],
    [['s31-0a', 0, 0, 16], ['s38-02', 0, 0, 8, 'y'], ['s32-00', 0, 0, 8]],
    [
      ['s31-08', 0, 0, 16], ['s82-3e', 0, 0, 8], ['s82-3f', 8, 0, 8], ['s31-0e', 0, 8, 8], ['s31-0f', 8, 8, 8],
      ['s31-0a', 0, 0, 16],
    ],
    [
      ['s31-08', 0, 0, 16], ['s83-3e', 0, 0, 8], ['s83-3f', 8, 0, 8], ['s31-0e', 0, 8, 8], ['s31-0f', 8, 8, 8],
      ['s31-0a', 0, 0, 16],
    ],
  ],
  animations: [
    [[0, 4], [2, 4], [0, 4], [1, 4]],
  ],
  screens: ['screen-325', 'screen-393', 'screen-398', 'screen-410', 'screen-432'],
};

export { FREEZOR };
