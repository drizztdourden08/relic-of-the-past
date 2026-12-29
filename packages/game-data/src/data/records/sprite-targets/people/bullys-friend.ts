/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const BULLYS_FRIEND: CharacterTargetSpec = {
  id: 'target-bullys-friend',
  name: 'Bully\'s Friend',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0xb9 },
    { by: 'scene', scene: 'credits', entry: 4 },
  ],
  cells: [
    { from: 'sheet', sheet: 20, palette: 'row5', tiles: [0x00, 0x01, 0x02, 0x03, 0x10, 0x11, 0x12, 0x13] },
    { from: 'sheet', sheet: 52, palette: 'row4', tiles: [0x0c, 0x0d, 0x1c, 0x1d] },
    { from: 'sheet', sheet: 52, palette: 'row5', tiles: [0x2c, 0x2d, 0x3c, 0x3d] },
    { from: 'sheet', sheet: 93, palette: 'row5', tiles: [0x28, 0x29, 0x38, 0x39] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 63, count: 7, at: 1 } },
  ],
  poses: [
    [['s20-02', 0, 0, 16, 'x']],
    [['s20-00', 0, 0, 16, 'x']],
    [['s20-00', 0, 0, 16]],
    [['s20-02', 0, 0, 16]],
    [['s20-02', 0, 0, 16, 'xy']],
    [['s20-00', 0, 0, 16, 'xy']],
    [['s20-02', 0, 0, 16, 'y']],
    [['s20-00', 0, 0, 16, 'y']],
    [['s52-0c', 0, 0, 16], ['s93-28', 0, 9, 16]],
    [['s52-0c', 0, 0, 16], ['s52-2c', 0, 10, 16]],
    [['s52-0c', 0, 0, 16, 'x'], ['s52-2c', 0, 10, 16, 'x']],
    [['s52-0c', 0, 0, 16, 'x'], ['s93-28', 0, 9, 16, 'x']],
  ],
  animations: [
    [[1, 8], [0, 8]],
    [[2, 6], [3, 8]],
    [[5, 4], [4, 4]],
    [[7, 4], [6, 4]],
  ],
  screens: ['screen-277'],
};

export { BULLYS_FRIEND };
