/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SAHASRAHLA: CharacterTargetSpec = {
  id: 'target-sahasrahla',
  name: 'Sahasrahla',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x16, when: { screen: ['screen-209'] } },
    { by: 'scene', scene: 'credits', entry: 2 },
  ],
  cells: [
    { from: 'sheet', sheet: 52, palette: 'row6', tiles: [0x00, 0x01, 0x02, 0x03, 0x10, 0x11, 0x12, 0x13, 0x28, 0x38] },
    { from: 'sheet', sheet: 76, palette: 'row6', tiles: [
      0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x30, 0x31, 0x32, 0x33, 0x34, 0x35,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 70, count: 7, at: 1 } },
  ],
  poses: [
    [['s76-20', 0, -9, 16], ['s76-22', 0, 0, 16]],
    [['s76-20', 0, -8, 16], ['s76-24', 0, 0, 16, 'x']],
    [['s52-28', 0, 9, 8], ['s52-00', 4, 0, 16], ['s52-02', 4, 9, 16]],
    [['s52-38', 0, 9, 8], ['s52-00', 4, 0, 16], ['s52-02', 4, 9, 16]],
  ],
  animations: [
    [[0, 32], [1, 32]],
  ],
  screens: ['screen-209'],
};

export { SAHASRAHLA };
