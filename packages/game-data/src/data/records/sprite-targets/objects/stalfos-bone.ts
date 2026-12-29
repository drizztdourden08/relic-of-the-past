/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const STALFOS_BONE: CharacterTargetSpec = {
  id: 'target-stalfos-bone',
  name: 'Stalfos Bone',
  kind: 'object',
  partOf: ['target-stalfos'],
  cast: [
    { by: 'sprite', spriteType: 0xa7 },
  ],
  cells: [
    { from: 'sheet', sheet: 31, palette: 'row3', tiles: [0x2f, 0x3f] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
  ],
  poses: [
    [['s31-2f', -4, -2, 8, 'y'], ['s31-2f', 4, 2, 8, 'x']],
    [['s31-2f', -4, 2, 8], ['s31-2f', 4, -2, 8, 'xy']],
    [['s31-3f', 2, -4, 8, 'x'], ['s31-3f', -2, 4, 8, 'y']],
    [['s31-3f', -2, -4, 8], ['s31-3f', 2, 4, 8, 'xy']],
  ],
  animations: [
    [[0, 4], [1, 4], [2, 4], [3, 4]],
  ],
  screens: [
    'screen-340', 'screen-347', 'screen-349', 'screen-359', 'screen-370', 'screen-376', 'screen-387', 'screen-390',
    'screen-392', 'screen-139', 'screen-395', 'screen-396',
  ],
};

export { STALFOS_BONE };
