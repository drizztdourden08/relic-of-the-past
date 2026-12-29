/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const RED_BARI: CharacterTargetSpec = {
  id: 'target-red-bari',
  name: 'Red Bari',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x23 },
  ],
  cells: [
    { from: 'sheet', sheet: 31, palette: 'row1', tiles: [0x20, 0x21, 0x22, 0x23, 0x26, 0x27, 0x30, 0x32, 0x33, 0x36, 0x37] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['s31-26', 0, 0, 16]],
    [['s31-22', 0, 0, 8], ['s31-22', 8, 0, 8, 'x'], ['s31-32', 0, 8, 8], ['s31-32', 8, 8, 8, 'x']],
    [['s31-23', 0, 0, 8], ['s31-23', 8, 0, 8, 'x'], ['s31-33', 0, 8, 8], ['s31-33', 8, 8, 8, 'x']],
    [['s31-20', 0, 0, 8]],
    [['s31-30', 0, 0, 8]],
    [['s31-21', 0, 0, 8]],
  ],
  animations: [
    [[1, 8], [2, 8]],
    [[1, 4], [0, 4]],
    [[3, 8], [4, 8]],
    [[3, 4], [5, 4]],
  ],
  screens: [
    'screen-335', 'screen-340', 'screen-344', 'screen-347', 'screen-349', 'screen-353', 'screen-358', 'screen-361',
    'screen-370', 'screen-371', 'screen-392', 'screen-394',
  ],
};

export { RED_BARI };
