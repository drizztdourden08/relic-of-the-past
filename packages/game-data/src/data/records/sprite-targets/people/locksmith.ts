/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const LOCKSMITH: CharacterTargetSpec = {
  id: 'target-locksmith',
  name: 'Middle-Aged Man',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x39 },
    { by: 'follower', follower: 9 },
    { by: 'scene', scene: 'credits', entry: 3 },
  ],
  cells: [
    { from: 'sheet', sheet: 17, palette: 'row3', tiles: [0x2a, 0x2b, 0x2c, 0x2d, 0x3a, 0x3b, 0x3c, 0x3d] },
    { from: 'sheet', sheet: 89, palette: 'row4', tiles: [0x02, 0x03, 0x04, 0x05, 0x12, 0x13, 0x14, 0x15] },
    { from: 'sheet', sheet: 93, palette: 'row3', tiles: [0x22, 0x23, 0x32, 0x33] },
    { from: 'sheet', sheet: 93, palette: 'row4', tiles: [0x24, 0x25, 0x34, 0x35] },
    { from: 'streamed', sheet: 17, palette: 'row3', tiles: [0x2a, 0x2b, 0x3a, 0x3b] },
    { from: 'streamed', sheet: 89, palette: 'row3', tiles: [
      0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17, 0x18, 0x19,
      0x1a, 0x1b, 0x1c, 0x1d,
    ] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s17-2a', 0, -8, 16], ['s17-2c', 0, 0, 16]],
    [['v89-02', 0, 0, 16], ['v89-0c', 0, 9, 16, 'x']],
    [['v89-04', 0, 0, 16, 'x'], ['v89-08', 0, 9, 16, 'x']],
    [['v89-04', 0, 0, 16], ['v89-08', 0, 9, 16]],
    [['v17-2a', 0, 0, 16], ['v89-0a', 0, 9, 16, 'x']],
    [['v89-02', 0, 0, 16], ['v89-0c', 0, 9, 16]],
    [['v89-04', 0, 0, 16], ['v89-06', 0, 9, 16]],
    [['v17-2a', 0, 0, 16], ['v89-0a', 0, 9, 16]],
    [['v89-04', 0, 0, 16, 'x'], ['v89-06', 0, 9, 16, 'x']],
    [['s93-22', 0, 8, 16], ['s89-02', 0, 0, 16]],
    [['s93-22', 0, 8, 16, 'x'], ['s89-02', 0, 0, 16]],
    [['s93-24', 0, 0, 16], ['s93-22', 0, 9, 16]],
    [['s89-04', 0, 0, 16], ['s93-22', 0, 9, 16]],
  ],
  animations: [
    [[5, 7], [1, 8]],
    [[6, 6], [3, 8]],
    [[8, 5], [2, 13]],
    [[7, 6], [4, 8]],
  ],
  screens: ['screen-058'],
};

export { LOCKSMITH };
