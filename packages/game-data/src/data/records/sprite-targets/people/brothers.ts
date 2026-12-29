/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const BROTHERS: CharacterTargetSpec = {
  id: 'target-brothers',
  name: 'Quarreling Brothers',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x32 },
    { by: 'scene', scene: 'credits', entry: 2 },
  ],
  cells: [
    { from: 'sheet', sheet: 52, palette: 'row4', tiles: [0x20, 0x21, 0x27, 0x29, 0x30, 0x31] },
    { from: 'sheet', sheet: 79, palette: 'row4', tiles: [
      0x04, 0x05, 0x08, 0x09, 0x0a, 0x0b, 0x14, 0x15, 0x18, 0x19, 0x1a, 0x1b,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s79-04', 0, -12, 16], ['s79-0a', 0, 0, 16]],
    [['s79-08', 0, -12, 16, 'x'], ['s79-0a', 0, 0, 16]],
    [['s79-08', 0, -12, 16], ['s79-0a', 0, 0, 16]],
    [['s52-29', 11, 9, 8], ['s79-04', 0, 0, 16], ['s52-20', 0, 12, 16]],
    [['s52-27', 10, 9, 8], ['s79-04', 0, 0, 16], ['s52-20', 0, 12, 16]],
  ],
  animations: [
    [[0, 120], [1, 120]],
    [[0, 5], [2, 32]],
  ],
  screens: ['screen-222', 'screen-492'],
};

export { BROTHERS };
