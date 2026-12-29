/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SPARK: CharacterTargetSpec = {
  id: 'target-spark',
  name: 'Spark',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x5b },
    { by: 'sprite', spriteType: 0x5c },
  ],
  cells: [
    { from: 'sheet', sheet: 31, palette: 'row1', tiles: [0x28, 0x29, 0x38, 0x39] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
  ],
  poses: [
    [['s31-28', 0, 0, 16]],
    [['s31-28', 0, 0, 16, 'xy']],
    [['s31-28', 0, 0, 16, 'x']],
    [['s31-28', 0, 0, 16, 'y']],
  ],
  animations: [
    [[0, 4], [2, 4], [3, 4], [1, 4]],
  ],
  screens: [
    'screen-109', 'screen-355', 'screen-371', 'screen-372', 'screen-396', 'screen-413', 'screen-435', 'screen-441',
    'screen-442', 'screen-448', 'screen-472', 'screen-387',
  ],
};

export { SPARK };
