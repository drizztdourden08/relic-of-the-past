/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const DARK_WORLD_VILLAGER: CharacterTargetSpec = {
  id: 'target-dark-world-villager',
  name: 'Dark World Villager',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x28 },
  ],
  cells: [
    { from: 'sheet', sheet: 77, palette: 'row5', tiles: [0x2a, 0x2b, 0x2c, 0x2d, 0x3a, 0x3b, 0x3c, 0x3d] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    [['s77-2a', 0, 0, 16, 'x']],
    [['s77-2c', 0, 0, 16, 'x']],
    [['s77-2c', 0, 0, 16]],
    [['s77-2a', 0, 0, 16]],
  ],
  animations: [
    [[0, 16], [1, 16]],
    [[3, 16], [2, 16]],
  ],
  screens: ['screen-486'],
};

export { DARK_WORLD_VILLAGER };
