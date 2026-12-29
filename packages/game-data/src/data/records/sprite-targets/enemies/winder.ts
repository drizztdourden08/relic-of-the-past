/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const WINDER: CharacterTargetSpec = {
  id: 'target-winder',
  name: 'Winder',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x80 },
  ],
  cells: [
    { from: 'sheet', sheet: 31, palette: 'row1', tiles: [0x28, 0x29, 0x38, 0x39] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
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
    'screen-340', 'screen-346', 'screen-347', 'screen-349', 'screen-369', 'screen-372', 'screen-392', 'screen-396',
    'screen-408', 'screen-412', 'screen-430', 'screen-431',
  ],
};

export { WINDER };
