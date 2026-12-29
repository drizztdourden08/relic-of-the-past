/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ARMOS_KNIGHTS: CharacterTargetSpec = {
  id: 'target-armos-knights',
  name: 'Armos Knights',
  kind: 'boss',
  cast: [
    { by: 'sprite', spriteType: 0x53 },
  ],
  cells: [
    { from: 'sheet', sheet: 29, palette: 'row4', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x10, 0x11, 0x12, 0x13, 0x20, 0x21, 0x22, 0x23, 0x30, 0x31, 0x32, 0x33,
    ] },
    { from: 'sheet', sheet: 29, palette: 'row0', tiles: [0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x14, 0x15, 0x16, 0x17, 0x19] },
    { from: 'sheet', sheet: 29, palette: 'row2', tiles: [0x18] },
  ],
  palettes: [
    { id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'spriteAux3', first: 0, count: 7, at: 1 } },
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s29-22', 8, 8, 16], ['s29-20', -8, 8, 16], ['s29-02', 8, -8, 16], ['s29-00', -8, -8, 16]],
    [['s29-04', 10, 10, 16, 'y'], ['s29-04', -10, 10, 16, 'xy'], ['s29-04', 10, -10, 16], ['s29-04', -10, -10, 16, 'x']],
    [['s29-06', 12, 12, 16, 'y'], ['s29-06', -12, 12, 16, 'xy'], ['s29-06', 12, -12, 16], ['s29-06', -12, -12, 16, 'x']],
    [['s29-08', 14, 14, 16, 'y'], ['s29-08', -14, 14, 16, 'xy'], ['s29-08', 14, -14, 16], ['s29-08', -14, -14, 16, 'x']],
    [['s29-18', 24, 24, 8, 'y'], ['s29-18', -16, 24, 8, 'xy'], ['s29-18', 24, -16, 8], ['s29-18', -16, -16, 8, 'x']],
    [['s29-22', 10, 10, 16], ['s29-20', -10, 10, 16], ['s29-02', 10, -10, 16], ['s29-00', -10, -10, 16]],
  ],
  animations: [],
  screens: ['screen-333', 'screen-151'],
};

export { ARMOS_KNIGHTS };
