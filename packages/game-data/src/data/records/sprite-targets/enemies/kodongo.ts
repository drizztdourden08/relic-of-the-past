/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const KODONGO: CharacterTargetSpec = {
  id: 'target-kodongo',
  name: 'Kodongo',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x86 },
  ],
  cells: [
    { from: 'sheet', sheet: 42, palette: 'row6', tiles: [
      0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x26, 0x27, 0x28, 0x29, 0x2a, 0x2b, 0x2c, 0x2d, 0x30, 0x31, 0x32, 0x33, 0x34, 0x35,
      0x36, 0x37, 0x38, 0x39, 0x3a, 0x3b, 0x3c, 0x3d,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 140, count: 7, at: 1 } },
  ],
  poses: [
    [['s42-24', 0, 0, 16, 'x']],
    [['s42-24', 0, 0, 16]],
    [['s42-22', 0, 0, 16]],
    [['s42-2c', 0, 0, 16, 'x']],
    [['s42-26', 0, 0, 16]],
    [['s42-26', 0, 0, 16, 'x']],
    [['s42-22', 0, 0, 16, 'x']],
    [['s42-2c', 0, 0, 16]],
    [['s42-28', 0, 0, 16]],
    [['s42-20', 0, 0, 16]],
    [['s42-20', 0, 0, 16, 'x']],
    [['s42-2a', 0, 0, 16]],
    [['s42-28', 0, 0, 16, 'x']],
    [['s42-2a', 0, 0, 16, 'x']],
  ],
  animations: [
    [[1, 4], [4, 4]],
    [[0, 4], [5, 4]],
    [[2, 4], [6, 4]],
    [[9, 4], [10, 4]],
  ],
  screens: ['screen-109', 'screen-330', 'screen-132'],
};

export { KODONGO };
