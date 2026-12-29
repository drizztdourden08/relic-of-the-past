/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const GROVE_OSTRICH: CharacterTargetSpec = {
  id: 'target-grove-ostrich',
  name: 'Grove Ostrich',
  kind: 'animal',
  cast: [
    { by: 'sprite', spriteType: 0x9e },
  ],
  cells: [
    { from: 'sheet', sheet: 78, palette: 'row3', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x30, 0x31,
      0x32, 0x33, 0x34, 0x35,
    ] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
  ],
  poses: [
    [['s78-00', -4, -7, 16], ['s78-01', 4, -7, 16], ['s78-23', -4, 9, 16], ['s78-24', 4, 9, 16]],
    [['s78-00', -4, -8, 16], ['s78-01', 4, -8, 16], ['s78-03', -4, 8, 16], ['s78-04', 4, 8, 16]],
    [['s78-00', -4, -8, 16], ['s78-01', 4, -8, 16], ['s78-20', -4, 8, 16], ['s78-21', 4, 8, 16]],
  ],
  animations: [
    [[1, 11], [0, 7], [2, 8], [0, 8]],
  ],
  screens: ['screen-056'],
};

export { GROVE_OSTRICH };
