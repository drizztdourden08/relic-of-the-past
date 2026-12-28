/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const HOBO: CharacterTargetSpec = {
  id: 'target-hobo',
  name: 'Hobo',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x2b },
  ],
  cells: [
    { from: 'sheet', sheet: 55, palette: 'row4', tiles: [0x08, 0x09, 0x18, 0x19, 0x26, 0x27, 0x28, 0x2b, 0x36, 0x37, 0x38] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s55-2b', -5, 3, 8], ['s55-27', 3, 3, 16], ['s55-26', -5, 3, 16]],
    [['s55-2b', -5, 3, 8], ['s55-08', 3, 3, 16], ['s55-26', -5, 3, 16]],
  ],
  animations: [],
  screens: ['screen-080'],
};

export { HOBO };
