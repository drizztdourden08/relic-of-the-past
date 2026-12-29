/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const GREAT_FAIRY: CharacterTargetSpec = {
  id: 'target-great-fairy',
  name: 'Great Fairy',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0xc8 },
  ],
  cells: [
    { from: 'sheet', sheet: 57, palette: 'row5', tiles: [
      0x0a, 0x0b, 0x0c, 0x0d, 0x0e, 0x0f, 0x1a, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f, 0x2a, 0x2b, 0x2c, 0x2d, 0x2e, 0x2f, 0x3a, 0x3b,
      0x3c, 0x3d, 0x3e, 0x3f,
    ] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    [['s57-0c', -4, -8, 16], ['s57-0c', 4, -8, 16, 'x'], ['s57-2c', -4, 8, 16], ['s57-2c', 4, 8, 16, 'x']],
    [['s57-0e', -4, -8, 16], ['s57-0e', 4, -8, 16, 'x'], ['s57-2e', -4, 8, 16], ['s57-2e', 4, 8, 16, 'x']],
    [['s57-0a', -4, -8, 16], ['s57-0a', 4, -8, 16, 'x'], ['s57-2a', -4, 8, 16], ['s57-2a', 4, 8, 16, 'x']],
  ],
  animations: [
    [[2, 6], [0, 6], [1, 6], [0, 6]],
  ],
  screens: ['screen-493', 'screen-458', 'screen-454'],
};

export { GREAT_FAIRY };
