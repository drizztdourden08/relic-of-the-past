/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const WITCHS_CAULDRON: CharacterTargetSpec = {
  id: 'target-witchs-cauldron',
  name: 'Witch\'s Cauldron',
  kind: 'object',
  partOf: ['target-witch'],
  cast: [
    { by: 'sprite', spriteType: 0x36 },
    { by: 'scene', scene: 'credits', entry: 7 },
  ],
  cells: [
    { from: 'sheet', sheet: 76, palette: 'row6', tiles: [0x06, 0x07, 0x16, 0x17] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 14, count: 7, at: 1 } },
  ],
  poses: [
    [['s76-06', -11, 15, 16], ['s76-06', -3, 15, 16, 'x']],
  ],
  animations: [],
  screens: ['screen-085'],
};

export { WITCHS_CAULDRON };
