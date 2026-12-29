/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const KHOLDSTARES_ICE: CharacterTargetSpec = {
  id: 'target-kholdstares-ice',
  name: 'Kholdstare\'s Falling Ice',
  kind: 'object',
  partOf: ['target-kholdstare'],
  cast: [
    { by: 'sprite', spriteType: 0xa2 },
    { by: 'sprite', spriteType: 0xa3 },
    { by: 'sprite', spriteType: 0xa4 },
  ],
  cells: [
    { from: 'sheet', sheet: 60, palette: 'row6', tiles: [0x0a, 0x0b, 0x0e, 0x0f, 0x1a, 0x1b, 0x1e, 0x1f] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 63, count: 7, at: 1 } },
  ],
  poses: [
    [['s60-0e', 6241, 6197, 16]],
    [['s60-0a', 0, 0, 16]],
  ],
  animations: [],
  screens: ['screen-450'],
};

export { KHOLDSTARES_ICE };
