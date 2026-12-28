/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const DEADROCK: CharacterTargetSpec = {
  id: 'target-deadrock',
  name: 'Deadrock',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x27 },
  ],
  cells: [
    { from: 'sheet', sheet: 16, palette: 'row5', tiles: [
      0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17, 0x22, 0x23, 0x24, 0x25, 0x32, 0x33, 0x34, 0x35,
    ] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 119, count: 7, at: 1 } },
  ],
  poses: [
    [['s16-02', 0, 0, 16, 'x']],
    [['s16-04', 0, 0, 16, 'x']],
    [['s16-24', 0, 0, 16, 'x']],
    [['s16-24', 0, 0, 16]],
    [['s16-02', 0, 0, 16]],
    [['s16-04', 0, 0, 16]],
    [['s16-22', 0, 0, 16, 'x']],
    [['s16-06', 0, 0, 16]],
    [['s16-22', 0, 0, 16]],
  ],
  animations: [
    [[3, 4], [2, 4]],
    [[0, 4], [1, 4]],
    [[4, 4], [5, 4]],
    [[8, 4], [6, 4]],
    [[7, 4], [2, 4]],
    [[1, 4], [7, 4]],
  ],
  screens: ['screen-059', 'screen-075', 'screen-091'],
};

export { DEADROCK };
