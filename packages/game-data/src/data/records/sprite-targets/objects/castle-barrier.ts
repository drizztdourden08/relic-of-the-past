/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const CASTLE_BARRIER: CharacterTargetSpec = {
  id: 'target-castle-barrier',
  name: 'Castle Tower Barrier',
  kind: 'object',
  cast: [
    { by: 'sprite', spriteType: 0x40 },
  ],
  cells: [
    { from: 'sheet', sheet: 29, palette: 'row1', tiles: [
      0x0a, 0x0b, 0x0c, 0x0d, 0x1a, 0x1b, 0x1c, 0x1d, 0x26, 0x27, 0x28, 0x29, 0x36, 0x37, 0x38, 0x39,
    ] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [
      ['s29-0c', 0, 8, 16], ['s29-0b', -29, 11, 8], ['s29-1b', -29, 19, 8], ['s29-0b', 37, 11, 8, 'x'],
      ['s29-1b', 37, 19, 8, 'x'], ['s29-26', -24, 6, 16, 'y'], ['s29-26', -8, 6, 16, 'y'], ['s29-26', 8, 6, 16, 'xy'],
      ['s29-26', 24, 6, 16, 'xy'],
    ],
    [
      ['s29-28', 0, 8, 16], ['s29-0a', -29, 11, 8], ['s29-1a', -29, 19, 8], ['s29-0a', 37, 11, 8, 'x'],
      ['s29-1a', 37, 19, 8, 'x'], ['s29-26', -24, 6, 16], ['s29-26', -8, 6, 16], ['s29-26', 8, 6, 16, 'x'],
      ['s29-26', 24, 6, 16, 'x'],
    ],
  ],
  animations: [],
  screens: ['screen-062'],
};

export { CASTLE_BARRIER };
