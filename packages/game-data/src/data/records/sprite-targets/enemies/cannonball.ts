/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const CANNONBALL: CharacterTargetSpec = {
  id: 'target-cannonball',
  name: 'Cannonball',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x50 },
  ],
  cells: [
    { from: 'sheet', sheet: 46, palette: 'row4', tiles: [0x00, 0x01, 0x02, 0x03, 0x10, 0x11, 0x12, 0x13] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s46-00', 4672, 7143, 16]],
    [['s46-02', 0, 0, 16]],
  ],
  animations: [
    [[0, 4], [1, 4]],
  ],
  screens: ['screen-155'],
};

export { CANNONBALL };
