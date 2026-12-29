/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const CASTLE_GUARDS_SHIELD: CharacterTargetSpec = {
  id: 'target-castle-guards-shield',
  name: 'Castle Guard\'s Shield',
  kind: 'object',
  partOf: ['target-castle-guard'],
  cast: [
    { by: 'sprite', spriteType: 0x3f },
  ],
  cells: [
    { from: 'sheet', sheet: 72, palette: 'row4', tiles: [
      0x00, 0x01, 0x10, 0x11, 0x26, 0x27, 0x28, 0x29, 0x2a, 0x36, 0x37, 0x38, 0x39, 0x3a,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s72-29', 2, 12, 8], ['s72-28', -6, 12, 8], ['s72-00', -6, -4, 16]],
    [['s72-3a', 15, 5, 8, 'x'], ['s72-2a', 15, -3, 8, 'x'], ['s72-39', 15, -11, 8, 'x']],
    [['s72-38', 14, 5, 8, 'x'], ['s72-26', 6, -11, 16]],
    [['s72-3a', -7, 5, 8], ['s72-2a', -7, -3, 8], ['s72-39', -7, -11, 8]],
  ],
  animations: [
    [[0, 120], [1, 120]],
    [[2, 120], [1, 120]],
    [[2, 32], [3, 96]],
  ],
  screens: ['screen-062', 'screen-064', 'screen-072'],
};

export { CASTLE_GUARDS_SHIELD };
