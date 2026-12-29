/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const FORTUNE_TELLER: CharacterTargetSpec = {
  id: 'target-fortune-teller',
  name: 'Fortune Teller',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x31 },
  ],
  cells: [
    { from: 'sheet', sheet: 75, palette: 'row6', tiles: [0x0a, 0x0b, 0x0c, 0x0d, 0x1a, 0x1b, 0x1c, 0x1d, 0x2a, 0x2c] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 119, count: 7, at: 1 } },
  ],
  poses: [
    [['s75-0c', 0, -48, 16], ['s75-2c', 0, -32, 8], ['s75-2c', 8, -32, 8, 'x']],
    [['s75-0a', 0, -48, 16], ['s75-2a', 0, -32, 8], ['s75-2a', 8, -32, 8, 'x']],
  ],
  animations: [
    [[1, 16], [0, 16]],
  ],
  screens: ['screen-480'],
};

export { FORTUNE_TELLER };
