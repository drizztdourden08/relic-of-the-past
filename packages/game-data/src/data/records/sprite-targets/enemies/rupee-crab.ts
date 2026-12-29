/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const RUPEE_CRAB: CharacterTargetSpec = {
  id: 'target-rupee-crab',
  name: 'Rupee Crab',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x3e },
  ],
  cells: [
    { from: 'sheet', sheet: 17, palette: 'row7', tiles: [0x26, 0x27, 0x28, 0x29, 0x36, 0x37, 0x38, 0x39] },
  ],
  palettes: [
    { id: 'row7', row: 7, label: 'Row 7', followsGame: true, source: { table: 'armor', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['s17-28', 0, 0, 16]],
    [['s17-26', 0, 0, 16, 'x']],
    [['s17-26', 0, 0, 16]],
  ],
  animations: [
    [[2, 2], [0, 2], [1, 2], [0, 2]],
  ],
  screens: ['screen-058'],
};

export { RUPEE_CRAB };
