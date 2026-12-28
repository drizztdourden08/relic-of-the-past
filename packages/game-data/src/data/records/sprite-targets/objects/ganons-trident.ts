/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const GANONS_TRIDENT: CharacterTargetSpec = {
  id: 'target-ganons-trident',
  name: 'Ganon\'s Trident',
  kind: 'object',
  partOf: ['target-ganon'],
  cast: [
    { by: 'sprite', spriteType: 0xd6 },
    { by: 'sprite', spriteType: 0xd7 },
    { by: 'sprite', spriteType: 0xc9 },
  ],
  cells: [
    { from: 'sheet', sheet: 65, palette: 'row4', tiles: [
      0x04, 0x05, 0x14, 0x15, 0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x30, 0x31, 0x32, 0x33, 0x34,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [
      ['s65-24', 29, -9, 8, 'y'], ['s65-24', 24, -4, 8, 'y'], ['s65-24', 18, 2, 8, 'y'], ['s65-24', 12, 8, 8, 'y'],
      ['s65-04', 0, 12, 16, 'y'],
    ],
    [
      ['s65-24', 14, -26, 8, 'xy'], ['s65-24', 20, -20, 8, 'xy'], ['s65-24', 26, -14, 8, 'xy'], ['s65-24', 32, -8, 8, 'xy'],
      ['s65-04', 36, -4, 16, 'xy'],
    ],
    [
      ['s65-25', 25, -28, 8, 'y'], ['s65-25', 25, -21, 8, 'y'], ['s65-25', 25, -14, 8, 'y'], ['s65-25', 25, -7, 8, 'y'],
      ['s65-22', 21, -1, 16, 'y'],
    ],
    [['s65-25', 25, 0, 8], ['s65-25', 25, -7, 8], ['s65-25', 25, -14, 8], ['s65-25', 25, -21, 8], ['s65-22', 21, -36, 16]],
    [['s65-24', 34, -6, 8], ['s65-24', 29, -11, 8], ['s65-24', 24, -16, 8], ['s65-24', 19, -21, 8], ['s65-04', 6, -34, 16]],
    [
      ['s65-24', 16, -5, 8, 'x'], ['s65-24', 21, -10, 8, 'x'], ['s65-24', 27, -16, 8, 'x'], ['s65-24', 33, -22, 8, 'x'],
      ['s65-04', 36, -33, 16, 'x'],
    ],
    [
      ['s65-34', 14, -16, 8, 'x'], ['s65-34', 21, -16, 8, 'x'], ['s65-34', 28, -16, 8, 'x'], ['s65-34', 35, -16, 8, 'x'],
      ['s65-20', 42, -19, 16, 'x'],
    ],
    [['s65-34', 38, -16, 8], ['s65-34', 31, -16, 8], ['s65-34', 24, -16, 8], ['s65-34', 17, -16, 8], ['s65-20', 3, -19, 16]],
  ],
  animations: [
    [[1, 4], [2, 4], [4, 4], [3, 4], [5, 4], [6, 4]],
  ],
  screens: ['screen-452'],
};

export { GANONS_TRIDENT };
