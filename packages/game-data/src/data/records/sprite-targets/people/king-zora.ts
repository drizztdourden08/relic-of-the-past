/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const KING_ZORA: CharacterTargetSpec = {
  id: 'target-king-zora',
  name: 'King Zora',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x52 },
    { by: 'scene', scene: 'credits', entry: 6 },
  ],
  cells: [
    { from: 'sheet', sheet: 12, palette: 'row2', tiles: [0x08, 0x09, 0x18, 0x19] },
    { from: 'sheet', sheet: 68, palette: 'row5', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x10, 0x11, 0x12, 0x13, 0x20, 0x21, 0x22, 0x23, 0x2a, 0x2b, 0x30, 0x31, 0x32, 0x33, 0x3a, 0x3b,
    ] },
    { from: 'sheet', sheet: 68, palette: 'row2', tiles: [
      0x04, 0x05, 0x06, 0x07, 0x14, 0x15, 0x16, 0x17, 0x24, 0x25, 0x26, 0x27, 0x34, 0x35, 0x36, 0x37,
    ] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 77, count: 7, at: 1 } },
  ],
  poses: [
    [['s68-22', 8, -2, 16, 'x'], ['s68-22', -8, -2, 16], ['s68-2a', 8, -18, 16, 'x'], ['s68-02', -8, -18, 16]],
    [['s68-22', 8, -2, 16, 'x'], ['s68-22', -8, -2, 16], ['s68-02', 8, -18, 16, 'x'], ['s68-2a', -8, -18, 16]],
    [['s68-20', 8, -2, 16, 'x'], ['s68-20', -8, -2, 16], ['s68-00', 8, -18, 16, 'x'], ['s68-00', -8, -18, 16]],
    [['s12-08', 0, 0, 16]],
    [['s12-08', 0, 0, 16, 'xy']],
    [['s68-26', 8, 8, 16], ['s68-24', -8, 8, 16], ['s68-06', 8, -8, 16], ['s68-04', -8, -8, 16]],
    [['s68-24', 8, 8, 16, 'x'], ['s68-26', -8, 8, 16, 'x'], ['s68-04', 8, -8, 16, 'x'], ['s68-06', -8, -8, 16, 'x']],
    [['s68-04', 8, 8, 16, 'xy'], ['s68-06', -8, 8, 16, 'xy'], ['s68-24', 8, -8, 16, 'xy'], ['s68-26', -8, -8, 16, 'xy']],
    [['s68-06', 8, 8, 16, 'y'], ['s68-04', -8, 8, 16, 'y'], ['s68-26', 8, -8, 16, 'y'], ['s68-24', -8, -8, 16, 'y']],
    [['s68-26', 8, 4, 16], ['s68-24', -8, 4, 16], ['s68-00', 8, -12, 16, 'x'], ['s68-00', -8, -12, 16]],
  ],
  animations: [
    [[7, 8], [8, 8], [5, 8], [6, 8]],
    [[3, 8], [4, 8]],
  ],
  screens: ['screen-042'],
};

export { KING_ZORA };
