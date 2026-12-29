/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const FLUTE_BOYS_FATHER: CharacterTargetSpec = {
  id: 'target-flute-boys-father',
  name: 'Flute Boy\'s Father',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x29 },
    { by: 'scene', scene: 'credits', entry: 9 },
  ],
  cells: [
    { from: 'sheet', sheet: 52, palette: 'row3', tiles: [0x22, 0x23, 0x24, 0x25, 0x32, 0x33, 0x34, 0x35] },
    { from: 'sheet', sheet: 74, palette: 'row3', tiles: [
      0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x14, 0x15, 0x16, 0x17, 0x18, 0x19,
    ] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
  ],
  poses: [
    [['s74-06', 0, -6, 16], ['s74-08', 0, 0, 16]],
    [['s74-06', 0, -7, 16], ['s74-08', 0, 0, 16]],
    [['s74-04', 0, -8, 16], ['s74-08', 0, 0, 16]],
    [['s74-04', 0, 0, 16], ['s52-24', 0, 8, 16]],
    [['s52-22', 0, 0, 16], ['s52-24', 0, 8, 16]],
  ],
  animations: [
    [[2, 48], [1, 80], [0, 116]],
  ],
  screens: ['screen-202'],
};

export { FLUTE_BOYS_FATHER };
