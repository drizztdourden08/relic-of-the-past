/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SMITHS_HAMMER: CharacterTargetSpec = {
  id: 'target-smiths-hammer',
  name: 'Blacksmiths\' Hammer',
  kind: 'object',
  partOf: ['target-blacksmiths'],
  cast: [
    { by: 'sprite', spriteType: 0x1a },
    { by: 'follower', follower: 8 },
    { by: 'scene', scene: 'credits', entry: 11 },
  ],
  cells: [
    { from: 'sheet', sheet: 77, palette: 'row4', tiles: [
      0x04, 0x05, 0x14, 0x15, 0x20, 0x21, 0x22, 0x23, 0x30, 0x31, 0x32, 0x33,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s77-20', -11, -10, 16, 'x']],
    [['s77-22', 13, 2, 16, 'x']],
    [['s77-20', 11, -10, 16]],
    [['s77-04', -3, -14, 16, 'x']],
    [['s77-22', -13, 2, 16]],
    [['s77-04', 3, -14, 16]],
    [['s77-20', 0, 0, 16, 'xy']],
    [['s77-20', 0, 0, 16, 'y']],
  ],
  animations: [
    [[3, 5], [2, 2], [1, 34], [2, 6], [3, 11], [0, 42]],
    [[5, 11], [2, 42], [5, 5], [0, 2], [4, 34], [0, 6]],
  ],
  screens: ['screen-223'],
};

export { SMITHS_HAMMER };
