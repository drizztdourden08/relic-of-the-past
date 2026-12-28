/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ZAZAKS_FIRE: CharacterTargetSpec = {
  id: 'target-zazaks-fire',
  name: 'Zazak\'s Fire',
  kind: 'object',
  partOf: ['target-blue-zazak', 'target-red-zazak'],
  cast: [
    { by: 'sprite', spriteType: 0xa5 },
    { by: 'sprite', spriteType: 0xa6 },
  ],
  cells: [
    { from: 'common', palette: 'row1', tiles: [0xc2, 0xc3, 0xd3, 0xd4] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 60, count: 15, at: 1 } },
  ],
  poses: [
    [['c-d4', 0, 0, 8], ['c-d3', 0, -8, 8]],
    [['c-c3', 0, 0, 8, 'x'], ['c-c2', 8, 0, 8, 'x']],
    [['c-d4', 0, 0, 8, 'x'], ['c-d3', 0, -8, 8, 'x']],
    [['c-c3', 0, 0, 8, 'xy'], ['c-c2', 8, 0, 8, 'xy']],
    [['c-c3', 0, 0, 8], ['c-c2', -8, 0, 8]],
    [['c-c3', 0, 0, 8, 'y'], ['c-c2', -8, 0, 8, 'y']],
    [['c-d4', 0, 0, 8, 'xy'], ['c-d3', 0, 8, 8, 'xy']],
    [['c-d4', 0, 0, 8, 'y'], ['c-d3', 0, 8, 8, 'y']],
  ],
  animations: [
    [[0, 2], [2, 2]],
    [[1, 2], [3, 2]],
    [[4, 2], [5, 2]],
    [[7, 2], [6, 2]],
  ],
  screens: [
    'screen-359', 'screen-376', 'screen-431', 'screen-441', 'screen-442', 'screen-448', 'screen-449', 'screen-387',
    'screen-430',
  ],
};

export { ZAZAKS_FIRE };
