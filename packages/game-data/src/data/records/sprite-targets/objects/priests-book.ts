/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const PRIESTS_BOOK: CharacterTargetSpec = {
  id: 'target-priests-book',
  name: 'Priest\'s Book',
  kind: 'object',
  partOf: ['target-priest'],
  cast: [
    { by: 'sprite', spriteType: 0x73, when: { subtype: 1 } },
    { by: 'scene', scene: 'credits', entry: 1 },
  ],
  cells: [
    { from: 'sheet', sheet: 71, palette: 'row3', tiles: [0x06, 0x07, 0x16, 0x17] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
  ],
  poses: [
    [['s71-06', 0, 0, 16]],
  ],
  animations: [],
  screens: ['screen-103'],
};

export { PRIESTS_BOOK };
