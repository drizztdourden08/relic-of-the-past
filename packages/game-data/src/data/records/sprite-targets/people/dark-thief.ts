/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const DARK_THIEF: CharacterTargetSpec = {
  id: 'target-dark-thief',
  name: 'Dark World Thief',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0xbb },
    { by: 'sprite', spriteType: 0xc4 },
  ],
  cells: [
    { from: 'sheet', sheet: 21, palette: 'row6', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x0a, 0x0b, 0x0e, 0x0f, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17,
      0x1a, 0x1b, 0x1e, 0x1f, 0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x30, 0x31, 0x32, 0x33, 0x34, 0x35,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 14, count: 7, at: 1 } },
  ],
  poses: [
    [['s21-00', 0, -6, 16], ['s21-20', 0, 0, 16]],
    [['s21-02', 0, -7, 16, 'x'], ['s21-0a', 0, 0, 16, 'x']],
    [['s21-04', 0, -7, 16], ['s21-22', 0, 0, 16, 'x']],
    [['s21-02', 0, -7, 16], ['s21-0a', 0, 0, 16]],
    [['s21-00', 0, -6, 16], ['s21-06', 0, 0, 16, 'x']],
    [['s21-02', 0, -6, 16], ['s21-20', 0, 0, 16]],
    [['s21-00', 0, -6, 16], ['s21-06', 0, 0, 16]],
    [['s21-02', 0, -6, 16, 'x'], ['s21-20', 0, 0, 16]],
    [['s21-04', 0, -7, 16], ['s21-22', 0, 0, 16]],
    [['s21-04', 0, -7, 16], ['s21-0a', 0, 0, 16, 'x']],
    [['s21-02', 0, -8, 16], ['s21-0a', 0, 0, 16]],
    [['s21-02', 0, -7, 16, 'x'], ['s21-0e', 0, 0, 16, 'x']],
    [['s21-02', 0, -8, 16, 'x'], ['s21-0a', 0, 0, 16, 'x']],
    [['s21-02', 0, -7, 16], ['s21-0e', 0, 0, 16]],
    [['s21-02', 0, -6, 16], ['s21-06', 0, 0, 16, 'x']],
    [['s21-02', 0, -7, 16, 'x'], ['s21-24', 0, 0, 16]],
  ],
  animations: [
    [[6, 4], [4, 4]],
    [[8, 4], [2, 4]],
    [[12, 4], [11, 4]],
    [[10, 4], [13, 4]],
    [[0, 88], [7, 92]],
  ],
  screens: ['screen-247', 'screen-455'],
};

export { DARK_THIEF };
