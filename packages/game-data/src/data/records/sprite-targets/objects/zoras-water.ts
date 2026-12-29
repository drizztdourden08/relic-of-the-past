/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ZORAS_WATER: CharacterTargetSpec = {
  id: 'target-zoras-water',
  name: 'Zora\'s Whirl and Splash',
  kind: 'object',
  partOf: ['target-zora', 'target-dark-zora'],
  cast: [
    { by: 'sprite', spriteType: 0x55 },
    { by: 'sprite', spriteType: 0x56 },
    { by: 'scene', scene: 'credits', entry: 6 },
  ],
  cells: [
    { from: 'sheet', sheet: 12, palette: 'row2', tiles: [0x08, 0x09, 0x0a, 0x0b, 0x18, 0x19, 0x1a, 0x1b, 0x28] },
    { from: 'sheet', sheet: 24, palette: 'row2', tiles: [0x08, 0x09, 0x0a, 0x0b, 0x18, 0x19, 0x1a, 0x1b, 0x28] },
  ],
  palettes: [
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
  ],
  poses: [
    [['s12-08', 0, 0, 16]],
    [['s12-08', 0, 0, 16, 'xy']],
    [['s24-08', 0, 0, 16]],
    [['s24-08', 0, 0, 16, 'xy']],
    [['s12-28', 4, 4, 8]],
    [['s24-28', 4, 4, 8]],
    [['s12-0a', 0, -6, 16]],
    [['s24-0a', 0, -6, 16]],
  ],
  animations: [
    [[0, 8], [1, 8]],
    [[2, 8], [3, 8]],
  ],
  screens: [
    'screen-042', 'screen-310', 'screen-092', 'screen-088', 'screen-081', 'screen-097', 'screen-098', 'screen-303',
    'screen-311', 'screen-250', 'screen-299', 'screen-315',
  ],
};

export { ZORAS_WATER };
