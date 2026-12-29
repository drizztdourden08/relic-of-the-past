/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const WHIRLPOOL: CharacterTargetSpec = {
  id: 'target-whirlpool',
  name: 'Whirlpool',
  kind: 'object',
  cast: [
    { by: 'sprite', spriteType: 0xba },
  ],
  cells: [
    { from: 'common', palette: 'row2', tiles: [0xee, 0xef, 0xfe, 0xff] },
  ],
  palettes: [
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
  ],
  poses: [
    [['c-ee', -5, 0, 16, 'x']],
    [['c-ee', -5, 0, 16]],
    [['c-ee', -5, 0, 16, 'xy']],
    [['c-ee', -5, 0, 16, 'y']],
  ],
  animations: [
    [[1, 8], [0, 8], [2, 8], [3, 8]],
  ],
  screens: ['screen-092', 'screen-053', 'screen-077', 'screen-065', 'screen-081', 'screen-098', 'screen-295', 'screen-316'],
};

export { WHIRLPOOL };
