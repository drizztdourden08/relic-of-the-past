/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const FLUTE_BOY: CharacterTargetSpec = {
  id: 'target-flute-boy',
  name: 'Flute Boy',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x2e },
    { by: 'scene', scene: 'credits', entry: 9 },
  ],
  cells: [
    { from: 'sheet', sheet: 78, palette: 'row5', tiles: [0x28, 0x29, 0x2a, 0x2b, 0x2e, 0x38, 0x39, 0x3a, 0x3b, 0x3e, 0x3f] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    [['s78-3e', -1, -1, 8], ['s78-3f', 0, 8, 8], ['s78-28', 0, -10, 16], ['s78-2a', 0, 0, 16]],
    [['s78-2e', 0, 0, 8, 'x']],
  ],
  animations: [],
  screens: ['screen-056'],
};

export { FLUTE_BOY };
