/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const KYAMERON: CharacterTargetSpec = {
  id: 'target-kyameron',
  name: 'Kyameron',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x9a },
  ],
  cells: [
    { from: 'common', palette: 'row2', tiles: [0x8d] },
    { from: 'sheet', sheet: 34, palette: 'row2', tiles: [
      0x06, 0x08, 0x09, 0x0a, 0x0b, 0x16, 0x18, 0x19, 0x1a, 0x1b, 0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x26, 0x27, 0x28, 0x29,
      0x30, 0x31, 0x32, 0x33, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39,
    ] },
  ],
  palettes: [
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
  ],
  poses: [
    [['s34-26', 0, 0, 16]],
    [['s34-26', 0, 0, 16, 'x']],
    [['s34-26', 0, 0, 16, 'xy']],
    [['s34-26', 0, 0, 16, 'y']],
    [['s34-28', 0, 0, 16]],
    [['s34-0a', 0, 0, 16]],
    [['s34-0a', 0, 0, 16, 'x']],
    [['s34-16', 4, -1, 8], ['s34-22', 0, -27, 16]],
    [['s34-24', 0, 0, 16]],
    [['s34-34', 1, 8, 8], ['s34-35', 7, 8, 8], ['s34-06', 4, -3, 8], ['s34-22', 0, -13, 16, 'y']],
    [['s34-34', 2, 8, 8], ['s34-35', 6, 8, 8], ['s34-16', 4, -6, 8], ['s34-22', 0, -20, 16]],
    [['s34-08', 0, 0, 16]],
    [['c-8d', -4, -4, 8], ['c-8d', 12, -4, 8, 'x'], ['c-8d', -4, 12, 8, 'y'], ['c-8d', 12, 12, 8, 'xy']],
    [['s34-16', -6, -6, 8], ['s34-16', 14, -6, 8, 'x'], ['s34-16', -6, 14, 8, 'y'], ['s34-16', 14, 14, 8, 'xy']],
    [['s34-20', 0, 0, 16]],
    [['c-8d', 0, 0, 8], ['c-8d', 8, 0, 8, 'x'], ['c-8d', 0, 8, 8, 'y'], ['c-8d', 8, 8, 8, 'xy']],
  ],
  animations: [
    [[0, 6], [1, 6], [2, 6], [3, 6]],
    [[5, 8], [4, 8], [6, 8], [4, 8]],
    [[14, 3], [8, 8], [9, 4], [10, 4], [1, 2]],
  ],
  screens: ['screen-340', 'screen-341', 'screen-346', 'screen-348', 'screen-350', 'screen-368', 'screen-381', 'screen-389'],
};

export { KYAMERON };
