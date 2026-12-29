/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ZIRROS_BOMB: CharacterTargetSpec = {
  id: 'target-zirros-bomb',
  name: 'Zirro\'s Bomb',
  kind: 'object',
  partOf: ['target-green-zirro'],
  cast: [
    { by: 'sprite', spriteType: 0xa8 },
  ],
  cells: [
    { from: 'sheet', sheet: 27, palette: 'row1', tiles: [0x3f] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 60, count: 15, at: 1 } },
  ],
  poses: [
    [['s27-3f', 0, 0, 8]],
  ],
  animations: [],
  screens: ['screen-283', 'screen-291', 'screen-299', 'screen-316'],
};

export { ZIRROS_BOMB };
