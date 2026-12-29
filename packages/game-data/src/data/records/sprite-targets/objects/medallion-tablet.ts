/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const MEDALLION_TABLET: CharacterTargetSpec = {
  id: 'target-medallion-tablet',
  name: 'Medallion Tablet',
  kind: 'object',
  cast: [
    { by: 'sprite', spriteType: 0xf2 },
  ],
  cells: [
    { from: 'sheet', sheet: 18, palette: 'row0', tiles: [
      0x0a, 0x0b, 0x0c, 0x0d, 0x1a, 0x1b, 0x1c, 0x1d, 0x2a, 0x2b, 0x2c, 0x2d, 0x3a, 0x3b, 0x3c, 0x3d,
    ] },
  ],
  palettes: [
    { id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'spriteAux3', first: 7, count: 7, at: 1 } },
  ],
  poses: [
    [['s18-2a', -8, 0, 16], ['s18-2a', 8, 0, 16, 'x']],
    [['s18-0c', -8, -16, 16], ['s18-0c', 8, -16, 16, 'x'], ['s18-2c', -8, 0, 16], ['s18-2c', 8, 0, 16, 'x']],
    [['s18-0a', -8, -13, 16], ['s18-0a', 8, -13, 16, 'x'], ['s18-2c', -8, 0, 16], ['s18-2c', 8, 0, 16, 'x']],
  ],
  animations: [],
  screens: ['screen-059', 'screen-034'],
};

export { MEDALLION_TABLET };
