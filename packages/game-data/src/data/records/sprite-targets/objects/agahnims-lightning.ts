/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const AGAHNIMS_LIGHTNING: CharacterTargetSpec = {
  id: 'target-agahnims-lightning',
  name: 'Agahnim\'s Lightning',
  kind: 'object',
  partOf: ['target-agahnim'],
  cast: [
    { by: 'sprite', spriteType: 0x7a },
    { by: 'sprite', spriteType: 0xc1 },
    { by: 'sprite', spriteType: 0x7b },
    { by: 'scene', scene: 'intro', entry: 3 },
    { by: 'scene', scene: 'intro', entry: 4 },
  ],
  cells: [
    { from: 'sheet', sheet: 67, palette: 'row2', tiles: [0x0e] },
    { from: 'sheet', sheet: 85, palette: 'row2', tiles: [0x20, 0x21, 0x26, 0x30, 0x31, 0x36] },
    { from: 'sheet', sheet: 85, palette: 'row3', tiles: [0x22, 0x23, 0x32, 0x33] },
    { from: 'sheet', sheet: 85, palette: 'row4', tiles: [0x24, 0x25, 0x34, 0x35] },
  ],
  palettes: [
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [
      ['s67-0e', -10, -6, 8], ['s67-0e', 18, -6, 8], ['s85-26', 20, -3, 8, 'x'], ['s85-36', 20, 5, 8, 'x'],
      ['s85-26', -12, -3, 8], ['s85-36', -12, 5, 8], ['s85-26', 18, 10, 8, 'x'], ['s85-36', 18, 18, 8, 'x'],
      ['s85-26', -10, 10, 8], ['s85-36', -10, 18, 8], ['s85-20', -8, 10, 16], ['s85-20', 8, 10, 16, 'x'],
      ['s85-20', -8, 26, 16, 'y'], ['s85-20', 8, 26, 16, 'xy'],
    ],
    [
      ['s67-0e', -10, -6, 8], ['s67-0e', 18, -6, 8], ['s85-26', 20, -3, 8], ['s85-36', 20, 5, 8], ['s85-26', -12, -3, 8, 'x'],
      ['s85-36', -12, 5, 8, 'x'], ['s85-26', 18, 10, 8], ['s85-36', 18, 18, 8], ['s85-26', -10, 10, 8, 'x'],
      ['s85-36', -10, 18, 8, 'x'], ['s85-22', -8, 10, 16], ['s85-22', 8, 10, 16, 'x'], ['s85-22', -8, 26, 16, 'y'],
      ['s85-22', 8, 26, 16, 'xy'],
    ],
    [['s67-0e', 264, 9, 8], ['s67-0e', 272, -3, 8]],
    [['s67-0e', 15, -5, 8], ['s67-0e', -7, -5, 8]],
    [['s67-0e', 4, -3, 8], ['s67-0e', 11, 4, 8], ['s67-0e', 4, 11, 8], ['s67-0e', -3, 4, 8]],
    [['s85-24', -8, 0, 16], ['s85-24', 8, 0, 16, 'x']],
  ],
  animations: [
    [[1, 2], [0, 2]],
  ],
  screens: ['screen-110', 'screen-324', 'screen-106'],
};

export { AGAHNIMS_LIGHTNING };
