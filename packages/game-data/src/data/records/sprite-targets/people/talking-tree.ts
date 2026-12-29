/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const TALKING_TREE: CharacterTargetSpec = {
  id: 'target-talking-tree',
  name: 'Talking Tree',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x25 },
  ],
  cells: [
    { from: 'sheet', sheet: 21, palette: 'row0', tiles: [0x28, 0x29, 0x38] },
    { from: 'sheet', sheet: 27, palette: 'row0', tiles: [0x28, 0x29, 0x38] },
  ],
  palettes: [
    { id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'spriteAux3', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    [['s27-29', 0, 0, 8]],
    [['s21-29', 0, 0, 8]],
    [['s27-28', 0, 0, 8], ['s27-38', 0, 7, 8], ['s27-28', 8, 0, 8, 'x'], ['s27-38', 8, 7, 8, 'x']],
    [['s27-28', 0, -1, 8], ['s27-38', 0, 7, 8], ['s27-28', 8, -1, 8, 'x'], ['s27-38', 8, 7, 8, 'x']],
    [['s27-28', 1, -1, 8], ['s27-38', 1, 7, 8], ['s27-28', 7, -1, 8, 'x'], ['s27-38', 7, 7, 8, 'x']],
    [['s21-28', 0, 0, 8], ['s21-38', 0, 7, 8], ['s21-28', 8, 0, 8, 'x'], ['s21-38', 8, 7, 8, 'x']],
    [['s21-28', 1, -1, 8], ['s21-38', 1, 7, 8], ['s21-28', 7, -1, 8, 'x'], ['s21-38', 7, 7, 8, 'x']],
    [['s21-28', 0, -1, 8], ['s21-38', 0, 7, 8], ['s21-28', 8, -1, 8, 'x'], ['s21-38', 8, 7, 8, 'x']],
  ],
  animations: [
    [[2, 11], [4, 13], [3, 16], [2, 13], [4, 11]],
    [[5, 11], [6, 13], [7, 16], [5, 13], [6, 11]],
  ],
  screens: ['screen-296', 'screen-246', 'screen-272', 'screen-247', 'screen-282', 'screen-275'],
};

export { TALKING_TREE };
