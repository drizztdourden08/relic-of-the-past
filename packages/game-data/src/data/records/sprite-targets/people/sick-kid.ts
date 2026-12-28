/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SICK_KID: CharacterTargetSpec = {
  id: 'target-sick-kid',
  name: 'Sick Kid',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x1f },
    { by: 'scene', scene: 'credits', entry: 12 },
  ],
  cells: [
    { from: 'sheet', sheet: 52, palette: 'row4', tiles: [
      0x04, 0x05, 0x06, 0x07, 0x0e, 0x0f, 0x14, 0x15, 0x16, 0x17, 0x1e, 0x1f,
    ] },
    { from: 'sheet', sheet: 81, palette: 'row4', tiles: [0x0e, 0x0f, 0x1e, 0x1f, 0x27, 0x2e, 0x2f, 0x3e, 0x3f] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s81-27', 4, 0, 8], ['s81-0e', 0, -5, 16]],
    [['s81-2e', 0, -5, 16]],
    [['s52-04', 0, 0, 16], ['s52-0e', 0, 6, 16]],
    [['s52-04', 0, 0, 16], ['s52-06', 0, 8, 16]],
  ],
  animations: [],
  screens: ['screen-201'],
};

export { SICK_KID };
