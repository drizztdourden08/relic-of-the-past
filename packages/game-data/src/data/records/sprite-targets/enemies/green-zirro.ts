/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const GREEN_ZIRRO: CharacterTargetSpec = {
  id: 'target-green-zirro',
  name: 'Green Zirro',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0xa8 },
  ],
  cells: [
    { from: 'sheet', sheet: 27, palette: 'row5', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17, 0x20, 0x21, 0x22, 0x23,
      0x24, 0x25, 0x26, 0x27, 0x30, 0x31, 0x32, 0x33, 0x34, 0x35, 0x36, 0x37,
    ] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    [['s27-22', -8, 0, 16], ['s27-22', 8, 0, 16, 'x']],
    [['s27-06', 0, 0, 16, 'x']],
    [['s27-04', 0, 0, 16, 'x']],
    [['s27-06', 0, 0, 16]],
    [['s27-00', -8, 0, 16], ['s27-00', 8, 0, 16, 'x']],
    [['s27-04', 0, 0, 16]],
    [['s27-02', -8, 0, 16], ['s27-02', 8, 0, 16, 'x']],
    [['s27-20', -8, 0, 16], ['s27-20', 8, 0, 16, 'x']],
    [['s27-26', 0, 0, 16, 'x']],
    [['s27-26', 0, 0, 16]],
    [['s27-24', -8, 0, 16], ['s27-24', 8, 0, 16, 'x']],
  ],
  animations: [
    [[7, 8], [0, 8]],
    [[4, 8], [6, 8]],
    [[2, 8], [1, 8]],
    [[5, 8], [3, 8]],
    [[6, 1], [5, 1]],
    [[10, 2], [9, 1]],
  ],
  screens: ['screen-283', 'screen-316', 'screen-291', 'screen-299'],
};

export { GREEN_ZIRRO };
