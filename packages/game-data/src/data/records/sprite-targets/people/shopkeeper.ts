/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SHOPKEEPER: CharacterTargetSpec = {
  id: 'target-shopkeeper',
  name: 'Shopkeeper',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0xbb },
  ],
  cells: [
    { from: 'sheet', sheet: 75, palette: 'row5', tiles: [0x00, 0x01, 0x10, 0x11, 0x20, 0x21] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 77, count: 7, at: 1 } },
  ],
  poses: [
    [['s75-00', 0, -8, 16], ['s75-10', 0, 0, 16, 'x']],
    [['s75-00', 0, -8, 16], ['s75-10', 0, 0, 16]],
  ],
  animations: [
    [[1, 16], [0, 16]],
  ],
  screens: ['screen-173', 'screen-483', 'screen-476', 'screen-453', 'screen-177'],
};

export { SHOPKEEPER };
