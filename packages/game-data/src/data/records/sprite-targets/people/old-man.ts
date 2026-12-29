/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const OLD_MAN: CharacterTargetSpec = {
  id: 'target-old-man',
  name: 'Lost Old Man',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0xad },
    { by: 'follower', follower: 4 },
    { by: 'follower', follower: 2 },
    { by: 'follower', follower: 3 },
    { by: 'scene', scene: 'credits', entry: 13 },
  ],
  cells: [
    { from: 'sheet', sheet: 101, palette: 'row4', tiles: [
      0x20, 0x21, 0x24, 0x25, 0x26, 0x27, 0x28, 0x29, 0x2a, 0x2b, 0x30, 0x31, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39, 0x3a, 0x3b,
    ] },
    { from: 'sheet', sheet: 28, palette: 'row4', tiles: [0x2c, 0x2d, 0x2e, 0x2f, 0x3c, 0x3d, 0x3e, 0x3f] },
    { from: 'sheet', sheet: 53, palette: 'row4', tiles: [0x2c, 0x2d] },
    { from: 'streamed', sheet: 101, palette: 'row4', tiles: [
      0x22, 0x23, 0x24, 0x25, 0x26, 0x27, 0x28, 0x29, 0x2c, 0x2d, 0x32, 0x33, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39, 0x3c, 0x3d,
    ] },
    { from: 'streamed', sheet: 28, palette: 'row4', tiles: [0x2c, 0x2d, 0x2e, 0x2f, 0x3c, 0x3d, 0x3e, 0x3f] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s28-2c', 0, 0, 16], ['s28-2e', 0, 8, 16]],
    [['v101-24', 0, 0, 16], ['v101-28', 3, 8, 16]],
    [['v101-24', 3, 0, 16, 'x'], ['v101-28', 0, 8, 16, 'x']],
    [['v101-22', 0, 0, 16], ['v101-2c', 0, 7, 16, 'x']],
    [['v28-2c', 0, 0, 16], ['v28-2e', 0, 7, 16, 'x']],
    [['v28-2c', 0, 0, 16], ['v28-2e', 0, 8, 16]],
    [['v101-22', 0, 0, 16], ['v101-2c', 0, 8, 16]],
    [['v101-24', 0, 0, 16], ['v101-26', 3, 8, 16]],
    [['v101-24', 3, 0, 16, 'x'], ['v101-26', 0, 8, 16, 'x']],
    [['v101-24', -2, 0, 16], ['v101-28', 0, 8, 16]],
    [['v101-24', 2, 0, 16, 'x'], ['v101-28', 0, 8, 16, 'x']],
    [['s101-24', 0, 0, 16], ['s101-28', 2, 8, 16]],
    [['s101-24', 0, 0, 16], ['s101-26', 2, 8, 16]],
    [['s53-2d', 10, 7, 8], ['s101-20', 0, 0, 16], ['s101-2a', 0, 8, 16]],
    [['s53-2c', 11, 7, 8], ['s101-20', 0, 0, 16], ['s101-2a', 0, 8, 16]],
    [['v101-24', 0, 0, 16], ['v101-28', 0, 8, 16]],
  ],
  animations: [
    [[3, 8], [6, 5]],
    [[7, 6], [1, 8]],
    [[8, 5], [2, 9]],
    [[4, 8], [5, 5]],
    [[6, 5], [9, 120]],
  ],
  screens: ['screen-190', 'screen-192'],
};

export { OLD_MAN };
