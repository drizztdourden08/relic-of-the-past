/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ROPA: CharacterTargetSpec = {
  id: 'target-ropa',
  name: 'Ropa',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x22 },
  ],
  cells: [
    { from: 'sheet', sheet: 22, palette: 'row1', tiles: [
      0x08, 0x09, 0x0a, 0x0b, 0x18, 0x19, 0x1a, 0x1b, 0x26, 0x27, 0x36, 0x37,
    ] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 60, count: 15, at: 1 } },
  ],
  poses: [
    [['s22-26', 0, -8, 8], ['s22-27', 8, -8, 8], ['s22-08', 0, 0, 16]],
    [['s22-36', 0, -8, 8], ['s22-37', 8, -8, 8], ['s22-0a', 0, 0, 16]],
    [['s22-37', 0, -8, 8, 'x'], ['s22-36', 8, -8, 8, 'x'], ['s22-08', 0, 0, 16, 'x']],
    [['s22-27', 0, -8, 8, 'x'], ['s22-26', 8, -8, 8, 'x'], ['s22-08', 0, 0, 16, 'x']],
  ],
  animations: [
    [[0, 8], [1, 8], [3, 8], [2, 8]],
  ],
  screens: [
    'screen-244', 'screen-270', 'screen-310', 'screen-279', 'screen-287', 'screen-295', 'screen-303', 'screen-280',
    'screen-304', 'screen-282', 'screen-290', 'screen-298',
  ],
};

export { ROPA };
