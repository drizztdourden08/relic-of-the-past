/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const MINI_HELMASAUR: CharacterTargetSpec = {
  id: 'target-mini-helmasaur',
  name: 'Mini Helmasaur',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x13 },
  ],
  cells: [
    { from: 'sheet', sheet: 30, palette: 'row0', tiles: [
      0x0e, 0x0f, 0x1c, 0x1e, 0x1f, 0x24, 0x25, 0x26, 0x27, 0x28, 0x29, 0x2a, 0x2b, 0x2c, 0x2d, 0x2e, 0x2f, 0x34, 0x35, 0x36,
      0x37, 0x38, 0x39, 0x3a, 0x3b, 0x3c, 0x3d, 0x3e, 0x3f,
    ] },
  ],
  palettes: [
    { id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'spriteAux3', first: 35, count: 7, at: 1 } },
  ],
  poses: [
    [['s30-26', 0, 0, 16, 'x']],
    [['s30-28', 0, 0, 16, 'x']],
    [['s30-28', 0, 0, 16]],
    [['s30-26', 0, 0, 16]],
    [['s30-24', 0, 0, 16]],
    [['s30-24', 0, 0, 16, 'x']],
    [['s30-2a', 0, 0, 16, 'x']],
    [['s30-2a', 0, 0, 16]],
    [['s30-2c', 0, 0, 16]],
    [['s30-1c', 4, 4, 8]],
    [['s30-2c', 0, 0, 16, 'x']],
    [['s30-0e', 0, 0, 16]],
    [['s30-2e', 0, 0, 16]],
    [['s30-1c', 4, 4, 8, 'x']],
    [['s30-2e', 0, 0, 16, 'x']],
    [['s30-0e', 0, 0, 16, 'x']],
  ],
  animations: [
    [[0, 4], [1, 4]],
    [[3, 4], [2, 4]],
    [[4, 4], [5, 4]],
    [[7, 4], [6, 4]],
  ],
  screens: [
    'screen-331', 'screen-351', 'screen-355', 'screen-362', 'screen-364', 'screen-369', 'screen-371', 'screen-392',
    'screen-408', 'screen-437', 'screen-438',
  ],
};

export { MINI_HELMASAUR };
