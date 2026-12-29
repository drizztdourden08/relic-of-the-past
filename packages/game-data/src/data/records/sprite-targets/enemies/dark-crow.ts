/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const DARK_CROW: CharacterTargetSpec = {
  id: 'target-dark-crow',
  name: 'Dark World Crow',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x00 },
  ],
  cells: [
    { from: 'sheet', sheet: 25, palette: 'row4', tiles: [
      0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x14, 0x15, 0x16, 0x17, 0x18, 0x19,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s25-08', 0, 0, 16, 'x']],
    [['s25-04', 0, 0, 16]],
    [['s25-06', 0, 0, 16]],
    [['s25-08', 0, 0, 16]],
    [['s25-04', 0, 0, 16, 'x']],
    [['s25-06', 0, 0, 16, 'x']],
  ],
  animations: [
    [[1, 2], [2, 2]],
    [[4, 2], [5, 2]],
    [[3, 1], [0, 120]],
  ],
  screens: ['screen-270', 'screen-304', 'screen-314', 'screen-250'],
};

export { DARK_CROW };
