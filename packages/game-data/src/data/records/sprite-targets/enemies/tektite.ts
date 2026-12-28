/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const TEKTITE: CharacterTargetSpec = {
  id: 'target-tektite',
  name: 'Tektite',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0xc9 },
  ],
  cells: [
    { from: 'common', palette: 'row1', tiles: [
      0x8e, 0x8f, 0x9e, 0x9f, 0xa0, 0xa1, 0xa2, 0xa3, 0xa4, 0xa5, 0xb0, 0xb1, 0xb2, 0xb3,
    ] },
    { from: 'sheet', sheet: 16, palette: 'row3', tiles: [
      0x08, 0x09, 0x0a, 0x0b, 0x18, 0x19, 0x1a, 0x1b, 0x2a, 0x2b, 0x3a, 0x3b,
    ] },
    { from: 'sheet', sheet: 26, palette: 'row2', tiles: [
      0x04, 0x05, 0x14, 0x15, 0x20, 0x21, 0x22, 0x23, 0x30, 0x31, 0x32, 0x33,
    ] },
    { from: 'sheet', sheet: 26, palette: 'row6', tiles: [
      0x06, 0x07, 0x08, 0x16, 0x17, 0x18, 0x29, 0x2a, 0x2b, 0x39, 0x3a, 0x3b,
    ] },
    { from: 'sheet', sheet: 67, palette: 'row3', tiles: [0x08, 0x09, 0x18, 0x19] },
    { from: 'sheet', sheet: 69, palette: 'row1', tiles: [
      0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x18, 0x19, 0x1a, 0x1b, 0x1c, 0x1d, 0x28, 0x29, 0x2a, 0x2b, 0x38, 0x39, 0x3a, 0x3b,
    ] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 49, count: 7, at: 1 } },
  ],
  poses: [
    [['s16-2a', -8, 0, 16], ['s16-2a', 8, 0, 16, 'x']],
    [['s16-08', -8, 0, 16], ['s16-08', 8, 0, 16, 'x']],
    [['s16-0a', -8, 0, 16], ['s16-0a', 8, 0, 16, 'x']],
    [['s69-08', 8, 0, 16, 'xy'], ['s69-08', -8, 0, 16]],
    [['s69-08', 8, 0, 16, 'x'], ['s69-08', -8, 0, 16, 'y']],
    [['s67-08', -8, 0, 16], ['s67-08', 8, 0, 16, 'x']],
    [['s69-0c', 8, 0, 16, 'x'], ['s69-0c', -8, 0, 16]],
    [['s69-0a', 8, 0, 16, 'x'], ['s69-0a', -8, 0, 16]],
    [
      ['s26-06', -16, -8, 16], ['s26-07', -8, -8, 16], ['s26-07', 8, -8, 16, 'x'], ['s26-06', 16, -8, 16, 'x'],
      ['s26-29', -16, 8, 16], ['s26-2a', -8, 8, 16], ['s26-2a', 8, 8, 16, 'x'], ['s26-29', 16, 8, 16, 'x'],
    ],
    [['s26-22', -8, 0, 16], ['s26-22', 8, 0, 16, 'x']],
    [['s26-20', -8, 0, 16], ['s26-20', 8, 0, 16, 'x']],
    [['s26-04', -8, 0, 16], ['s26-04', 8, 0, 16, 'x']],
    [['c-a4', -207, -159, 8], ['c-a5', -199, -159, 8]],
    [['c-a2', 22, 19, 16]],
    [['c-8e', 0, -97, 16], ['s69-2a', -8, 0, 16]],
    [['s69-28', 8, 0, 16, 'x'], ['c-a0', -21, -130, 16]],
  ],
  animations: [
    [[1, 16], [2, 16]],
  ],
  screens: ['screen-075', 'screen-059'],
};

export { TEKTITE };
