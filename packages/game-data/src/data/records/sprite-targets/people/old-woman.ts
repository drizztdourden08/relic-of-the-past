/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const OLD_WOMAN: CharacterTargetSpec = {
  id: 'target-old-woman',
  name: 'Old Woman',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x3d },
    { by: 'scene', scene: 'credits', entry: 2 },
  ],
  cells: [
    { from: 'sheet', sheet: 52, palette: 'row4', tiles: [0x28, 0x38] },
    { from: 'sheet', sheet: 80, palette: 'row4', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x10, 0x11, 0x12, 0x13, 0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x26, 0x27, 0x28, 0x29, 0x30, 0x31,
      0x32, 0x33, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s80-22', 0, -8, 16], ['s80-24', 0, 0, 16]],
    [['s80-22', 0, -7, 16], ['s80-26', 0, 1, 16]],
    [['s80-22', 0, -8, 16, 'x'], ['s80-24', 0, 0, 16, 'x']],
    [['s80-22', 0, -7, 16, 'x'], ['s80-26', 0, 1, 16, 'x']],
    [['s80-20', 0, -7, 16], ['s80-28', 0, 1, 16, 'x']],
    [['s80-20', 0, -8, 16], ['s80-28', 0, 0, 16]],
    [['s52-38', 0, 9, 8], ['s80-00', 3, 0, 16], ['s80-02', 3, 8, 16]],
    [['s80-00', 0, -7, 16], ['s80-02', 0, 1, 16, 'x']],
    [['s52-28', 0, 9, 8], ['s80-00', 2, 0, 16], ['s80-02', 2, 8, 16]],
  ],
  animations: [
    [[0, 16], [1, 16]],
    [[2, 16], [3, 16]],
    [[5, 16], [4, 16]],
  ],
  screens: ['screen-031'],
};

export { OLD_WOMAN };
