/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const LANMOLAS_SAND: CharacterTargetSpec = {
  id: 'target-lanmolas-sand',
  name: 'Lanmolas\' Sand and Rocks',
  kind: 'object',
  partOf: ['target-lanmolas'],
  cast: [
    { by: 'sprite', spriteType: 0x54 },
  ],
  cells: [
    { from: 'sheet', sheet: 49, palette: 'row0', tiles: [
      0x0e, 0x0f, 0x1e, 0x1f, 0x28, 0x29, 0x2a, 0x2b, 0x2c, 0x2d, 0x2e, 0x2f, 0x38, 0x39, 0x3a, 0x3b, 0x3c, 0x3d, 0x3e, 0x3f,
    ] },
  ],
  palettes: [
    { id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'spriteAux3', first: 14, count: 7, at: 1 } },
  ],
  poses: [
    [['s49-0e', 0, 255, 16]],
    [['s49-0e', 0, 255, 16, 'x']],
    [['s49-2a', 16, 254, 16, 'x'], ['s49-2a', -16, 254, 16]],
    [['s49-2a', 32, 258, 8, 'x'], ['s49-2a', -24, 258, 8]],
    [['s49-28', 10, 254, 16, 'x'], ['s49-28', -10, 254, 16]],
    [['s49-28', 8, 255, 16, 'x'], ['s49-28', -8, 255, 16]],
    [['s49-2e', 0, 255, 16, 'x']],
    [['s49-2c', 0, 255, 16]],
  ],
  animations: [
    [[5, 4], [4, 4], [2, 4], [3, 4]],
    [[0, 8], [1, 8]],
  ],
  screens: ['screen-113', 'screen-386'],
};

export { LANMOLAS_SAND };
