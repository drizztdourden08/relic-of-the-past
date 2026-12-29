/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const CURSED_FAIRY: CharacterTargetSpec = {
  id: 'target-cursed-fairy',
  name: 'Cursed Fairy',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x72 },
  ],
  cells: [
    { from: 'sheet', sheet: 54, palette: 'row5', tiles: [
      0x29, 0x2a, 0x2b, 0x2c, 0x2d, 0x2e, 0x2f, 0x39, 0x3a, 0x3b, 0x3c, 0x3d, 0x3e, 0x3f,
    ] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    [
      ['s54-2f', 0, 0, 8], ['s54-2f', 24, 0, 8, 'x'], ['s54-3f', 0, 8, 8], ['s54-3f', 24, 8, 8, 'x'], ['s54-29', 0, 0, 16],
      ['s54-29', 16, 0, 16, 'x'], ['s54-2b', 0, 16, 16], ['s54-2b', 16, 16, 16, 'x'], ['s54-2d', 0, 32, 16],
      ['s54-2d', 16, 32, 16, 'x'],
    ],
  ],
  animations: [],
  screens: ['screen-484'],
};

export { CURSED_FAIRY };
