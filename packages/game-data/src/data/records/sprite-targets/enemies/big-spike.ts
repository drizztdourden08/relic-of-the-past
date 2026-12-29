/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const BIG_SPIKE: CharacterTargetSpec = {
  id: 'target-big-spike',
  name: 'Blade Trap',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x7d },
  ],
  cells: [
    { from: 'sheet', sheet: 82, palette: 'row4', tiles: [0x04, 0x05, 0x14, 0x15] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s82-04', -8, -8, 16], ['s82-04', 8, -8, 16, 'x'], ['s82-04', -8, 8, 16, 'y'], ['s82-04', 8, 8, 16, 'xy']],
  ],
  animations: [],
  screens: ['screen-355', 'screen-377', 'screen-394', 'screen-423'],
};

export { BIG_SPIKE };
