/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const FAIRY_QUEEN: CharacterTargetSpec = {
  id: 'target-fairy-queen',
  name: 'Venus, Queen of Fairies',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x72 },
    { by: 'scene', scene: 'credits', entry: 10 },
  ],
  cells: [
    { from: 'sheet', sheet: 54, palette: 'row5', tiles: [
      0x07, 0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x0e, 0x0f, 0x17, 0x18, 0x19, 0x1a, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f,
    ] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    [
      ['s54-0b', 16, 32, 16, 'x'], ['s54-0b', 0, 32, 16], ['s54-1f', 24, 24, 8, 'x'], ['s54-1a', 16, 24, 8, 'x'],
      ['s54-1a', 8, 24, 8], ['s54-1f', 0, 24, 8], ['s54-0f', 24, 16, 8, 'x'], ['s54-0a', 16, 16, 8, 'x'], ['s54-0a', 8, 16, 8],
      ['s54-0f', 0, 16, 8], ['s54-07', 16, 0, 16, 'x'], ['s54-07', 0, 0, 16],
    ],
    [
      ['s54-0b', 16, 32, 16, 'x'], ['s54-0b', 0, 32, 16], ['s54-19', 24, 24, 8, 'x'], ['s54-1a', 16, 24, 8, 'x'],
      ['s54-1a', 8, 24, 8], ['s54-19', 0, 24, 8], ['s54-09', 24, 16, 8, 'x'], ['s54-0a', 16, 16, 8, 'x'], ['s54-0a', 8, 16, 8],
      ['s54-09', 0, 16, 8], ['s54-0d', 16, 0, 16, 'x'], ['s54-0d', 0, 0, 16],
    ],
  ],
  animations: [],
  screens: ['screen-454', 'screen-467'],
};

export { FAIRY_QUEEN };
