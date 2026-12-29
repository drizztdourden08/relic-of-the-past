/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const DEVALANT: CharacterTargetSpec = {
  id: 'target-devalant',
  name: 'Devalant',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x63 },
    { by: 'sprite', spriteType: 0x64 },
  ],
  cells: [
    { from: 'sheet', sheet: 47, palette: 'row3', tiles: [0x00, 0x01, 0x10, 0x11, 0x20, 0x21, 0x30, 0x31] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s47-00', 0, -4, 16]],
    [['s47-20', 0, -4, 16]],
    [['s47-00', 8, 2, 8, 'x'], ['s47-00', 0, 2, 8]],
  ],
  animations: [
    [[0, 8], [1, 8]],
  ],
  screens: ['screen-129', 'screen-136', 'screen-138', 'screen-130', 'screen-131'],
};

export { DEVALANT };
