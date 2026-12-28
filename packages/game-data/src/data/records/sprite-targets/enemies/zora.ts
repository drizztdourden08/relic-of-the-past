/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ZORA: CharacterTargetSpec = {
  id: 'target-zora',
  name: 'Zora',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x55 },
    { by: 'sprite', spriteType: 0x56 },
    { by: 'scene', scene: 'credits', entry: 6 },
  ],
  cells: [
    { from: 'sheet', sheet: 12, palette: 'row1', tiles: [0x24, 0x25, 0x26, 0x27, 0x34, 0x35, 0x36, 0x37] },
    { from: 'sheet', sheet: 68, palette: 'row1', tiles: [
      0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x0e, 0x0f, 0x18, 0x19, 0x1a, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f, 0x28, 0x29, 0x2c, 0x2d,
      0x2e, 0x2f, 0x38, 0x39, 0x3c, 0x3d, 0x3e, 0x3f,
    ] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['s12-24', 0, -6, 16], ['s68-28', 0, 2, 16]],
    [['s12-26', 0, -3, 16]],
    [['s68-0e', 0, -7, 16, 'x'], ['s68-0c', 0, 1, 16, 'x']],
    [['s68-0e', 0, -6, 16, 'x'], ['s68-2c', 0, 2, 16, 'x']],
    [['s68-0e', 0, -7, 16], ['s68-0c', 0, 1, 16]],
    [['s68-2e', 0, -6, 16], ['s68-0a', 0, 2, 16]],
    [['s68-0e', 0, -6, 16], ['s68-2c', 0, 2, 16]],
    [['s68-2e', 0, -6, 16], ['s68-0a', 0, 2, 16, 'x']],
    [['s68-08', 0, 0, 16]],
    [['s12-24', 0, -6, 16], ['s68-28', 0, 2, 16, 'x']],
    [['s68-0e', 0, -6, 16], ['s68-0a', 0, 2, 16]],
    [['s68-0e', 0, -6, 16], ['s68-0a', 0, 2, 16, 'x']],
    [['s68-2e', 0, -7, 16], ['s68-0c', 0, 1, 16, 'x']],
    [['s68-2e', 0, -6, 16], ['s68-2c', 0, 2, 16, 'x']],
    [['s12-24', 0, -6, 16], ['s68-2c', 0, 2, 16]],
    [['s68-0e', 0, -6, 16, 'x'], ['s68-28', 0, 2, 16, 'x']],
  ],
  animations: [
    [[5, 8], [7, 8]],
    [[2, 8], [3, 8]],
    [[4, 8], [6, 8]],
    [[0, 8], [9, 8]],
  ],
  screens: ['screen-042', 'screen-092', 'screen-088', 'screen-081', 'screen-097', 'screen-098', 'screen-080'],
};

export { ZORA };
