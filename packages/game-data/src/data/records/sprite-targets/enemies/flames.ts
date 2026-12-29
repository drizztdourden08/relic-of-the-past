/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const FLAMES: CharacterTargetSpec = {
  id: 'target-flames',
  name: 'Flames',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x87 },
  ],
  cells: [
    { from: 'common', palette: 'row1', tiles: [
      0x8e, 0x8f, 0x9e, 0x9f, 0xa0, 0xa1, 0xa2, 0xa3, 0xa4, 0xa5, 0xb0, 0xb1, 0xb2, 0xb3,
    ] },
    { from: 'sheet', sheet: 42, palette: 'row1', tiles: [0x0c, 0x0d, 0x1c, 0x1d] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['c-a0', 0, 0, 16, 'x']],
    [['c-8e', 0, 0, 16]],
    [['s42-0c', 0, 0, 16]],
    [['s42-0c', 0, 0, 16, 'x']],
    [['s42-0c', 0, 0, 16, 'xy']],
    [['s42-0c', 0, 0, 16, 'y']],
    [['c-8e', 0, 0, 16, 'x']],
    [['c-a0', 0, 0, 16]],
    [['c-a2', 0, 0, 16]],
    [['c-a4', 0, -6, 8], ['c-a5', 8, -6, 8]],
  ],
  animations: [
    [[2, 4], [3, 4], [4, 4], [5, 4]],
    [[1, 7], [0, 8], [6, 8], [7, 8]],
  ],
  screens: ['screen-109', 'screen-330', 'screen-132'],
};

export { FLAMES };
