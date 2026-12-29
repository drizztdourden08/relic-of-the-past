/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const CRAB: CharacterTargetSpec = {
  id: 'target-crab',
  name: 'Crab',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x58 },
  ],
  cells: [
    { from: 'sheet', sheet: 12, palette: 'row5', tiles: [0x0e, 0x0f, 0x1e, 0x1f, 0x2e, 0x2f, 0x3e, 0x3f] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    [['s12-0e', 8, 0, 16, 'x'], ['s12-0e', -8, 0, 16]],
    [['s12-2e', 8, 0, 16, 'x'], ['s12-2e', -8, 0, 16]],
  ],
  animations: [
    [[0, 2], [1, 2]],
  ],
  screens: ['screen-092', 'screen-078', 'screen-081', 'screen-097', 'screen-074'],
};

export { CRAB };
