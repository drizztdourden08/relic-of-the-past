/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const HOVER: CharacterTargetSpec = {
  id: 'target-hover',
  name: 'Water Tektite',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x81 },
  ],
  cells: [
    { from: 'sheet', sheet: 34, palette: 'row5', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15,
    ] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 105, count: 7, at: 1 } },
  ],
  poses: [
    [['s34-04', 0, 0, 16, 'x']],
    [['s34-04', 0, 0, 16]],
    [['s34-00', 0, 0, 16, 'x']],
    [['s34-00', 0, 0, 16]],
    [['s34-02', 0, 0, 16, 'x']],
    [['s34-02', 0, 0, 16]],
  ],
  animations: [
    [[2, 16], [0, 16]],
    [[3, 16], [1, 16]],
    [[4, 6], [0, 8]],
    [[5, 6], [1, 8]],
  ],
  screens: [
    'screen-329', 'screen-341', 'screen-346', 'screen-348', 'screen-350', 'screen-360', 'screen-368', 'screen-381',
    'screen-389',
  ],
};

export { HOVER };
