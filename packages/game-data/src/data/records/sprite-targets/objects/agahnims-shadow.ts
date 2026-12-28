/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const AGAHNIMS_SHADOW: CharacterTargetSpec = {
  id: 'target-agahnims-shadow',
  name: 'Agahnim\'s Shadow',
  kind: 'object',
  partOf: ['target-agahnim'],
  cast: [
    { by: 'sprite', spriteType: 0x7a },
    { by: 'sprite', spriteType: 0xc1 },
    { by: 'sprite', spriteType: 0x7b },
    { by: 'scene', scene: 'intro', entry: 3 },
    { by: 'scene', scene: 'intro', entry: 4 },
  ],
  cells: [
    { from: 'sheet', sheet: 67, palette: 'row5', tiles: [0x1f, 0x2c, 0x2d, 0x2e, 0x2f, 0x3c, 0x3d, 0x3e, 0x3f] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, everyRow: true, source: { table: 'spriteAux1', first: 98, count: 7, at: 1 } },
  ],
  poses: [
    [['s67-2e', 6, 6, 16, 'xy'], ['s67-2e', -6, 6, 16, 'y'], ['s67-2e', 6, -6, 16, 'x'], ['s67-2e', -6, -6, 16]],
    [['s67-1f', 8, 8, 8, 'xy'], ['s67-1f', 0, 8, 8, 'y'], ['s67-1f', 8, 0, 8, 'x'], ['s67-1f', 0, 0, 8]],
    [['s67-2c', 6, 6, 16, 'xy'], ['s67-2c', -6, 6, 16, 'y'], ['s67-2c', 6, -6, 16, 'x'], ['s67-2c', -6, -6, 16]],
    [['s67-2e', 8, 8, 16, 'xy'], ['s67-2e', -8, 8, 16, 'y'], ['s67-2e', 8, -8, 16, 'x'], ['s67-2e', -8, -8, 16]],
    [['s67-2c', 264, 8, 16, 'xy'], ['s67-2c', 248, 8, 16, 'y'], ['s67-2c', 264, -8, 16, 'x'], ['s67-2c', 248, -8, 16]],
  ],
  animations: [],
  screens: ['screen-324', 'screen-106'],
};

export { AGAHNIMS_SHADOW };
