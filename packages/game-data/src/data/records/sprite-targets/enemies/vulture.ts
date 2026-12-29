/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const VULTURE: CharacterTargetSpec = {
  id: 'target-vulture',
  name: 'Vulture',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x01 },
    { by: 'scene', scene: 'credits', entry: 3 },
  ],
  cells: [
    { from: 'sheet', sheet: 18, palette: 'row5', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17,
    ] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 0, count: 7, at: 1 } },
  ],
  poses: [
    [['s18-02', -8, 0, 16], ['s18-02', 8, 0, 16, 'x']],
    [['s18-06', -8, 0, 16], ['s18-06', 8, 0, 16, 'x']],
    [['s18-00', -8, 0, 16], ['s18-00', 8, 0, 16, 'x']],
    [['s18-04', -8, 0, 16], ['s18-04', 8, 0, 16, 'x']],
  ],
  animations: [
    [[2, 2], [0, 2], [3, 2], [0, 2]],
  ],
  screens: ['screen-034'],
};

export { VULTURE };
