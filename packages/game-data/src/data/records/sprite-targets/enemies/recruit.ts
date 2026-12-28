/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const RECRUIT: CharacterTargetSpec = {
  id: 'target-recruit',
  name: 'Green Recruit',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x4b },
  ],
  cells: [
    { from: 'sheet', sheet: 19, palette: 'row5', tiles: [
      0x06, 0x07, 0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x0e, 0x0f, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f,
      0x20, 0x21, 0x26, 0x27, 0x28, 0x29, 0x2a, 0x2b, 0x2c, 0x2d, 0x2e, 0x2f, 0x30, 0x31, 0x36, 0x37, 0x38, 0x39, 0x3a, 0x3b,
      0x3c, 0x3d, 0x3e,
    ] },
    { from: 'sheet', sheet: 73, palette: 'row5', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15,
    ] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    [['s73-04', 0, -11, 16], ['s19-0e', 0, 0, 16]],
    [['s73-04', 0, -11, 16], ['s19-20', 0, 0, 16]],
    [['s73-00', 0, -11, 16], ['s19-06', 0, 0, 16]],
    [['s73-00', 0, -11, 16], ['s19-08', 0, 0, 16]],
    [['s73-02', 0, -11, 16], ['s19-0c', -2, 0, 16]],
    [['s73-02', 0, -11, 16], ['s19-0a', -2, 0, 16]],
    [['s73-02', 0, -11, 16, 'x'], ['s19-0a', 2, 0, 16, 'x']],
    [['s73-02', 0, -11, 16, 'x'], ['s19-0c', 2, 0, 16, 'x']],
    [['s73-02', 0, -11, 16], ['s19-06', 0, 0, 16]],
    [['s73-04', 0, -11, 16], ['s19-0a', 2, 0, 16, 'x']],
    [['s73-02', 0, -11, 16, 'x'], ['s19-0e', 0, 0, 16]],
    [['s19-2f', 12, 12, 8], ['s19-26', -4, 4, 16], ['s19-28', 4, -4, 16]],
    [['s19-28', 4, 4, 16, 'y'], ['s19-2e', -4, 12, 8, 'y'], ['s19-2f', 12, -4, 8, 'y']],
    [['s19-3e', 4, 4, 8]],
    [['s19-2a', 0, 0, 16]],
    [['s19-2c', 0, 0, 16]],
  ],
  animations: [
    [[0, 8], [1, 8]],
    [[2, 8], [3, 8]],
    [[5, 8], [4, 8]],
    [[6, 8], [7, 8]],
    [[6, 3], [9, 16], [0, 1], [10, 16]],
  ],
  screens: ['screen-118', 'screen-120', 'screen-171', 'screen-123', 'screen-062'],
};

export { RECRUIT };
