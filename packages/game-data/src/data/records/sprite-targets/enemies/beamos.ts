/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const BEAMOS: CharacterTargetSpec = {
  id: 'target-beamos',
  name: 'Beamos',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x61 },
  ],
  cells: [
    { from: 'sheet', sheet: 44, palette: 'row6', tiles: [0x08, 0x09, 0x18, 0x19, 0x28, 0x29, 0x38, 0x39] },
    { from: 'sheet', sheet: 44, palette: 'row5', tiles: [0x0a, 0x0b, 0x0c, 0x1a, 0x1b] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 14, count: 7, at: 1 } },
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 49, count: 7, at: 1 } },
  ],
  poses: [
    [['s44-1b', -3, -6, 8], ['s44-28', 0, 0, 16], ['s44-08', 0, -16, 16]],
    [['s44-0a', 4, -3, 8], ['s44-28', 0, 0, 16], ['s44-08', 0, -16, 16]],
    [['s44-0a', 5, -3, 8, 'x'], ['s44-28', 0, 0, 16], ['s44-08', 0, -16, 16]],
    [['s44-1b', 13, -7, 8, 'x'], ['s44-28', 0, 0, 16], ['s44-08', 0, -16, 16]],
    [['s44-0a', 2, -3, 8], ['s44-28', 0, 0, 16], ['s44-08', 0, -16, 16]],
    [['s44-1a', -2, -5, 8], ['s44-28', 0, 0, 16], ['s44-08', 0, -16, 16]],
    [['s44-1a', -1, -4, 8], ['s44-28', 0, 0, 16], ['s44-08', 0, -16, 16]],
    [['s44-0b', 0, -4, 8], ['s44-28', 0, 0, 16], ['s44-08', 0, -16, 16]],
    [['s44-0b', 1, -3, 8], ['s44-28', 0, 0, 16], ['s44-08', 0, -16, 16]],
    [['s44-0a', 7, -3, 8, 'x'], ['s44-28', 0, 0, 16], ['s44-08', 0, -16, 16]],
    [['s44-1b', -4, -7, 8], ['s44-28', 0, 0, 16], ['s44-08', 0, -16, 16]],
    [['s44-28', 0, 0, 16], ['s44-08', 0, -16, 16], ['s44-1b', 12, -9, 8, 'x']],
    [['s44-0b', 8, -3, 8, 'x'], ['s44-28', 0, 0, 16], ['s44-08', 0, -16, 16]],
    [['s44-1b', 12, -6, 8, 'x'], ['s44-28', 0, 0, 16], ['s44-08', 0, -16, 16]],
    [['s44-28', 0, 0, 16], ['s44-08', 0, -16, 16], ['s44-1b', 14, -8, 8, 'x']],
    [['s44-28', 0, 0, 16], ['s44-08', 0, -16, 16], ['s44-0c', 11, -10, 8, 'x']],
  ],
  animations: [
    [[7, 8], [10, 7], [0, 8], [5, 8], [6, 8]],
  ],
  screens: [
    'screen-121', 'screen-376', 'screen-125', 'screen-385', 'screen-387', 'screen-129', 'screen-136', 'screen-137',
    'screen-138', 'screen-425', 'screen-444', 'screen-445',
  ],
};

export { BEAMOS };
