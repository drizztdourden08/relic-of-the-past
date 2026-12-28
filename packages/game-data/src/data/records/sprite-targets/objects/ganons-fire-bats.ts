/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const GANONS_FIRE_BATS: CharacterTargetSpec = {
  id: 'target-ganons-fire-bats',
  name: 'Ganon\'s Fire Bats',
  kind: 'object',
  partOf: ['target-ganon'],
  cast: [
    { by: 'sprite', spriteType: 0xd6 },
    { by: 'sprite', spriteType: 0xd7 },
    { by: 'sprite', spriteType: 0xc9 },
  ],
  cells: [
    { from: 'common', palette: 'row1', tiles: [
      0x8e, 0x8f, 0x9e, 0x9f, 0xa0, 0xa1, 0xa2, 0xa3, 0xa4, 0xa5, 0xb0, 0xb1, 0xb2, 0xb3,
    ] },
    { from: 'sheet', sheet: 65, palette: 'row1', tiles: [0x28, 0x29, 0x38, 0x39] },
    { from: 'sheet', sheet: 69, palette: 'row1', tiles: [
      0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x18, 0x19, 0x1a, 0x1b, 0x1c, 0x1d, 0x28, 0x29, 0x2a, 0x2b, 0x38, 0x39, 0x3a, 0x3b,
    ] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['s69-2a', 8, 0, 16, 'x'], ['s69-2a', -8, 0, 16]],
    [['s69-08', 8, 0, 16, 'xy'], ['s69-08', -8, 0, 16]],
    [['s69-08', 8, 0, 16, 'x'], ['s69-08', -8, 0, 16, 'y']],
    [['s65-28', 8, 0, 16, 'x'], ['s65-28', -8, 0, 16]],
    [['s69-28', 8, 0, 16, 'x'], ['s69-28', -8, 0, 16]],
    [['c-a0', 2, -67, 16]],
    [['c-8e', 132, 161, 16]],
    [['s69-0c', 8, 0, 16, 'x'], ['s69-0c', -8, 0, 16]],
    [['s69-0a', 8, 0, 16, 'x'], ['s69-0a', -8, 0, 16]],
    [['c-a2', 55, -72, 16]],
    [['c-a4', -7, -46, 8], ['c-a5', 1, -46, 8]],
    [['c-a2', -32, 12, 16], ['s69-2a', -8, 0, 16]],
    [['c-8e', -34, -20, 16], ['c-a5', -16, 2, 8]],
    [['s69-2a', 8, 0, 16, 'x'], ['c-8e', -1, 5, 16]],
    [['s69-28', 8, 0, 16, 'x'], ['c-8e', 2, -5, 16]],
    [['c-a0', -9, 32, 16], ['s65-28', -8, 0, 16]],
  ],
  animations: [],
  screens: ['screen-452'],
};

export { GANONS_FIRE_BATS };
