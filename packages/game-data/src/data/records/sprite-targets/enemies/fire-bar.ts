/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const FIRE_BAR: CharacterTargetSpec = {
  id: 'target-fire-bar',
  name: 'Fire Bar',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x7e },
    { by: 'sprite', spriteType: 0x7f },
  ],
  cells: [
    { from: 'sheet', sheet: 31, palette: 'row1', tiles: [0x28, 0x29, 0x38, 0x39] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['s31-28', 59, -24, 16]],
    [['s31-28', 15, 3, 16, 'y']],
    [['s31-28', 15, 2, 16, 'x']],
    [['s31-28', 15, 4, 16, 'xy']],
  ],
  animations: [
    [[0, 4], [2, 4], [1, 4], [3, 4]],
  ],
  screens: [
    'screen-104', 'screen-366', 'screen-368', 'screen-377', 'screen-382', 'screen-391', 'screen-395', 'screen-397',
    'screen-404', 'screen-411', 'screen-422', 'screen-427',
  ],
};

export { FIRE_BAR };
