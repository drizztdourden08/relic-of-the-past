/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const GROVE_RABBIT: CharacterTargetSpec = {
  id: 'target-grove-rabbit',
  name: 'Grove Rabbit',
  kind: 'animal',
  cast: [
    { by: 'sprite', spriteType: 0x9f },
    { by: 'scene', scene: 'credits', entry: 9 },
  ],
  cells: [
    { from: 'sheet', sheet: 78, palette: 'row3', tiles: [
      0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x18, 0x19, 0x1a, 0x1b, 0x1c, 0x1d, 0x26, 0x27, 0x36, 0x37,
    ] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
  ],
  poses: [
    [['s78-26', 0, 0, 16]],
    [['s78-26', 0, 0, 16, 'x']],
    [['s78-0c', 0, 0, 16]],
    [['s78-0c', 0, 0, 16, 'x']],
    [['s78-08', 0, 0, 16]],
    [['s78-0a', 0, 0, 16]],
    [['s78-08', 0, 0, 16, 'x']],
    [['s78-0a', 0, 0, 16, 'x']],
  ],
  animations: [
    [[6, 4], [3, 11], [7, 3]],
    [[4, 4], [2, 11], [5, 3]],
    [[5, 1], [0, 120]],
    [[7, 1], [1, 120]],
  ],
  screens: ['screen-056'],
};

export { GROVE_RABBIT };
