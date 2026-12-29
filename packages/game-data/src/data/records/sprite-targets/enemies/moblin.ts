/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const MOBLIN: CharacterTargetSpec = {
  id: 'target-moblin',
  name: 'Moblin',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x12 },
  ],
  cells: [
    { from: 'sheet', sheet: 23, palette: 'row4', tiles: [
      0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x0a, 0x0b, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x1b,
      0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x26, 0x27, 0x28, 0x29, 0x30, 0x31, 0x32, 0x33, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s23-08', 0, -8, 16, 'x'], ['s23-24', 0, 0, 16, 'x']],
    [['s23-04', 0, -9, 16], ['s23-20', 0, 0, 16]],
    [['s23-08', 0, -8, 16], ['s23-24', 0, 0, 16]],
    [['s23-06', 0, -10, 16], ['s23-0a', 0, 0, 16]],
    [['s23-08', 0, -9, 16, 'x'], ['s23-26', 0, 0, 16, 'x']],
    [['s23-04', 0, -9, 16], ['s23-20', 0, 0, 16, 'x']],
    [['s23-06', 0, -10, 16], ['s23-0a', 0, 0, 16, 'x']],
    [['s23-08', 0, -9, 16], ['s23-26', 0, 0, 16]],
    [['s23-08', 0, -9, 16], ['s23-22', 0, 0, 16]],
    [['s23-06', 0, -9, 16], ['s23-26', 0, 0, 16, 'x']],
    [['s23-04', 0, -9, 16], ['s23-02', 0, 0, 16, 'x']],
    [['s23-06', 0, -10, 16], ['s23-28', 0, 0, 16]],
    [['s23-08', 0, -9, 16], ['s23-20', 0, 0, 16]],
    [['s23-08', 0, -10, 16], ['s23-0a', 0, 0, 16, 'x']],
    [['s23-04', 0, -9, 16], ['s23-26', 0, 0, 16]],
    [['s23-06', 0, -8, 16], ['s23-24', 0, 0, 16]],
  ],
  animations: [
    [[0, 12], [4, 12]],
    [[1, 12], [5, 12]],
    [[2, 12], [7, 12]],
    [[3, 12], [6, 12]],
    [[14, 13], [12, 13]],
    [[15, 13], [13, 13]],
  ],
  screens: [
    'screen-269', 'screen-270', 'screen-246', 'screen-263', 'screen-271', 'screen-279', 'screen-247', 'screen-272',
    'screen-280', 'screen-296', 'screen-304', 'screen-297',
  ],
};

export { MOBLIN };
