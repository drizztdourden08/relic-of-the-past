/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const MAGIC_BAT: CharacterTargetSpec = {
  id: 'target-magic-bat',
  name: 'Magic Bat',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x3a },
  ],
  cells: [
    { from: 'sheet', sheet: 29, palette: 'row5', tiles: [0x2a, 0x2b, 0x2c, 0x2d, 0x3a, 0x3b, 0x3c, 0x3d] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 0, count: 7, at: 1 } },
  ],
  poses: [
    [['s29-2a', 0, 0, 16]],
    [['s29-2c', 0, 0, 16]],
  ],
  animations: [],
  screens: ['screen-181'],
};

export { MAGIC_BAT };
