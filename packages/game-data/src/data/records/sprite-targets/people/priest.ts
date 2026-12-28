/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const PRIEST: CharacterTargetSpec = {
  id: 'target-priest',
  name: 'Priest',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x73, when: { subtype: 1 } },
    { by: 'scene', scene: 'credits', entry: 1 },
  ],
  cells: [
    { from: 'sheet', sheet: 71, palette: 'row3', tiles: [0x06, 0x07, 0x16, 0x17] },
    { from: 'sheet', sheet: 71, palette: 'row4', tiles: [
      0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x0e, 0x0f, 0x18, 0x19, 0x1a, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f, 0x20, 0x21, 0x22, 0x23,
      0x24, 0x25, 0x26, 0x27, 0x28, 0x29, 0x2a, 0x2b, 0x30, 0x31, 0x32, 0x33, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39, 0x3a, 0x3b,
    ] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s71-0a', -7, 1, 16], ['s71-0c', 3, 3, 16]],
    [['s71-20', 0, -8, 16], ['s71-26', 0, 0, 16]],
    [['s71-0e', 0, -8, 16], ['s71-24', 0, 0, 16]],
    [['s71-22', 0, -8, 16, 'x'], ['s71-28', 0, 0, 16, 'x']],
    [['s71-06', 0, 7, 16], ['s71-0e', 6, 0, 16], ['s71-08', 6, 8, 16]],
    [['s71-22', 0, -8, 16, 'x'], ['s71-2a', 0, 0, 16, 'x']],
  ],
  animations: [
    [[2, 120], [3, 120]],
  ],
  screens: ['screen-103'],
};

export { PRIEST };
