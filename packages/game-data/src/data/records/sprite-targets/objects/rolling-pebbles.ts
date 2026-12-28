/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ROLLING_PEBBLES: CharacterTargetSpec = {
  id: 'target-rolling-pebbles',
  name: 'Rolling Pebbles',
  kind: 'object',
  partOf: ['target-boulder'],
  cast: [
    { by: 'sprite', spriteType: 0xc2 },
  ],
  cells: [
    { from: 'streamed', sheet: 10, high: true, palette: 'row0', tiles: [0x08, 0x18] },
  ],
  palettes: [
    { id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'dungeonBg', first: 450, count: 7, at: 9 } },
  ],
  poses: [
    [['h10-18', 0, 0, 8, 'y']],
    [['h10-18', 0, 0, 8, 'xy']],
    [['h10-18', 0, 0, 8, 'x']],
    [['h10-08', 0, 0, 8, 'y']],
    [['h10-08', 0, 0, 8, 'xy']],
    [['h10-08', 0, 0, 8, 'x']],
    [['h10-08', 0, 0, 8]],
    [['h10-18', 0, 0, 8]],
  ],
  animations: [
    [[7, 1], [2, 11], [0, 16], [1, 12]],
    [[6, 1], [5, 11], [3, 16], [4, 12]],
  ],
  screens: ['screen-113', 'screen-386'],
};

export { ROLLING_PEBBLES };
