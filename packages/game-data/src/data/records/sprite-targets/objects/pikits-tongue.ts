/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const PIKITS_TONGUE: CharacterTargetSpec = {
  id: 'target-pikits-tongue',
  name: 'Pikit\'s Tongue',
  kind: 'object',
  partOf: ['target-pikit'],
  cast: [
    { by: 'sprite', spriteType: 0xaa },
  ],
  cells: [
    { from: 'sheet', sheet: 27, palette: 'row6', tiles: [0x2d, 0x2e, 0x3d, 0x3e] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 35, count: 7, at: 1 } },
  ],
  poses: [
    [['s27-3e', 4, 3, 8], ['s27-3d', 4, 3, 8, 'x']],
    [['s27-3e', 4, 3, 8], ['s27-2d', 4, 3, 8]],
    [['s27-3e', 4, 3, 8], ['s27-3d', 4, 3, 8]],
    [['s27-3e', 4, 3, 8], ['s27-3d', 4, 3, 8, 'y']],
    [['s27-3e', 4, 3, 8], ['s27-2e', 4, 3, 8, 'x']],
  ],
  animations: [],
  screens: ['screen-244', 'screen-283', 'screen-291', 'screen-299', 'screen-284', 'screen-316'],
};

export { PIKITS_TONGUE };
