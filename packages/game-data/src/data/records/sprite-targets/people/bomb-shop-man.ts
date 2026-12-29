/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const BOMB_SHOP_MAN: CharacterTargetSpec = {
  id: 'target-bomb-shop-man',
  name: 'Bomb Shop Owner',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0xb5 },
  ],
  cells: [
    { from: 'sheet', sheet: 77, palette: 'row5', tiles: [0x08, 0x09, 0x0c, 0x0d, 0x18, 0x19, 0x1c, 0x1d] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 77, count: 7, at: 1 } },
  ],
  poses: [
    [['s77-08', 0, 0, 16]],
    [['s77-0c', 0, 0, 16]],
  ],
  animations: [
    [[0, 120], [1, 32]],
  ],
  screens: ['screen-466'],
};

export { BOMB_SHOP_MAN };
