/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const DRUNKARD: CharacterTargetSpec = {
  id: 'target-drunkard',
  name: 'Man at the Inn',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0xbc },
  ],
  cells: [
    { from: 'sheet', sheet: 74, palette: 'row0', tiles: [0x2e, 0x2f] },
    { from: 'sheet', sheet: 79, palette: 'row0', tiles: [0x06, 0x07, 0x16, 0x17] },
    { from: 'sheet', sheet: 79, palette: 'row4', tiles: [0x22, 0x23, 0x32, 0x33] },
  ],
  palettes: [
    { id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'spriteAux3', first: 28, count: 7, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s74-2e', 8, 2, 8], ['s79-22', 0, -9, 16], ['s79-06', 0, 0, 16]],
    [['s74-2f', 7, 0, 8], ['s79-22', 0, -9, 16], ['s79-06', 0, 0, 16]],
  ],
  animations: [
    [[0, 120], [1, 32]],
  ],
  screens: ['screen-202'],
};

export { DRUNKARD };
