/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const UNCLE: CharacterTargetSpec = {
  id: 'target-uncle',
  name: 'Uncle',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x73, when: { subtype: 0 } },
    { by: 'scene', scene: 'credits', entry: 5 },
  ],
  cells: [
    { from: 'sheet', sheet: 81, palette: 'row4', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x08, 0x09, 0x10, 0x11, 0x12, 0x13, 0x18, 0x19, 0x28, 0x29, 0x2a, 0x2b, 0x2c, 0x2d, 0x38, 0x39,
      0x3a, 0x3b, 0x3c, 0x3d,
    ] },
    { from: 'sheet', sheet: 81, palette: 'row5', tiles: [
      0x04, 0x05, 0x06, 0x07, 0x14, 0x15, 0x16, 0x17, 0x20, 0x21, 0x23, 0x24, 0x25, 0x26, 0x30, 0x31, 0x33, 0x34, 0x35, 0x36,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    [['s81-08', 0, -28, 16], ['s81-20', -8, -19, 16], ['s81-20', 8, -19, 16, 'x']],
    [['s81-00', 0, -10, 16], ['s81-06', 0, 0, 16]],
    [['s81-00', 0, 0, 16], ['s81-2c', 0, 10, 16]],
    [['s81-00', 0, -9, 16], ['s81-04', 0, 1, 16, 'x']],
    [['s81-00', 0, -10, 16], ['s81-04', 0, 0, 16]],
    [['s81-02', 0, -10, 16], ['s81-06', 0, 0, 16]],
    [['s81-2a', 0, 0, 16], ['s81-28', 0, 10, 16]],
    [['s81-02', 0, -9, 16], ['s81-25', 0, 1, 16]],
    [['s81-02', 0, -10, 16], ['s81-23', 0, 0, 16]],
  ],
  animations: [
    [[4, 8], [3, 8]],
    [[8, 8], [7, 8]],
  ],
  screens: ['screen-171', 'screen-204'],
};

export { UNCLE };
