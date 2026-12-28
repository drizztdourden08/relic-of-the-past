/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const WIZZROBES_BEAM: CharacterTargetSpec = {
  id: 'target-wizzrobes-beam',
  name: 'Wizzrobe\'s Beam',
  kind: 'object',
  partOf: ['target-wizzrobe'],
  cast: [
    { by: 'sprite', spriteType: 0x9b },
  ],
  cells: [
    { from: 'common', palette: 'row1', tiles: [0xc5, 0xd2] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
  ],
  poses: [
    [['c-c5', 0, -4, 8, 'x'], ['c-c5', 0, 4, 8, 'xy']],
    [['c-d2', -4, 0, 8, 'x'], ['c-d2', 4, 0, 8]],
    [['c-c5', 0, -4, 8], ['c-c5', 0, 4, 8, 'y']],
    [['c-d2', -4, 0, 8, 'xy'], ['c-d2', 4, 0, 8, 'y']],
  ],
  animations: [
    [[2, 79], [1, 46]],
    [[1, 32], [3, 42]],
  ],
  screens: ['screen-413', 'screen-417', 'screen-423', 'screen-424', 'screen-444', 'screen-445'],
};

export { WIZZROBES_BEAM };
