/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const HOBO: CharacterTargetSpec = {
  id: 'target-hobo',
  name: 'Hobo',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x2b },
  ],
  cells: [
    { from: 'sheet', sheet: 55, palette: 'row4', tiles: [
      0x08, 0x09, 0x0a, 0x0b, 0x18, 0x19, 0x1a, 0x1b, 0x26, 0x27, 0x28, 0x29, 0x2a, 0x2b, 0x36, 0x37, 0x38, 0x39, 0x3c,
    ] },
    { from: 'sheet', sheet: 55, palette: 'row1', tiles: [0x2c, 0x3b] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s55-2b', -5, 3, 8], ['s55-27', 3, 3, 16], ['s55-26', -5, 3, 16]],
    [['s55-3b', 0, 0, 8]],
    [['s55-3c', 52, -5, 8]],
    [['s55-2c', 0, 0, 8]],
    [['s55-3c', 0, 0, 8, 'xy']],
    [['s55-3c', 0, 0, 8, 'y']],
    [['s55-3c', 0, 0, 8, 'x']],
    [['s55-39', 0, 0, 8]],
    [['s55-29', 0, 0, 8]],
    [['s55-2a', 0, 0, 8]],
    [['s55-0a', 5, -11, 16], ['s55-2b', -5, 3, 8], ['s55-08', 3, 3, 16], ['s55-26', -5, 3, 16]],
  ],
  animations: [
    [[2, 16], [6, 16], [5, 16], [4, 16]],
    [[3, 8], [1, 8]],
    [[8, 16], [7, 16]],
    [[9, 15], [7, 16]],
  ],
  screens: ['screen-036'],
};

export { HOBO };
