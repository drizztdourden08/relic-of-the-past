/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const PHANTOM_GANON: CharacterTargetSpec = {
  id: 'target-phantom-ganon',
  name: 'Phantom Ganon',
  kind: 'boss',
  cast: [
    { by: 'sprite', spriteType: 0xc9 },
  ],
  cells: [
    { from: 'sheet', sheet: 26, palette: 'row2', tiles: [
      0x04, 0x05, 0x14, 0x15, 0x20, 0x21, 0x22, 0x23, 0x30, 0x31, 0x32, 0x33,
    ] },
    { from: 'sheet', sheet: 26, palette: 'row6', tiles: [
      0x06, 0x07, 0x08, 0x16, 0x17, 0x18, 0x29, 0x2a, 0x2b, 0x39, 0x3a, 0x3b,
    ] },
  ],
  palettes: [
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 49, count: 7, at: 1 } },
  ],
  poses: [
    [
      ['s26-06', -16, -8, 16], ['s26-07', -8, -8, 16], ['s26-07', 8, -8, 16, 'x'], ['s26-06', 16, -8, 16, 'x'],
      ['s26-29', -16, 8, 16], ['s26-2a', -8, 8, 16], ['s26-2a', 8, 8, 16, 'x'], ['s26-29', 16, 8, 16, 'x'],
    ],
    [['s26-22', -8, 0, 16], ['s26-22', 8, 0, 16, 'x']],
    [['s26-20', -8, 0, 16], ['s26-20', 8, 0, 16, 'x']],
    [['s26-04', -8, 0, 16], ['s26-04', 8, 0, 16, 'x']],
  ],
  animations: [],
  screens: ['screen-324'],
};

export { PHANTOM_GANON };
