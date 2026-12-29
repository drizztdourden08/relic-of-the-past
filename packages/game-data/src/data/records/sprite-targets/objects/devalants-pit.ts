/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const DEVALANTS_PIT: CharacterTargetSpec = {
  id: 'target-devalants-pit',
  name: 'Devalant\'s Sand Pit',
  kind: 'object',
  partOf: ['target-devalant'],
  cast: [
    { by: 'sprite', spriteType: 0x63 },
    { by: 'sprite', spriteType: 0x64 },
  ],
  cells: [
    { from: 'sheet', sheet: 47, palette: 'row0', tiles: [
      0x02, 0x03, 0x04, 0x05, 0x12, 0x13, 0x14, 0x15, 0x22, 0x23, 0x29, 0x2a, 0x2b, 0x32, 0x33, 0x39, 0x3a, 0x3b,
    ] },
  ],
  palettes: [
    { id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'spriteAux3', first: 14, count: 7, at: 1 } },
  ],
  poses: [
    [['s47-04', 8, 8, 16, 'xy'], ['s47-04', -8, 8, 16, 'y'], ['s47-04', 8, -8, 16, 'x'], ['s47-04', -8, -8, 16]],
    [['s47-22', 8, 8, 16, 'xy'], ['s47-22', -8, 8, 16, 'y'], ['s47-22', 8, -8, 16, 'x'], ['s47-22', -8, -8, 16]],
    [['s47-29', 8, 8, 8, 'xy'], ['s47-29', 0, 8, 8, 'y'], ['s47-29', 8, 0, 8, 'x'], ['s47-29', 0, 0, 8]],
    [['s47-02', 8, 8, 16, 'xy'], ['s47-02', -8, 8, 16, 'y'], ['s47-02', 8, -8, 16, 'x'], ['s47-02', -8, -8, 16]],
    [['s47-2a', 8, 8, 16, 'xy'], ['s47-2a', -8, 8, 16, 'y'], ['s47-2a', 8, -8, 16, 'x'], ['s47-2a', -8, -8, 16]],
    [['s47-39', 8, 8, 8, 'xy'], ['s47-39', 0, 8, 8, 'y'], ['s47-39', 8, 0, 8, 'x'], ['s47-39', 0, 0, 8]],
  ],
  animations: [
    [[3, 16], [0, 16], [1, 16]],
    [[0, 16], [1, 16], [2, 24], [5, 16], [4, 29]],
  ],
  screens: ['screen-129', 'screen-136', 'screen-138', 'screen-130', 'screen-131'],
};

export { DEVALANTS_PIT };
