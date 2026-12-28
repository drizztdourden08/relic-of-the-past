/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ARCHERY_HOST: CharacterTargetSpec = {
  id: 'target-archery-host',
  name: 'Archery Game Host',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x65 },
  ],
  cells: [
    { from: 'sheet', sheet: 75, palette: 'row3', tiles: [0x06, 0x07, 0x16, 0x17] },
    { from: 'sheet', sheet: 75, palette: 'row4', tiles: [0x26, 0x27, 0x36, 0x37] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s75-06', 0, -10, 16], ['s75-26', 0, 0, 16]],
    [['s75-06', 1, -10, 16], ['s75-26', 0, 0, 16]],
  ],
  animations: [],
  screens: ['screen-469'],
};

export { ARCHERY_HOST };
