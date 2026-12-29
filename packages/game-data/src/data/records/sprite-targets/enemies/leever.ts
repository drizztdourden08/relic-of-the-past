/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const LEEVER: CharacterTargetSpec = {
  id: 'target-leever',
  name: 'Leever',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x71 },
  ],
  cells: [
    { from: 'streamed', sheet: 0, high: true, palette: 'row5', tiles: [0x26, 0x27, 0x36, 0x37] },
    { from: 'sheet', sheet: 47, palette: 'row5', tiles: [
      0x06, 0x07, 0x08, 0x09, 0x16, 0x17, 0x18, 0x19, 0x26, 0x27, 0x36, 0x37,
    ] },
    { from: 'sheet', sheet: 47, palette: 'row0', tiles: [0x28, 0x38] },
  ],
  palettes: [
    { id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'spriteAux3', first: 14, count: 7, at: 1 } },
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
    {
      id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 0, count: 7, at: 1 },
      more: [{ table: 'sword', first: 0, count: 3, at: 9 }, { table: 'shield', first: 4, count: 4, at: 12 }],
    },
  ],
  poses: [
    [['s47-06', 0, -2, 16, 'x']],
    [['s47-28', 8, 8, 8, 'x'], ['s47-28', 0, 8, 8], ['s47-09', 8, 5, 8], ['s47-08', 0, 5, 8]],
    [['s47-38', 8, 8, 8, 'x'], ['s47-38', 0, 8, 8]],
    [['s47-06', 0, -2, 16]],
    [['s47-26', 0, -2, 16, 'x']],
    [['s47-26', 0, -1, 16], ['h0-26', 0, -1, 16]],
    [['s47-08', 0, 2, 16]],
    [['s47-28', 6, 8, 8, 'x'], ['s47-28', 2, 8, 8]],
  ],
  animations: [],
  screens: ['screen-129', 'screen-130', 'screen-131', 'screen-136', 'screen-137', 'screen-138'],
};

export { LEEVER };
