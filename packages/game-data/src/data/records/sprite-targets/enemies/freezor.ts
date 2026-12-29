/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const FREEZOR: CharacterTargetSpec = {
  id: 'target-freezor',
  name: 'Freezor',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0xa1 },
  ],
  cells: [
    { from: 'sheet', sheet: 38, palette: 'row4', tiles: [0x06] },
    { from: 'sheet', sheet: 38, palette: 'row6', tiles: [
      0x26, 0x27, 0x28, 0x29, 0x2a, 0x2b, 0x2c, 0x2d, 0x2e, 0x2f, 0x36, 0x37, 0x38, 0x39, 0x3a, 0x3b, 0x3c, 0x3d, 0x3e, 0x3f,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 84, count: 7, at: 1 } },
  ],
  poses: [
    [['s38-26', -8, 0, 16], ['s38-26', 8, 0, 16, 'x'], ['s38-2b', 0, 11, 8], ['s38-2b', 8, 11, 8, 'x']],
    [['s38-28', -8, 0, 16], ['s38-2c', 8, 0, 16, 'x'], ['s38-3b', 0, 11, 8, 'x'], ['s38-3a', 8, 11, 8, 'x']],
    [['s38-2c', -8, 0, 16], ['s38-28', 8, 0, 16, 'x'], ['s38-3a', 0, 11, 8], ['s38-3b', 8, 11, 8]],
    [['s38-2e', 0, 2, 8], ['s38-2e', 8, 2, 8, 'x'], ['s38-3e', 0, 10, 8], ['s38-3e', 8, 10, 8, 'x']],
    [['s38-2f', 0, 4, 8], ['s38-2f', 8, 4, 8, 'x'], ['s38-3f', 0, 12, 8], ['s38-3f', 8, 12, 8, 'x']],
    [['s38-2a', 0, 8, 8], ['s38-2a', 8, 8, 8, 'x']],
    [['s38-06', -120, -120, 8, 'y']],
  ],
  animations: [
    [[0, 4], [2, 4], [0, 4], [1, 4]],
  ],
  screens: ['screen-325', 'screen-393', 'screen-398', 'screen-410', 'screen-432'],
};

export { FREEZOR };
