/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const BOTTLE_MERCHANT: CharacterTargetSpec = {
  id: 'target-bottle-merchant',
  name: 'Bottle Merchant',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x75 },
  ],
  cells: [
    { from: 'sheet', sheet: 74, palette: 'row4', tiles: [
      0x08, 0x09, 0x18, 0x19, 0x22, 0x23, 0x2c, 0x2d, 0x32, 0x33, 0x3c, 0x3d,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s74-2c', 0, -7, 16], ['s74-08', 0, 0, 16]],
    [['s74-2c', 0, -6, 16], ['s74-22', 0, 0, 16]],
  ],
  animations: [
    [[0, 120], [1, 20]],
  ],
  screens: ['screen-031'],
};

export { BOTTLE_MERCHANT };
