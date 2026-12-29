/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SOMARIA_PLATFORM: CharacterTargetSpec = {
  id: 'target-somaria-platform',
  name: 'Somaria Platform',
  kind: 'object',
  cast: [
    { by: 'sprite', spriteType: 0xed },
    { by: 'sprite', spriteType: 0xef },
    { by: 'sprite', spriteType: 0xf0 },
    { by: 'sprite', spriteType: 0xf1 },
  ],
  cells: [
    { from: 'sheet', sheet: 39, palette: 'row3', tiles: [0x2c, 0x2d, 0x3c, 0x3d] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
  ],
  poses: [
    [['s39-2c', -16, -16, 16], ['s39-2c', 0, -16, 16, 'x'], ['s39-2c', -16, 0, 16, 'y'], ['s39-2c', 0, 0, 16, 'xy']],
    [['s39-2c', -10, -10, 16], ['s39-2c', -6, -10, 16, 'x'], ['s39-2c', -10, -6, 16, 'y'], ['s39-2c', -6, -6, 16, 'xy']],
    [['s39-2c', -13, -13, 16], ['s39-2c', -3, -13, 16, 'x'], ['s39-2c', -13, -3, 16, 'y'], ['s39-2c', -3, -3, 16, 'xy']],
    [['s39-2c', -8, -8, 16], ['s39-2c', -8, -8, 16, 'x'], ['s39-2c', -8, -8, 16, 'y'], ['s39-2c', -8, -8, 16, 'xy']],
  ],
  animations: [],
  screens: ['screen-338', 'screen-426', 'screen-427'],
};

export { SOMARIA_PLATFORM };
