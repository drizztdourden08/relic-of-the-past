/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const AGAHNIMS_ENERGY_BALL: CharacterTargetSpec = {
  id: 'target-agahnims-energy-ball',
  name: 'Agahnim\'s Energy Ball',
  kind: 'object',
  partOf: ['target-agahnim'],
  cast: [
    { by: 'sprite', spriteType: 0x7a },
    { by: 'sprite', spriteType: 0xc1 },
    { by: 'sprite', spriteType: 0x7b },
    { by: 'scene', scene: 'intro', entry: 3 },
    { by: 'scene', scene: 'intro', entry: 4 },
  ],
  cells: [
    { from: 'sheet', sheet: 67, palette: 'row1', tiles: [0x06, 0x07, 0x0c, 0x0d, 0x16, 0x17, 0x1c, 0x1d] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
  ],
  poses: [
    [['s67-06', 10, 3, 16], ['s67-06', 10, -3, 16]],
    [['s67-0c', 4, 5, 16], ['s67-0c', 12, -7, 16]],
    [['s67-0c', 11, -9, 16], ['s67-0c', -11, -9, 16]],
    [['s67-06', 11, -9, 16], ['s67-06', -11, -9, 16]],
  ],
  animations: [],
  screens: ['screen-324', 'screen-106', 'screen-110'],
};

export { AGAHNIMS_ENERGY_BALL };
