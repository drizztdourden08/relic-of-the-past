/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const PEDESTAL_SWORD: CharacterTargetSpec = {
  id: 'target-pedestal-sword',
  name: 'Sword in the Pedestal',
  kind: 'object',
  cast: [
    { by: 'sprite', spriteType: 0x62 },
    { by: 'scene', scene: 'credits', entry: 15 },
  ],
  cells: [
    { from: 'sheet', sheet: 54, palette: 'row4', tiles: [0x04, 0x13, 0x14, 0x20, 0x30] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s54-30', 0, 8, 8], ['s54-20', -8, 8, 8], ['s54-14', 0, 0, 8], ['s54-13', -8, 0, 8], ['s54-04', 0, -8, 8]],
  ],
  animations: [],
  screens: ['screen-036'],
};

export { PEDESTAL_SWORD };
