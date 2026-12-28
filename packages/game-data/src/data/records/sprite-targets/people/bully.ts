/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const BULLY: CharacterTargetSpec = {
  id: 'target-bully',
  name: 'Bully',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0xb9 },
    { by: 'scene', scene: 'credits', entry: 4 },
  ],
  cells: [
    { from: 'sheet', sheet: 20, palette: 'row6', tiles: [
      0x04, 0x05, 0x14, 0x15, 0x20, 0x21, 0x22, 0x23, 0x30, 0x31, 0x32, 0x33,
    ] },
    { from: 'sheet', sheet: 52, palette: 'row4', tiles: [0x0a, 0x0b, 0x1a, 0x1b] },
    { from: 'sheet', sheet: 52, palette: 'row6', tiles: [0x2a, 0x2b, 0x3a, 0x3b] },
    { from: 'sheet', sheet: 93, palette: 'row6', tiles: [0x26, 0x27, 0x36, 0x37] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 77, count: 7, at: 1 } },
  ],
  poses: [
    [['s20-20', 0, -7, 16, 'x'], ['s20-04', 0, 0, 16, 'x']],
    [['s20-20', 0, -7, 16], ['s20-04', 0, 0, 16]],
    [['s20-20', 0, -7, 16, 'x'], ['s20-22', 0, 0, 16, 'x']],
    [['s20-20', 0, -7, 16], ['s20-22', 0, 0, 16]],
    [['s52-0a', 0, 0, 16], ['s52-2a', 0, 7, 16]],
    [['s52-0a', 0, 0, 16], ['s93-26', 0, 7, 16]],
    [['s52-0a', 0, 0, 16, 'x'], ['s52-2a', 0, 7, 16, 'x']],
    [['s52-0a', 0, 0, 16, 'x'], ['s93-26', 0, 7, 16, 'x']],
  ],
  animations: [
    [[0, 8], [2, 8]],
    [[1, 8], [3, 8]],
  ],
  screens: ['screen-277'],
};

export { BULLY };
