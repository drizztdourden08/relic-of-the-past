/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const FRIENDLY_THIEF: CharacterTargetSpec = {
  id: 'target-friendly-thief',
  name: 'Friendly Thief',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x29 },
    { by: 'sprite', spriteType: 0xbb },
  ],
  cells: [
    { from: 'sheet', sheet: 14, palette: 'row6', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x10, 0x11, 0x12, 0x13, 0x20, 0x21, 0x30, 0x31,
    ] },
    { from: 'sheet', sheet: 14, palette: 'row7', tiles: [
      0x04, 0x05, 0x06, 0x07, 0x0a, 0x0b, 0x0e, 0x0f, 0x14, 0x15, 0x16, 0x17, 0x1a, 0x1b, 0x1e, 0x1f, 0x22, 0x23, 0x32, 0x33,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 70, count: 7, at: 1 } },
    { id: 'row7', row: 7, label: 'Row 7', followsGame: true, source: { table: 'armor', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['s14-00', 0, -6, 16], ['s14-20', 0, 0, 16]],
    [['s14-02', 0, -6, 16, 'x'], ['s14-20', 0, 0, 16]],
    [['s14-02', 0, -6, 16], ['s14-20', 0, 0, 16]],
    [['s14-02', 0, -7, 16, 'x'], ['s14-22', 0, 0, 16]],
    [['s14-02', 0, -8, 16, 'x'], ['s14-0a', 0, 0, 16]],
    [['s14-02', 0, -7, 16, 'x'], ['s14-0e', 0, 0, 16]],
    [['s14-04', 0, -6, 16], ['s14-06', 0, 0, 16]],
  ],
  animations: [
    [[0, 64], [1, 120]],
    [[0, 84], [2, 64]],
  ],
  screens: ['screen-176', 'screen-215', 'screen-166', 'screen-158', 'screen-477'],
};

export { FRIENDLY_THIEF };
