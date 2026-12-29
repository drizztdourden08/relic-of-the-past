/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ARRGHIS: CharacterTargetSpec = {
  id: 'target-arrghis',
  name: 'Arrghus\'s Puffs',
  kind: 'object',
  partOf: ['target-arrghus'],
  cast: [
    { by: 'sprite', spriteType: 0x8c },
    { by: 'sprite', spriteType: 0x8d },
  ],
  cells: [
    { from: 'sheet', sheet: 57, palette: 'row6', tiles: [
      0x06, 0x07, 0x08, 0x09, 0x16, 0x17, 0x18, 0x19, 0x26, 0x27, 0x36, 0x37,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 140, count: 7, at: 1 } },
  ],
  poses: [
    [['s57-06', 0, 0, 16]],
    [['s57-08', 0, 0, 16]],
    [['s57-26', 0, 0, 16]],
  ],
  animations: [
    [[0, 40], [1, 8], [2, 8], [1, 8]],
  ],
  screens: ['screen-319'],
};

export { ARRGHIS };
