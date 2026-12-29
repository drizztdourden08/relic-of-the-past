/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const KINGS_STAFF: CharacterTargetSpec = {
  id: 'target-kings-staff',
  name: 'King\'s Staff',
  kind: 'object',
  partOf: ['target-king'],
  cast: [
    { by: 'scene', scene: 'credits', entry: 0 },
  ],
  cells: [
    { from: 'sheet', sheet: 53, palette: 'row5', tiles: [0x2b, 0x3b] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    [['s53-2b', 0, 0, 8], ['s53-3b', 0, 8, 8]],
  ],
  animations: [],
  screens: [],
};

export { KINGS_STAFF };
