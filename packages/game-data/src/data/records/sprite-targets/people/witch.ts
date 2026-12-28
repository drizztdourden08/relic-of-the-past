/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const WITCH: CharacterTargetSpec = {
  id: 'target-witch',
  name: 'Witch',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x36 },
    { by: 'scene', scene: 'credits', entry: 7 },
  ],
  cells: [
    { from: 'sheet', sheet: 76, palette: 'row4', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x2e, 0x2f, 0x3e, 0x3f,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s76-2e', -3, 8, 8], ['s76-3e', -3, 16, 8], ['s76-00', 0, -4, 16], ['s76-04', 0, 4, 16]],
    [['s76-2f', 0, 9, 8], ['s76-3f', 0, 17, 8], ['s76-00', 0, -4, 16], ['s76-02', 0, 4, 16]],
    [['s76-2e', -2, 8, 8], ['s76-3e', -2, 16, 8], ['s76-00', 0, -4, 16], ['s76-04', 0, 4, 16]],
    [['s76-2f', -1, 8, 8], ['s76-3f', -1, 16, 8], ['s76-00', 0, -4, 16], ['s76-04', 0, 4, 16]],
    [['s76-2f', 1, 10, 8], ['s76-3f', 1, 18, 8], ['s76-00', 0, -4, 16], ['s76-02', 0, 4, 16]],
    [['s76-2f', 0, 11, 8], ['s76-3f', 0, 18, 8], ['s76-00', 0, -4, 16], ['s76-02', 0, 4, 16]],
    [['s76-2e', -1, 10, 8], ['s76-3e', -1, 18, 8], ['s76-00', 0, -4, 16], ['s76-04', 0, 4, 16]],
    [['s76-2e', -3, 9, 8], ['s76-3e', -3, 17, 8], ['s76-00', 0, -4, 16], ['s76-04', 0, 4, 16]],
  ],
  animations: [
    [[3, 10], [1, 16], [4, 16], [5, 46]],
    [[0, 8], [5, 8], [6, 16], [7, 16]],
    [[2, 16], [3, 16], [1, 16], [4, 7], [0, 16]],
  ],
  screens: ['screen-085'],
};

export { WITCH };
