/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SICK_KIDS_NET: CharacterTargetSpec = {
  id: 'target-sick-kids-net',
  name: 'Sick Kid\'s Net',
  kind: 'object',
  partOf: ['target-sick-kid'],
  cast: [
    { by: 'sprite', spriteType: 0x1f },
    { by: 'scene', scene: 'credits', entry: 12 },
  ],
  cells: [
    { from: 'sheet', sheet: 52, palette: 'row6', tiles: [0x08, 0x09, 0x18, 0x19] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 70, count: 7, at: 1 } },
  ],
  poses: [
    [['s52-08', 0, 0, 16]],
  ],
  animations: [],
  screens: ['screen-201'],
};

export { SICK_KIDS_NET };
