/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SOLDIERS_SHIELD: CharacterTargetSpec = {
  id: 'target-soldiers-shield',
  name: 'Soldiers\' Shield',
  kind: 'object',
  partOf: ['target-blue-soldier', 'target-green-soldier', 'target-red-spear-soldier'],
  cast: [
    { by: 'sprite', spriteType: 0x41 },
    { by: 'sprite', spriteType: 0x42 },
    { by: 'sprite', spriteType: 0x43 },
    { by: 'sprite', spriteType: 0x45 },
    { by: 'scene', scene: 'intro', entry: 3 },
    { by: 'scene', scene: 'intro', entry: 4 },
  ],
  cells: [
    { from: 'sheet', sheet: 73, palette: 'row4', tiles: [0x0d, 0x1d, 0x2d, 0x3d] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s73-3d', 10, 10, 8], ['s73-2d', 10, 2, 8]],
    [['s73-1d', -4, 6, 8], ['s73-0d', -4, -2, 8]],
    [['s73-1d', 12, 6, 8, 'x'], ['s73-0d', 12, -2, 8, 'x']],
  ],
  animations: [
    [[2, 32], [0, 64]],
    [[1, 46], [0, 59]],
  ],
  screens: [
    'screen-119', 'screen-122', 'screen-124', 'screen-127', 'screen-128', 'screen-135', 'screen-150', 'screen-153',
    'screen-077', 'screen-054', 'screen-062', 'screen-078',
  ],
};

export { SOLDIERS_SHIELD };
