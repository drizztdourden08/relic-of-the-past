/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const RAT: CharacterTargetSpec = {
  id: 'target-rat',
  name: 'Rat',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x6d },
  ],
  cells: [
    { from: 'sheet', sheet: 28, palette: 'row6', tiles: [
      0x06, 0x07, 0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x0e, 0x0f, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f,
      0x22, 0x23, 0x32, 0x33,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 7, count: 7, at: 1 } },
  ],
  poses: [
    [['s28-08', 0, 0, 16]],
    [['s28-0a', 0, 0, 16]],
    [['s28-08', 0, 0, 16, 'x']],
    [['s28-0a', 0, 0, 16, 'x']],
    [['s28-06', 0, 0, 16]],
    [['s28-06', 0, 0, 16, 'x']],
    [['s28-06', 0, 0, 16, 'y']],
    [['s28-06', 0, 0, 16, 'xy']],
    [['s28-0e', 0, 0, 16]],
    [['s28-22', 0, 0, 16]],
    [['s28-0e', 0, 0, 16, 'x']],
    [['s28-22', 0, 0, 16, 'x']],
    [['s28-0c', 0, 0, 16, 'xy']],
    [['s28-0c', 0, 0, 16, 'y']],
    [['s28-0c', 0, 0, 16, 'x']],
    [['s28-0c', 0, 0, 16]],
  ],
  animations: [
    [[0, 4], [1, 4]],
    [[2, 4], [3, 4]],
    [[4, 4], [5, 4]],
    [[6, 4], [7, 4]],
    [[8, 8], [9, 8]],
    [[10, 8], [11, 8]],
  ],
  screens: ['screen-100', 'screen-102', 'screen-107', 'screen-108', 'screen-115', 'screen-212'],
};

export { RAT };
