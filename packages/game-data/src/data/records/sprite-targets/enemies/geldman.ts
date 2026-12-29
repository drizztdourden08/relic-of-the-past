/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const GELDMAN: CharacterTargetSpec = {
  id: 'target-geldman',
  name: 'Geldman',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x4c },
  ],
  cells: [
    { from: 'sheet', sheet: 18, palette: 'row6', tiles: [
      0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x26, 0x27, 0x30, 0x31, 0x32, 0x33, 0x34, 0x35, 0x36, 0x37, 0x38,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 14, count: 7, at: 1 } },
  ],
  poses: [
    [['s18-24', 16, 0, 16], ['s18-22', 0, 0, 16], ['s18-20', -16, 0, 16]],
    [['s18-20', 16, 0, 16, 'x'], ['s18-22', 0, 0, 16, 'x'], ['s18-24', -16, 0, 16, 'x']],
    [['s18-38', 4, 8, 8]],
    [['s18-26', 8, 4, 16, 'x'], ['s18-26', -8, 4, 16]],
    [['s18-38', 4, 8, 8, 'x']],
  ],
  animations: [
    [[1, 4], [0, 4]],
  ],
  screens: ['screen-034'],
};

export { GELDMAN };
