/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const FISH: CharacterTargetSpec = {
  id: 'target-fish',
  name: 'Fish',
  kind: 'animal',
  cast: [
    { by: 'sprite', spriteType: 0xd2 },
  ],
  cells: [
    { from: 'streamed', sheet: 1, high: true, palette: 'row2', tiles: [0x1e, 0x1f, 0x21, 0x31] },
    { from: 'streamed', sheet: 11, high: true, palette: 'row2', tiles: [0x1e, 0x1f, 0x21, 0x31] },
  ],
  palettes: [
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 75, count: 15, at: 1 } },
  ],
  poses: [
    [['h11-21', 4, 0, 8], ['h11-31', 4, 8, 8]],
    [['h11-21', 4, 0, 8, 'x'], ['h11-31', 4, 8, 8, 'x']],
    [['h11-1f', 0, 8, 8, 'xy'], ['h11-1e', 8, 8, 8, 'xy']],
    [['h11-31', 4, 0, 8, 'y'], ['h11-21', 4, 8, 8, 'y']],
    [['h11-31', 4, 0, 8, 'xy'], ['h11-21', 4, 8, 8, 'xy']],
    [['h1-1e', 0, 8, 8, 'y'], ['h1-1f', 8, 8, 8, 'y']],
    [['h1-21', 4, 0, 8], ['h1-31', 4, 8, 8]],
    [['h1-1e', 0, 8, 8], ['h1-1f', 8, 8, 8]],
    [['h1-1f', 0, 8, 8, 'xy'], ['h1-1e', 8, 8, 8, 'xy']],
    [['h11-1f', 0, 8, 8, 'x'], ['h11-1e', 8, 8, 8, 'x']],
    [['h1-21', 4, 0, 8, 'x'], ['h1-31', 4, 8, 8, 'x']],
    [['h1-1f', 0, 8, 8, 'x'], ['h1-1e', 8, 8, 8, 'x']],
    [['h1-31', 4, 0, 8, 'y'], ['h1-21', 4, 8, 8, 'y']],
    [['h1-31', 4, 0, 8, 'xy'], ['h1-21', 4, 8, 8, 'xy']],
  ],
  animations: [],
  screens: ['screen-081'],
};

export { FISH };
