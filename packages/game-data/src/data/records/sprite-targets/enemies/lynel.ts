/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const LYNEL: CharacterTargetSpec = {
  id: 'target-lynel',
  name: 'Lynel',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0xd0 },
  ],
  cells: [
    { from: 'sheet', sheet: 20, palette: 'row6', tiles: [
      0x06, 0x07, 0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x0e, 0x0f, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f,
      0x24, 0x25, 0x26, 0x27, 0x28, 0x29, 0x2a, 0x2b, 0x2c, 0x2d, 0x2e, 0x2f, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39, 0x3a, 0x3b,
      0x3c, 0x3d, 0x3e, 0x3f,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 77, count: 7, at: 1 } },
  ],
  poses: [
    [['s20-0a', 0, -9, 16], ['s20-2b', -4, 0, 16, 'x'], ['s20-2b', 4, 0, 16]],
    [['s20-08', -5, -11, 16], ['s20-24', -4, 0, 16], ['s20-25', 4, 0, 16]],
    [['s20-0e', 0, -9, 16], ['s20-2b', -4, 0, 16, 'x'], ['s20-2a', 4, 0, 16, 'x']],
    [['s20-0e', 0, -9, 16], ['s20-2a', -4, 0, 16], ['s20-2b', 4, 0, 16]],
    [['s20-06', 0, -14, 16], ['s20-2e', -4, 0, 16, 'x'], ['s20-2d', 4, 0, 16, 'x']],
    [['s20-0c', -5, -11, 16], ['s20-24', -4, 0, 16], ['s20-25', 4, 0, 16]],
    [['s20-0c', -5, -10, 16], ['s20-27', -4, 0, 16], ['s20-28', 4, 0, 16]],
    [['s20-08', 5, -11, 16, 'x'], ['s20-28', -4, 0, 16, 'x'], ['s20-27', 4, 0, 16, 'x']],
    [['s20-06', 0, -14, 16], ['s20-2d', -4, 0, 16], ['s20-2e', 4, 0, 16]],
    [['s20-0c', 5, -11, 16, 'x'], ['s20-25', -4, 0, 16, 'x'], ['s20-24', 4, 0, 16, 'x']],
    [['s20-0c', 5, -10, 16, 'x'], ['s20-28', -4, 0, 16, 'x'], ['s20-27', 4, 0, 16, 'x']],
  ],
  animations: [
    [[3, 4], [2, 4]],
    [[5, 4], [6, 4]],
    [[8, 4], [4, 4]],
    [[0, 32], [3, 20]],
    [[1, 32], [5, 20]],
    [[1, 32], [6, 18]],
  ],
  screens: ['screen-293'],
};

export { LYNEL };
