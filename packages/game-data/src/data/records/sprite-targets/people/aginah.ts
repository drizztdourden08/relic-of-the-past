/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const AGINAH: CharacterTargetSpec = {
  id: 'target-aginah',
  name: 'Aginah',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x16, when: { screen: ['screen-160'] } },
  ],
  cells: [
    { from: 'sheet', sheet: 76, palette: 'row5', tiles: [
      0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x30, 0x31, 0x32, 0x33, 0x34, 0x35,
    ] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    [['s76-20', 0, -9, 16], ['s76-22', 0, 0, 16]],
    [['s76-20', 0, -8, 16], ['s76-24', 0, 0, 16, 'x']],
  ],
  animations: [
    [[0, 32], [1, 32]],
  ],
  screens: ['screen-160'],
};

export { AGINAH };
