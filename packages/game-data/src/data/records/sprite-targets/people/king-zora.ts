/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const KING_ZORA: CharacterTargetSpec = {
  id: 'target-king-zora',
  name: 'King Zora',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x52 },
    { by: 'scene', scene: 'credits', entry: 6 },
  ],
  cells: [
    { from: 'sheet', sheet: 68, palette: 'row5', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x10, 0x11, 0x12, 0x13, 0x20, 0x21, 0x22, 0x23, 0x2a, 0x2b, 0x30, 0x31, 0x32, 0x33, 0x3a, 0x3b,
    ] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 77, count: 7, at: 1 } },
  ],
  poses: [
    [['s68-22', 8, -2, 16, 'x'], ['s68-22', -8, -2, 16], ['s68-2a', 8, -18, 16, 'x'], ['s68-02', -8, -18, 16]],
    [['s68-22', 8, -2, 16, 'x'], ['s68-22', -8, -2, 16], ['s68-02', 8, -18, 16, 'x'], ['s68-2a', -8, -18, 16]],
    [['s68-20', 8, -2, 16, 'x'], ['s68-20', -8, -2, 16], ['s68-00', 8, -18, 16, 'x'], ['s68-00', -8, -18, 16]],
  ],
  animations: [],
  screens: ['screen-042'],
};

export { KING_ZORA };
