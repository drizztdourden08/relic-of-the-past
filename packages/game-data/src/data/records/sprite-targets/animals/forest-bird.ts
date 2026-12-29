/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const FOREST_BIRD: CharacterTargetSpec = {
  id: 'target-forest-bird',
  name: 'Forest Bird',
  kind: 'animal',
  cast: [
    { by: 'sprite', spriteType: 0x59 },
  ],
  cells: [
    { from: 'sheet', sheet: 54, palette: 'row5', tiles: [0x23, 0x24, 0x25, 0x26, 0x33, 0x34, 0x35, 0x36] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 77, count: 7, at: 1 } },
  ],
  poses: [
    [['s54-23', 0, 0, 16, 'x']],
    [['s54-23', 0, 0, 16]],
    [['s54-25', 0, 0, 16, 'x']],
    [['s54-25', 0, 0, 16]],
  ],
  animations: [
    [[0, 2], [2, 2]],
    [[1, 2], [3, 2]],
  ],
  screens: ['screen-036'],
};

export { FOREST_BIRD };
