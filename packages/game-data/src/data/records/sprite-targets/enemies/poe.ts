/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const POE: CharacterTargetSpec = {
  id: 'target-poe',
  name: 'Poe',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x19 },
  ],
  cells: [
    { from: 'sheet', sheet: 14, palette: 'row6', tiles: [0x26, 0x27, 0x36, 0x37] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 42, count: 7, at: 1 } },
  ],
  poses: [
    [['s14-26', 0, 0, 16, 'x']],
    [['s14-26', 0, 0, 16]],
  ],
  animations: [
    [[1, 90], [0, 94]],
  ],
  screens: ['screen-069'],
};

export { POE };
