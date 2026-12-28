/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const PIROGUSU: CharacterTargetSpec = {
  id: 'target-pirogusu',
  name: 'Pirogusu',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x94 },
  ],
  cells: [
    { from: 'sheet', sheet: 34, palette: 'row6', tiles: [
      0x07, 0x0c, 0x0d, 0x0e, 0x0f, 0x17, 0x1c, 0x1d, 0x1e, 0x1f, 0x2a, 0x2b, 0x2c, 0x2d, 0x2e, 0x2f, 0x3a, 0x3b, 0x3c, 0x3d,
      0x3e, 0x3f,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 84, count: 7, at: 1 } },
  ],
  poses: [
    [['s34-2c', 0, 0, 16, 'y']],
    [['s34-2c', 0, 0, 16]],
    [['s34-0e', 0, 0, 16, 'y']],
    [['s34-0e', 0, 0, 16, 'xy']],
    [['s34-17', 1840, 546, 8]],
    [['s34-0e', 0, 0, 16]],
    [['s34-0e', 0, 0, 16, 'x']],
    [['s34-2e', 0, 0, 16]],
    [['s34-2c', 0, 0, 16, 'x']],
    [['s34-2c', 0, 0, 16, 'xy']],
    [['s34-2a', 0, 0, 16]],
    [['s34-2a', 0, 0, 16, 'y']],
    [['s34-07', 1625, 119, 8]],
    [['s34-2a', 0, 0, 16, 'xy']],
    [['s34-2a', 0, 0, 16, 'x']],
    [['s34-0c', 0, 0, 16, 'y']],
  ],
  animations: [
    [[2, 4], [3, 4]],
    [[1, 4], [0, 4]],
    [[5, 4], [6, 4]],
    [[8, 4], [9, 4]],
    [[10, 4], [11, 4]],
    [[14, 4], [13, 4]],
  ],
  screens: ['screen-348', 'screen-360', 'screen-381', 'screen-389'],
};

export { PIROGUSU };
