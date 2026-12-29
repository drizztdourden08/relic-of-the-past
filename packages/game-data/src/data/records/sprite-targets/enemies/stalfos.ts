/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const STALFOS: CharacterTargetSpec = {
  id: 'target-stalfos',
  name: 'Stalfos',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0xa7 },
  ],
  cells: [
    { from: 'sheet', sheet: 31, palette: 'row3', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x08, 0x09, 0x10, 0x11, 0x12, 0x13, 0x18, 0x19, 0x24, 0x25, 0x2e, 0x34, 0x35,
    ] },
    { from: 'sheet', sheet: 31, palette: 'row4', tiles: [
      0x04, 0x05, 0x06, 0x07, 0x0a, 0x0b, 0x0e, 0x0f, 0x14, 0x15, 0x16, 0x17, 0x1a, 0x1b, 0x1e, 0x1f,
    ] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s31-04', 0, -10, 16], ['s31-06', 0, 0, 16]],
    [['s31-04', 0, -9, 16], ['s31-06', 0, 1, 16, 'x']],
    [['s31-00', 0, -9, 16], ['s31-06', 0, 1, 16, 'x']],
    [['s31-02', 0, -10, 16, 'x'], ['s31-0e', 0, 0, 16, 'x'], ['s31-0e', 0, 0, 16]],
    [['s31-00', 0, -10, 16], ['s31-06', 0, 0, 16]],
    [['s31-02', 0, -10, 16, 'x'], ['s31-2e', 3, 5, 8, 'x'], ['s31-24', 0, 0, 16, 'x']],
    [['s31-02', 0, -10, 16], ['s31-2e', 5, 5, 8], ['s31-24', 0, 0, 16]],
    [['s31-02', 0, -10, 16], ['s31-0e', 0, 0, 16, 'x'], ['s31-0e', 0, 0, 16]],
    [['s31-02', 0, -9, 16], ['s31-06', 0, 1, 16, 'x']],
    [['s31-04', 0, -10, 16], ['s31-0e', 0, 0, 16, 'x'], ['s31-0e', 0, 0, 16]],
    [['s31-00', 0, -10, 16], ['s31-0e', 0, 0, 16, 'x'], ['s31-0e', 0, 0, 16]],
    [['s31-02', 0, -10, 16], ['s31-06', 0, 0, 16]],
    [['s31-00', 0, -10, 16], ['s31-2e', 5, 5, 8], ['s31-24', 0, 0, 16]],
    [['s31-04', 0, -10, 16], ['s31-2e', 5, 5, 8], ['s31-24', 0, 0, 16]],
    [['s31-00', 0, -6, 16], ['s31-0a', 0, 0, 16]],
    [['s31-02', -2, -8, 16], ['s31-08', 0, 0, 16]],
  ],
  animations: [
    [[0, 12], [1, 12]],
    [[4, 12], [2, 12]],
    [[3, 12], [5, 12]],
    [[4, 1], [11, 16], [6, 1], [12, 16]],
    [[11, 16], [6, 1], [13, 16], [0, 1]],
  ],
  screens: [
    'screen-340', 'screen-349', 'screen-347', 'screen-346', 'screen-359', 'screen-370', 'screen-376', 'screen-387',
    'screen-390', 'screen-392', 'screen-139', 'screen-395',
  ],
};

export { STALFOS };
