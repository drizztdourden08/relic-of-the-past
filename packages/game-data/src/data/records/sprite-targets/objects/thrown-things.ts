/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const THROWN_THINGS: CharacterTargetSpec = {
  id: 'target-thrown-things',
  name: 'Lifted Pots, Bushes and Stones',
  kind: 'object',
  cast: [
    { by: 'sprite', spriteType: 0xec },
  ],
  cells: [
    { from: 'streamed', sheet: 1, high: true, palette: 'row6', tiles: [
      0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x0a, 0x0b, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17, 0x1a, 0x1b,
    ] },
    { from: 'streamed', sheet: 10, high: true, palette: 'row6', tiles: [0x06, 0x07, 0x0a, 0x0b, 0x16, 0x17, 0x1a, 0x1b] },
    { from: 'streamed', sheet: 11, high: true, palette: 'row6', tiles: [
      0x04, 0x05, 0x06, 0x07, 0x0a, 0x0b, 0x14, 0x15, 0x16, 0x17, 0x1a, 0x1b,
    ] },
  ],
  palettes: [
    {
      id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'spriteAux3', first: 21, count: 7, at: 1 },
      more: [{ table: 'spriteMisc', first: 63, count: 7, at: 9 }],
    },
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteMisc', first: 70, count: 7, at: 9 } },
  ],
  poses: [
    [['h10-06', 4, -2, 16, 'x']],
    [['h11-06', 0, 6, 16]],
    [['h1-06', -5, -2, 16]],
    [['h11-04', 0, -2, 16]],
    [['h1-04', 4, -2, 16]],
    [['h10-0a', 3, 0, 16, 'xy'], ['h10-0a', -13, 0, 16, 'y'], ['h10-0a', 3, -16, 16, 'x'], ['h10-0a', -13, -16, 16]],
    [['h1-02', 4, -2, 16]],
    [['h1-0a', 2401, 2627, 16, 'xy'], ['h1-0a', 2385, 2627, 16, 'y'], ['h1-0a', 2401, 2611, 16, 'x'], ['h1-0a', 2385, 2611, 16]],
    [
      ['h11-0a', 2415, 2630, 16, 'xy'], ['h11-0a', 2399, 2630, 16, 'y'], ['h11-0a', 2415, 2614, 16, 'x'],
      ['h11-0a', 2399, 2614, 16],
    ],
  ],
  animations: [],
  screens: [
    'screen-317', 'screen-244', 'screen-042', 'screen-314', 'screen-054', 'screen-357', 'screen-078', 'screen-097',
    'screen-315', 'screen-320', 'screen-321', 'screen-109',
  ],
};

export { THROWN_THINGS };
