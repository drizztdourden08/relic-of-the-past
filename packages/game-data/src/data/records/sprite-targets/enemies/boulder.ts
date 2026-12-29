/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const BOULDER: CharacterTargetSpec = {
  id: 'target-boulder',
  name: 'Boulder',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0xc2 },
  ],
  cells: [
    { from: 'sheet', sheet: 16, palette: 'row0', tiles: [
      0x0c, 0x0d, 0x0e, 0x0f, 0x1c, 0x1d, 0x1e, 0x1f, 0x2c, 0x2d, 0x2e, 0x2f, 0x3c, 0x3d, 0x3e, 0x3f,
    ] },
  ],
  palettes: [
    { id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'spriteAux3', first: 7, count: 7, at: 1 } },
  ],
  poses: [
    [['s16-0c', -8, -8, 16], ['s16-0e', 8, -8, 16], ['s16-2c', -8, 8, 16], ['s16-2e', 8, 8, 16]],
    [['s16-2c', -8, -8, 16, 'y'], ['s16-2e', 8, -8, 16, 'y'], ['s16-0c', -8, 8, 16, 'y'], ['s16-0e', 8, 8, 16, 'y']],
    [['s16-0e', -8, -8, 16, 'x'], ['s16-0c', 8, -8, 16, 'x'], ['s16-2e', -8, 8, 16, 'x'], ['s16-2c', 8, 8, 16, 'x']],
    [['s16-2e', -8, -8, 16, 'xy'], ['s16-2c', 8, -8, 16, 'xy'], ['s16-0e', -8, 8, 16, 'xy'], ['s16-0c', 8, 8, 16, 'xy']],
  ],
  animations: [
    [[0, 8], [1, 8], [3, 8], [2, 8]],
  ],
  screens: ['screen-059'],
};

export { BOULDER };
