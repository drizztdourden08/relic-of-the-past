/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const DARK_RAT: CharacterTargetSpec = {
  id: 'target-dark-rat',
  name: 'Dark World Rat',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x6d },
  ],
  cells: [
    { from: 'sheet', sheet: 36, palette: 'row6', tiles: [
      0x06, 0x07, 0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x0e, 0x0f, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f,
      0x22, 0x23, 0x32, 0x33,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 28, count: 7, at: 1 } },
  ],
  poses: [
    [['s36-0a', 0, 0, 16, 'x']],
    [['s36-08', 0, 0, 16, 'x']],
    [['s36-08', 0, 0, 16]],
    [['s36-0a', 0, 0, 16]],
    [['s36-06', 0, 0, 16, 'y']],
    [['s36-06', 0, 0, 16, 'xy']],
    [['s36-0e', 0, 0, 16, 'x']],
    [['s36-22', 0, 0, 16, 'x']],
    [['s36-06', 0, 0, 16]],
    [['s36-06', 0, 0, 16, 'x']],
    [['s36-0e', 0, 0, 16]],
    [['s36-22', 0, 0, 16]],
    [['s36-0c', 0, 0, 16, 'y']],
    [['s36-0c', 0, 0, 16, 'xy']],
    [['s36-0c', 0, 0, 16, 'x']],
    [['s36-0c', 0, 0, 16]],
  ],
  animations: [
    [[1, 4], [0, 4]],
    [[4, 4], [5, 4]],
    [[2, 4], [3, 4]],
    [[8, 4], [9, 4]],
    [[6, 8], [7, 8]],
    [[10, 8], [11, 8]],
  ],
  screens: ['screen-379', 'screen-380'],
};

export { DARK_RAT };
