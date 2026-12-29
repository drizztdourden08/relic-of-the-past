/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const LASER_EYES_BEAM: CharacterTargetSpec = {
  id: 'target-laser-eyes-beam',
  name: 'Laser Eye\'s Beam',
  kind: 'object',
  partOf: ['target-laser-eye'],
  cast: [
    { by: 'sprite', spriteType: 0x95 },
    { by: 'sprite', spriteType: 0x96 },
    { by: 'sprite', spriteType: 0x97 },
    { by: 'sprite', spriteType: 0x98 },
  ],
  cells: [
    { from: 'sheet', sheet: 82, palette: 'row2', tiles: [0x12, 0x33] },
    { from: 'sheet', sheet: 83, palette: 'row2', tiles: [0x12, 0x33] },
  ],
  palettes: [
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
  ],
  poses: [
    [['s82-12', 0, 0, 8]],
    [['s83-33', 0, 0, 8]],
    [['s82-33', 0, 0, 8]],
    [['s83-12', 0, 0, 8]],
  ],
  animations: [],
  screens: ['screen-404', 'screen-337', 'screen-417', 'screen-326', 'screen-436', 'screen-438', 'screen-446', 'screen-447'],
};

export { LASER_EYES_BEAM };
