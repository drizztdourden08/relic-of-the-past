/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const CATFISH: CharacterTargetSpec = {
  id: 'target-catfish',
  name: 'Catfish',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0xc0 },
  ],
  cells: [
    { from: 'sheet', sheet: 24, palette: 'row5', tiles: [
      0x06, 0x07, 0x0c, 0x0d, 0x0e, 0x16, 0x17, 0x1c, 0x1d, 0x1e, 0x2c, 0x2d, 0x2e, 0x3d,
    ] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 49, count: 7, at: 1 } },
  ],
  poses: [
    [['s24-06', -8, 0, 16], ['s24-06', 8, 0, 16, 'x']],
    [['s24-3d', 0, 8, 8], ['s24-3d', 8, 8, 8, 'x']],
    [['s24-0c', -4, -4, 16], ['s24-0d', 4, -4, 16], ['s24-1c', -4, 4, 16], ['s24-1d', 4, 4, 16]],
    [['s24-1d', -4, -4, 16, 'xy'], ['s24-1c', 4, -4, 16, 'xy'], ['s24-0d', -4, 4, 16, 'xy'], ['s24-0c', 4, 4, 16, 'xy']],
    [['s24-0d', -4, -4, 16, 'x'], ['s24-0c', 4, -4, 16, 'x'], ['s24-1d', -4, 4, 16, 'x'], ['s24-1c', 4, 4, 16, 'x']],
  ],
  animations: [],
  screens: ['screen-310'],
};

export { CATFISH };
