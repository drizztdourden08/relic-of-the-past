/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const WALL_CANNONS_BALL: CharacterTargetSpec = {
  id: 'target-wall-cannons-ball',
  name: 'Wall Cannon\'s Ball',
  kind: 'object',
  partOf: ['target-wall-cannon'],
  cast: [
    { by: 'sprite', spriteType: 0x66 },
    { by: 'sprite', spriteType: 0x67 },
    { by: 'sprite', spriteType: 0x68 },
    { by: 'sprite', spriteType: 0x69 },
    { by: 'sprite', spriteType: 0x6b },
  ],
  cells: [
    { from: 'sheet', sheet: 47, palette: 'row4', tiles: [0x24, 0x25, 0x34, 0x35] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s47-24', 0, 0, 16]],
  ],
  animations: [],
  screens: ['screen-375', 'screen-131'],
};

export { WALL_CANNONS_BALL };
