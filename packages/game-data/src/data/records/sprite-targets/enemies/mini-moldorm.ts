/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const MINI_MOLDORM: CharacterTargetSpec = {
  id: 'target-mini-moldorm',
  name: 'Mini Moldorm',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x18 },
  ],
  cells: [
    { from: 'sheet', sheet: 30, palette: 'row3', tiles: [0x0d, 0x1d, 0x20, 0x21, 0x22, 0x23, 0x30, 0x31, 0x32, 0x33] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
  ],
  poses: [
    [['s30-0d', 6, 10, 8], ['s30-0d', 0, 10, 8], ['s30-20', 0, 0, 16], ['s30-22', 0, -9, 16], ['s30-1d', 4, -12, 8]],
    [['s30-0d', 6, 10, 8], ['s30-0d', 0, 10, 8], ['s30-20', 0, 0, 16], ['s30-22', 0, -9, 16], ['s30-1d', 4, -13, 8]],
    [['s30-0d', 1, -3, 8], ['s30-0d', 7, -3, 8], ['s30-20', 0, 0, 16], ['s30-22', 0, 9, 16], ['s30-1d', 4, 20, 8]],
    [['s30-0d', 1, -3, 8], ['s30-0d', 7, -3, 8], ['s30-20', 0, 0, 16], ['s30-22', 0, 9, 16], ['s30-1d', 4, 21, 8]],
  ],
  animations: [
    [[0, 1], [1, 1]],
    [[2, 1], [3, 1]],
  ],
  screens: [
    'screen-109', 'screen-361', 'screen-351', 'screen-132', 'screen-139', 'screen-371', 'screen-372', 'screen-391',
    'screen-189', 'screen-198', 'screen-164', 'screen-178',
  ],
};

export { MINI_MOLDORM };
