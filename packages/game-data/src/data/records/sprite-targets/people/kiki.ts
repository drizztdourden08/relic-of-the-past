/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const KIKI: CharacterTargetSpec = {
  id: 'target-kiki',
  name: 'Kiki',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0xb6 },
    { by: 'follower', follower: 10 },
  ],
  cells: [
    { from: 'sheet', sheet: 25, palette: 'row4', tiles: [
      0x0a, 0x0b, 0x0c, 0x0e, 0x0f, 0x1a, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f, 0x2c, 0x2d, 0x2e, 0x2f, 0x3c, 0x3d, 0x3e, 0x3f,
    ] },
    { from: 'streamed', sheet: 89, palette: 'row4', tiles: [
      0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x26, 0x27, 0x28, 0x29, 0x2a, 0x2b, 0x2c, 0x2d, 0x30, 0x31, 0x32, 0x33, 0x34, 0x35,
      0x36, 0x37, 0x38, 0x39, 0x3a, 0x3b, 0x3c, 0x3d,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s25-0e', 0, -6, 16], ['s25-2e', 0, 0, 16]],
    [['v89-22', 0, -6, 16], ['v89-2c', 0, 0, 16, 'x']],
    [['v89-24', 0, 0, 16], ['v89-28', 1, 6, 16]],
    [['v89-24', 1, -6, 16, 'x'], ['v89-28', 0, 0, 16, 'x']],
    [['v89-20', 0, 0, 16], ['v89-2a', 0, 6, 16, 'x']],
    [['v89-22', 0, -6, 16], ['v89-2c', 0, 0, 16]],
    [['v89-24', 0, 0, 16], ['v89-26', 1, 6, 16]],
    [['v89-24', 1, -6, 16, 'x'], ['v89-26', 0, 0, 16, 'x']],
    [['v89-20', 1794, 1864, 16], ['v89-2a', 1794, 1870, 16]],
    [['s25-0e', 0, -6, 16, 'x'], ['s25-2e', 0, 0, 16, 'x']],
    [['s25-0e', -1, -6, 16], ['s25-2c', 0, 0, 16]],
    [['s25-0e', -1, -6, 16, 'x'], ['s25-2c', 0, 0, 16]],
    [['s25-0e', 1, -6, 16, 'x'], ['s25-2c', 0, 0, 16, 'x']],
    [['s25-0e', 1, -6, 16], ['s25-2c', 0, 0, 16, 'x']],
    [
      ['s25-0a', 0, -6, 8], ['s25-0a', 8, -6, 8, 'x'], ['s25-1a', 0, 2, 8], ['s25-1a', 8, 2, 8, 'x'], ['s25-0b', 0, 10, 8],
      ['s25-0b', 8, 10, 8, 'x'],
    ],
    [
      ['s25-1b', 0, -6, 8], ['s25-1b', 8, -6, 8, 'x'], ['s25-0c', 0, 2, 8], ['s25-0c', 8, 2, 8, 'x'], ['s25-1c', 0, 10, 8],
      ['s25-1d', 8, 10, 8, 'x'],
    ],
  ],
  animations: [
    [[6, 5], [2, 8]],
    [[5, 5], [1, 8]],
    [[7, 6], [3, 8]],
    [[8, 5], [4, 8]],
  ],
  screens: ['screen-304'],
};

export { KIKI };
