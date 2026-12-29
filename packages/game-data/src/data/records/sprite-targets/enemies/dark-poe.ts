/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const DARK_POE: CharacterTargetSpec = {
  id: 'target-dark-poe',
  name: 'Dark World Poe',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x19 },
  ],
  cells: [
    { from: 'sheet', sheet: 21, palette: 'row6', tiles: [0x26, 0x27, 0x36, 0x37] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 14, count: 7, at: 1 } },
  ],
  poses: [
    [['s21-26', 0, 0, 16, 'x']],
    [['s21-26', 0, 0, 16]],
  ],
  animations: [
    [[1, 86], [0, 98]],
  ],
  screens: ['screen-246', 'screen-247'],
};

export { DARK_POE };
