/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const HOBOS_BOTTLE: CharacterTargetSpec = {
  id: 'target-hobos-bottle',
  name: 'Hobo\'s Bottle',
  kind: 'object',
  partOf: ['target-hobo'],
  cast: [
    { by: 'sprite', spriteType: 0x2b },
  ],
  cells: [
    { from: 'sheet', sheet: 55, palette: 'row4', tiles: [0x0a, 0x0b, 0x1a, 0x1b] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s55-0a', 5, -11, 16]],
  ],
  animations: [],
  screens: ['screen-026'],
};

export { HOBOS_BOTTLE };
