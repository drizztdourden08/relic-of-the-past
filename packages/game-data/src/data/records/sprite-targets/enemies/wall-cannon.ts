/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const WALL_CANNON: CharacterTargetSpec = {
  id: 'target-wall-cannon',
  name: 'Wall Cannon',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x66 },
    { by: 'sprite', spriteType: 0x67 },
    { by: 'sprite', spriteType: 0x68 },
    { by: 'sprite', spriteType: 0x69 },
    { by: 'sprite', spriteType: 0x6b },
  ],
  cells: [
    { from: 'sheet', sheet: 47, palette: 'row6', tiles: [
      0x0a, 0x0b, 0x0c, 0x0d, 0x0e, 0x0f, 0x1a, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f, 0x2e, 0x2f, 0x3e, 0x3f,
    ] },
    { from: 'sheet', sheet: 47, palette: 'row4', tiles: [0x24, 0x25, 0x34, 0x35] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 49, count: 7, at: 1 } },
  ],
  poses: [
    [['s47-24', 0, 0, 16]],
    [['s47-0c', 0, 0, 16, 'y']],
    [['s47-0a', 0, 0, 16, 'y']],
    [['s47-0e', 0, 0, 16, 'x']],
    [['s47-2e', 0, 0, 16, 'x']],
    [['s47-0c', 0, 0, 16]],
    [['s47-0a', 0, 0, 16]],
    [['s47-0e', 0, 0, 16]],
    [['s47-2e', 0, 0, 16]],
  ],
  animations: [
    [[2, 15], [1, 17]],
    [[3, 17], [4, 15]],
    [[7, 17], [8, 15]],
    [[6, 15], [5, 17]],
  ],
  screens: ['screen-375', 'screen-131'],
};

export { WALL_CANNON };
