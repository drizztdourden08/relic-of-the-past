/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SLUGGULA: CharacterTargetSpec = {
  id: 'target-sluggula',
  name: 'Sluggula',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x20 },
  ],
  cells: [
    { from: 'sheet', sheet: 37, palette: 'row5', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x20, 0x21, 0x2a, 0x2b, 0x2c, 0x2d, 0x30, 0x31,
      0x3a, 0x3b, 0x3c, 0x3d,
    ] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 14, count: 7, at: 1 } },
  ],
  poses: [
    [['s37-02', 0, 0, 16, 'x']],
    [['s37-2a', 0, 0, 16, 'x']],
    [['s37-20', 0, 0, 16]],
    [['s37-00', 0, 0, 16]],
    [['s37-2a', 0, 0, 16]],
    [['s37-02', 0, 0, 16]],
    [['s37-04', 0, 0, 16]],
    [['s37-2c', 0, 0, 16]],
  ],
  animations: [
    [[0, 8], [1, 8]],
    [[3, 8], [2, 8]],
    [[5, 8], [4, 8]],
    [[6, 8], [7, 8]],
  ],
  screens: ['screen-424', 'screen-444'],
};

export { SLUGGULA };
