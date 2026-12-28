/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const FOREST_BIRD: CharacterTargetSpec = {
  id: 'target-forest-bird',
  name: 'Forest Bird',
  kind: 'animal',
  cast: [
    { by: 'sprite', spriteType: 0x59 },
  ],
  cells: [
    { from: 'sheet', sheet: 17, palette: 'row5', tiles: [0x23, 0x24, 0x33, 0x34] },
    { from: 'sheet', sheet: 54, palette: 'row5', tiles: [0x23, 0x24, 0x25, 0x26, 0x33, 0x34, 0x35, 0x36] },
    { from: 'streamed', sheet: 17, palette: 'row5', tiles: [0x23, 0x24, 0x33, 0x34] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 77, count: 7, at: 1 } },
  ],
  poses: [
    [['s54-23', 0, 0, 16, 'x']],
    [['s54-23', 0, 0, 16]],
    [['s54-25', 0, 0, 16, 'x']],
    [['s54-25', 0, 0, 16]],
    [['v17-23', 0, 0, 16, 'x']],
    [['v17-23', 0, 0, 16]],
    [['s17-23', 0, 0, 16, 'x']],
    [['s17-23', 0, 0, 16]],
    [['s54-23', 8, 0, 8, 'x'], ['s54-24', 0, 0, 8, 'x'], ['v17-33', 8, 8, 8, 'x'], ['v17-34', 0, 8, 8, 'x']],
    [['s54-23', 0, 0, 8], ['s54-24', 8, 0, 8], ['v17-33', 0, 8, 8], ['v17-34', 8, 8, 8]],
  ],
  animations: [
    [[0, 2], [2, 2]],
    [[1, 2], [3, 2]],
  ],
  screens: ['screen-036'],
};

export { FOREST_BIRD };
