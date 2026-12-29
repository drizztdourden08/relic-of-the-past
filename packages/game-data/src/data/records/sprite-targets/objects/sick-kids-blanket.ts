/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SICK_KIDS_BLANKET: CharacterTargetSpec = {
  id: 'target-sick-kids-blanket',
  name: 'Sick Kid\'s Blanket',
  kind: 'object',
  partOf: ['target-sick-kid'],
  cast: [
    { by: 'sprite', spriteType: 0x1f },
    { by: 'scene', scene: 'credits', entry: 12 },
  ],
  cells: [
    { from: 'sheet', sheet: 81, palette: 'row6', tiles: [0x0a, 0x0b, 0x1a, 0x1b] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 7, count: 7, at: 1 } },
  ],
  poses: [
    [['s81-0a', -8, 6, 16], ['s81-0a', 8, 6, 16, 'x'], ['s81-0a', -8, 14, 16, 'y'], ['s81-0a', 8, 14, 16, 'xy']],
    [['s81-0a', -8, 7, 16], ['s81-0a', 8, 7, 16, 'x'], ['s81-0a', -8, 14, 16, 'y'], ['s81-0a', 8, 14, 16, 'xy']],
  ],
  animations: [],
  screens: ['screen-201'],
};

export { SICK_KIDS_BLANKET };
