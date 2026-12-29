/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const LASER_EYE: CharacterTargetSpec = {
  id: 'target-laser-eye',
  name: 'Laser Eye',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x95 },
    { by: 'sprite', spriteType: 0x96 },
    { by: 'sprite', spriteType: 0x97 },
    { by: 'sprite', spriteType: 0x98 },
  ],
  cells: [
    { from: 'sheet', sheet: 82, palette: 'row0', tiles: [0x06, 0x07, 0x08, 0x09, 0x16, 0x17, 0x18, 0x19] },
    { from: 'sheet', sheet: 83, palette: 'row0', tiles: [0x06, 0x07, 0x08, 0x09, 0x16, 0x17, 0x18, 0x19] },
  ],
  palettes: [
    { id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'dungeonBg', first: 1170, count: 7, at: 9 } },
  ],
  poses: [
    [['s82-09', 0, -4, 8], ['s82-19', 0, 4, 8], ['s82-09', 0, 12, 8, 'y']],
    [['s82-09', 8, -4, 8, 'x'], ['s82-19', 8, 4, 8, 'x'], ['s82-09', 8, 12, 8, 'xy']],
    [['s82-06', -4, 8, 8], ['s82-07', 4, 8, 8], ['s82-06', 12, 8, 8, 'x']],
    [['s83-16', -4, 8, 8], ['s83-17', 4, 8, 8], ['s83-16', 12, 8, 8, 'x']],
    [['s83-08', 0, -4, 8], ['s83-18', 0, 4, 8], ['s83-08', 0, 12, 8, 'y']],
    [['s83-06', -4, 8, 8], ['s83-07', 4, 8, 8], ['s83-06', 12, 8, 8, 'x']],
    [['s82-08', 0, -4, 8], ['s82-18', 0, 4, 8], ['s82-08', 0, 12, 8, 'y']],
    [['s82-16', -4, 8, 8], ['s82-17', 4, 8, 8], ['s82-16', 12, 8, 8, 'x']],
    [['s82-08', 8, -4, 8, 'x'], ['s82-18', 8, 4, 8, 'x'], ['s82-08', 8, 12, 8, 'xy']],
    [['s83-09', 0, -4, 8], ['s83-19', 0, 4, 8], ['s83-09', 0, 12, 8, 'y']],
  ],
  animations: [
    [[6, 11], [0, 22]],
    [[8, 11], [1, 22]],
    [[5, 22], [3, 11]],
    [[2, 22], [7, 11]],
    [[4, 120], [9, 65]],
  ],
  screens: ['screen-404', 'screen-436', 'screen-337', 'screen-417', 'screen-326', 'screen-438', 'screen-446', 'screen-447'],
};

export { LASER_EYE };
