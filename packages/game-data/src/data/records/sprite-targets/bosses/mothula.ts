/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const MOTHULA: CharacterTargetSpec = {
  id: 'target-mothula',
  name: 'Mothula',
  kind: 'boss',
  cast: [
    { by: 'sprite', spriteType: 0x88 },
    { by: 'sprite', spriteType: 0x89 },
  ],
  cells: [
    { from: 'sheet', sheet: 56, palette: 'row6', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17, 0x18, 0x19,
      0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x26, 0x27, 0x28, 0x29, 0x30, 0x31, 0x32, 0x33, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 84, count: 7, at: 1 } },
  ],
  poses: [
    [
      ['s56-04', -24, -8, 16], ['s56-06', -8, -8, 16], ['s56-06', 8, -8, 16, 'x'], ['s56-04', 24, -8, 16, 'x'],
      ['s56-24', -24, 8, 16], ['s56-26', -8, 8, 16], ['s56-26', 8, 8, 16, 'x'], ['s56-24', 24, 8, 16, 'x'],
    ],
    [['s56-08', -8, -8, 16], ['s56-08', 8, -8, 16, 'x'], ['s56-28', -8, 8, 16], ['s56-28', 8, 8, 16, 'x']],
    [
      ['s56-00', -24, -8, 16], ['s56-02', -8, -8, 16], ['s56-02', 8, -8, 16, 'x'], ['s56-00', 24, -8, 16, 'x'],
      ['s56-20', -24, 8, 16], ['s56-22', -8, 8, 16], ['s56-22', 8, 8, 16, 'x'], ['s56-20', 24, 8, 16, 'x'],
    ],
  ],
  animations: [
    [[2, 1], [0, 1], [1, 1], [0, 1]],
  ],
  screens: ['screen-342'],
};

export { MOTHULA };
