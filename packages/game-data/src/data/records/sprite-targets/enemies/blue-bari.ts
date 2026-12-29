/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const BLUE_BARI: CharacterTargetSpec = {
  id: 'target-blue-bari',
  name: 'Blue Bari',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x24 },
  ],
  cells: [
    { from: 'sheet', sheet: 31, palette: 'row2', tiles: [0x22, 0x23, 0x26, 0x27, 0x32, 0x33, 0x36, 0x37] },
  ],
  palettes: [
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
  ],
  poses: [
    [['s31-26', 0, 0, 16]],
    [['s31-22', 0, 0, 8], ['s31-22', 8, 0, 8, 'x'], ['s31-32', 0, 8, 8], ['s31-32', 8, 8, 8, 'x']],
    [['s31-23', 0, 0, 8], ['s31-23', 8, 0, 8, 'x'], ['s31-33', 0, 8, 8], ['s31-33', 8, 8, 8, 'x']],
  ],
  animations: [
    [[1, 8], [2, 8]],
    [[1, 4], [0, 4]],
  ],
  screens: [
    'screen-325', 'screen-329', 'screen-340', 'screen-346', 'screen-347', 'screen-349', 'screen-352', 'screen-353',
    'screen-464', 'screen-356', 'screen-358', 'screen-361',
  ],
};

export { BLUE_BARI };
