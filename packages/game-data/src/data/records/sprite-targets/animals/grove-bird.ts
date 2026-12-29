/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const GROVE_BIRD: CharacterTargetSpec = {
  id: 'target-grove-bird',
  name: 'Grove Bird',
  kind: 'animal',
  cast: [
    { by: 'sprite', spriteType: 0xa0 },
    { by: 'scene', scene: 'credits', entry: 9 },
  ],
  cells: [
    { from: 'sheet', sheet: 78, palette: 'row4', tiles: [
      0x06, 0x07, 0x0e, 0x0f, 0x16, 0x17, 0x1e, 0x1f, 0x2c, 0x2d, 0x2e, 0x3c, 0x3d,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    {
      id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 },
      more: [{ table: 'sword', first: 0, count: 3, at: 9 }, { table: 'shield', first: 0, count: 4, at: 12 }],
    },
    {
      id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 70, count: 7, at: 1 },
      more: [{ table: 'spriteMisc', first: 42, count: 7, at: 9 }],
    },
  ],
  poses: [
    [['s78-2e', 0, 0, 8], ['s78-06', 0, 0, 16]],
    [['s78-2e', 8, 0, 8, 'x'], ['s78-06', 0, 0, 16, 'x']],
    [['s78-0e', 0, 0, 16]],
    [['s78-0e', 0, 0, 16, 'x']],
    [['s78-2c', 0, 0, 16]],
    [['s78-2c', 0, 0, 16, 'x']],
    [['s78-2e', 0, 0, 8, 'x'], ['s78-06', 0, 0, 16]],
  ],
  animations: [
    [[2, 2], [4, 2]],
    [[3, 2], [5, 2]],
  ],
  screens: ['screen-056'],
};

export { GROVE_BIRD };
