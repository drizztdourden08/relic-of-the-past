/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const FLUTE_NOTES: CharacterTargetSpec = {
  id: 'target-flute-notes',
  name: 'Flute Notes',
  kind: 'object',
  partOf: ['target-flute-boy'],
  cast: [
    { by: 'sprite', spriteType: 0x2e },
    { by: 'scene', scene: 'credits', entry: 9 },
  ],
  cells: [
    { from: 'sheet', sheet: 78, palette: 'row0', tiles: [0x2f] },
  ],
  palettes: [
    { id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'spriteAux3', first: 7, count: 7, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s78-2f', 0, 0, 8]],
  ],
  animations: [],
  screens: ['screen-056'],
};

export { FLUTE_NOTES };
