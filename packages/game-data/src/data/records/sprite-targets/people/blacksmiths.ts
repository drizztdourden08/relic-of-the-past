/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const BLACKSMITHS: CharacterTargetSpec = {
  id: 'target-blacksmiths',
  name: 'Blacksmiths',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x1a },
    { by: 'follower', follower: 8 },
    { by: 'scene', scene: 'credits', entry: 11 },
  ],
  cells: [
    { from: 'sheet', sheet: 53, palette: 'row4', tiles: [0x22, 0x23, 0x32, 0x33] },
    { from: 'sheet', sheet: 77, palette: 'row4', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x30, 0x31,
      0x32, 0x33, 0x34, 0x35,
    ] },
    { from: 'streamed', sheet: 102, palette: 'row4', tiles: [
      0x06, 0x07, 0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x1b, 0x1c, 0x1d,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s77-00', 1, 0, 16, 'x'], ['s77-20', -11, -10, 16, 'x']],
    [['s77-02', 1, 0, 16, 'x'], ['s77-22', 13, 2, 16, 'x']],
    [['v102-08', 0, 0, 16]],
    [['v102-08', 0, 0, 16, 'x']],
    [['v102-0c', 0, 0, 16, 'x']],
    [['s77-00', 1, 0, 16, 'x'], ['s77-04', -3, -14, 16, 'x']],
    [['s77-00', -1, 0, 16], ['s77-20', 11, -10, 16]],
    [['v102-0a', 0, 0, 16, 'x']],
    [['s77-02', -1, 0, 16], ['s77-22', -13, 2, 16]],
    [['s77-02', 1, 0, 16, 'x'], ['s77-20', 11, -10, 16]],
    [['v102-0c', 0, 0, 16]],
    [['v102-06', 0, 0, 16]],
    [['s77-00', -1, 0, 16], ['s77-04', 3, -14, 16]],
    [['v102-06', 0, 0, 16, 'x']],
    [['v102-0a', 0, 0, 16]],
    [['s77-02', -1, 0, 16], ['s77-20', -11, -10, 16, 'x']],
    [['s77-20', 0, 9, 16, 'xy'], ['s77-24', 9, 0, 16]],
    [['s77-20', 9, 9, 16, 'y'], ['s53-22', 0, 0, 16]],
  ],
  animations: [
    [[0, 42], [5, 5], [9, 2], [1, 34], [9, 6], [5, 11]],
    [[11, 6], [2, 8]],
    [[10, 6], [4, 8]],
    [[13, 4], [3, 8]],
    [[6, 42], [12, 5], [15, 2], [8, 34], [15, 6], [12, 11]],
    [[14, 6], [7, 8]],
  ],
  screens: ['screen-223'],
};

export { BLACKSMITHS };
