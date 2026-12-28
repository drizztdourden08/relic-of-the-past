/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const BUMPER: CharacterTargetSpec = {
  id: 'target-bumper',
  name: 'Bumper',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x93 },
  ],
  cells: [
    { from: 'sheet', sheet: 82, palette: 'row2', tiles: [0x2c, 0x2d, 0x3c, 0x3d] },
  ],
  palettes: [
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
  ],
  poses: [
    [['s82-2c', -8, -8, 16], ['s82-2c', 8, -8, 16, 'x'], ['s82-2c', -8, 8, 16, 'y'], ['s82-2c', 8, 8, 16, 'xy']],
    [['s82-2c', -7, -7, 16], ['s82-2c', 7, -7, 16, 'x'], ['s82-2c', -7, 7, 16, 'y'], ['s82-2c', 7, 7, 16, 'xy']],
  ],
  animations: [
    [[1, 2], [0, 2]],
  ],
  screens: [
    'screen-104', 'screen-343', 'screen-358', 'screen-364', 'screen-369', 'screen-371', 'screen-372', 'screen-382',
    'screen-383', 'screen-393', 'screen-395', 'screen-494',
  ],
};

export { BUMPER };
