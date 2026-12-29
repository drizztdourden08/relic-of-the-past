/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const HOBOS_CAMPFIRE: CharacterTargetSpec = {
  id: 'target-hobos-campfire',
  name: 'Hobo\'s Campfire and Smoke',
  kind: 'object',
  partOf: ['target-hobo'],
  cast: [
    { by: 'sprite', spriteType: 0x2b },
  ],
  cells: [
    { from: 'sheet', sheet: 55, palette: 'row1', tiles: [0x2c, 0x3b] },
    { from: 'sheet', sheet: 55, palette: 'row4', tiles: [0x3c] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s55-3b', 0, 0, 8]],
    [['s55-3c', 52, -5, 8]],
    [['s55-2c', 0, 0, 8]],
    [['s55-3c', 0, 0, 8, 'xy']],
    [['s55-3c', 0, 0, 8, 'y']],
    [['s55-3c', 0, 0, 8, 'x']],
  ],
  animations: [
    [[1, 16], [5, 16], [4, 16], [3, 16]],
    [[2, 8], [0, 8]],
  ],
  screens: ['screen-080'],
};

export { HOBOS_CAMPFIRE };
