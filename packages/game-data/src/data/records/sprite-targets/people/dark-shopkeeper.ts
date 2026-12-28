/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const DARK_SHOPKEEPER: CharacterTargetSpec = {
  id: 'target-dark-shopkeeper',
  name: 'Dark World Shopkeeper',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0xbb },
  ],
  cells: [
    { from: 'sheet', sheet: 77, palette: 'row6', tiles: [0x06, 0x07, 0x16, 0x17] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 119, count: 7, at: 1 } },
  ],
  poses: [
    [['s77-06', 0, 0, 16]],
    [['s77-06', 0, 0, 16, 'x']],
  ],
  animations: [
    [[0, 8], [1, 8]],
  ],
  screens: ['screen-483', 'screen-470'],
};

export { DARK_SHOPKEEPER };
