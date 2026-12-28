/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const YOUNG_WOMAN: CharacterTargetSpec = {
  id: 'target-young-woman',
  name: 'Young Woman',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x34 },
    { by: 'scene', scene: 'credits', entry: 12 },
  ],
  cells: [
    { from: 'sheet', sheet: 52, palette: 'row6', tiles: [0x28, 0x38] },
    { from: 'sheet', sheet: 79, palette: 'row6', tiles: [
      0x24, 0x25, 0x26, 0x27, 0x28, 0x29, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39,
    ] },
    { from: 'sheet', sheet: 80, palette: 'row6', tiles: [
      0x02, 0x03, 0x12, 0x13, 0x24, 0x25, 0x26, 0x27, 0x28, 0x29, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 70, count: 7, at: 1 } },
  ],
  poses: [
    [['s79-28', 0, -8, 16], ['s80-24', 0, 0, 16]],
    [['s79-28', 0, -7, 16], ['s80-26', 0, 1, 16]],
    [['s79-28', 0, -7, 16, 'x'], ['s80-26', 0, 1, 16, 'x']],
    [['s79-28', 0, -8, 16, 'x'], ['s80-24', 0, 0, 16, 'x']],
    [['s79-26', 0, -8, 16], ['s80-28', 0, 0, 16]],
    [['s79-26', 0, -7, 16], ['s80-28', 0, 1, 16, 'x']],
    [['s52-28', 0, 8, 8], ['s79-24', 2, 0, 16], ['s80-02', 2, 8, 16]],
    [['s52-38', 0, 8, 8], ['s79-24', 2, 0, 16], ['s80-02', 2, 8, 16]],
    [['s79-24', 0, -7, 16], ['s80-02', 0, 1, 16, 'x']],
  ],
  animations: [
    [[0, 16], [1, 16]],
    [[3, 16], [2, 16]],
    [[4, 16], [5, 16]],
  ],
  screens: ['screen-031'],
};

export { YOUNG_WOMAN };
