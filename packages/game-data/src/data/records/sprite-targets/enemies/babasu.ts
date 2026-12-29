/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const BABASU: CharacterTargetSpec = {
  id: 'target-babasu',
  name: 'Babasu',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x9d },
  ],
  cells: [
    { from: 'sheet', sheet: 32, palette: 'row5', tiles: [0x0e, 0x0f, 0x1e, 0x1f, 0x2e, 0x2f] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 28, count: 7, at: 1 } },
  ],
  poses: [
    [['s32-0e', 0, -8, 16], ['s32-1e', 0, 0, 16]],
    [['s32-0e', 0, -8, 16, 'x'], ['s32-1e', 0, 0, 16, 'x']],
    [['s32-0e', 0, 8, 16, 'xy'], ['s32-1e', 0, 0, 16, 'xy']],
    [['s32-0e', 0, 8, 16, 'y'], ['s32-1e', 0, 0, 16, 'y']],
  ],
  animations: [
    [[0, 2], [1, 2]],
    [[3, 2], [2, 2]],
  ],
  screens: ['screen-356', 'screen-411'],
};

export { BABASU };
