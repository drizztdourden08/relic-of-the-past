/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const BEE: CharacterTargetSpec = {
  id: 'target-bee',
  name: 'Bee',
  kind: 'animal',
  cast: [
    { by: 'sprite', spriteType: 0x79 },
    { by: 'sprite', spriteType: 0xb2 },
    { by: 'scene', scene: 'credits', entry: 12 },
  ],
  cells: [
    { from: 'common', palette: 'row3', tiles: [0xe4, 0xf4] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
    { id: 'row7', row: 7, label: 'Row 7', followsGame: true, source: { table: 'armor', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['c-e4', 0, 0, 8, 'x']],
    [['c-e4', -512, -898, 8]],
    [['c-f4', 0, 0, 8]],
    [['c-f4', 0, 0, 8, 'x']],
  ],
  animations: [
    [[1, 2], [2, 2]],
    [[0, 2], [3, 2]],
  ],
  screens: ['screen-052'],
};

export { BEE };
