/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const MOTHULAS_BEAM: CharacterTargetSpec = {
  id: 'target-mothulas-beam',
  name: 'Mothula\'s Beam Ring',
  kind: 'object',
  partOf: ['target-mothula'],
  cast: [
    { by: 'sprite', spriteType: 0x88 },
    { by: 'sprite', spriteType: 0x89 },
  ],
  cells: [
    { from: 'sheet', sheet: 56, palette: 'row1', tiles: [0x2a, 0x2b, 0x3a, 0x3b] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['s56-2a', 0, 0, 16]],
    [['s56-2a', 0, 0, 16, 'y']],
  ],
  animations: [
    [[0, 2], [1, 2]],
  ],
  screens: ['screen-342'],
};

export { MOTHULAS_BEAM };
