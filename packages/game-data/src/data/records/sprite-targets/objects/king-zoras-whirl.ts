/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const KING_ZORAS_WHIRL: CharacterTargetSpec = {
  id: 'target-king-zoras-whirl',
  name: 'King Zora\'s Whirl of Water',
  kind: 'object',
  partOf: ['target-king-zora'],
  cast: [
    { by: 'sprite', spriteType: 0x52 },
    { by: 'scene', scene: 'credits', entry: 6 },
  ],
  cells: [
    { from: 'sheet', sheet: 12, palette: 'row2', tiles: [0x08, 0x09, 0x18, 0x19] },
    { from: 'sheet', sheet: 68, palette: 'row2', tiles: [
      0x04, 0x05, 0x06, 0x07, 0x14, 0x15, 0x16, 0x17, 0x24, 0x25, 0x26, 0x27, 0x34, 0x35, 0x36, 0x37,
    ] },
  ],
  palettes: [
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
  ],
  poses: [
    [['s68-26', 8, 8, 16], ['s68-24', -8, 8, 16], ['s68-06', 8, -8, 16], ['s68-04', -8, -8, 16]],
    [['s12-08', 0, 0, 16]],
    [['s12-08', 0, 0, 16, 'xy']],
    [['s68-24', 8, 8, 16, 'x'], ['s68-26', -8, 8, 16, 'x'], ['s68-04', 8, -8, 16, 'x'], ['s68-06', -8, -8, 16, 'x']],
    [['s68-04', 8, 8, 16, 'xy'], ['s68-06', -8, 8, 16, 'xy'], ['s68-24', 8, -8, 16, 'xy'], ['s68-26', -8, -8, 16, 'xy']],
    [['s68-06', 8, 8, 16, 'y'], ['s68-04', -8, 8, 16, 'y'], ['s68-26', 8, -8, 16, 'y'], ['s68-24', -8, -8, 16, 'y']],
  ],
  animations: [
    [[4, 8], [5, 8], [0, 8], [3, 8]],
    [[1, 8], [2, 8]],
  ],
  screens: ['screen-042'],
};

export { KING_ZORAS_WHIRL };
