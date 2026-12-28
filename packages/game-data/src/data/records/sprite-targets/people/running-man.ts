/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const RUNNING_MAN: CharacterTargetSpec = {
  id: 'target-running-man',
  name: 'Running Man',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x74 },
    { by: 'scene', scene: 'credits', entry: 12 },
  ],
  cells: [
    { from: 'sheet', sheet: 52, palette: 'row7', tiles: [0x26, 0x37] },
    { from: 'sheet', sheet: 79, palette: 'row3', tiles: [
      0x2a, 0x2b, 0x2c, 0x2d, 0x2e, 0x2f, 0x3a, 0x3b, 0x3c, 0x3d, 0x3e, 0x3f,
    ] },
    { from: 'sheet', sheet: 80, palette: 'row7', tiles: [
      0x0a, 0x0b, 0x0c, 0x0d, 0x0e, 0x0f, 0x1a, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f, 0x2e, 0x2f, 0x3e, 0x3f,
    ] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
    { id: 'row7', row: 7, label: 'Row 7', followsGame: true, source: { table: 'armor', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['s79-2e', 0, -8, 16], ['s80-0c', 0, 0, 16]],
    [['s79-2a', 0, -8, 16], ['s80-0a', 0, 0, 16]],
    [['s79-2e', 0, -8, 16, 'x'], ['s80-0c', 0, 0, 16, 'x']],
    [['s79-2c', 0, -8, 16], ['s80-2e', 0, 0, 16]],
    [['s52-37', 0, 8, 8], ['s79-2a', 2, 0, 16], ['s80-0a', 2, 8, 16, 'x']],
    [['s52-26', 0, 8, 8], ['s79-2a', 3, 0, 16], ['s80-0a', 3, 8, 16, 'x']],
    [['s79-2e', 0, -7, 16, 'x'], ['s80-0e', 0, 1, 16, 'x']],
    [['s79-2e', 0, -7, 16], ['s80-0e', 0, 1, 16]],
    [['s79-2c', 0, -7, 16], ['s80-2e', 0, 1, 16, 'x']],
  ],
  animations: [
    [[1, 87], [0, 64]],
    [[2, 4], [6, 4]],
    [[0, 8], [7, 8]],
  ],
  screens: ['screen-031'],
};

export { RUNNING_MAN };
