/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const PIKIT: CharacterTargetSpec = {
  id: 'target-pikit',
  name: 'Pikit',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0xaa },
  ],
  cells: [
    { from: 'sheet', sheet: 27, palette: 'row6', tiles: [
      0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x0e, 0x0f, 0x18, 0x19, 0x1a, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 35, count: 7, at: 1 } },
  ],
  poses: [
    [['s27-08', 0, 0, 16]],
    [['s27-0a', 0, 0, 16]],
    [['s27-0e', -8, 0, 16], ['s27-0e', 8, 0, 16, 'x']],
    [['s27-0c', -8, 0, 16], ['s27-0c', 8, 0, 16, 'x']],
  ],
  animations: [
    [[0, 8], [1, 8]],
  ],
  screens: ['screen-299', 'screen-244', 'screen-283', 'screen-291', 'screen-284', 'screen-316'],
};

export { PIKIT };
